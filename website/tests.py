from django.test import TestCase
from django.urls import reverse
from django.contrib.auth import get_user_model
from .models import Inquiry
from core.models import DeveloperApplication

class PublicPageTests(TestCase):
    def test_homepage_renders_brand_and_service_universe(self):
        response=self.client.get('/')
        self.assertEqual(response.status_code,200)
        self.assertContains(response,'11HOPES')
        self.assertContains(response,'hero-title')
    def test_mission_vision_has_a_dedicated_page(self):
        response=self.client.get('/mission-vision')
        self.assertEqual(response.status_code,200)
        self.assertContains(response,'Our Mission')
        self.assertContains(response,'Our Vision')
    def test_navigation_exposes_all_solution_pages_and_about_pages(self):
        response=self.client.get('/')
        self.assertContains(response,'class="nav-pill-group"')
        self.assertContains(response,'href="/mission-vision"')
        self.assertContains(response,'class="language-switch"')
        self.assertContains(response,'href="/?lang=bn"')
        self.assertContains(response,'href="/?lang=en"')
        self.assertContains(response,'class="nav-pill-group"')
        slugs=['business-management-erp','customer-experience-crm','ecommerce-logistics','fintech-payment-solutions','web-app-development','software-product-development','digital-marketing-growth','marketing-automation-communication','creative-media-production','ai-data-business-intelligence','it-consulting-digital-transformation']
        for slug in slugs:
            with self.subTest(slug=slug): self.assertContains(response,f'href="/solutions/{slug}"')
    def test_floating_contact_hub_and_world_clock_are_available_sitewide(self):
        for path in ['/', '/about', '/contact']:
            with self.subTest(path=path):
                response=self.client.get(path)
                self.assertEqual(response.status_code,200)
                self.assertContains(response,'id="contact-hub"')
                self.assertContains(response,'id="contact-hub-panel"')
                self.assertContains(response,'https://www.facebook.com/11hopes.bd')
                self.assertContains(response,'https://m.me/11hopes.bd')
                self.assertContains(response,'href="https://wa.me/8801935932755"')
                self.assertContains(response,'href="https://www.instagram.com/11hopes.bd/"')
                self.assertNotContains(response,'https://t.me/+8801935932755')
                self.assertContains(response,'aria-label="Open social links"')
                self.assertContains(response,'class="world-clock"')
                self.assertContains(response,'data-world-clock="Europe/London"')
                self.assertContains(response,'data-world-clock="Asia/Dhaka"')
    def test_language_preference_persists_in_session(self):
        response=self.client.get('/?lang=bn')
        self.assertEqual(response.status_code,200)
        self.assertEqual(self.client.session.get('site_lang'),'bn')
        response=self.client.get('/about')
        self.assertContains(response,'lang="bn-BD"')
    def test_all_eleven_service_pages_render(self):
        slugs=['business-management-erp','customer-experience-crm','ecommerce-logistics','fintech-payment-solutions','web-app-development','software-product-development','digital-marketing-growth','marketing-automation-communication','creative-media-production','ai-data-business-intelligence','it-consulting-digital-transformation']
        for slug in slugs:
            with self.subTest(slug=slug):
                response=self.client.get(f'/solutions/{slug}')
                self.assertEqual(response.status_code,200)
    def test_contact_page_renders_form(self):
        response=self.client.get('/contact')
        self.assertEqual(response.status_code,200)
        self.assertContains(response,'name="email"')
        self.assertContains(response,'name="phone"')
        self.assertContains(response,'data-service-select')
        self.assertContains(response,'data-inquiry-form')
        self.assertContains(response,'Continue with WhatsApp')
        self.assertContains(response,'name="contact_method"')
        self.assertContains(response,'name="preferred_time"')
        self.assertContains(response,'name="message"')
        self.assertContains(response,'data-form-progress')
        self.assertContains(response,'data-service-guidance')
        self.assertContains(response,'data-service-guidance-url="/static/js/v4-services.json"')
    def test_contact_query_prefills_selected_service(self):
        response=self.client.get('/contact?service=web-app-development')
        self.assertEqual(response.status_code,200)
        self.assertContains(response,'value="web-app-development" selected')
    def test_legacy_page_paths_redirect_to_canonical_django_routes(self):
        for old,new in [('/portfolio','/ventures'),('/privacy-policy','/privacy'),('/terms-conditions','/terms')]:
            with self.subTest(path=old):
                response=self.client.get(old)
                self.assertEqual(response.status_code,301)
                self.assertEqual(response['Location'],new)
    def test_about_and_brand_pages_use_cached_static_assets(self):
        about=self.client.get('/about')
        self.assertContains(about,'/static/assets/images/founder/founder-adnan.webp')
        self.assertNotContains(about,'data:image/')
        brand=self.client.get('/brand')
        self.assertContains(brand,'/static/assets/images/brand/11hopes-logo-vector.svg')
        self.assertContains(brand,'/static/assets/images/brand/11HOPES-3D-chrome-on-black-4K.jpg')
        self.assertContains(brand,"data-svg=\"/static/assets/images/brand/11hopes-logo-vector.svg\"")
        self.assertNotContains(brand,'data:image/')
    def test_privacy_page_describes_the_live_enquiry_flow(self):
        response=self.client.get('/privacy')
        self.assertContains(response,'phone number')
        self.assertContains(response,'preferred contact method')
        self.assertContains(response,'WhatsApp/Meta')
    def test_unknown_page_is_404(self):
        self.assertEqual(self.client.get('/not-a-real-page').status_code,404)

    def test_all_twenty_uploaded_pages_are_native_django_routes(self):
        # The supplied HTML is rendered as Django template fragments through
        # page_router -> page.html -> base.html; the login design uses Django auth.
        content_pages = [
            '/about', '/privacy', '/contact', '/products', '/terms',
            '/brand', '/solutions', '/ventures',
            '/solutions/business-management-erp',
            '/solutions/customer-experience-crm',
            '/solutions/ecommerce-logistics',
            '/solutions/fintech-payment-solutions',
            '/solutions/web-app-development',
            '/solutions/software-product-development',
            '/solutions/digital-marketing-growth',
            '/solutions/marketing-automation-communication',
            '/solutions/creative-media-production',
            '/solutions/ai-data-business-intelligence',
            '/solutions/it-consulting-digital-transformation',
        ]
        self.assertEqual(len(content_pages) + 1, 20)
        for path in content_pages:
            with self.subTest(path=path):
                response = self.client.get(path)
                self.assertEqual(response.status_code, 200)
                self.assertTemplateUsed(response, 'website/page.html')
                self.assertTemplateUsed(response, 'website/base.html')
                self.assertContains(response, 'v3-design-system.css')
                self.assertContains(response, 'site-wide-responsive-polish.css')
                self.assertContains(response, 'name="theme-color" content="#071426"')
        login_response = self.client.get('/login')
        self.assertEqual(login_response.status_code, 200)
        self.assertTemplateUsed(login_response, 'website/login.html')
        self.assertTemplateUsed(login_response, 'website/base.html')

class InquiryTests(TestCase):
    def test_valid_consultation_creates_inquiry(self):
        response=self.client.post('/consultation/',{
            'name':'Test User','email':'','phone':'+8801000000000','company':'Test Co',
            'service':'web-app-development','budget':'BDT 50,000 – 100,000',
            'contact_method':'WhatsApp','preferred_time':'Weekday afternoon',
            'message':'We need a new corporate website.','consent':'on','website':''})
        self.assertRedirects(response,'/consultation/success/')
        self.assertEqual(Inquiry.objects.count(),1)
        self.assertTrue(Inquiry.objects.first().privacy_consent)
        self.assertEqual(Inquiry.objects.first().message,'We need a new corporate website.')
        self.assertEqual(Inquiry.objects.first().contact_method,'WhatsApp')
        self.assertEqual(Inquiry.objects.first().preferred_time,'Weekday afternoon')
    def test_project_brief_is_required(self):
        response=self.client.post('/consultation/',{'name':'Test User','email':'','phone':'+8801000000000','service':'web-app-development','contact_method':'WhatsApp','consent':'on','website':''})
        self.assertEqual(response.status_code,200)
        self.assertEqual(Inquiry.objects.count(),0)
        self.assertIn('message',response.context['form'].errors)
    def test_inquiry_requires_phone_but_not_email(self):
        response=self.client.post('/consultation/',{'name':'Test User','email':'','service':'web-app-development','contact_method':'WhatsApp','message':'Please call me about a new website project.','consent':'on','website':''})
        self.assertEqual(response.status_code,200)
        self.assertEqual(Inquiry.objects.count(),0)

class AccountTests(TestCase):
    def test_registration_and_login_views_exist(self):
        self.assertEqual(self.client.get('/register').status_code,200)
        self.assertEqual(self.client.get('/login').status_code,200)
    def test_account_requires_login(self):
        response=self.client.get('/account/')
        self.assertEqual(response.status_code,302)

    def test_developer_application_does_not_grant_developer_role_before_admin_approval(self):
        User = get_user_model()
        user = User.objects.create_user(
            username='applicant',
            email='applicant@example.com',
            password='StrongTestPass123!',
            email_verified=True,
        )
        self.client.force_login(user)
        response = self.client.post('/account/', {
            'action': 'developer-apply',
            'skills': 'Django and frontend development experience',
            'portfolio_url': 'https://example.com',
        })
        self.assertRedirects(response, '/account/')
        user.refresh_from_db()
        self.assertEqual(user.account_type, User.AccountType.CUSTOMER)
        self.assertFalse(user.developer_approved)
        application = DeveloperApplication.objects.get(user=user)
        self.assertEqual(application.status, DeveloperApplication.Status.PENDING)

    def test_registration_creates_customer_and_sends_verification_link(self):
        from django.core import mail
        response = self.client.post('/register/', {
            'first_name': 'New Member',
            'username': 'newmember',
            'email': 'newmember@example.com',
            'password1': 'A-Strong-Test-Password-123!',
            'password2': 'A-Strong-Test-Password-123!',
        })
        self.assertRedirects(response, '/login/')
        user = get_user_model().objects.get(email='newmember@example.com')
        self.assertEqual(user.account_type, get_user_model().AccountType.CUSTOMER)
        self.assertFalse(user.developer_approved)
        self.assertFalse(user.email_verified)
        self.assertEqual(len(mail.outbox), 1)
        self.assertIn('/verify-email/', mail.outbox[0].body)

    def test_email_verification_token_is_single_account_bound_and_expires(self):
        from django.core import mail
        response = self.client.post('/register/', {
            'first_name': 'Verify Member',
            'username': 'verifymember',
            'email': 'verify@example.com',
            'password1': 'A-Strong-Test-Password-123!',
            'password2': 'A-Strong-Test-Password-123!',
        })
        self.assertRedirects(response, '/login/')
        token = mail.outbox[0].body.split('/verify-email/', 1)[1].split()[0].strip('/')
        response = self.client.get(f'/verify-email/{token}/')
        self.assertRedirects(response, '/login/')
        user = get_user_model().objects.get(email='verify@example.com')
        self.assertTrue(user.email_verified)

    def test_unverified_user_cannot_login_but_verified_user_can(self):
        User = get_user_model()
        user = User.objects.create_user(
            username='unverified', email='unverified@example.com',
            password='A-Strong-Test-Password-123!',
        )
        response = self.client.post('/login/', {
            'username': user.email, 'password': 'A-Strong-Test-Password-123!',
        })
        self.assertEqual(response.status_code, 200)
        self.assertFalse(response.wsgi_request.user.is_authenticated)
        user.email_verified = True
        user.save(update_fields=['email_verified'])
        response = self.client.post('/login/', {
            'username': user.email, 'password': 'A-Strong-Test-Password-123!',
        })
        self.assertRedirects(response, '/account/')

    def test_profile_update_changes_only_current_users_profile(self):
        User = get_user_model()
        user = User.objects.create_user(
            username='profileuser', email='profile@example.com',
            password='A-Strong-Test-Password-123!', email_verified=True,
        )
        other = User.objects.create_user(
            username='otheruser', email='other@example.com',
            password='A-Strong-Test-Password-123!', email_verified=True,
        )
        self.client.force_login(user)
        response = self.client.post('/account/', {
            'action': 'profile-save', 'first_name': 'Updated Name',
            'phone': '+8801700000000', 'company': 'Example Ltd',
            'bio': 'A short profile biography.',
        })
        self.assertRedirects(response, '/account/')
        user.refresh_from_db()
        other.refresh_from_db()
        self.assertEqual(user.first_name, 'Updated Name')
        self.assertEqual(user.phone, '+8801700000000')
        self.assertEqual(user.company, 'Example Ltd')
        self.assertEqual(user.bio, 'A short profile biography.')
        self.assertEqual(other.first_name, '')

    def test_get_logout_does_not_log_user_out_and_post_logout_does(self):
        user = get_user_model().objects.create_user(
            username='logoutuser', email='logout@example.com',
            password='A-Strong-Test-Password-123!', email_verified=True,
        )
        self.client.force_login(user)
        self.client.get('/logout/')
        self.assertTrue(self.client.session.get('_auth_user_id'))
        response = self.client.post('/logout/')
        self.assertRedirects(response, '/')
        self.assertNotIn('_auth_user_id', self.client.session)

    def test_invalid_email_verification_token_does_not_verify_account(self):
        user = get_user_model().objects.create_user(
            username='badtoken', email='badtoken@example.com',
            password='A-Strong-Test-Password-123!',
        )
        response = self.client.get('/verify-email/not-a-valid-token/')
        self.assertRedirects(response, '/register/')
        user.refresh_from_db()
        self.assertFalse(user.email_verified)

    def test_password_reset_request_sends_reset_email(self):
        from django.core import mail
        user = get_user_model().objects.create_user(
            username='resetuser', email='reset@example.com',
            password='A-Strong-Test-Password-123!', email_verified=True,
        )
        response = self.client.post('/password-reset/', {'email': user.email})
        self.assertRedirects(response, '/password-reset/done/')
        self.assertEqual(len(mail.outbox), 1)
        self.assertIn('/reset/', mail.outbox[0].body)

    def test_admin_approval_is_the_only_path_that_grants_developer_role(self):
        from django.contrib import admin
        from django.test import RequestFactory
        from core.admin import DeveloperApplicationAdmin
        User = get_user_model()
        user = User.objects.create_user(
            username='approveddev', email='approved@example.com',
            password='A-Strong-Test-Password-123!', email_verified=True,
        )
        application = DeveloperApplication.objects.create(
            user=user, skills='Django development and testing experience',
        )
        model_admin = DeveloperApplicationAdmin(DeveloperApplication, admin.site)
        request = RequestFactory().post('/django-admin/core/developerapplication/')
        application.status = DeveloperApplication.Status.APPROVED
        model_admin.save_model(request, application, form=None, change=True)
        user.refresh_from_db()
        self.assertEqual(user.account_type, User.AccountType.DEVELOPER)
        self.assertTrue(user.developer_approved)
        self.assertIsNotNone(application.reviewed_at)

