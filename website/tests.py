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
    def test_unknown_page_is_404(self):
        self.assertEqual(self.client.get('/not-a-real-page').status_code,404)

class InquiryTests(TestCase):
    def test_valid_consultation_creates_inquiry(self):
        response=self.client.post('/consultation/',{
            'name':'Test User','email':'','phone':'+8801000000000','company':'Test Co',
            'service':'web-app-development','budget':'BDT 50,000 – 100,000',
            'message':'We need a new corporate website.','consent':'on','website':''})
        self.assertRedirects(response,'/consultation/success/')
        self.assertEqual(Inquiry.objects.count(),1)
        self.assertTrue(Inquiry.objects.first().privacy_consent)
        self.assertEqual(Inquiry.objects.first().message,'We need a new corporate website.')
    def test_quick_enquiry_without_message_gets_a_safe_summary(self):
        self.client.post('/consultation/',{'name':'Test User','email':'','phone':'+8801000000000','service':'web-app-development','consent':'on','website':''})
        self.assertEqual(Inquiry.objects.count(),1)
        self.assertIn('11HOPES quick contact form',Inquiry.objects.first().message)
    def test_inquiry_requires_phone_but_not_email(self):
        response=self.client.post('/consultation/',{'name':'Test User','email':'','service':'web-app-development','consent':'on','website':''})
        self.assertEqual(response.status_code,200)
        self.assertEqual(Inquiry.objects.count(),0)

class AccountTests(TestCase):
    def test_registration_and_login_views_exist(self):
        self.assertEqual(self.client.get('/register').status_code,200)
        self.assertEqual(self.client.get('/login').status_code,200)
    def test_account_requires_login(self):
        response=self.client.get('/account/')
        self.assertEqual(response.status_code,302)
