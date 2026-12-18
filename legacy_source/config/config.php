<?php
declare(strict_types=1);

$envFile = dirname(__DIR__) . '/.env';
if (is_file($envFile) && is_readable($envFile)) {
    foreach (file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $line) {
        $line = trim($line);
        if ($line === '' || str_starts_with($line, '#') || !str_contains($line, '=')) continue;
        [$key, $value] = explode('=', $line, 2);
        if (!array_key_exists(trim($key), $_ENV)) $_ENV[trim($key)] = trim(trim($value), " \t\n\r\0\x0B\"'");
    }
}

define('APP_NAME', $_ENV['APP_NAME'] ?? '11HOPES');
define('APP_URL', rtrim($_ENV['APP_URL'] ?? 'http://localhost:8000', '/'));
define('APP_ENV', $_ENV['APP_ENV'] ?? 'production');
define('APP_TIMEZONE', $_ENV['APP_TIMEZONE'] ?? 'Asia/Dhaka');
define('STORAGE_PATH', dirname(__DIR__) . '/' . ltrim($_ENV['STORAGE_PATH'] ?? 'storage', '/'));
define('ADMIN_USERNAME', $_ENV['ADMIN_USERNAME'] ?? 'admin');
define('ADMIN_PASSWORD_HASH', $_ENV['ADMIN_PASSWORD_HASH'] ?? '');
define('INQUIRY_TO', $_ENV['INQUIRY_TO'] ?? '11hopes.bd@gmail.com');
define('INQUIRY_FROM', $_ENV['INQUIRY_FROM'] ?? 'no-reply@11hopes.com');
define('WHATSAPP_NUMBER', preg_replace('/\D+/', '', $_ENV['WHATSAPP_NUMBER'] ?? '8801935932755'));

date_default_timezone_set(APP_TIMEZONE);
