<?php
/**
 * Plugin Name: OLGE Sort the Trash
 * Description: The Sort the Trash game, built into the site. Use the shortcode [olge_sort_the_trash].
 * Version: 1.1.0
 * Requires PHP: 8.0
 * Author: OLGE Foundation
 * License: GPL-2.0-or-later
 */

defined( 'ABSPATH' ) || exit;

define( 'OLGE_STT_VERSION', '1.1.0' );

require __DIR__ . '/includes/class-olge-stt-scores.php';
OLGE_STT_Scores::init();

if ( is_admin() ) {
	require __DIR__ . '/includes/class-olge-stt-admin.php';
	OLGE_STT_Admin::init();
}

/** Load the game's files only on a page that holds the shortcode. */
add_action(
	'wp_enqueue_scripts',
	function () {
		$id = is_singular() ? get_queried_object_id() : 0;
		if ( ! $id || ! str_contains( get_post_field( 'post_content', $id ) . get_post_meta( $id, '_elementor_data', true ), '[olge_sort_the_trash]' ) ) {
			return;
		}
		// Emoji are the game's pictures: don't let WordPress swap them for image files.
		remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
		$url = plugin_dir_url( __FILE__ ) . 'assets/sort-the-trash';
		wp_enqueue_style( 'olge-stt', $url . '.css', array(), OLGE_STT_VERSION );
		wp_enqueue_script( 'olge-stt', $url . '.js', array(), OLGE_STT_VERSION, true );
	}
);

/**
 * The script fills #stt. The reserved height keeps the page from jumping.
 */
add_shortcode(
	'olge_sort_the_trash',
	fn() => '<div id="stt" data-api="' . esc_url( rest_url( 'olge-stt/v1/' ) ) . '"><div class="stage"><noscript>Turn on JavaScript in your browser to play Sort the Trash.</noscript></div></div>'
);
