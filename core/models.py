from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    class AccountType(models.TextChoices):
        CUSTOMER='customer','Customer'
        DEVELOPER='developer','Developer'
        STAFF='staff','Staff'
    email=models.EmailField(unique=True)
    account_type=models.CharField(max_length=20,choices=AccountType.choices,default=AccountType.CUSTOMER)
    phone=models.CharField(max_length=40,blank=True)
    company=models.CharField(max_length=160,blank=True)
    bio=models.TextField(blank=True,max_length=2000)
    email_verified=models.BooleanField(default=False)
    developer_approved=models.BooleanField(default=False)
    USERNAME_FIELD='email'
    REQUIRED_FIELDS=['username']
    def __str__(self): return self.email

class DeveloperApplication(models.Model):
    class Status(models.TextChoices):
        PENDING='pending','Pending review'
        APPROVED='approved','Approved'
        REJECTED='rejected','Rejected'
    user=models.ForeignKey('core.User',on_delete=models.CASCADE,related_name='developer_applications')
    portfolio_url=models.URLField(blank=True)
    skills=models.TextField(max_length=5000)
    status=models.CharField(max_length=20,choices=Status.choices,default=Status.PENDING)
    reviewer_notes=models.TextField(blank=True,max_length=4000)
    created_at=models.DateTimeField(auto_now_add=True)
    reviewed_at=models.DateTimeField(null=True,blank=True)
    class Meta: ordering=['-created_at']
    def __str__(self): return f'{self.user.email} — {self.status}'
