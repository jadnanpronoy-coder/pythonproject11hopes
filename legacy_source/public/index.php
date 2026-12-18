<?php
declare(strict_types=1);
require_once dirname(__DIR__).'/app/bootstrap.php';

$path=parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$path=rtrim($path,'/') ?: '/';
// Let the PHP built-in server / web server serve real public assets and the dynamic Supabase config endpoint directly.
$publicRoot=realpath(__DIR__); $requestedFile=realpath(__DIR__.$path);
if($path!=='/' && $requestedFile && str_starts_with($requestedFile,$publicRoot.DIRECTORY_SEPARATOR) && is_file($requestedFile) && basename($requestedFile)!=='index.php'){return false;}
if(isset($_GET['lang']) && in_array($_GET['lang'],['en','bn'],true)){$_SESSION['lang']=$_GET['lang']; $q=$_GET; unset($q['lang']); $target=$path.($q?'?'.http_build_query($q):''); header('Location: '.$target); exit;}
if($_SERVER['REQUEST_METHOD']==='POST' && $path==='/inquiry'){
    if(!verify_csrf()){http_response_code(419);$error=t('Your session expired. Please refresh and try again.','আপনার সেশন শেষ হয়েছে। অনুগ্রহ করে রিফ্রেশ করে আবার চেষ্টা করুন।');require dirname(__DIR__).'/app/views/message.php';exit;}
    $last=(int)($_SESSION['last_inquiry_at']??0); if($last>0 && time()-$last<8){http_response_code(429);$error=t('Please wait a few seconds before sending another request.','আবার পাঠানোর আগে কয়েক সেকেন্ড অপেক্ষা করুন।');require dirname(__DIR__).'/app/views/message.php';exit;} $_SESSION['last_inquiry_at']=time();
    if(!empty($_POST['website'])){http_response_code(200);$success=true;require dirname(__DIR__).'/app/views/message.php';exit;}
    $name=trim((string)($_POST['name']??'')); $email=trim((string)($_POST['email']??'')); $phone=trim((string)($_POST['phone']??'')); $company=trim((string)($_POST['company']??'')); $service=trim((string)($_POST['service']??'')); $budget=trim((string)($_POST['budget']??'')); $method=trim((string)($_POST['contact_method']??'Email')); $preferredTime=trim((string)($_POST['preferred_time']??'')); $message=trim((string)($_POST['message']??''));
    $allowedServices=['Business Management & ERP','Customer Experience & CRM','E-commerce & Logistics','Fintech & Payment Solutions','Web & App Development','Software & Product Development','Digital Marketing & Growth','Marketing Automation & Communication','Creative & Media Production','AI, Data & Business Intelligence','IT Consulting & Digital Transformation','Not sure yet'];
    $allowedBudgets=['','Under ৳10,000','Around ৳25,000','Around ৳120,000','Other / To discuss']; $allowedMethods=['Email','Phone','WhatsApp'];
    $errors=[]; if(strlen($name)<2 || strlen($name)>120)$errors[]=t('Please enter your name.','আপনার নাম লিখুন।'); if(!filter_var($email,FILTER_VALIDATE_EMAIL))$errors[]=t('Enter a valid email address.','সঠিক ইমেইল ঠিকানা লিখুন।'); if(!in_array($service,$allowedServices,true))$errors[]=t('Please select a valid service.','অনুগ্রহ করে সঠিক সেবা নির্বাচন করুন।'); if(!in_array($budget,$allowedBudgets,true))$errors[]=t('Please select a valid indicative budget.','অনুগ্রহ করে সঠিক আনুমানিক বাজেট নির্বাচন করুন।'); if(!in_array($method,$allowedMethods,true))$errors[]=t('Please select a valid contact method.','অনুগ্রহ করে সঠিক যোগাযোগ পদ্ধতি নির্বাচন করুন।'); if(strlen($phone)>40 || strlen($company)>160 || strlen($preferredTime)>120)$errors[]=t('One of the contact fields is too long.','যোগাযোগের কোনো একটি তথ্য অনেক বড় হয়েছে।'); if(strlen($message)<15 || strlen($message)>6000)$errors[]=t('Please describe your project in at least 15 characters.','আপনার প্রকল্প সম্পর্কে অন্তত ১৫ অক্ষরে লিখুন।'); if(empty($_POST['consent']))$errors[]=t('Please accept the privacy notice.','অনুগ্রহ করে গোপনীয়তা নীতিতে সম্মতি দিন।');
    if($errors){http_response_code(422);$error=implode(' ',$errors);$formValues=$_POST;require dirname(__DIR__).'/app/views/message.php';exit;}
    $record=['created_at'=>date('c'),'name'=>$name,'email'=>$email,'phone'=>$phone,'company'=>$company,'service'=>$service,'budget'=>$budget,'contact_method'=>$method,'preferred_time'=>$preferredTime,'message'=>$message];
    $ok=save_inquiry($record);
    if($ok && INQUIRY_TO){$subject='New 11HOPES website inquiry';$body="Name: $name\nEmail: $email\nPhone: $phone\nCompany: $company\nService: $service\nBudget: $budget\nContact: $method\nPreferred time: $preferredTime\n\n$message"; @mail(INQUIRY_TO,$subject,$body,'From: '.INQUIRY_FROM."\r\nReply-To: $email");}
    if($ok){$success=true;require dirname(__DIR__).'/app/views/message.php';}else{http_response_code(500);$error=t('We could not save your request. Please contact us directly by email or WhatsApp.','আপনার অনুরোধ সংরক্ষণ করা যায়নি। অনুগ্রহ করে ইমেইল বা WhatsApp-এ যোগাযোগ করুন।');require dirname(__DIR__).'/app/views/message.php';} exit;
}

if($path==='/logout'){session_destroy();header('Location: /admin/login');exit;}
if($path==='/admin/login' && $_SERVER['REQUEST_METHOD']==='POST'){
    if(verify_csrf() && ADMIN_PASSWORD_HASH!=='' && hash_equals(ADMIN_USERNAME,(string)($_POST['username']??'')) && password_verify((string)($_POST['password']??''),ADMIN_PASSWORD_HASH)){session_regenerate_id(true);$_SESSION['is_admin']=true;header('Location: /admin');exit;}
    $adminError='Invalid credentials or admin access is not configured.';
}
$services=load_json('services.json');
$serviceOrder=['business-management-erp','customer-experience-crm','ecommerce-logistics','fintech-payment-solutions','web-app-development','software-product-development','digital-marketing-growth','marketing-automation-communication','creative-media-production','ai-data-business-intelligence','it-consulting-digital-transformation'];

if(str_starts_with($path,'/admin')){
    if($path==='/admin/login'){require dirname(__DIR__).'/app/views/admin-login.php';exit;}
    if(empty($_SESSION['is_admin'])){header('Location: /admin/login');exit;}
    if($path==='/admin/content' && $_SERVER['REQUEST_METHOD']==='POST'){ if(!verify_csrf()){http_response_code(419);$adminMessage='Session expired. Refresh and try again.';}else{$content=cms_defaults();$content['tagline']=substr(trim((string)($_POST['tagline']??$content['tagline'])),0,180);$content['home_headline']=substr(trim((string)($_POST['home_headline']??$content['home_headline'])),0,120);$content['home_intro']=substr(trim((string)($_POST['home_intro']??$content['home_intro'])),0,500);$content['contact_email']=filter_var(trim((string)($_POST['contact_email']??'')),FILTER_VALIDATE_EMAIL)?:$content['contact_email'];$content['phone']=substr(trim((string)($_POST['phone']??$content['phone'])),0,40);$content['office_location']=substr(trim((string)($_POST['office_location']??$content['office_location'])),0,160);foreach($content['service_intros'] as $serviceKey=>$oldIntro){$v=trim((string)($_POST['service_intros'][$serviceKey]??$oldIntro));$content['service_intros'][$serviceKey]=substr($v,0,1200);}if(save_cms_content($content))$adminMessage='Website content settings saved.';else$adminMessage='Could not save website content.';} $cms=cms_content();require dirname(__DIR__).'/app/views/admin-content.php';exit;}
    if($path==='/admin/content'){ $cms=cms_content();require dirname(__DIR__).'/app/views/admin-content.php';exit;}
    if($path==='/admin/update-status' && $_SERVER['REQUEST_METHOD']==='POST'){ if(!verify_csrf() || !update_inquiry_status((string)($_POST['id']??''),(string)($_POST['status']??''))){http_response_code(400);$adminMessage='Could not update inquiry status.';}else{$adminMessage='Inquiry status updated.';} $rows=inquiry_rows(); }
    if($path==='/admin' || $path==='/admin/inquiries' || $path==='/admin/update-status'){ $rows=inquiry_rows(); $q=trim((string)($_GET['q']??'')); if($q!=='')$rows=array_values(array_filter($rows,fn($r)=>stripos(json_encode($r,JSON_UNESCAPED_UNICODE),$q)!==false)); require dirname(__DIR__).'/app/views/admin.php';exit; }
}
$routes=['/'=>'home','/about'=>'about','/leadership'=>'leadership','/solutions'=>'solutions','/products'=>'products','/ventures'=>'ventures','/brand'=>'brand','/contact'=>'contact','/consultation'=>'consultation','/privacy'=>'privacy','/terms'=>'terms','/login'=>'login'];
$slug=$routes[$path]??null; $serviceSlug=null;
if(str_starts_with($path,'/solutions/')){$serviceSlug=substr($path,11); if(!isset($services[$serviceSlug]))$serviceSlug=null;else $slug='service';}
if(!$slug){http_response_code(404);$slug='not-found';}
$meta=load_json('page-meta.json');
$title=$slug==='service' ? ($services[$serviceSlug]['title'].' | 11HOPES') : (['leadership'=>'Founder & Leadership | 11HOPES','consultation'=>'Start a Project | 11HOPES','not-found'=>'Page Not Found | 11HOPES'][$slug] ?? ($meta[$slug]['title']??'11HOPES — Big ideas deserve better systems.'));
$description=$slug==='service' ? $services[$serviceSlug]['intro'] : (['leadership'=>'Meet the founder and leadership behind 11HOPES.','consultation'=>'Tell 11HOPES what you want to solve, improve or build.','not-found'=>'The requested page could not be found.'][$slug] ?? ($meta[$slug]['description']??'Big ideas deserve better systems. Connected business technology and digital solutions.'));
$contentPath=dirname(__DIR__).'/app/content/'.($slug==='service'?$serviceSlug:$slug).'.html';
$extraContent='';
if($slug==='ventures'){
 $extraContent='<section class="venture-ecosystem"><p class="eyebrow">FOUNDER-LED VENTURES</p><h2>Ideas built into real businesses.</h2><p class="venture-intro">The supplied project materials identify the following founder-led businesses. This section uses text identities where no separate venture logo or approved case-study artwork was included in the source package.</p><div class="venture-grid"><article class="venture-item"><div class="venture-wordmark">11HOPES</div><p class="venture-type">Business technology & digital solutions</p><p>An integrated technology and digital solutions company focused on helping businesses improve operations, customer experiences, digital presence and growth.</p><a href="/about">Explore 11HOPES ↗</a></article><article class="venture-item"><div class="venture-wordmark venture-wordmark--text">Neerique</div><p class="venture-type">E-commerce & online shopping</p><p>A modern online shopping experience focused on bringing together quality products, convenience and customer satisfaction.</p><p class="venture-note">A separate venture logo and approved public website link were not included in the supplied source assets.</p></article></div></section>';
}
if($slug==='consultation'){
 $contentPath=null;
}
if($slug==='not-found'){$extraContent='<section class="not-found"><p class="eyebrow">404 · PAGE NOT FOUND</p><h1>This page is not in the map.</h1><p>The page may have moved, or the address may be incorrect.</p><a class="button button-primary" href="/">Return home</a></section>';}
$bodyClass=$slug==='home'?'v4-home page-home':($slug==='service'?'page-service':'page-'.$slug);
require dirname(__DIR__).'/app/views/layout.php';
