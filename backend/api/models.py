from django.db import models
from django.contrib.auth.models import User as AuthUser
from django.utils.translation import gettext_lazy as _
from django.core.validators import FileExtensionValidator
from django.utils.text import slugify

class UserProfile(models.Model):
    user = models.OneToOneField(AuthUser, on_delete=models.CASCADE, related_name='profile')
    phone = models.CharField(max_length=15, blank=True)
    date_of_birth = models.DateField(null=True, blank=True)
    country = models.CharField(max_length=100, blank=True)
    state = models.CharField(max_length=100, blank=True)
    lga = models.CharField(max_length=100, blank=True)
    address = models.TextField(blank=True)

    def __str__(self):
        return f"{self.user.username} Profile"

class Country(models.Model):
    name = models.CharField(max_length=100, unique=True)
    flag = models.ImageField(
        upload_to='country_flags/',
        blank=True,
        null=True,
        validators=[FileExtensionValidator(['png', 'jpg', 'jpeg', 'webp', 'svg'])],
        help_text='Upload country flag image'
    )
    is_active = models.BooleanField(default=True, help_text='Show on homepage')
    order = models.PositiveIntegerField(default=0, help_text='Display order on homepage')

    class Meta:
        ordering = ['order', 'name']

    def __str__(self):
        return self.name

class State(models.Model):
    name = models.CharField(max_length=100)
    country = models.ForeignKey(Country, on_delete=models.CASCADE, related_name='states')

    class Meta:
        unique_together = ('name', 'country')

    def __str__(self):
        return self.name

class LGA(models.Model):
    name = models.CharField(max_length=100)
    state = models.ForeignKey(State, on_delete=models.CASCADE, related_name='lgas')

    class Meta:
        unique_together = ('name', 'state')

    def __str__(self):
        return self.name

# Content Management Models
class Service(models.Model):
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True, blank=True)
    description = models.TextField()
    short_description = models.CharField(max_length=300, blank=True)
    icon = models.ImageField(
        upload_to='service_icons/',
        blank=True,
        null=True,
        validators=[FileExtensionValidator(['png', 'jpg', 'jpeg', 'webp', 'svg'])]
    )
    image = models.ImageField(
        upload_to='service_images/',
        blank=True,
        null=True,
        validators=[FileExtensionValidator(['png', 'jpg', 'jpeg', 'webp', 'svg'])]
    )
    detailed_content = models.TextField(blank=True)
    features = models.JSONField(default=list)
    benefits = models.JSONField(default=list)
    process_steps = models.JSONField(default=list)
    pricing_note = models.CharField(max_length=200, blank=True)
    processing_time = models.CharField(max_length=100, blank=True)
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['order', 'title']

    def __str__(self):
        return self.title

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def get_price_for_country(self, country):
        """Return the ServicePrice for a Country instance or id. Falls back to None."""
        try:
            country_obj = country
            if isinstance(country, int):
                country_obj = Country.objects.get(id=country)
            return self.prices.filter(country=country_obj, is_active=True).first()
        except Country.DoesNotExist:
            return None

class PricingPlan(models.Model):
    PLAN_TYPES = [
        ('basic', 'Basic'),
        ('standard', 'Standard'),
        ('premium', 'Premium'),
        ('enterprise', 'Enterprise'),
    ]

    name = models.CharField(max_length=100)
    plan_type = models.CharField(max_length=20, choices=PLAN_TYPES, unique=True)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    currency = models.CharField(max_length=3, default='USD')
    billing_period = models.CharField(max_length=20, default='month')  # month, year, etc.
    description = models.TextField()
    features = models.JSONField(default=list)  # List of features included
    max_documents = models.PositiveIntegerField(null=True, blank=True)
    processing_time = models.CharField(max_length=100, blank=True)
    is_popular = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['order', 'price']

    def __str__(self):
        return f"{self.name} - ${self.price}/{self.billing_period}"


class ServicePrice(models.Model):
    service = models.ForeignKey(Service, on_delete=models.CASCADE, related_name='prices')
    country = models.ForeignKey(Country, on_delete=models.CASCADE, related_name='service_prices')
    price = models.DecimalField(max_digits=10, decimal_places=2)
    currency = models.CharField(max_length=3, default='USD')
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ('service', 'country')
        ordering = ['country__name']

    def __str__(self):
        return f"{self.service.title} - {self.country.name}: {self.currency} {self.price}"

class HowItWorksStep(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    icon = models.CharField(max_length=50, blank=True)
    step_number = models.PositiveIntegerField(unique=True)
    detailed_content = models.TextField(blank=True)
    image = models.ImageField(
        upload_to='how_it_works/',
        blank=True,
        null=True,
        validators=[FileExtensionValidator(['png', 'jpg', 'jpeg', 'webp'])],
        help_text='Upload an image for this step (optional - will override icon)'
    )
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['step_number']

    def __str__(self):
        return f"Step {self.step_number}: {self.title}"

class TeamMember(models.Model):
    name = models.CharField(max_length=100)
    position = models.CharField(max_length=100)
    bio = models.TextField()
    image = models.ImageField(
        upload_to='team_images/',
        blank=True,
        null=True,
        validators=[FileExtensionValidator(['png', 'jpg', 'jpeg', 'webp'])]
    )
    linkedin_url = models.URLField(blank=True)
    twitter_url = models.URLField(blank=True)
    email = models.EmailField(blank=True)
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['order', 'name']

    def __str__(self):
        return f"{self.name} - {self.position}"

class Value(models.Model):
    """Company values for the About page"""
    ICON_CHOICES = [
        ('FaGlobe', 'Globe - Global Reach'),
        ('FaHandshake', 'Handshake - Trust'),
        ('FaShieldAlt', 'Shield - Security'),
        ('FaRocket', 'Rocket - Innovation'),
        ('FaAward', 'Award - Excellence'),
        ('FaUsers', 'Users - Community'),
        ('FaHeart', 'Heart - Care'),
        ('FaLightbulb', 'Lightbulb - Ideas'),
        ('FaCheckCircle', 'Check Circle - Quality'),
        ('FaStar', 'Star - Premium'),
    ]

    title = models.CharField(max_length=100)
    description = models.TextField()
    icon = models.CharField(max_length=20, choices=ICON_CHOICES, default='FaGlobe')
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['order', 'title']
        verbose_name = 'Value'
        verbose_name_plural = 'Values'

    def __str__(self):
        return self.title

class CompanyInfo(models.Model):
    INFO_TYPES = [
        ('mission', 'Mission'),
        ('vision', 'Vision'),
        ('about', 'About Us'),
        ('values', 'Values'),
        ('contact', 'Contact Info'),
        ('hero', 'Hero'),
        ('stats', 'Statistics'),
    ]

    info_type = models.CharField(max_length=20, choices=INFO_TYPES, unique=True)
    title = models.CharField(max_length=200, blank=True)
    content = models.TextField(blank=True)
    data = models.JSONField(default=dict)  # For structured data like stats, contact info
    image = models.ImageField(
        upload_to='company_info/',
        blank=True,
        null=True,
        validators=[FileExtensionValidator(['png', 'jpg', 'jpeg', 'webp'])],
        help_text='Upload image for this section (e.g., Mission section image on About page)'
    )
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.get_info_type_display()

class HeroSlide(models.Model):
    """Hero carousel slide with video/image uploads"""
    title = models.CharField(max_length=200, blank=True, help_text="Slide headline")
    subtitle = models.TextField(blank=True, help_text="Supporting text/description")
    cta_primary_text = models.CharField(max_length=50, blank=True, default="Start Application")
    cta_primary_link = models.CharField(max_length=200, blank=True, default="/apply")
    cta_secondary_text = models.CharField(max_length=50, blank=True, default="How It Works")
    cta_secondary_link = models.CharField(max_length=200, blank=True, default="/how-it-works")
    
    # Video upload field
    video = models.FileField(
        upload_to='hero_videos/',
        blank=True,
        null=True,
        validators=[FileExtensionValidator(['mp4', 'webm', 'mov'])],
        help_text="Upload video file (MP4, WebM, MOV)"
    )
    
    # Poster image upload field
    poster_image = models.ImageField(
        upload_to='hero_posters/',
        blank=True,
        null=True,
        validators=[FileExtensionValidator(['png', 'jpg', 'jpeg', 'webp'])],
        help_text="Upload poster image (fallback when video doesn't load)"
    )
    
    # Alternative: Background image instead of video
    background_image = models.ImageField(
        upload_to='hero_backgrounds/',
        blank=True,
        null=True,
        validators=[FileExtensionValidator(['png', 'jpg', 'jpeg', 'webp'])],
        help_text="Upload background image (used if no video)"
    )
    
    order = models.PositiveIntegerField(default=0, help_text="Display order in carousel")
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['order', '-created_at']
        verbose_name = 'Hero Slide'
        verbose_name_plural = 'Hero Slides'
    
    def __str__(self):
        return f"Hero Slide {self.order}: {self.title or 'Untitled'}"

class FAQ(models.Model):
    question = models.CharField(max_length=300)
    answer = models.TextField()
    category = models.CharField(max_length=50, default='general')
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['order', 'question']
        verbose_name = 'FAQ'
        verbose_name_plural = 'FAQs'

    def __str__(self):
        return self.question

class Testimonial(models.Model):
    client_name = models.CharField(max_length=100)
    client_position = models.CharField(max_length=100, blank=True)
    client_company = models.CharField(max_length=100, blank=True)
    content = models.TextField()
    rating = models.PositiveIntegerField(default=5, choices=[(i, i) for i in range(1, 6)])
    image = models.ImageField(
        upload_to='testimonial_images/',
        blank=True,
        null=True,
        validators=[FileExtensionValidator(['png', 'jpg', 'jpeg', 'webp'])]
    )
    is_featured = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-is_featured', 'order', '-created_at']

    def __str__(self):
        return f"{self.client_name} - {self.rating} stars"

class ContactSubmission(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=20, blank=True)
    subject = models.CharField(max_length=200)
    message = models.TextField()
    service_interest = models.CharField(max_length=100, blank=True)
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - {self.subject}"

class NewsletterSubscription(models.Model):
    email = models.EmailField(unique=True)
    is_active = models.BooleanField(default=True)
    subscribed_at = models.DateTimeField(auto_now_add=True)
    unsubscribed_at = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return self.email

class Application(models.Model):
    STATUS_CHOICES = [
        ('draft', 'Draft'),
        ('submitted', 'Submitted'),
        ('pending_payment', 'Pending Payment'),
        ('payment_received', 'Payment Received'),
        ('under_review', 'Under Review'),
        ('documents_pending', 'Documents Pending'),
        ('documents_received', 'Documents Received'),
        ('processing', 'Processing'),
        ('completed', 'Completed'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
        ('cancelled', 'Cancelled'),
    ]

    user = models.ForeignKey(AuthUser, on_delete=models.CASCADE, related_name='applications')
    service = models.ForeignKey('Service', on_delete=models.SET_NULL, null=True, related_name='applications')
    application_type = models.CharField(max_length=100)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='draft')
    
    # Payment fields
    amount = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    currency = models.CharField(max_length=3, default='USD')
    payment_status = models.CharField(max_length=20, default='pending')  # pending, paid, failed, refunded
    payment_reference = models.CharField(max_length=100, blank=True)
    paid_at = models.DateTimeField(null=True, blank=True)
    
    # Tracking
    submitted_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    completed_at = models.DateTimeField(null=True, blank=True)
    notes = models.TextField(blank=True, help_text='Admin notes on this application')
    data = models.JSONField(default=dict)  # Store form data as JSON
    
    class Meta:
        ordering = ['-submitted_at']

    def __str__(self):
        return f"{self.user.username} - {self.application_type} ({self.status})"

class ApplicationDocument(models.Model):
    DOCUMENT_TYPES = [
        ('passport', 'Passport'),
        ('id_card', 'ID Card'),
        ('certificate', 'Certificate'),
        ('transcript', 'Transcript'),
        ('photo', 'Photo'),
        ('proof_address', 'Proof of Address'),
        ('other', 'Other'),
    ]
    
    application = models.ForeignKey(Application, on_delete=models.CASCADE, related_name='documents')
    document_type = models.CharField(max_length=20, choices=DOCUMENT_TYPES)
    file = models.FileField(
        upload_to='application_documents/%Y/%m/',
        validators=[FileExtensionValidator(['pdf', 'png', 'jpg', 'jpeg', 'doc', 'docx'])]
    )
    uploaded_at = models.DateTimeField(auto_now_add=True)
    verified = models.BooleanField(default=False)
    notes = models.CharField(max_length=255, blank=True)
    
    class Meta:
        ordering = ['-uploaded_at']
    
    def __str__(self):
        return f"{self.application.id} - {self.document_type}"


# Email Verification Model
class EmailVerification(models.Model):
    user = models.OneToOneField(AuthUser, on_delete=models.CASCADE, related_name='email_verification')
    verification_code = models.CharField(max_length=6)
    is_verified = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField()
    
    def __str__(self):
        return f"{self.user.email} - {'Verified' if self.is_verified else 'Pending'}"


# SMS OTP Model
class SMSVerification(models.Model):
    user = models.ForeignKey(AuthUser, on_delete=models.CASCADE, related_name='sms_verifications')
    phone_number = models.CharField(max_length=15)
    otp_code = models.CharField(max_length=6)
    is_verified = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField()
    attempt_count = models.PositiveIntegerField(default=0)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.phone_number} - {self.otp_code}"


# Social Auth Model
class SocialAuth(models.Model):
    PROVIDER_CHOICES = [
        ('google', 'Google'),
        ('facebook', 'Facebook'),
        ('twitter', 'Twitter'),
        ('linkedin', 'LinkedIn'),
        ('apple', 'Apple'),
    ]
    
    user = models.ForeignKey(AuthUser, on_delete=models.CASCADE, related_name='social_auths')
    provider = models.CharField(max_length=20, choices=PROVIDER_CHOICES)
    provider_user_id = models.CharField(max_length=255)
    email = models.EmailField()
    name = models.CharField(max_length=255, blank=True)
    profile_picture = models.URLField(blank=True)
    access_token = models.TextField(blank=True)
    refresh_token = models.TextField(blank=True)
    token_expires_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        unique_together = ('provider', 'provider_user_id')
    
    def __str__(self):
        return f"{self.user.email} - {self.provider}"


class Payment(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('processing', 'Processing'),
        ('completed', 'Completed'),
        ('failed', 'Failed'),
        ('refunded', 'Refunded'),
    ]
    
    PAYMENT_METHODS = [
        ('card', 'Credit Card'),
        ('bank_transfer', 'Bank Transfer'),
        ('paypal', 'PayPal'),
        ('flutterwave', 'Flutterwave'),
        ('paystack', 'Paystack'),
    ]
    
    user = models.ForeignKey(AuthUser, on_delete=models.CASCADE, related_name='payments')
    application = models.ForeignKey(Application, on_delete=models.CASCADE, related_name='payments', null=True, blank=True)
    
    # Payment details
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    currency = models.CharField(max_length=3, default='USD')
    payment_method = models.CharField(max_length=20, choices=PAYMENT_METHODS, default='card')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    
    # Stripe fields
    stripe_payment_intent_id = models.CharField(max_length=100, blank=True)
    stripe_charge_id = models.CharField(max_length=100, blank=True)
    
    # Metadata
    description = models.CharField(max_length=255, blank=True)
    metadata = models.JSONField(default=dict)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    paid_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.username} - {self.amount} {self.currency} ({self.status})"


class EmailNotification(models.Model):
    NOTIFICATION_TYPES = [
        ('application_submitted', 'Application Submitted'),
        ('application_status_changed', 'Application Status Changed'),
        ('payment_received', 'Payment Received'),
        ('document_verified', 'Document Verified'),
        ('application_completed', 'Application Completed'),
        ('welcome', 'Welcome Email'),
        ('password_reset', 'Password Reset'),
    ]
    
    user = models.ForeignKey(AuthUser, on_delete=models.CASCADE, related_name='email_notifications')
    notification_type = models.CharField(max_length=30, choices=NOTIFICATION_TYPES)
    subject = models.CharField(max_length=255)
    content = models.TextField()
    recipient_email = models.EmailField()
    sent_at = models.DateTimeField(auto_now_add=True)
    is_sent = models.BooleanField(default=True)
    related_application = models.ForeignKey(Application, on_delete=models.SET_NULL, null=True, blank=True)
    
    class Meta:
        ordering = ['-sent_at']
    
    def __str__(self):
        return f"{self.user.username} - {self.notification_type} - {self.sent_at}"


class BlogPost(models.Model):
    CATEGORY_CHOICES = [
        ('news', 'News'),
        ('blog', 'Blog'),
        ('update', 'Update'),
        ('guide', 'Guide'),
        ('announcement', 'Announcement'),
    ]
    
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True, blank=True)
    excerpt = models.TextField(max_length=500, blank=True)
    content = models.TextField()
    featured_image = models.ImageField(
        upload_to='blog_images/',
        blank=True,
        null=True,
        validators=[FileExtensionValidator(['png', 'jpg', 'jpeg', 'webp'])]
    )
    author = models.ForeignKey(AuthUser, on_delete=models.CASCADE, related_name='blog_posts')
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='blog')
    tags = models.JSONField(default=list)
    is_published = models.BooleanField(default=False)
    is_featured = models.BooleanField(default=False)
    published_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    view_count = models.PositiveIntegerField(default=0)
    
    class Meta:
        ordering = ['-published_at', '-created_at']
    
    def __str__(self):
        return self.title
    
    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        if self.is_published and not self.published_at:
            from django.utils import timezone
            self.published_at = timezone.now()
        super().save(*args, **kwargs)


# Password Reset Model
class PasswordReset(models.Model):
    user = models.ForeignKey(AuthUser, on_delete=models.CASCADE, related_name='password_resets')
    reset_token = models.CharField(max_length=100, unique=True)
    otp_code = models.CharField(max_length=6, blank=True)
    is_used = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField()
    reset_method = models.CharField(max_length=10, choices=[('email', 'Email'), ('sms', 'SMS')], default='email')
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.reset_method}"


class ChatMessage(models.Model):
    SENDER_TYPES = [
        ('user', 'User'),
        ('agent', 'Support Agent'),
        ('bot', 'Bot'),
    ]
    
    user = models.ForeignKey(AuthUser, on_delete=models.CASCADE, related_name='chat_messages', null=True, blank=True)
    session_id = models.CharField(max_length=100, blank=True, help_text='For guest users')
    sender_type = models.CharField(max_length=10, choices=SENDER_TYPES, default='user')
    message = models.TextField()
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['created_at']
    
    def __str__(self):
        if self.user:
            return f"{self.sender_type}: {self.message[:50]}"
        return f"Guest({self.session_id[:8]}): {self.message[:50]}"


class SiteSettings(models.Model):
    """Site-wide settings including social media links"""
    facebook_url = models.URLField(blank=True, verbose_name='Facebook URL')
    twitter_url = models.URLField(blank=True, verbose_name='Twitter URL')
    instagram_url = models.URLField(blank=True, verbose_name='Instagram URL')
    linkedin_url = models.URLField(blank=True, verbose_name='LinkedIn URL')
    youtube_url = models.URLField(blank=True, verbose_name='YouTube URL')
    
    # Contact info
    contact_email = models.EmailField(blank=True)
    contact_phone = models.CharField(max_length=20, blank=True)
    address = models.TextField(blank=True)
    
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        verbose_name = 'Site Settings'
        verbose_name_plural = 'Site Settings'
    
    def __str__(self):
        return 'Site Settings'
    
    def save(self, *args, **kwargs):
        # Ensure only one instance exists
        if not self.pk and SiteSettings.objects.exists():
            # Update existing instance instead of creating new one
            existing = SiteSettings.objects.first()
            self.pk = existing.pk
        super().save(*args, **kwargs)
