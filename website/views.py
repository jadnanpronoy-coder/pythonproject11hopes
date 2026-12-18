import json
from pathlib import Path
from django.conf import settings
from django.contrib import messages
from django.contrib.auth import login, logout, get_user_model
from django.contrib.auth.decorators import login_required
from django.contrib.auth.views import LoginView, PasswordResetView, PasswordResetDoneView, PasswordResetConfirmView, PasswordResetCompleteView
from django.core.mail import send_mail
from django.core import signing
from django.http import Http404, HttpResponse, HttpResponseRedirect
from django.shortcuts import render, redirect, get_object_or_404
from django.urls import reverse
from django.utils.http import url_has_allowed_host_and_scheme
from .forms import InquiryForm, RegisterForm, LoginForm
from .models import Inquiry
from core.models import DeveloperApplication

CONTENT_MAP={
 '/':'home','/about':'about','/leadership':'leadership','/mission-vision':'mission-vision','/solutions':'solutions','/products':'products',
 '/ventures':'ventures','/brand':'brand','/contact':'contact','/privacy':'privacy','/terms':'terms',
 '/cookie-policy':'cookie-policy','/disclaimer':'disclaimer','/accessibility':'accessibility','/acceptable-use':'acceptable-use','/refund-policy':'refund-policy','/intellectual-property':'intellectual-property','/security':'security','/data-request':'data-request',
}
SERVICE_ORDER=['business-management-erp','customer-experience-crm','ecommerce-logistics','fintech-payment-solutions','web-app-development','software-product-development','digital-marketing-growth','marketing-automation-communication','creative-media-production','ai-data-business-intelligence','it-consulting-digital-transformation']

def _page(request,slug,service_slug=None,form=None):
    if not hasattr(request,'_page_meta'):
        request._page_meta=json.loads((Path(settings.BASE_DIR)/'website'/'page-meta.json').read_text())
    if not hasattr(request,'_services'):
        request._services=json.loads((Path(settings.BASE_DIR)/'website'/'services.json').read_text())
    if service_slug:
        path=f'website/content/{service_slug}.html'; page_key='service'; service= request._services.get(service_slug) if hasattr(request,'_services') else None
    else:
        path=f'website/content/{slug}.html'; page_key=slug; service=None
    template_path=Path(settings.BASE_DIR)/'website'/'templates'/path
    if not template_path.exists(): raise Http404('Page not found')
    meta=request._page_meta.get(page_key,{}) if hasattr(request,'_page_meta') else {}
    if service_slug: meta={'title':f"{service.get('title',service_slug) if service else service_slug} | 11HOPES",'description':service.get('intro','') if service else '11HOPES business technology services.'}
    title=meta.get('title','11HOPES — Big ideas deserve better systems.')
    description=meta.get('description','Big ideas deserve better systems. Connected business technology and digital solutions.')
    page_css_name = service_slug or slug
    page_css_exists = (Path(settings.BASE_DIR) / 'static' / 'css' / 'pages' / f'{page_css_name}.css').is_file()
    return render(request,'website/page.html',{'content_template':f'website/content/{slug if not service_slug else service_slug}.html','slug':page_key,'service_slug':service_slug,'service':service,'title':title,'description':description,'form':form,'page_css_exists':page_css_exists,'service_number':SERVICE_ORDER.index(service_slug)+1 if service_slug in SERVICE_ORDER else None})

def page_router(request, unused_path=None):
    path=request.path.rstrip('/') or '/'
    request._page_meta=json.loads((Path(settings.BASE_DIR)/'website'/'page-meta.json').read_text())
    request._services=json.loads((Path(settings.BASE_DIR)/'website'/'services.json').read_text())
    if path.startswith('/solutions/'):
        service_slug=path[len('/solutions/'):]
        if service_slug not in request._services: raise Http404('Service not found')
        return _page(request,'service',service_slug)
    slug=CONTENT_MAP.get(path)
    if not slug: raise Http404('Page not found')
    return _page(request,slug)

def consultation(request):
    form=InquiryForm(request.POST or None, initial={'service':request.GET.get('service',''),'contact_method':'WhatsApp'})
    if request.method=='POST':
        if form.is_valid():
            inquiry=form.save()
            _notify_inquiry(inquiry)
            messages.success(request,'Thank you. Your enquiry has been received. We will follow up using your preferred contact method.')
            return redirect('consultation-success')
        messages.error(request,'Please review the form and correct the highlighted fields.')
    return render(request,'website/consultation.html',{'form':form,'title':'Start a Project | 11HOPES','description':'Tell 11HOPES what you want to solve, improve or build.'})

def contact(request):
    form=InquiryForm(request.POST or None, initial={'service':request.GET.get('service',''),'contact_method':'WhatsApp'})
    if request.method=='POST':
        if form.is_valid():
            inquiry=form.save(); _notify_inquiry(inquiry)
            messages.success(request,'Thank you. Your enquiry has been received.')
            return redirect('contact-success')
        messages.error(request,'Please review the form and correct the highlighted fields.')
    return _page(request,'contact',form=form)

def _notify_inquiry(inquiry):
    try:
        send_mail(f'New 11HOPES website inquiry — {inquiry.get_service_display()}',
          f'Name: {inquiry.name}\\nEmail: {inquiry.email}\\nPhone: {inquiry.phone}\\nCompany: {inquiry.company}\\nService: {inquiry.get_service_display()}\\nBudget: {inquiry.budget}\\nContact: {inquiry.contact_method}\\nPreferred time: {inquiry.preferred_time}\\n\\n{inquiry.message}',
          settings.DEFAULT_FROM_EMAIL,[settings.INQUIRY_TO],fail_silently=True,reply_to=([inquiry.email] if inquiry.email else []))
    except Exception: pass

def success(request):
    return render(request,'website/success.html',{'title':'Request received | 11HOPES'})

def register(request):
    if request.user.is_authenticated: return redirect('account')
    form=RegisterForm(request.POST or None)
    if request.method=='POST' and form.is_valid():
        user=form.save(commit=False); user.email=form.cleaned_data['email']; user.first_name=form.cleaned_data['first_name']; user.save()
        token=signing.dumps({'user_id':user.pk,'email':user.email},salt='11hopes.email-verification')
        verify_url=request.build_absolute_uri(reverse('verify-email',args=[token]))
        send_mail('Verify your 11HOPES email address',f'Welcome to 11HOPES. Verify your email within 72 hours by opening this link:\\n\\n{verify_url}\\n\\nIf you did not create this account, you can ignore this email.',settings.DEFAULT_FROM_EMAIL,[user.email],fail_silently=True)
        messages.success(request,'Your account was created. Check your email for a verification link before signing in. Email delivery requires SMTP configuration.')
        return redirect('login')
    return render(request,'website/register.html',{'form':form,'title':'Create account | 11HOPES'})

class SiteLoginView(LoginView):
    template_name='website/login.html'; authentication_form=LoginForm; redirect_authenticated_user=True
    def get_success_url(self):
        target=self.get_redirect_url()
        if target and url_has_allowed_host_and_scheme(target,allowed_hosts={self.request.get_host()}): return target
        return reverse('account')

@login_required
def account(request):
    if request.method=='POST' and request.POST.get('action')=='profile-save':
        user=request.user
        user.first_name=request.POST.get('first_name','').strip()[:150]
        user.phone=request.POST.get('phone','').strip()[:40]
        user.company=request.POST.get('company','').strip()[:160]
        user.bio=request.POST.get('bio','').strip()[:2000]
        user.save(update_fields=['first_name','phone','company','bio'])
        messages.success(request,'Your profile has been updated.')
        return redirect('account')
    if request.method=='POST' and request.POST.get('action')=='developer-apply':
        skills=request.POST.get('skills','').strip(); portfolio=request.POST.get('portfolio_url','').strip()
        if len(skills)<10:
            messages.error(request,'Please describe your skills and experience in at least 10 characters.')
        elif request.user.developer_applications.filter(status=DeveloperApplication.Status.PENDING).exists():
            messages.info(request,'You already have a developer application awaiting review.')
        else:
            DeveloperApplication.objects.create(user=request.user,skills=skills[:5000],portfolio_url=portfolio[:200])
            # An application is only a request. Developer privileges are granted
            # by the admin approval workflow in core.admin.DeveloperApplicationAdmin.
            messages.success(request,'Your developer access application has been submitted for admin review. Developer tools remain locked until approval.')
        return redirect('account')
    return render(request,'website/account.html',{'title':'My account | 11HOPES','applications':request.user.developer_applications.all()})

def logout_view(request):
    if request.method=='POST': logout(request)
    return redirect('home')


def robots_txt(request):
    body=f"User-agent: *\\nAllow: /\\nDisallow: /django-admin/\\nDisallow: /account/\\nDisallow: /login\\nDisallow: /register\\nDisallow: /password-reset/\\nDisallow: /reset/\\nSitemap: {settings.APP_URL}/sitemap.xml\\n"
    return HttpResponse(body,content_type='text/plain; charset=utf-8')

def sitemap_xml(request):
    from xml.sax.saxutils import escape
    paths=['/','/about','/leadership','/mission-vision','/solutions','/products','/ventures','/brand','/contact','/consultation','/privacy','/terms','/cookie-policy','/disclaimer','/accessibility','/acceptable-use','/refund-policy','/intellectual-property','/security','/data-request']
    service_data=json.loads((Path(settings.BASE_DIR)/'website'/'services.json').read_text())
    paths += [f'/solutions/{slug}' for slug in service_data]
    body='<?xml version="1.0" encoding="UTF-8"?>\\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
    body+=''.join(f'<url><loc>{escape(settings.APP_URL+path)}</loc></url>' for path in paths)
    body+='</urlset>'
    return HttpResponse(body,content_type='application/xml; charset=utf-8')


def verify_email(request,token):
    try:
        payload=signing.loads(token,salt='11hopes.email-verification',max_age=60*60*72)
        user=get_user_model().objects.get(pk=payload['user_id'],email=payload['email'])
    except (signing.BadSignature,signing.SignatureExpired,KeyError,ValueError,get_user_model().DoesNotExist):
        messages.error(request,'This verification link is invalid or has expired. Please register again or contact support.')
        return redirect('register')
    user.email_verified=True
    user.save(update_fields=['email_verified'])
    messages.success(request,'Your email address is verified. You can now sign in.')
    return redirect('login')
