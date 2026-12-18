<?php
declare(strict_types=1);
require_once dirname(__DIR__,2).'/config/config.php';
header('Content-Type: application/javascript; charset=utf-8');
header('Cache-Control: no-store, max-age=0');
$url=trim($_ENV['SUPABASE_URL']??'https://YOUR_PROJECT_REF.supabase.co');
$key=trim($_ENV['SUPABASE_ANON_KEY']??'YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY');
$wa=WHATSAPP_NUMBER;
$email=INQUIRY_TO;
echo 'export const SUPABASE_URL = '.json_encode($url,JSON_UNESCAPED_SLASHES).";\n";
echo 'export const SUPABASE_ANON_KEY = '.json_encode($key,JSON_UNESCAPED_SLASHES).";\n";
echo 'export const WHATSAPP_NUMBER = '.json_encode($wa).";\n";
echo 'export const CONTACT_EMAIL = '.json_encode($email).";\n";
