from django.urls import path
from django.views.generic import RedirectView
from django.contrib.auth import views as auth_views
from . import views
urlpatterns=[
 path('robots.txt',views.robots_txt,name='robots-txt'),path('sitemap.xml',views.sitemap_xml,name='sitemap-xml'),
 path('portfolio',RedirectView.as_view(url='/ventures',permanent=True),name='portfolio-legacy'),path('portfolio/',RedirectView.as_view(url='/ventures',permanent=True)),
 path('privacy-policy',RedirectView.as_view(url='/privacy',permanent=True),name='privacy-policy-legacy'),path('privacy-policy/',RedirectView.as_view(url='/privacy',permanent=True)),
 path('terms-conditions',RedirectView.as_view(url='/terms',permanent=True),name='terms-legacy'),path('terms-conditions/',RedirectView.as_view(url='/terms',permanent=True)),
 path('inquiry',views.consultation,name='legacy-inquiry'),
 path('consultation/',views.consultation,name='consultation'),path('consultation',views.consultation,name='consultation-no-slash'),
 path('consultation/success/',views.success,name='consultation-success'),path('consultation/success',views.success,name='consultation-success-no-slash'),
 path('contact/submit/',views.contact,name='contact-submit'),path('contact/submit',views.contact,name='contact-submit-no-slash'),
 path('contact/success/',views.success,name='contact-success'),path('contact/success',views.success,name='contact-success-no-slash'),
 path('contact/',views.contact,name='contact'),path('contact',views.contact,name='contact-no-slash'),
 path('verify-email/<str:token>/',views.verify_email,name='verify-email'),
 path('register/',views.register,name='register'),path('register',views.register,name='register-no-slash'),
 path('login/',views.SiteLoginView.as_view(),name='login'),path('login',views.SiteLoginView.as_view(),name='login-no-slash'),
 path('logout/',views.logout_view,name='logout'),path('logout',views.logout_view,name='logout-no-slash'),
 path('account/',views.account,name='account'),path('account',views.account,name='account-no-slash'),
 path('password-reset/',auth_views.PasswordResetView.as_view(template_name='website/password_reset.html',email_template_name='website/password_reset_email.html',success_url='/password-reset/done/'),name='password_reset'),
 path('password-reset/done/',auth_views.PasswordResetDoneView.as_view(template_name='website/password_reset_done.html'),name='password_reset_done'),
 path('reset/<uidb64>/<token>/',auth_views.PasswordResetConfirmView.as_view(template_name='website/password_reset_confirm.html',success_url='/reset/complete/'),name='password_reset_confirm'),
 path('reset/complete/',auth_views.PasswordResetCompleteView.as_view(template_name='website/password_reset_complete.html'),name='password_reset_complete'),
 path('',views.page_router,name='page-router'),path('<path:unused_path>',views.page_router,name='catch-all'),
]
