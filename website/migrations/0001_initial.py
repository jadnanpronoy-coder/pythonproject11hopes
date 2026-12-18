from django.conf import settings
from django.db import migrations, models
import django.db.models.deletion

class Migration(migrations.Migration):
    initial=True
    dependencies=[migrations.swappable_dependency(settings.AUTH_USER_MODEL)]
    operations=[
        migrations.CreateModel(name='Inquiry',fields=[
            ('id',models.BigAutoField(auto_created=True,primary_key=True,serialize=False,verbose_name='ID')),
            ('name',models.CharField(max_length=120)),('email',models.EmailField(max_length=180)),('phone',models.CharField(blank=True,max_length=40)),('company',models.CharField(blank=True,max_length=160)),
            ('service',models.CharField(choices=[('business-management-erp','Business Management & ERP'),('customer-experience-crm','Customer Experience & CRM'),('ecommerce-logistics','E-commerce & Logistics'),('fintech-payment-solutions','Fintech & Payment Solutions'),('web-app-development','Web & App Development'),('software-product-development','Software & Product Development'),('digital-marketing-growth','Digital Marketing & Growth'),('marketing-automation-communication','Marketing Automation & Communication'),('creative-media-production','Creative & Media Production'),('ai-data-business-intelligence','AI, Data & Business Intelligence'),('it-consulting-digital-transformation','IT Consulting & Digital Transformation'),('not-sure','Not sure yet')],max_length=80)),
            ('budget',models.CharField(blank=True,max_length=80)),('contact_method',models.CharField(choices=[('Email','Email'),('Phone','Phone'),('WhatsApp','WhatsApp')],default='Email',max_length=20)),('preferred_time',models.CharField(blank=True,max_length=120)),('message',models.TextField(max_length=6000)),('privacy_consent',models.BooleanField(default=False)),
            ('status',models.CharField(choices=[('new','New'),('under_review','Under Review'),('contacted','Contacted'),('discussion','Discussion in Progress'),('quotation_preparation','Quotation Preparation'),('quotation_sent','Quotation Sent'),('approved','Approved'),('rejected','Rejected'),('closed','Closed')],default='new',max_length=32)),('internal_notes',models.TextField(blank=True,max_length=10000)),('created_at',models.DateTimeField(auto_now_add=True)),('updated_at',models.DateTimeField(auto_now=True)),
            ('assigned_to',models.ForeignKey(blank=True,null=True,on_delete=django.db.models.deletion.SET_NULL,related_name='assigned_inquiries',to=settings.AUTH_USER_MODEL)),
        ],options={'ordering':['-created_at']}),
        migrations.CreateModel(name='SiteSettings',fields=[('id',models.BigAutoField(auto_created=True,primary_key=True,serialize=False,verbose_name='ID')),('singleton_key',models.CharField(default='default',editable=False,max_length=20,unique=True)),('tagline',models.CharField(default='Big ideas deserve better systems.',max_length=180)),('home_headline',models.CharField(default='Ideas into impact.',max_length=160)),('home_intro',models.CharField(default='One connected vision for the systems, experiences and technology that move your business forward.',max_length=500)),('contact_email',models.EmailField(default='11hopes.bd@gmail.com',max_length=254)),('phone',models.CharField(default='+880 1935-932755',max_length=40)),('office_location',models.CharField(default='Matuail, Dhaka, Bangladesh',max_length=160)),('updated_at',models.DateTimeField(auto_now=True))],),
    ]
