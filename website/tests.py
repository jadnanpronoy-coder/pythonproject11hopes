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
    def test_unknown_page_is_404(self):
        self.assertEqual(self.client.get('/not-a-real-page').status_code,404)

class InquiryTests(TestCase):
    def test_valid_consultation_creates_inquiry(self):
        response=self.client.post('/consultation/',{
            'name':'Test User','email':'test@example.com','phone':'+8801000000000','company':'Test Co',
            'service':'web-app-development','budget':'Other / To discuss','contact_method':'Email',
            'preferred_time':'Weekday afternoon','message':'We need a new corporate website.',
            'consent':'on','website':''})
        self.assertRedirects(response,'/consultation/success/')
        self.assertEqual(Inquiry.objects.count(),1)
        self.assertTrue(Inquiry.objects.first().privacy_consent)
    def test_inquiry_rejects_short_message(self):
        response=self.client.post('/consultation/',{'name':'Test User','email':'test@example.com','service':'web-app-development','message':'short','consent':'on','website':''})
        self.assertEqual(response.status_code,200)
        self.assertEqual(Inquiry.objects.count(),0)

class AccountTests(TestCase):
    def test_registration_and_login_views_exist(self):
        self.assertEqual(self.client.get('/register').status_code,200)
        self.assertEqual(self.client.get('/login').status_code,200)
    def test_account_requires_login(self):
        response=self.client.get('/account/')
        self.assertEqual(response.status_code,302)
