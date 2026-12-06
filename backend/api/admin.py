from django.contrib import admin
from django import forms
from django.shortcuts import redirect, render
from django.urls import path
from django.db.models import Q
from .models import (
    UserProfile, Country, State, LGA, Application, ApplicationDocument,
    Service, PricingPlan, HowItWorksStep, TeamMember,
    CompanyInfo, FAQ, Testimonial, ContactSubmission,
    NewsletterSubscription, HeroSlide, Value, Payment, EmailNotification, BlogPost, ChatMessage, SiteSettings
)
from .models import ServicePrice

class ServiceForm(forms.ModelForm):
    features_text = forms.CharField(
        widget=forms.Textarea(attrs={'placeholder': 'Enter each feature on a new line'}),
        label="Features (one per line)",
        required=False,
        help_text="Enter each feature on a separate line. Will be converted to a list."
    )

    class Meta:
        model = Service
        fields = ['title', 'description', 'icon', 'detailed_content', 'features_text', 'pricing_note', 'processing_time', 'order', 'is_active']

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        if self.instance and self.instance.pk:
            # Convert features list to text for editing
            self.fields['features_text'].initial = '\n'.join(self.instance.features)

    def save(self, commit=True):
        instance = super().save(commit=False)
        # Convert features text to list
        features_text = self.cleaned_data.get('features_text', '')
        instance.features = [line.strip() for line in features_text.split('\n') if line.strip()]
        if commit:
            instance.save()
        return instance
class CompanyInfoForm(forms.ModelForm):
    # Hero fields
    hero_cta_primary_text = forms.CharField(
        max_length=50,
        required=False,
        label="Primary CTA Button Text",
        widget=forms.TextInput(attrs={'placeholder': 'Start Application'})
    )
    hero_cta_secondary_text = forms.CharField(
        max_length=50,
        required=False,
        label="Secondary CTA Button Text",
        widget=forms.TextInput(attrs={'placeholder': 'How It Works'})
    )
    hero_stats_text = forms.CharField(
        max_length=200,
        required=False,
        label="Stats/Social Proof Text",
        widget=forms.TextInput(attrs={'placeholder': '✨ Trusted by 500+ clients across Africa'})
    )
    hero_video_url = forms.URLField(
        required=False,
        label="Hero Video URL",
        widget=forms.URLInput(attrs={'placeholder': '/hero-video.mp4'})
    )
    hero_poster_url = forms.URLField(
        required=False,
        label="Video Poster Image URL",
        widget=forms.URLInput(attrs={'placeholder': '/video-poster.jpg'})
    )

    # Mission/About fields
    mission_founded_year = forms.CharField(
        max_length=4,
        required=False,
        label="Founded Year",
        widget=forms.TextInput(attrs={'placeholder': '2024'})
    )
    mission_employees = forms.CharField(
        max_length=20,
        required=False,
        label="Number of Employees",
        widget=forms.TextInput(attrs={'placeholder': '10+'})
    )
    mission_experience_years = forms.CharField(
        max_length=20,
        required=False,
        label="Years of Experience",
        widget=forms.TextInput(attrs={'placeholder': '5+'})
    )

    # Contact fields
    contact_phone = forms.CharField(
        max_length=20,
        required=False,
        label="Phone Number",
        widget=forms.TextInput(attrs={'placeholder': '+234 xxx xxx xxxx'})
    )
    contact_email = forms.EmailField(
        required=False,
        label="Contact Email",
        widget=forms.EmailInput(attrs={'placeholder': 'info@iqcorridors.com'})
    )
    contact_address = forms.CharField(
        max_length=200,
        required=False,
        label="Office Address",
        widget=forms.TextInput(attrs={'placeholder': 'Lagos, Nigeria'})
    )
    contact_working_hours = forms.CharField(
        max_length=100,
        required=False,
        label="Working Hours",
        widget=forms.TextInput(attrs={'placeholder': 'Mon-Fri: 9AM-6PM'})
    )

    # Stats fields for About page
    stats_clients = forms.IntegerField(
        required=False,
        label="Clients Count",
        widget=forms.NumberInput(attrs={'placeholder': '500'})
    )
    stats_success_rate = forms.IntegerField(
        required=False,
        label="Success Rate (%)",
        widget=forms.NumberInput(attrs={'placeholder': '99'})
    )
    stats_countries = forms.IntegerField(
        required=False,
        label="Countries Count",
        widget=forms.NumberInput(attrs={'placeholder': '50'})
    )
    stats_fourth_value = forms.CharField(
        max_length=20,
        required=False,
        label="4th Stat Value",
        widget=forms.TextInput(attrs={'placeholder': '24/7 or 10+ or 5'})
    )
    stats_fourth_label = forms.CharField(
        max_length=50,
        required=False,
        label="4th Stat Label",
        widget=forms.TextInput(attrs={'placeholder': 'Support Available or Years Experience'})
    )

    class Meta:
        model = CompanyInfo
        fields = ['info_type', 'title', 'content', 'image', 'is_active',
                  'hero_cta_primary_text', 'hero_cta_secondary_text', 'hero_stats_text',
                  'hero_video_url', 'hero_poster_url',
                  'mission_founded_year', 'mission_employees', 'mission_experience_years',
                  'contact_phone', 'contact_email', 'contact_address', 'contact_working_hours',
                  'stats_clients', 'stats_success_rate', 'stats_countries', 'stats_fourth_value', 'stats_fourth_label']

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        if self.instance and self.instance.pk:
            # Load existing JSON data into form fields
            data = self.instance.data or {}
            if self.instance.info_type == 'hero':
                self.fields['hero_cta_primary_text'].initial = data.get('cta_primary_text', '')
                self.fields['hero_cta_secondary_text'].initial = data.get('cta_secondary_text', '')
                self.fields['hero_stats_text'].initial = data.get('stats_text', '')
                self.fields['hero_video_url'].initial = data.get('video_url', '')
                self.fields['hero_poster_url'].initial = data.get('poster_url', '')
            elif self.instance.info_type == 'mission':
                self.fields['mission_founded_year'].initial = data.get('founded_year', '')
                self.fields['mission_employees'].initial = data.get('employees', '')
                self.fields['mission_experience_years'].initial = data.get('experience_years', '')
            elif self.instance.info_type == 'contact':
                self.fields['contact_phone'].initial = data.get('phone', '')
                self.fields['contact_email'].initial = data.get('email', '')
                self.fields['contact_address'].initial = data.get('address', '')
                self.fields['contact_working_hours'].initial = data.get('working_hours', '')
            elif self.instance.info_type == 'stats':
                self.fields['stats_clients'].initial = data.get('stats_clients', '')
                self.fields['stats_success_rate'].initial = data.get('stats_success_rate', '')
                self.fields['stats_countries'].initial = data.get('stats_countries', '')
                self.fields['stats_fourth_value'].initial = data.get('stats_fourth_value', '')
                self.fields['stats_fourth_label'].initial = data.get('stats_fourth_label', '')

    def save(self, commit=True):
        instance = super().save(commit=False)

        # Build JSON data from form fields based on info_type
        data = {}
        if instance.info_type == 'hero':
            data = {
                'cta_primary_text': self.cleaned_data.get('hero_cta_primary_text', ''),
                'cta_secondary_text': self.cleaned_data.get('hero_cta_secondary_text', ''),
                'stats_text': self.cleaned_data.get('hero_stats_text', ''),
                'video_url': self.cleaned_data.get('hero_video_url', ''),
                'poster_url': self.cleaned_data.get('hero_poster_url', ''),
            }
        elif instance.info_type == 'mission':
            data = {
                'founded_year': self.cleaned_data.get('mission_founded_year', ''),
                'employees': self.cleaned_data.get('mission_employees', ''),
                'experience_years': self.cleaned_data.get('mission_experience_years', ''),
            }
        elif instance.info_type == 'contact':
            data = {
                'phone': self.cleaned_data.get('contact_phone', ''),
                'email': self.cleaned_data.get('contact_email', ''),
                'address': self.cleaned_data.get('contact_address', ''),
                'working_hours': self.cleaned_data.get('contact_working_hours', ''),
            }
        elif instance.info_type == 'stats':
            data = {
                'stats_clients': self.cleaned_data.get('stats_clients', ''),
                'stats_success_rate': self.cleaned_data.get('stats_success_rate', ''),
                'stats_countries': self.cleaned_data.get('stats_countries', ''),
                'stats_fourth_value': self.cleaned_data.get('stats_fourth_value', ''),
                'stats_fourth_label': self.cleaned_data.get('stats_fourth_label', ''),
            }

        instance.data = data
        if commit:
            instance.save()
        return instance

# Register your models here.
@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ('user', 'phone', 'country', 'state', 'lga')
    search_fields = ('user__username', 'user__email', 'phone')
    actions = ['delete_selected']

@admin.register(Country)
class CountryAdmin(admin.ModelAdmin):
    list_display = ('name', 'order', 'is_active')
    list_filter = ('is_active',)
    search_fields = ('name',)
    fields = ('name', 'flag', 'order', 'is_active')
    actions = ['delete_selected']

@admin.register(State)
class StateAdmin(admin.ModelAdmin):
    list_display = ('name', 'country')
    list_filter = ('country',)
    search_fields = ('name',)
    actions = ['delete_selected']

@admin.register(LGA)
class LGAAdmin(admin.ModelAdmin):
    list_display = ('name', 'state')
    list_filter = ('state__country', 'state')

@admin.register(ApplicationDocument)
class ApplicationDocumentAdmin(admin.ModelAdmin):
    list_display = ('application', 'document_type', 'verified', 'uploaded_at')
    list_filter = ('document_type', 'verified', 'uploaded_at')
    search_fields = ('application__user__username', 'notes')
    readonly_fields = ('uploaded_at',)
    actions = ['delete_selected']

class ApplicationDocumentInline(admin.TabularInline):
    model = ApplicationDocument
    extra = 1
    readonly_fields = ('uploaded_at',)

@admin.register(Application)
class ApplicationAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'application_type', 'status', 'payment_status', 'amount', 'submitted_at')
    list_filter = ('status', 'payment_status', 'submitted_at')
    search_fields = ('user__username', 'user__email', 'application_type', 'payment_reference')
    readonly_fields = ('submitted_at', 'updated_at', 'paid_at')
    actions = ['delete_selected']

    inlines = [ApplicationDocumentInline]

@admin.register(EmailNotification)
class EmailNotificationAdmin(admin.ModelAdmin):
    list_display = ('user', 'notification_type', 'recipient_email', 'sent_at', 'is_sent')
    list_filter = ('notification_type', 'is_sent', 'sent_at')
    search_fields = ('user__username', 'subject', 'recipient_email')
    readonly_fields = ('sent_at',)
    date_hierarchy = 'sent_at'

@admin.register(BlogPost)
class BlogPostAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'is_published', 'is_featured', 'published_at', 'author')
    list_filter = ('category', 'is_published', 'is_featured', 'created_at')
    search_fields = ('title', 'content', 'excerpt')
    prepopulated_fields = {'slug': ('title',)}
    date_hierarchy = 'published_at'

@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'amount', 'currency', 'status', 'payment_method', 'created_at')
    list_filter = ('status', 'payment_method', 'created_at')
    search_fields = ('user__username', 'stripe_payment_intent_id', 'description')
    readonly_fields = ('created_at', 'updated_at', 'paid_at')

@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ('title', 'slug', 'is_active', 'order')
    list_filter = ('is_active',)
    search_fields = ('title', 'slug')
    prepopulated_fields = {'slug': ('title',)}
    ordering = ('order', 'title')
    actions = ['delete_selected']


class ServicePriceInline(admin.TabularInline):
    model = ServicePrice
    extra = 1
    fields = ('country', 'price', 'currency', 'is_active')

# Attach inline to ServiceAdmin
ServiceAdmin.inlines = [ServicePriceInline]

@admin.register(PricingPlan)
class PricingPlanAdmin(admin.ModelAdmin):
    list_display = ('name', 'plan_type', 'price', 'billing_period', 'is_popular', 'is_active', 'order')
    list_filter = ('plan_type', 'billing_period', 'is_popular', 'is_active')
    search_fields = ('name', 'plan_type')
    ordering = ('order', 'price')
    actions = ['delete_selected']

@admin.register(HowItWorksStep)
class HowItWorksStepAdmin(admin.ModelAdmin):
    list_display = ('step_number', 'title', 'is_active')
    list_filter = ('is_active',)
    search_fields = ('title', 'description')
    ordering = ('step_number',)
    fields = ('step_number', 'title', 'description', 'icon', 'image', 'detailed_content', 'is_active')
    actions = ['delete_selected']

@admin.register(TeamMember)
class TeamMemberAdmin(admin.ModelAdmin):
    list_display = ('name', 'position', 'is_active', 'order')
    list_filter = ('is_active',)
    search_fields = ('name', 'position', 'bio')
    ordering = ('order', 'name')
    actions = ['delete_selected']

@admin.register(Value)
class ValueAdmin(admin.ModelAdmin):
    list_display = ('title', 'icon', 'order', 'is_active')
    list_filter = ('is_active',)
    search_fields = ('title', 'description')
    ordering = ('order', 'title')
    fields = ('title', 'description', 'icon', 'order', 'is_active')
    actions = ['delete_selected']

@admin.register(CompanyInfo)
class CompanyInfoAdmin(admin.ModelAdmin):
    form = CompanyInfoForm
    list_display = ('info_type', 'title', 'is_active')
    list_filter = ('info_type', 'is_active')
    search_fields = ('title', 'content')
    actions = ['delete_selected']

    def get_actions(self, request):
        actions = super().get_actions(request)
        if 'delete_selected' in actions:
            actions['delete_selected'] = (actions['delete_selected'][0], actions['delete_selected'][1], 'Delete selected items')
        return actions

    def get_fieldsets(self, request, obj=None):
        """Show all fields, organized by section"""
        return (
            ('Basic Information', {
                'fields': ('info_type', 'title', 'content', 'image', 'is_active'),
                'description': 'Select info type first. Contact/hero/mission fields below will be saved based on this selection. Upload image for Mission/About sections.'
            }),
            ('Contact Information (for Contact Info type)', {
                'fields': ('contact_phone', 'contact_email', 'contact_address', 'contact_working_hours'),
                'classes': ('collapse',),
                'description': 'These fields are used when Info Type is set to "Contact Info"'
            }),
            ('Hero Section (for Hero type)', {
                'fields': ('hero_cta_primary_text', 'hero_cta_secondary_text', 'hero_stats_text', 'hero_video_url', 'hero_poster_url'),
                'classes': ('collapse',),
                'description': 'These fields are used when Info Type is set to "Hero"'
            }),
            ('Mission Details (for Mission type)', {
                'fields': ('mission_founded_year', 'mission_employees', 'mission_experience_years'),
                'classes': ('collapse',),
                'description': 'These fields are used when Info Type is set to "Mission"'
            }),
            ('Statistics (for Stats type)', {
                'fields': ('stats_clients', 'stats_success_rate', 'stats_countries', 'stats_fourth_value', 'stats_fourth_label'),
                'classes': ('collapse',),
                'description': 'These fields are used for the "By the Numbers" section on the About page. Set Info Type to "Statistics" to use these.'
            }),
        )

@admin.register(HeroSlide)
class HeroSlideAdmin(admin.ModelAdmin):
    list_display = ('order', 'title', 'is_active', 'created_at')
    list_filter = ('is_active',)
    search_fields = ('title', 'subtitle')
    ordering = ('order', '-created_at')
    readonly_fields = ('created_at', 'updated_at')
    actions = ['delete_selected']

@admin.register(FAQ)
class FAQAdmin(admin.ModelAdmin):
    list_display = ('question', 'category', 'is_active', 'order')
    list_filter = ('category', 'is_active')
    search_fields = ('question', 'answer')
    ordering = ('order', 'question')
    actions = ['delete_selected']

@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ('client_name', 'client_company', 'rating', 'is_featured', 'is_active')
    list_filter = ('rating', 'is_featured', 'is_active')
    search_fields = ('client_name', 'client_company', 'content')
    ordering = ('-is_featured', 'client_name')
    actions = ['delete_selected']

# Admin Reply Form for Chat
class ChatReplyForm(forms.Form):
    reply_message = forms.CharField(
        widget=forms.Textarea(attrs={'rows': 4, 'class': 'vLargeTextField'}),
        label='Reply Message',
        help_text='Enter your response to the user'
    )
    
    def clean_reply_message(self):
        message = self.cleaned_data['reply_message']
        if not message.strip():
            raise forms.ValidationError("Reply message cannot be empty")
        return message.strip()


from django.utils.html import format_html

@admin.register(ChatMessage)
class ChatMessageAdmin(admin.ModelAdmin):
    list_display = ['id', 'sender_type', 'sender_name', 'short_message', 'reply_button', 'is_read', 'created_at']
    list_filter = ['sender_type', 'is_read', 'created_at']
    search_fields = ['message', 'user__email', 'session_id']
    actions = ['mark_as_read', 'reply_as_agent']
    change_list_template = 'admin/chatmessage_changelist.html'

    def user_or_session(self, obj):
        if obj.user:
            return obj.user.email
        return f"Guest ({obj.session_id[:8]}...)" if obj.session_id else "Unknown"

    def sender_name(self, obj):
        if obj.user:
            return obj.user.email
        return f"Guest ({obj.session_id[:8]}...)" if obj.session_id else "Unknown"
    sender_name.short_description = 'Sender'

    def short_message(self, obj):
        return obj.message[:50] + '...' if len(obj.message) > 50 else obj.message
    short_message.short_description = 'Message'

    @admin.display(description='Reply')
    def reply_button(self, obj):
        if obj.sender_type == 'user':
            return format_html(
                '<a class="button" href="{}">Reply</a>',
                f'/admin/api/chatmessage/{obj.id}/reply/'
            )
        return ''

    def mark_as_read(self, request, queryset):
        queryset.update(is_read=True)
    mark_as_read.short_description = "Mark selected as read"

    def reply_as_agent(self, request, queryset):
        if queryset.count() != 1:
            self.message_user(request, "Please select exactly one message to reply to.", level='error')
            return
        message = queryset.first()
        return redirect(f'/admin/api/chatmessage/{message.id}/reply/')
    reply_as_agent.short_description = "Reply as agent"

    def get_urls(self):
        urls = super().get_urls()
        custom_urls = [
            path('<path:object_id>/reply/', self.admin_site.admin_view(self.reply_view), name='chatmessage_reply'),
        ]
        return custom_urls + urls
    
    def reply_view(self, request, object_id):
        """Handle admin reply to chat messages"""
        message = ChatMessage.objects.get(id=object_id)
        
        # Get conversation context
        if message.user:
            conversation = ChatMessage.objects.filter(user=message.user).order_by('-created_at')[:10]
        else:
            conversation = ChatMessage.objects.filter(session_id=message.session_id).order_by('-created_at')[:10]
        
        if request.method == 'POST':
            form = ChatReplyForm(request.POST)
            if form.is_valid():
                reply_text = form.cleaned_data['reply_message']
                
                # Create agent reply
                ChatMessage.objects.create(
                    user=message.user if message.user else None,
                    session_id=message.session_id if not message.user else '',
                    sender_type='agent',
                    message=reply_text,
                    is_read=True
                )
                
                # Mark original as read
                message.is_read = True
                message.save()
                
                self.message_user(request, f"Reply sent successfully to {self.user_or_session(message)}")
                return redirect('admin:api_chatmessage_changelist')
        else:
            form = ChatReplyForm()
        
        context = {
            'title': f'Reply to {self.user_or_session(message)}',
            'form': form,
            'original_message': message,
            'conversation': conversation,
            'opts': self.model._meta,
            'has_view_permission': self.has_view_permission(request),
        }
        return render(request, 'admin/chat_reply.html', context)
    
    @admin.action(description='Mark selected messages as read')
    def mark_as_read(self, request, queryset):
        queryset.update(is_read=True)
        self.message_user(request, f"{queryset.count()} messages marked as read")
    
    @admin.action(description='Reply as agent to selected message')
    def reply_as_agent(self, request, queryset):
        if queryset.count() != 1:
            self.message_user(request, "Please select exactly one message to reply to", level='error')
            return
        
        message = queryset.first()
        return redirect(f'admin:chatmessage_reply', object_id=message.id)
    
    class Media:
        css = {
            'all': ('admin/css/widgets.css',)
        }

@admin.register(ContactSubmission)
class ContactSubmissionAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'subject', 'is_read', 'created_at')
    list_filter = ('is_read', 'created_at', 'service_interest')
    search_fields = ('name', 'email', 'subject', 'message')
    readonly_fields = ('created_at',)
    actions = ['delete_selected']

@admin.register(NewsletterSubscription)
class NewsletterSubscriptionAdmin(admin.ModelAdmin):
    list_display = ('email', 'is_active', 'subscribed_at', 'unsubscribed_at')
    list_filter = ('is_active', 'subscribed_at')
    search_fields = ('email',)
    readonly_fields = ('subscribed_at', 'unsubscribed_at')
    actions = ['delete_selected']


@admin.register(SiteSettings)
class SiteSettingsAdmin(admin.ModelAdmin):
    list_display = ('__str__', 'updated_at')
    readonly_fields = ('updated_at',)
    fieldsets = (
        ('Social Media Links', {
            'fields': ('facebook_url', 'twitter_url', 'instagram_url', 'linkedin_url', 'youtube_url'),
            'description': 'Configure social media URLs. Leave empty to hide from frontend.'
        }),
        ('Contact Information', {
            'fields': ('contact_email', 'contact_phone', 'address'),
            'classes': ('collapse',),
        }),
    )
    
    def has_add_permission(self, request):
        # Only allow one instance
        return not SiteSettings.objects.exists()
    
    def has_delete_permission(self, request, obj=None):
        # Prevent deletion of the settings
        return False
