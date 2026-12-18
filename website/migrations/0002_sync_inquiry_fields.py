from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [("website", "0001_initial")]

    operations = [
        migrations.AlterField(
            model_name="inquiry",
            name="email",
            field=models.EmailField(blank=True, max_length=180),
        ),
        migrations.AlterField(
            model_name="inquiry",
            name="phone",
            field=models.CharField(max_length=40),
        ),
        migrations.AlterField(
            model_name="inquiry",
            name="service",
            field=models.CharField(
                choices=[
                    ("business-management-erp", "Business Management & ERP"),
                    ("customer-experience-crm", "Customer Experience & CRM"),
                    ("ecommerce-logistics", "E-commerce & Logistics"),
                    ("fintech-payment-solutions", "Fintech & Payment Solutions"),
                    ("web-app-development", "Web & App Development"),
                    ("software-product-development", "Software & Product Development"),
                    ("digital-marketing-growth", "Digital Marketing & Growth"),
                    ("marketing-automation-communication", "Marketing Automation & Communication"),
                    ("creative-media-production", "Creative & Media Production"),
                    ("ai-data-business-intelligence", "AI, Data & Business Intelligence"),
                    ("it-consulting-digital-transformation", "IT Consulting & Digital Transformation"),
                ],
                max_length=80,
            ),
        ),
    ]
