<?php
defined( 'ABSPATH' ) || exit;

/**
 * The shared leaderboard. Scores sit in one table of the site's own database, so there is
 * nothing to keep awake. A row holds a nickname, a score, a level and a date: no email,
 * account or address.
 */
class OLGE_STT_Scores {

	const LEVELS   = 20;
	const KEEP     = 20;       // Rows shown on each board.
	const RUN_LIFE = DAY_IN_SECONDS;

	/** Refused anywhere in a nickname, also with 0 for o, 1 for i and so on. */
	const BLOCKED = array( 'fuck', 'shit', 'cunt', 'bitch', 'nigg', 'fagg', 'whore', 'slut', 'rape', 'porn', 'penis', 'vagina', 'nazi', 'hitler', 'chutiya', 'madarchod', 'bhenchod', 'behenchod', 'bhosdi', 'gandu', 'randi', 'pussy', 'dildo', 'asshole', 'bastard', 'wank' );

	public static function init(): void {
		add_action( 'init', array( __CLASS__, 'install' ) );
		add_action( 'rest_api_init', array( __CLASS__, 'routes' ) );
	}

	public static function table(): string {
		return $GLOBALS['wpdb']->prefix . 'olge_stt_scores';
	}

	public static function install(): void {
		if ( '1' === get_option( 'olge_stt_db' ) ) {
			return;
		}
		global $wpdb;
		require_once ABSPATH . 'wp-admin/includes/upgrade.php';
		dbDelta(
			'CREATE TABLE ' . self::table() . " (
			id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
			run char(16) NOT NULL,
			name varchar(32) NOT NULL,
			score int(10) unsigned NOT NULL,
			level tinyint(3) unsigned NOT NULL,
			created datetime NOT NULL,
			PRIMARY KEY  (id),
			UNIQUE KEY run (run),
			KEY score (score)
			) {$wpdb->get_charset_collate()};"
		);
		update_option( 'olge_stt_db', '1' );
	}

	public static function routes(): void {
		// Open to visitors: there are no accounts. What they can send is checked in score().
		foreach ( array( 'scores' => 'GET', 'start' => 'POST', 'score' => 'POST' ) as $r => $method ) {
			register_rest_route(
				'olge-stt/v1',
				'/' . $r,
				array(
					'methods'             => $method,
					'callback'            => array( __CLASS__, $r ),
					'permission_callback' => '__return_true',
				)
			);
		}
	}

	private static function reply( array $data, int $code = 200 ): WP_REST_Response {
		do_action( 'litespeed_control_set_nocache', 'live scores' );
		$r = new WP_REST_Response( $data, $code );
		$r->header( 'Cache-Control', 'no-store' );
		return $r;
	}

	private static function no( string $message, int $code = 422 ): WP_REST_Response {
		return self::reply( array( 'message' => $message ), $code );
	}

	// Boards -------------------------------------------------------------------

	public static function scores(): WP_REST_Response {
		return self::reply(
			array(
				'all'  => self::top( '2000-01-01 00:00:00' ),
				'week' => self::top( gmdate( 'Y-m-d H:i:s', time() - WEEK_IN_SECONDS ) ),
			)
		);
	}

	/** Each nickname's best score since $from. */
	private static function top( string $from ): array {
		global $wpdb;
		$t = self::table();
		// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared
		$rows = $wpdb->get_results( $wpdb->prepare( "SELECT name, MAX(score) AS score, MAX(level) AS level FROM $t WHERE created >= %s GROUP BY name ORDER BY score DESC, MIN(created) LIMIT %d", $from, self::KEEP ), ARRAY_A );
		return array_map( fn( $r ) => array( 'name' => $r['name'], 'score' => (int) $r['score'], 'level' => (int) $r['level'] ), $rows ?: array() );
	}

	// Runs ---------------------------------------------------------------------

	private static function sign( string $run ): string {
		return substr( wp_hash( 'olge-stt|' . $run ), 0, 32 );
	}

	/** Signs the moment a run begins. Nothing is stored until a score is saved. */
	public static function start(): WP_REST_Response {
		$run = time() . '.' . bin2hex( random_bytes( 8 ) );
		return self::reply( array( 'run' => $run . '.' . self::sign( $run ) ) );
	}

	public static function score( WP_REST_Request $q ): WP_REST_Response {
		$parts = explode( '.', (string) $q['run'] );
		if ( 3 !== count( $parts ) || ! hash_equals( self::sign( "$parts[0].$parts[1]" ), $parts[2] ) ) {
			return self::no( 'This game could not be checked. Please start a new one.' );
		}
		$played  = time() - (int) $parts[0];
		$score   = (int) $q['score'];
		$correct = (int) $q['correct'];
		$levels  = (int) $q['levels'];
		$level   = (int) $q['level'];
		// The most a run can earn: 200 an item with the speed bonus, 75 an item in streaks, 1,000
		// for each perfect level. Items fall at least 1.1 seconds apart.
		$possible = $score > 0 && $correct > 0 && $level >= 1 && $level <= self::LEVELS && $levels >= 0 && $levels <= $level
			&& $score <= $correct * 275 + $levels * 1000 && $correct <= $played / 1.05 + 3;
		if ( ! $possible || $played > self::RUN_LIFE ) {
			return self::no( 'This score could not be checked. Please start a new game.' );
		}

		$name = self::clean_name( (string) $q['name'] );
		if ( '' === $name ) {
			return self::no( 'Use 2 to 16 letters or numbers, without links or phone numbers.' );
		}
		if ( ! self::polite( $name ) ) {
			return self::no( 'Please choose another nickname.' );
		}
		// Generous, because a whole class can share one address. Only a hash is kept, for an hour.
		$key = 'olge_stt_rl_' . substr( wp_hash( (string) ( $_SERVER['REMOTE_ADDR'] ?? '' ) ), 0, 16 ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput
		$n   = (int) get_transient( $key ) + 1;
		set_transient( $key, $n, HOUR_IN_SECONDS );
		if ( $n > 400 ) {
			return self::no( 'Too many scores at once. Please try again in an hour.', 429 );
		}

		global $wpdb;
		$t = self::table();
		// One row per run: later levels of the same run raise it.
		// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared
		$ok = $wpdb->query( $wpdb->prepare( "INSERT INTO $t (run, name, score, level, created) VALUES (%s, %s, %d, %d, %s) ON DUPLICATE KEY UPDATE name = VALUES(name), score = GREATEST(score, VALUES(score)), level = GREATEST(level, VALUES(level))", $parts[1], $name, $score, $level, gmdate( 'Y-m-d H:i:s' ) ) );
		if ( false === $ok ) {
			error_log( 'OLGE Sort the Trash: ' . $wpdb->last_error ); // phpcs:ignore WordPress.PHP.DevelopmentFunctions
			return self::no( 'Your score could not be saved just now. Please try again.', 503 );
		}
		return self::reply( array( 'name' => $name ) );
	}

	/** Letters of any language, numbers, spaces, - and _. Empty when it can't be used. */
	public static function clean_name( string $name ): string {
		$name = trim( (string) preg_replace( '/\s+/u', ' ', wp_check_invalid_utf8( $name ) ) );
		$len  = mb_strlen( $name );
		if ( $len < 2 || $len > 16 || ! preg_match( '/^[\p{L}\p{M}\p{N} _-]+$/u', $name ) || ! preg_match( '/\p{L}/u', $name ) || preg_match_all( '/\p{N}/u', $name ) > 5 ) {
			return '';
		}
		return $name;
	}

	private static function polite( string $name ): bool {
		$plain = strtr( strtolower( remove_accents( $name ) ), array( '0' => 'o', '1' => 'i', '3' => 'e', '4' => 'a', '5' => 's', '7' => 't' ) );
		$plain = (string) preg_replace( '/[^a-z]/', '', $plain );
		foreach ( self::BLOCKED as $w ) {
			if ( str_contains( $plain, $w ) ) {
				return false;
			}
		}
		return true;
	}
}
