<?php
/**
 * Plugin Name: Gokul Dairy TMR Optimizer Pro
 * Description: Multi-user TMR Calculator with custom profiles.
 * Version: 1.0
 * Author: Gokul Dairy
 */

if (!defined('ABSPATH')) exit;

class TMR_Optimizer_Plugin {
    public function __construct() {
        add_action('init', [$this, 'init']);
        add_shortcode('tmr_calculator', [$this, 'render_shortcode']);
        add_action('rest_api_init', [$this, 'register_rest_routes']);
    }

    public function init() {
        wp_register_style('tmr-style', plugins_url('style.css', __FILE__), [], '1.0');
        wp_register_script('tmr-app', plugins_url('app.js', __FILE__), [], '1.0', true);
    }

    public function render_shortcode() {
        wp_enqueue_style('tmr-style');
        wp_enqueue_script('tmr-app');
        
        $user_id = get_current_user_id();
        $is_admin = current_user_can('manage_options');
        
        // Pass data to JS
        wp_localize_script('tmr-app', 'tmrConfig', [
            'restUrl' => esc_url_raw(rest_url('tmr/v1/profile')),
            'nonce'   => wp_create_nonce('wp_rest'),
            'userId'  => $user_id,
            'isAdmin' => $is_admin
        ]);

        ob_start();
        include plugin_dir_path(__FILE__) . 'template.html';
        return ob_get_clean();
    }

    public function register_rest_routes() {
        register_rest_route('tmr/v1', '/profile', [
            [
                'methods'             => 'GET',
                'callback'            => [$this, 'get_profile'],
                'permission_callback' => '__return_true'
            ],
            [
                'methods'             => 'POST',
                'callback'            => [$this, 'save_profile'],
                'permission_callback' => function() {
                    return is_user_logged_in();
                }
            ]
        ]);
    }

    public function get_profile(WP_REST_Request $request) {
        $user_id = get_current_user_id();
        $global_library = get_option('tmr_global_feed_library', null);
        
        if ($user_id) {
            $user_library = get_user_meta($user_id, 'tmr_feed_library', true);
            return rest_ensure_response([
                'status' => 'success',
                'library' => $user_library ? $user_library : $global_library,
                'is_custom' => !empty($user_library)
            ]);
        }
        
        return rest_ensure_response([
            'status' => 'success',
            'library' => $global_library,
            'is_custom' => false
        ]);
    }

    public function save_profile(WP_REST_Request $request) {
        $user_id = get_current_user_id();
        $library = json_decode($request->get_body(), true)['library'];
        $is_global = json_decode($request->get_body(), true)['is_global'];

        if ($is_global && current_user_can('manage_options')) {
            update_option('tmr_global_feed_library', $library);
            return rest_ensure_response(['status' => 'success', 'message' => 'Global defaults updated.']);
        }

        update_user_meta($user_id, 'tmr_feed_library', $library);
        return rest_ensure_response(['status' => 'success', 'message' => 'Profile saved.']);
    }
}

new TMR_Optimizer_Plugin();
