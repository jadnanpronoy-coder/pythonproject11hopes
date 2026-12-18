from django import forms
from django.contrib.auth import get_user_model
from django.contrib.auth.forms import UserCreationForm, AuthenticationForm
from django.core.exceptions import ValidationError
from .models import Inquiry, SERVICE_CHOICES
User=get_user_model()
BUDGET_CHOICES=[('', 'Choose a budget range'),('Under BDT 25,000','Under BDT 25,000'),('BDT 25,000 – 50,000','BDT 25,000 – 50,000'),('BDT 50,000 – 100,000','BDT 50,000 – 100,000'),('BDT 100,000 – 250,000','BDT 100,000 – 250,000'),('BDT 250,000+','BDT 250,000+'),('Not sure yet / Discuss','Not sure yet / Discuss')]
class InquiryForm(forms.ModelForm):
    email=forms.EmailField(required=False, widget=forms.EmailInput(attrs={'autocomplete':'email'}))
    phone=forms.CharField(required=True, widget=forms.TextInput(attrs={'autocomplete':'tel','inputmode':'tel','maxlength':'40','placeholder':'+880 1XXXXXXXXX'}))
    budget=forms.ChoiceField(required=False,choices=BUDGET_CHOICES)
    website=forms.CharField(required=False,widget=forms.TextInput(attrs={'tabindex':'-1','autocomplete':'off','aria-hidden':'true'}))
    message=forms.CharField(required=False,widget=forms.HiddenInput())
    consent=forms.BooleanField(required=True,label='I agree that 11HOPES may use these details to respond to my request.')
    class Meta:
        model=Inquiry
        fields=['name','email','phone','company','service','budget','message']
        widgets={'name':forms.TextInput(attrs={'autocomplete':'name','maxlength':'120'}),'email':forms.EmailInput(attrs={'autocomplete':'email'}),'phone':forms.TextInput(attrs={'autocomplete':'tel'}),'company':forms.TextInput(attrs={'autocomplete':'organization','placeholder':'Company or organisation (optional)'}),'service':forms.Select(attrs={'data-service-select':True,'required':True}),'contact_method':forms.Select(attrs={'class':'inquiry-select'}),'preferred_time':forms.TextInput(attrs={'placeholder':'e.g. Weekday afternoon','autocomplete':'off'}),'message':forms.Textarea(attrs={'rows':5,'minlength':15,'maxlength':6000,'placeholder':'Tell us about your goals, current challenges, expected outcome and any important timeline…','data-project-message':True})}
    def clean_website(self):
        value=self.cleaned_data.get('website','')
        if value: raise forms.ValidationError('Invalid form submission.')
        return value
    def clean_message(self):
        value=(self.cleaned_data.get('message') or '').strip()
        return value or 'Website enquiry submitted through the 11HOPES quick contact form.'
    def clean(self):
        data=super().clean()
        if data.get('consent'): data['privacy_consent']=True
        return data
    def save(self,commit=True):
        obj=super().save(commit=False); obj.privacy_consent=bool(self.cleaned_data.get('consent'))
        if commit: obj.save()
        return obj
class RegisterForm(UserCreationForm):
    email=forms.EmailField(required=True)
    first_name=forms.CharField(max_length=150,required=True,label='Full name')
    class Meta:
        model=User
        fields=('first_name','username','email','password1','password2')
    def clean_email(self):
        email=self.cleaned_data['email'].lower()
        if User.objects.filter(email__iexact=email).exists(): raise forms.ValidationError('An account with this email already exists.')
        return email
class LoginForm(AuthenticationForm):
    username=forms.EmailField(label='Email address',widget=forms.EmailInput(attrs={'autocomplete':'email'}))
    password=forms.CharField(widget=forms.PasswordInput(attrs={'autocomplete':'current-password'}))
    def confirm_login_allowed(self,user):
        super().confirm_login_allowed(user)
        if not user.email_verified:
            raise ValidationError('Please verify your email address before signing in.',code='email_not_verified')
