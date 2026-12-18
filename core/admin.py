from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from django.utils import timezone
from .models import User, DeveloperApplication

@admin.register(User)
class CustomUserAdmin(UserAdmin):
    model=User
    list_display=('email','username','account_type','is_staff','email_verified','developer_approved')
    list_filter=('account_type','is_staff','is_active','email_verified','developer_approved')
    fieldsets=UserAdmin.fieldsets + (('11HOPES profile',{'fields':('account_type','phone','company','bio','email_verified','developer_approved')}),)
    add_fieldsets=UserAdmin.add_fieldsets + (('Contact',{'fields':('email','account_type')}),)
    ordering=('email',)

@admin.register(DeveloperApplication)
class DeveloperApplicationAdmin(admin.ModelAdmin):
    list_display=('user','status','created_at','reviewed_at')
    list_filter=('status','created_at')
    search_fields=('user__email','user__username','skills')
    readonly_fields=('created_at','reviewed_at')

    def save_model(self,request,obj,form,change):
        if obj.status in {'approved','rejected'} and obj.reviewed_at is None:
            obj.reviewed_at=timezone.now()
        super().save_model(request,obj,form,change)
        # Developer privileges are granted only after explicit admin approval.
        obj.user.developer_approved=(obj.status=='approved')
        if obj.status=='approved':
            obj.user.account_type='developer'
        elif obj.user.account_type=='developer':
            obj.user.account_type='customer'
        obj.user.save(update_fields=['developer_approved','account_type'])
