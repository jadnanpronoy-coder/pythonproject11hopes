import django.contrib.auth.models
import django.contrib.auth.validators
import django.utils.timezone
from django.db import migrations, models
import django.db.models.deletion

class Migration(migrations.Migration):
    initial = True
    dependencies = [('auth','0012_alter_user_first_name_max_length')]
    operations = [
        migrations.CreateModel(name='User', fields=[
            ('id',models.BigAutoField(auto_created=True,primary_key=True,serialize=False,verbose_name='ID')),
            ('password',models.CharField(max_length=128,verbose_name='password')),
            ('last_login',models.DateTimeField(blank=True,null=True,verbose_name='last login')),
            ('is_superuser',models.BooleanField(default=False,help_text='Designates that this user has all permissions without explicitly assigning them.',verbose_name='superuser status')),
            ('username',models.CharField(error_messages={'unique':'A user with that username already exists.'},help_text='Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',max_length=150,unique=True,validators=[django.contrib.auth.validators.UnicodeUsernameValidator()],verbose_name='username')),
            ('first_name',models.CharField(blank=True,max_length=150,verbose_name='first name')),
            ('last_name',models.CharField(blank=True,max_length=150,verbose_name='last name')),
            ('email',models.EmailField(max_length=254,unique=True)),
            ('is_staff',models.BooleanField(default=False,help_text='Designates whether the user can log into this admin site.',verbose_name='staff status')),
            ('is_active',models.BooleanField(default=True,help_text='Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',verbose_name='active')),
            ('date_joined',models.DateTimeField(default=django.utils.timezone.now,verbose_name='date joined')),
            ('account_type',models.CharField(choices=[('customer','Customer'),('developer','Developer'),('staff','Staff')],default='customer',max_length=20)),
            ('phone',models.CharField(blank=True,max_length=40)),
            ('company',models.CharField(blank=True,max_length=160)),
            ('bio',models.TextField(blank=True,max_length=2000)),
            ('email_verified',models.BooleanField(default=False)),
            ('developer_approved',models.BooleanField(default=False)),
            ('groups',models.ManyToManyField(blank=True,help_text='The groups this user belongs to. A user will get all permissions granted to each of their groups.',related_name='user_set',related_query_name='user',to='auth.group',verbose_name='groups')),
            ('user_permissions',models.ManyToManyField(blank=True,help_text='Specific permissions for this user.',related_name='user_set',related_query_name='user',to='auth.permission',verbose_name='user permissions')),
        ], options={'verbose_name':'user','verbose_name_plural':'users','abstract':False}, managers=[('objects',django.contrib.auth.models.UserManager())]),
        migrations.CreateModel(name='DeveloperApplication',fields=[
            ('id',models.BigAutoField(auto_created=True,primary_key=True,serialize=False,verbose_name='ID')),
            ('portfolio_url',models.URLField(blank=True)),('skills',models.TextField(max_length=5000)),
            ('status',models.CharField(choices=[('pending','Pending review'),('approved','Approved'),('rejected','Rejected')],default='pending',max_length=20)),
            ('reviewer_notes',models.TextField(blank=True,max_length=4000)),('created_at',models.DateTimeField(auto_now_add=True)),('reviewed_at',models.DateTimeField(blank=True,null=True)),
            ('user',models.ForeignKey(on_delete=django.db.models.deletion.CASCADE,related_name='developer_applications',to='core.user')),
        ],options={'ordering':['-created_at']}),
    ]
