<?php

return [
    'connection' => 'superadmin',
    'username' => env('SUPER_ADMIN_USERNAME'),
    'password' => env('SUPER_ADMIN_PASSWORD'),
    'login' => [
        'per_ip_per_minute' => max(1, (int) env('SUPER_ADMIN_LOGIN_PER_IP_PER_MINUTE', 5)),
        'account_max_failures' => max(1, (int) env('SUPER_ADMIN_LOGIN_ACCOUNT_MAX_FAILURES', 5)),
        'account_window_seconds' => max(1, (int) env('SUPER_ADMIN_LOGIN_ACCOUNT_WINDOW_SECONDS', 300)),
        'account_cooldown_seconds' => max(1, (int) env('SUPER_ADMIN_LOGIN_ACCOUNT_COOLDOWN_SECONDS', 60)),
    ],
];
