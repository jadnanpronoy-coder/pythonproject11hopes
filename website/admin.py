from django.contrib import admin
from .models import Inquiry, SiteSettings
@admin.register(Inquiry)
class InquiryAdmin(admin.ModelAdmin):
    list_display=('name','email','company','service','status','contact_method','assigned_to','created_at')
    list_filter=('status','service','contact_method','created_at')
    search_fields=('name','email','company','phone','message')
    readonly_fields=('created_at','updated_at')
    list_editable=('status','assigned_to')
    date_hierarchy='created_at'
    fieldsets=((None,{'fields':('name','email','phone','company','service','budget','contact_method','preferred_time','message','privacy_consent')}),('Workflow',{'fields':('status','assigned_to','internal_notes')}),('Timestamps',{'fields':('created_at','updated_at')}))
@admin.register(SiteSettings)
class SiteSettingsAdmin(admin.ModelAdmin):
    list_display=('tagline','contact_email','phone','updated_at')
    def has_add_permission(self,request): return not SiteSettings.objects.exists()
