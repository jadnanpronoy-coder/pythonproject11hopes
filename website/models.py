from django.conf import settings
from django.db import models

SERVICE_CHOICES=[
 ('business-management-erp','Business Management & ERP'),('customer-experience-crm','Customer Experience & CRM'),
 ('ecommerce-logistics','E-commerce & Logistics'),('fintech-payment-solutions','Fintech & Payment Solutions'),
 ('web-app-development','Web & App Development'),('software-product-development','Software & Product Development'),
 ('digital-marketing-growth','Digital Marketing & Growth'),('marketing-automation-communication','Marketing Automation & Communication'),
 ('creative-media-production','Creative & Media Production'),('ai-data-business-intelligence','AI, Data & Business Intelligence'),
 ('it-consulting-digital-transformation','IT Consulting & Digital Transformation'),('not-sure','Not sure yet')]
class Inquiry(models.Model):
    class Status(models.TextChoices):
        NEW='new','New'
        REVIEW='under_review','Under Review'
        CONTACTED='contacted','Contacted'
        DISCUSSION='discussion','Discussion in Progress'
        QUOTE_PREP='quotation_preparation','Quotation Preparation'
        QUOTE_SENT='quotation_sent','Quotation Sent'
        APPROVED='approved','Approved'
        REJECTED='rejected','Rejected'
        CLOSED='closed','Closed'
    class ContactMethod(models.TextChoices):
        EMAIL='Email','Email'
        PHONE='Phone','Phone'
        WHATSAPP='WhatsApp','WhatsApp'
    name=models.CharField(max_length=120)
    email=models.EmailField(max_length=180)
    phone=models.CharField(max_length=40,blank=True)
    company=models.CharField(max_length=160,blank=True)
    service=models.CharField(max_length=80,choices=SERVICE_CHOICES)
    budget=models.CharField(max_length=80,blank=True)
    contact_method=models.CharField(max_length=20,choices=ContactMethod.choices,default=ContactMethod.EMAIL)
    preferred_time=models.CharField(max_length=120,blank=True)
    message=models.TextField(max_length=6000)
    privacy_consent=models.BooleanField(default=False)
    status=models.CharField(max_length=32,choices=Status.choices,default=Status.NEW)
    internal_notes=models.TextField(blank=True,max_length=10000)
    assigned_to=models.ForeignKey(settings.AUTH_USER_MODEL,on_delete=models.SET_NULL,null=True,blank=True,related_name='assigned_inquiries')
    created_at=models.DateTimeField(auto_now_add=True)
    updated_at=models.DateTimeField(auto_now=True)
    class Meta: ordering=['-created_at']
    def __str__(self): return f'{self.name} — {self.get_service_display()} ({self.created_at:%Y-%m-%d})'

class SiteSettings(models.Model):
    singleton_key=models.CharField(max_length=20,default='default',unique=True,editable=False)
    tagline=models.CharField(max_length=180,default='Big ideas deserve better systems.')
    home_headline=models.CharField(max_length=160,default='Ideas into impact.')
    home_intro=models.CharField(max_length=500,default='One connected vision for the systems, experiences and technology that move your business forward.')
    contact_email=models.EmailField(default='11hopes.bd@gmail.com')
    phone=models.CharField(max_length=40,default='+880 1935-932755')
    office_location=models.CharField(max_length=160,default='Matuail, Dhaka, Bangladesh')
    updated_at=models.DateTimeField(auto_now=True)
    def save(self,*args,**kwargs): self.pk=self.pk or 1; self.singleton_key='default'; super().save(*args,**kwargs)
    @classmethod
    def load(cls): return cls.objects.first() or cls()
    def __str__(self): return '11HOPES site settings'
