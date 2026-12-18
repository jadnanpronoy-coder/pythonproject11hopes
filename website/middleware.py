class LanguageSessionMiddleware:
    """Preserve the legacy EN/BN language switch while Django i18n is expanded."""
    def __init__(self,get_response): self.get_response=get_response
    def __call__(self,request):
        lang=request.GET.get('lang')
        if lang in {'en','bn'}:
            request.session['site_lang']=lang
        request.site_lang=request.session.get('site_lang','en')
        response=self.get_response(request)
        return response
