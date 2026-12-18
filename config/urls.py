from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.views.generic import RedirectView
urlpatterns=[path('django-admin/',admin.site.urls),path('',include('website.urls'))]
if settings.DEBUG: urlpatterns += static(settings.MEDIA_URL,document_root=settings.MEDIA_ROOT)
admin.site.site_header='11HOPES Administration'
admin.site.site_title='11HOPES Admin'
admin.site.index_title='Website and inquiry management'
