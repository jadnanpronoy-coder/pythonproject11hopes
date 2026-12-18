import json
from pathlib import Path
from django.conf import settings
from .models import SiteSettings

def site_context(request):
    try: site=SiteSettings.load()
    except Exception: site=SiteSettings()
    service_path=Path(settings.BASE_DIR)/'website'/'services.json'
    meta_path=Path(settings.BASE_DIR)/'website'/'page-meta.json'
    try: services=json.loads(service_path.read_text())
    except Exception: services={}
    try: page_meta=json.loads(meta_path.read_text())
    except Exception: page_meta={}
    return {'site_settings':site,'site_lang':getattr(request,'site_lang','en'),'services':services,'page_meta':page_meta,'app_url':settings.APP_URL,'whatsapp_number':settings.WHATSAPP_NUMBER}
