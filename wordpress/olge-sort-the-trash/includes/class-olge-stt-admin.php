<?php
defined( 'ABSPATH' ) || exit;

/** Sort the Trash in the WordPress admin: see the scores and delete any of them. */
class OLGE_STT_Admin {

	const PAGE = 'olge-sort-the-trash';

	public static function init(): void {
		add_action( 'admin_menu', fn() => add_menu_page( 'Sort the Trash', 'Sort the Trash', 'manage_options', self::PAGE, array( __CLASS__, 'page' ), 'dashicons-games', 58 ) );
		add_action( 'admin_post_olge_stt_delete', array( __CLASS__, 'delete' ) );
	}

	/** Deletes one row, or every row with the same nickname. */
	public static function delete(): void {
		$id = absint( $_POST['id'] ?? 0 );
		check_admin_referer( 'olge_stt_delete_' . $id );
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_die( 'You can\'t do this.', 403 );
		}
		global $wpdb;
		$t = OLGE_STT_Scores::table();
		// phpcs:disable WordPress.DB.PreparedSQL.InterpolatedNotPrepared
		$n = isset( $_POST['all'] )
			? $wpdb->query( $wpdb->prepare( "DELETE a FROM $t a JOIN $t b ON a.name = b.name WHERE b.id = %d", $id ) )
			: $wpdb->delete( $t, array( 'id' => $id ), array( '%d' ) );
		// phpcs:enable
		wp_safe_redirect( admin_url( 'admin.php?page=' . self::PAGE . '&deleted=' . (int) $n ) );
		exit;
	}

	public static function page(): void {
		global $wpdb;
		$t = OLGE_STT_Scores::table();
		// phpcs:disable WordPress.DB.PreparedSQL.InterpolatedNotPrepared
		$total = (int) $wpdb->get_var( "SELECT COUNT(*) FROM $t" );
		$pages = max( 1, (int) ceil( $total / 50 ) );
		$p     = min( $pages, max( 1, absint( $_GET['paged'] ?? 1 ) ) ); // phpcs:ignore WordPress.Security.NonceVerification
		$rows  = $wpdb->get_results( $wpdb->prepare( "SELECT * FROM $t ORDER BY score DESC, id LIMIT 50 OFFSET %d", ( $p - 1 ) * 50 ) );
		// phpcs:enable
		echo '<div class="wrap"><h1>Sort the Trash scores</h1>';
		if ( isset( $_GET['deleted'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification
			echo '<div class="notice notice-success"><p>Deleted ' . absint( $_GET['deleted'] ) . '.</p></div>'; // phpcs:ignore WordPress.Security.NonceVerification
		}
		echo '<p>' . esc_html( number_format_i18n( $total ) ) . ' scores saved. The game shows each nickname\'s best score.</p>';
		echo '<table class="widefat striped" style="max-width:900px"><thead><tr><th>Nickname</th><th>Score</th><th>Level</th><th>Date</th><th></th></tr></thead><tbody>';
		foreach ( $rows as $r ) {
			echo '<tr><td><strong>' . esc_html( $r->name ) . '</strong></td><td>' . esc_html( number_format_i18n( $r->score ) ) . '</td><td>' . (int) $r->level . '</td><td>' . esc_html( get_date_from_gmt( $r->created, 'j M Y, H:i' ) ) . '</td><td><form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '"><input type="hidden" name="action" value="olge_stt_delete"><input type="hidden" name="id" value="' . (int) $r->id . '">';
			wp_nonce_field( 'olge_stt_delete_' . (int) $r->id );
			echo '<button class="button">Delete</button> <button class="button" name="all" value="1">Delete all by this name</button></form></td></tr>';
		}
		echo $rows ? '' : '<tr><td colspan="5">No scores yet.</td></tr>';
		echo '</tbody></table>' . wp_kses_post( (string) paginate_links( array( 'base' => add_query_arg( 'paged', '%#%' ), 'format' => '', 'total' => $pages, 'current' => $p ) ) ) . '</div>';
	}
}
