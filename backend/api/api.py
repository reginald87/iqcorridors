from ninja import NinjaAPI, Schema, Form, UploadedFile, File
from ninja.security import HttpBearer
from django.contrib.auth import authenticate, get_user_model
from django.contrib.auth.models import User as AuthUser
from django.core.exceptions import ValidationError
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.exceptions import TokenError
from api.models import UserProfile, Country, State, LGA, Application, ApplicationDocument, Service, PricingPlan, HowItWorksStep, TeamMember, Value, CompanyInfo, FAQ, Testimonial, ContactSubmission, NewsletterSubscription, EmailVerification, SMSVerification, SocialAuth, PasswordReset, Payment, EmailNotification, BlogPost, ChatMessage, SiteSettings
from typing import Optional
import json
import random
import string
from datetime import datetime, timedelta
from django.utils import timezone
from django.core.mail import send_mail
from django.conf import settings

# Authentication class for JWT
class JWTAuth(HttpBearer):
    def authenticate(self, request, token):
        try:
            # Verify token (simplified - in production use proper verification)
            from rest_framework_simplejwt.authentication import JWTAuthentication
            auth = JWTAuthentication()
            validated_token = auth.get_validated_token(token)
            user = auth.get_user(validated_token)
            return user
        except TokenError:
            return None

# Schemas
class LoginSchema(Schema):
    email: str
    password: str

class RegisterSchema(Schema):
    email: str
    password: str
    first_name: str
    last_name: str
    phone: Optional[str] = None

class ProfileUpdateSchema(Schema):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    phone: Optional[str] = None
    date_of_birth: Optional[str] = None
    country: Optional[str] = None
    state: Optional[str] = None
    lga: Optional[str] = None
    address: Optional[str] = None

class TokenResponse(Schema):
    access: str
    refresh: str
    user: dict

class MessageResponse(Schema):
    message: str

class ApplicationCreateSchema(Schema):
    application_type: str
    data: dict
    service_id: Optional[int] = None
    country_id: Optional[int] = None

class ApplicationUpdateSchema(Schema):
    status: Optional[str] = None
    data: Optional[dict] = None

class ApplicationResponse(Schema):
    id: int
    application_type: str
    status: str
    submitted_at: str
    updated_at: str
    data: dict
    amount: float | None = None
    currency: str | None = None

# Authentication Schemas
class EmailVerificationSchema(Schema):
    email: str
    code: str

class SendEmailCodeSchema(Schema):
    email: str

class SMSRequestSchema(Schema):
    phone_number: str

class SMSVerifySchema(Schema):
    phone_number: str
    code: str

class SocialAuthSchema(Schema):
    provider: str  # google, facebook, twitter, linkedin, apple
    token: str
    email: Optional[str] = None
    name: Optional[str] = None
    profile_picture: Optional[str] = None

class PasswordResetRequestSchema(Schema):
    email: Optional[str] = None
    phone_number: Optional[str] = None
    method: str = "email"  # email or sms

class PasswordResetVerifySchema(Schema):
    token: str
    code: str
    new_password: str

class PasswordResetResponse(Schema):
    reset_token: str
    message: str

class CompanyInfoResponse(Schema):
    id: int
    info_type: str
    title: str
    content: str
    data: Optional[dict] = None
    image: Optional[str] = None

class ContactSubmissionSchema(Schema):
    name: str
    email: str
    phone: Optional[str] = None
    subject: str
    message: str
    service_interest: Optional[str] = None

class SiteSettingsResponse(Schema):
    facebook_url: str = ""
    twitter_url: str = ""
    instagram_url: str = ""
    linkedin_url: str = ""
    youtube_url: str = ""
    contact_email: str = ""
    contact_phone: str = ""
    address: str = ""

from ninja.errors import HttpError

# API instance
api = NinjaAPI(title="IQ Corridor API", version="1.0.0")

# Support projects that use a custom user model
CustomUser = get_user_model()


def _get_request_user(request):
    """Return the authenticated user from a Ninja `request` or Django `request`.
    Falls back to `request.user` when `request.auth` is not present.
    """
    user = getattr(request, 'auth', None)
    if user:
        return user
    user = getattr(request, 'user', None)
    if user and getattr(user, 'is_anonymous', False):
        return None
    return user

# Endpoints
@api.post("/login", response=TokenResponse)
def login(request, payload: LoginSchema):
    user = authenticate(username=payload.email, password=payload.password)
    if user is None:
        # Try with email as username
        try:
            user_obj = CustomUser.objects.get(email=payload.email)
            user = authenticate(username=user_obj.username, password=payload.password)
        except CustomUser.DoesNotExist:
            pass

    if user is None or not user.is_active:
        return {"message": "Invalid credentials"}, 401

    refresh = RefreshToken.for_user(user)
    return {
        "access": str(refresh.access_token),
        "refresh": str(refresh),
        "user": {
            "id": user.id,
            "email": user.email,
            "first_name": user.first_name,
            "last_name": user.last_name,
            "phone": getattr(user, 'phone', ''),
        }
    }

@api.post("/register", response=TokenResponse)
def register(request, payload: RegisterSchema):
    if CustomUser.objects.filter(email=payload.email).exists():
        return {"message": "User with this email already exists"}, 400

    user = CustomUser.objects.create_user(
        username=payload.email,  # Use email as username for simplicity
        email=payload.email,
        password=payload.password,
        first_name=payload.first_name,
        last_name=payload.last_name,
    )

    # Save phone (and other profile fields) in UserProfile if provided
    if getattr(payload, 'phone', None):
        UserProfile.objects.update_or_create(user=user, defaults={
            'phone': payload.phone,
        })

    refresh = RefreshToken.for_user(user)
    return {
        "access": str(refresh.access_token),
        "refresh": str(refresh),
        "user": {
            "id": user.id,
            "email": user.email,
            "first_name": user.first_name,
            "last_name": user.last_name,
            "phone": getattr(getattr(user, 'profile', None), 'phone', ''),
        }
    }

@api.post("/login/google", response=TokenResponse)
def login_with_google(request):
    # Mock social login - in production, integrate with Google OAuth
    # For now, create or get a mock user
    user, created = CustomUser.objects.get_or_create(
        email="google@example.com",
        defaults={
            "username": "google_user",
            "first_name": "Google",
            "last_name": "User",
        }
    )
    refresh = RefreshToken.for_user(user)
    return {
        "access": str(refresh.access_token),
        "refresh": str(refresh),
        "user": {
            "id": user.id,
            "email": user.email,
            "first_name": user.first_name,
            "last_name": user.last_name,
            "phone": user.phone,
        }
    }

@api.post("/register/google", response=TokenResponse)
def register_with_google(request):
    # Mock social register - same as login for simplicity
    return login_with_google(request)

@api.get("/profile", response=dict)
def get_profile(request):
    user = _get_request_user(request)
    if not user:
        return {"message": "Authentication required"}, 401
    profile, created = UserProfile.objects.get_or_create(user=user)
    return {
        "id": user.id,
        "email": user.email,
        "first_name": user.first_name,
        "last_name": user.last_name,
        "phone": profile.phone,
        "date_of_birth": profile.date_of_birth.isoformat() if profile.date_of_birth else None,
        "country": profile.country,
        "state": profile.state,
        "lga": profile.lga,
        "address": profile.address,
    }

@api.put("/profile", response=MessageResponse)
def update_profile(request, payload: ProfileUpdateSchema):
    user = _get_request_user(request)
    if not user:
        return {"message": "Authentication required"}, 401
    profile, created = UserProfile.objects.get_or_create(user=user)
    for field, value in payload.dict(exclude_unset=True).items():
        if field in ['first_name', 'last_name']:
            setattr(user, field, value)
        else:
            setattr(profile, field, value)
    user.save()
    profile.save()
    return {"message": "Profile updated successfully"}

# Location endpoints
@api.get("/countries", response=list[dict])
def get_countries(request):
    countries = Country.objects.filter(is_active=True).order_by('order')
    return [
        {
            "id": country.id,
            "name": country.name,
            "flag": country.flag.url if country.flag else None,
            "order": country.order,
        }
        for country in countries
    ]

@api.get("/states/{country_id}", response=list[dict])
def get_states(request, country_id: int):
    states = State.objects.filter(country_id=country_id).values('id', 'name')
    return list(states)

@api.get("/lgas/{state_id}", response=list[dict])
def get_lgas(request, state_id: int):
    lgas = LGA.objects.filter(state_id=state_id).values('id', 'name')
    return list(lgas)

# Application endpoints
@api.get("/applications", response=list[ApplicationResponse])
def get_applications(request):
    user = _get_request_user(request)
    if not user:
        return {"message": "Authentication required"}, 401
    applications = Application.objects.filter(user=user)
    return [
        {
            "id": app.id,
            "application_type": app.application_type,
            "status": app.status,
            "submitted_at": app.submitted_at.isoformat(),
            "updated_at": app.updated_at.isoformat(),
            "data": app.data,
        }
        for app in applications
    ]

@api.post("/applications", response=ApplicationResponse)
def create_application(request, payload: ApplicationCreateSchema):
    user = _get_request_user(request)
    if not user:
        return {"message": "Authentication required"}, 401
    # Determine price based on provided country or user's profile
    country = None
    if getattr(payload, 'country_id', None):
        country = Country.objects.filter(id=payload.country_id).first()
    else:
        try:
            profile = UserProfile.objects.get(user=user)
            if profile.country:
                country = Country.objects.filter(name__iexact=profile.country).first()
        except UserProfile.DoesNotExist:
            country = None

    amount = None
    currency = None
    service_obj = None
    if getattr(payload, 'service_id', None):
        service_obj = Service.objects.filter(id=payload.service_id).first()
        if service_obj and country:
            price_obj = service_obj.get_price_for_country(country)
            if price_obj:
                amount = price_obj.price
                currency = price_obj.currency

    app = Application.objects.create(
        user=user,
        application_type=payload.application_type,
        data=payload.data,
        service=service_obj,
        amount=amount or 0,
        currency=currency or 'USD',
    )
    return {
        "id": app.id,
        "application_type": app.application_type,
        "status": app.status,
        "submitted_at": app.submitted_at.isoformat(),
        "updated_at": app.updated_at.isoformat(),
        "data": app.data,
        "amount": float(app.amount) if app.amount is not None else None,
        "currency": app.currency,
    }

@api.get("/applications/{app_id}", response=ApplicationResponse)
def get_application(request, app_id: int):
    user = _get_request_user(request)
    if not user:
        return {"message": "Authentication required"}, 401
    try:
        app = Application.objects.get(id=app_id, user=user)
        return {
            "id": app.id,
            "application_type": app.application_type,
            "status": app.status,
            "submitted_at": app.submitted_at.isoformat(),
            "updated_at": app.updated_at.isoformat(),
            "data": app.data,
        }
    except Application.DoesNotExist:
        return {"message": "Application not found"}, 404

@api.put("/applications/{app_id}", response=ApplicationResponse)
def update_application(request, app_id: int, payload: ApplicationUpdateSchema):
    user = _get_request_user(request)
    if not user:
        return {"message": "Authentication required"}, 401
    try:
        app = Application.objects.get(id=app_id, user=user)
        if payload.status:
            app.status = payload.status
        if payload.data:
            app.data.update(payload.data)
        app.save()
        return {
            "id": app.id,
            "application_type": app.application_type,
            "status": app.status,
            "submitted_at": app.submitted_at.isoformat(),
            "updated_at": app.updated_at.isoformat(),
            "data": app.data,
        }
    except Application.DoesNotExist:
        return {"message": "Application not found"}, 404


@api.post("/applications/{app_id}/confirm_payment", response=MessageResponse)
def confirm_payment(request, app_id: int):
    """Mock payment confirmation endpoint: marks application as paid and records a Payment."""
    try:
        app = Application.objects.get(id=app_id)
        # Mark application as payment received
        app.status = 'payment_received'
        app.payment_status = 'paid'
        from django.utils import timezone
        app.paid_at = timezone.now()
        app.save()

        # Create Payment record
        Payment.objects.create(
            user=app.user,
            application=app,
            amount=app.amount,
            currency=app.currency,
            payment_method='paystack',
            status='completed',
            paid_at=app.paid_at,
            description=f"Mock payment for application {app.id}",
        )

        return {"message": "Payment confirmed (mock)"}
    except Application.DoesNotExist:
        return {"message": "Application not found"}, 404

@api.delete("/applications/{app_id}", response=MessageResponse)
def delete_application(request, app_id: int):
    user = request.auth
    try:
        app = Application.objects.get(id=app_id, user=user)
        app.delete()
        return {"message": "Application deleted successfully"}
    except Application.DoesNotExist:
        return {"message": "Application not found"}, 404


# ==================== EMAIL VERIFICATION ====================

def generate_otp(length=6):
    """Generate a random numeric OTP"""
    return ''.join(random.choices(string.digits, k=length))

def send_verification_email(email, code):
    """Send verification email using Django's email backend"""
    try:
        subject = 'Verify Your Email - IQ Corridor'
        message = f'''Hello,

Your email verification code is: {code}

This code will expire in 10 minutes.

If you didn't request this code, please ignore this email.

Best regards,
IQ Corridor Team
'''
        from_email = getattr(settings, 'DEFAULT_FROM_EMAIL', 'noreply@iqcorridor.com')
        
        # Send the email
        send_mail(
            subject=subject,
            message=message,
            from_email=from_email,
            recipient_list=[email],
            fail_silently=False,
        )
        print(f"[EMAIL SENT] To: {email}, Code: {code}")
        return True
    except Exception as e:
        print(f"Email send error: {e}")
        return False

@api.post("/auth/email/send-code", response=MessageResponse, auth=None)
def send_email_verification_code(request, payload: SendEmailCodeSchema):
    """Send email verification code"""
    try:
        user = AuthUser.objects.get(email=payload.email)
    except AuthUser.DoesNotExist:
        return {"message": "If this email exists, a code has been sent"}, 200
    
    code = generate_otp()
    expires_at = timezone.now() + timedelta(minutes=10)
    
    # Save or update verification
    EmailVerification.objects.update_or_create(
        user=user,
        defaults={
            'verification_code': code,
            'expires_at': expires_at,
            'is_verified': False
        }
    )
    
    send_verification_email(payload.email, code)
    return {"message": "Verification code sent to your email"}

@api.post("/auth/email/verify", response=MessageResponse, auth=None)
def verify_email_code(request, payload: EmailVerificationSchema):
    """Verify email with code"""
    try:
        user = AuthUser.objects.get(email=payload.email)
        verification = EmailVerification.objects.get(
            user=user,
            verification_code=payload.code,
            is_verified=False,
            expires_at__gt=timezone.now()
        )
        verification.is_verified = True
        verification.save()
        return {"message": "Email verified successfully"}
    except (AuthUser.DoesNotExist, EmailVerification.DoesNotExist):
        return {"message": "Invalid or expired verification code"}, 400


# ==================== SMS AUTHENTICATION ====================

def send_sms_otp(phone_number, code):
    """Send SMS OTP using Twilio"""
    try:
        # Get Twilio credentials from settings
        account_sid = getattr(settings, 'TWILIO_ACCOUNT_SID', '')
        auth_token = getattr(settings, 'TWILIO_AUTH_TOKEN', '')
        from_phone = getattr(settings, 'TWILIO_PHONE_NUMBER', '')
        
        # Check if Twilio is configured
        if not all([account_sid, auth_token, from_phone]):
            print(f"[SMS DEBUG] Twilio not configured. To: {phone_number}, Code: {code}")
            return True  # Return True in development mode
        
        # Import and use Twilio
        from twilio.rest import Client
        client = Client(account_sid, auth_token)
        
        message = client.messages.create(
            body=f'Your IQ Corridor verification code is: {code}. This code expires in 5 minutes.',
            from_=from_phone,
            to=phone_number
        )
        
        print(f"[SMS SENT] SID: {message.sid}, To: {phone_number}")
        return True
    except Exception as e:
        print(f"SMS send error: {e}")
        # Fallback to console in development
        print(f"[SMS FALLBACK] To: {phone_number}, Code: {code}")
        return True

@api.post("/auth/sms/send-otp", response=MessageResponse, auth=None)
def send_sms_otp_endpoint(request, payload: SMSRequestSchema):
    """Send SMS OTP for phone verification"""
    code = generate_otp()
    expires_at = timezone.now() + timedelta(minutes=5)
    
    # Store OTP (without requiring user - for pre-registration verification)
    SMSVerification.objects.create(
        user_id=0,  # Temporary, will be updated after registration
        phone_number=payload.phone_number,
        otp_code=code,
        expires_at=expires_at
    )
    
    send_sms_otp(payload.phone_number, code)
    return {"message": "OTP sent to your phone"}

@api.post("/auth/sms/verify", response=MessageResponse, auth=None)
def verify_sms_otp(request, payload: SMSVerifySchema):
    """Verify SMS OTP"""
    try:
        verification = SMSVerification.objects.filter(
            phone_number=payload.phone_number,
            otp_code=payload.code,
            is_verified=False,
            expires_at__gt=timezone.now()
        ).latest('created_at')
        
        verification.is_verified = True
        verification.save()
        return {"message": "Phone number verified successfully"}
    except SMSVerification.DoesNotExist:
        return {"message": "Invalid or expired OTP"}, 400


# ==================== SOCIAL AUTHENTICATION ====================

@api.post("/auth/social/login", response=TokenResponse, auth=None)
def social_login(request, payload: SocialAuthSchema):
    """Login or register with social media provider"""
    
    # Validate provider
    valid_providers = ['google', 'facebook', 'twitter', 'linkedin', 'apple']
    if payload.provider not in valid_providers:
        return {"message": "Invalid provider"}, 400
    
    # In production, verify the token with the provider
    # For now, create or get user based on email
    
    try:
        # Try to find existing social auth
        social_auth = SocialAuth.objects.get(
            provider=payload.provider,
            provider_user_id=payload.token[:50]  # Use token prefix as ID for mock
        )
        user = social_auth.user
    except SocialAuth.DoesNotExist:
        # Check if user exists with this email
        try:
            user = AuthUser.objects.get(email=payload.email or f"{payload.token[:20]}@social.com")
        except AuthUser.DoesNotExist:
            # Create new user
            username = f"{payload.provider}_{payload.token[:20]}"
            user = AuthUser.objects.create_user(
                username=username,
                email=payload.email or f"{username}@social.com",
                first_name=payload.name.split()[0] if payload.name else '',
                last_name=' '.join(payload.name.split()[1:]) if payload.name and len(payload.name.split()) > 1 else '',
            )
            # Create profile
            UserProfile.objects.create(user=user)
        
        # Create social auth record
        SocialAuth.objects.create(
            user=user,
            provider=payload.provider,
            provider_user_id=payload.token[:50],
            email=payload.email or user.email,
            name=payload.name or '',
            profile_picture=payload.profile_picture or ''
        )
    
    # Generate tokens
    refresh = RefreshToken.for_user(user)
    return {
        "access": str(refresh.access_token),
        "refresh": str(refresh),
        "user": {
            "id": user.id,
            "email": user.email,
            "first_name": user.first_name,
            "last_name": user.last_name,
        }
    }


# ==================== PASSWORD RESET ====================

@api.post("/auth/password/reset-request", response=PasswordResetResponse, auth=None)
def request_password_reset(request, payload: PasswordResetRequestSchema):
    """Request password reset via email or SMS"""
    
    if payload.method == "email" and payload.email:
        try:
            user = AuthUser.objects.get(email=payload.email)
        except AuthUser.DoesNotExist:
            return {"reset_token": "", "message": "If this email exists, reset instructions have been sent"}, 200
    elif payload.method == "sms" and payload.phone_number:
        # Find user by phone
        try:
            profile = UserProfile.objects.get(phone=payload.phone_number)
            user = profile.user
        except UserProfile.DoesNotExist:
            return {"reset_token": "", "message": "If this phone exists, reset instructions have been sent"}, 200
    else:
        return {"reset_token": "", "message": "Email or phone number required"}, 400
    
    # Generate reset token and OTP
    reset_token = ''.join(random.choices(string.ascii_letters + string.digits, k=32))
    otp_code = generate_otp()
    expires_at = timezone.now() + timedelta(hours=1)
    
    # Save reset request
    PasswordReset.objects.create(
        user=user,
        reset_token=reset_token,
        otp_code=otp_code,
        expires_at=expires_at,
        reset_method=payload.method
    )
    
    # Send OTP
    if payload.method == "email":
        send_verification_email(user.email, otp_code)
    else:
        send_sms_otp(payload.phone_number, otp_code)
    
    return {
        "reset_token": reset_token,
        "message": f"Reset code sent to your {payload.method}"
    }

@api.post("/auth/password/reset-verify", response=MessageResponse, auth=None)
def verify_password_reset(request, payload: PasswordResetVerifySchema):
    """Verify reset code and set new password"""
    try:
        reset = PasswordReset.objects.get(
            reset_token=payload.token,
            otp_code=payload.code,
            is_used=False,
            expires_at__gt=timezone.now()
        )
        
        # Update password
        user = reset.user
        user.set_password(payload.new_password)
        user.save()
        
        # Mark reset as used
        reset.is_used = True
        reset.save()
        
        return {"message": "Password reset successful"}
    except PasswordReset.DoesNotExist:
        return {"message": "Invalid or expired reset code"}, 400


# ==================== CONTENT MANAGEMENT ENDPOINTS ====================
@api.get("/services", response=list[dict], auth=None)
def get_services(request, country_id: Optional[int] = None):
    services = Service.objects.filter(is_active=True).order_by('order')
    country = None
    if country_id:
        country = Country.objects.filter(id=country_id).first()
    result = []
    for service in services:
        price_obj = service.get_price_for_country(country) if country else None
        result.append({
            "id": service.id,
            "title": service.title,
            "slug": service.slug,
            "description": service.description,
            "short_description": service.short_description,
            "icon": service.icon.url if service.icon else None,
            "image": service.image.url if service.image else None,
            "features": service.features,
            "benefits": service.benefits,
            "process_steps": service.process_steps,
            "order": service.order,
            "price": str(price_obj.price) if price_obj else None,
            "currency": price_obj.currency if price_obj else None,
        })
    return result

@api.get("/services/{slug}", response=dict, auth=None)
def get_service(request, slug: str, country_id: Optional[int] = None):
    try:
        service = Service.objects.get(slug=slug, is_active=True)
        country = None
        if country_id:
            country = Country.objects.filter(id=country_id).first()
        price_obj = service.get_price_for_country(country) if country else None
        return {
            "id": service.id,
            "title": service.title,
            "slug": service.slug,
            "description": service.description,
            "short_description": service.short_description,
            "icon": service.icon.url if service.icon else None,
            "image": service.image.url if service.image else None,
            "features": service.features,
            "benefits": service.benefits,
            "process_steps": service.process_steps,
            "price": str(price_obj.price) if price_obj else None,
            "currency": price_obj.currency if price_obj else None,
        }
    except Service.DoesNotExist:
        return {"message": "Service not found"}, 404

@api.get("/pricing", response=list[dict], auth=None)
def get_pricing_plans(request):
    plans = PricingPlan.objects.filter(is_active=True).order_by('order')
    return [
        {
            "id": plan.id,
            "name": plan.name,
            "plan_type": plan.plan_type,
            "price": str(plan.price),
            "currency": plan.currency,
            "billing_period": plan.billing_period,
            "description": plan.description,
            "features": plan.features,
            "max_documents": plan.max_documents,
            "processing_time": plan.processing_time,
            "is_popular": plan.is_popular,
            "order": plan.order,
        }
        for plan in plans
    ]

@api.get("/how-it-works", response=list[dict], auth=None)
def get_how_it_works(request):
    steps = HowItWorksStep.objects.filter(is_active=True).order_by('step_number')
    return [
        {
            "id": step.id,
            "title": step.title,
            "description": step.description,
            "icon": step.icon,
            "step_number": step.step_number,
            "detailed_content": step.detailed_content,
            "image": step.image.url if step.image else None,
        }
        for step in steps
    ]

@api.get("/team", response=list[dict], auth=None)
def get_team_members(request):
    members = TeamMember.objects.filter(is_active=True).order_by('order')
    return [
        {
            "id": member.id,
            "name": member.name,
            "position": member.position,
            "bio": member.bio,
            "image": member.image,
            "linkedin_url": member.linkedin_url,
            "twitter_url": member.twitter_url,
            "email": member.email,
            "order": member.order,
        }
        for member in members
    ]

@api.get("/my-applications", response=list[dict], auth=None)
def get_my_applications(request):
    """Get current user's applications with documents"""
    if not request.user.is_authenticated:
        raise HttpError(401, "Authentication required")
    
    applications = Application.objects.filter(user=request.user).order_by('-submitted_at')
    result = []
    
    for app in applications:
        documents = []
        for doc in app.documents.all():
            documents.append({
                "id": doc.id,
                "document_type": doc.document_type,
                "file_url": doc.file.url if doc.file else None,
                "verified": doc.verified,
                "uploaded_at": doc.uploaded_at.isoformat() if doc.uploaded_at else None,
            })
        
        result.append({
            "id": app.id,
            "application_type": app.application_type,
            "status": app.status,
            "payment_status": app.payment_status,
            "amount": float(app.amount) if app.amount else 0,
            "currency": app.currency,
            "submitted_at": app.submitted_at.isoformat() if app.submitted_at else None,
            "updated_at": app.updated_at.isoformat() if app.updated_at else None,
            "completed_at": app.completed_at.isoformat() if app.completed_at else None,
            "notes": app.notes,
            "data": app.data,
            "documents": documents,
        })
    
    return result

@api.post("/applications", response=dict, auth=None)
def create_application(request, payload: dict):
    """Create a new application"""
    if not request.user.is_authenticated:
        raise HttpError(401, "Authentication required")
    # Determine country from payload or user profile
    country = None
    if payload.get('country_id'):
        country = Country.objects.filter(id=payload.get('country_id')).first()
    else:
        try:
            profile = UserProfile.objects.get(user=request.user)
            if profile.country:
                country = Country.objects.filter(name__iexact=profile.country).first()
        except UserProfile.DoesNotExist:
            country = None

    service_obj = None
    amount = payload.get('amount')
    currency = payload.get('currency', 'USD')
    if payload.get('service_id'):
        service_obj = Service.objects.filter(id=payload.get('service_id')).first()
        if service_obj and country:
            price_obj = service_obj.get_price_for_country(country)
            if price_obj:
                amount = price_obj.price
                currency = price_obj.currency

    application = Application.objects.create(
        user=request.user,
        application_type=payload.get('application_type', ''),
        service=service_obj,
        status='submitted',
        data=payload.get('data', {}),
        amount=amount or 0,
        currency=currency,
    )
    
    return {
        "id": application.id,
        "message": "Application created successfully",
        "status": application.status,
    }

@api.get("/applications/{application_id}", response=dict, auth=None)
def get_application_detail(request, application_id: int):
    """Get single application details"""
    if not request.user.is_authenticated:
        raise HttpError(401, "Authentication required")
    
    try:
        app = Application.objects.get(id=application_id, user=request.user)
    except Application.DoesNotExist:
        raise HttpError(404, "Application not found")
    
    documents = []
    for doc in app.documents.all():
        documents.append({
            "id": doc.id,
            "document_type": doc.document_type,
            "file_url": doc.file.url if doc.file else None,
            "verified": doc.verified,
            "uploaded_at": doc.uploaded_at.isoformat() if doc.uploaded_at else None,
        })
    
    return {
        "id": app.id,
        "application_type": app.application_type,
        "status": app.status,
        "payment_status": app.payment_status,
        "amount": float(app.amount) if app.amount else 0,
        "currency": app.currency,
        "submitted_at": app.submitted_at.isoformat() if app.submitted_at else None,
        "updated_at": app.updated_at.isoformat() if app.updated_at else None,
        "completed_at": app.completed_at.isoformat() if app.completed_at else None,
        "notes": app.notes,
        "data": app.data,
        "documents": documents,
    }

@api.post("/applications/{application_id}/documents", response=dict, auth=None)
def upload_application_document(request, application_id: int, document_type: str = Form(...), file: UploadedFile = File(...)):
    """Upload a document for an application"""
    if not request.user.is_authenticated:
        raise HttpError(401, "Authentication required")
    
    try:
        app = Application.objects.get(id=application_id, user=request.user)
    except Application.DoesNotExist:
        raise HttpError(404, "Application not found")
    
    doc = ApplicationDocument.objects.create(
        application=app,
        document_type=document_type,
        file=file,
    )
    
    return {
        "id": doc.id,
        "document_type": doc.document_type,
        "file_url": doc.file.url if doc.file else None,
        "message": "Document uploaded successfully",
    }

@api.get("/countries", response=list[dict], auth=None)
def get_countries(request):
    """Get all active countries for the homepage"""
    countries = Country.objects.filter(is_active=True).order_by('order')
    return [
        {
            "id": country.id,
            "name": country.name,
            "flag": country.flag.url if country.flag else None,
            "order": country.order,
        }
        for country in countries
    ]

@api.get("/company-info/{info_type}", response=CompanyInfoResponse, auth=None)
def get_company_info(request, info_type: str):
    try:
        info = CompanyInfo.objects.get(info_type=info_type, is_active=True)
        return CompanyInfoResponse(
            id=info.id,
            info_type=info.info_type,
            title=info.title,
            content=info.content,
            data=info.data,
            image=info.image.url if info.image else None,
        )
    except CompanyInfo.DoesNotExist:
        raise HttpError(404, f"Company info '{info_type}' not found")

@api.get("/hero-slides", response=list[dict], auth=None)
def get_hero_slides(request):
    """Get all active hero slides for the carousel"""
    from api.models import HeroSlide
    slides = HeroSlide.objects.filter(is_active=True).order_by('order', '-created_at')
    return [
        {
            "id": slide.id,
            "title": slide.title,
            "subtitle": slide.subtitle,
            "cta_primary_text": slide.cta_primary_text,
            "cta_primary_link": slide.cta_primary_link,
            "cta_secondary_text": slide.cta_secondary_text,
            "cta_secondary_link": slide.cta_secondary_link,
            "video": slide.video.url if slide.video else None,
            "poster_image": slide.poster_image.url if slide.poster_image else None,
            "background_image": slide.background_image.url if slide.background_image else None,
            "order": slide.order,
        }
        for slide in slides
    ]

@api.get("/testimonials", response=list[dict], auth=None)
def get_testimonials(request, featured: bool = False):
    testimonials = Testimonial.objects.filter(is_active=True)
    if featured:
        testimonials = testimonials.filter(is_featured=True)
    testimonials = testimonials.order_by('-is_featured', 'order', '-created_at')

    return [
        {
            "id": testimonial.id,
            "client_name": testimonial.client_name,
            "client_position": testimonial.client_position,
            "client_company": testimonial.client_company,
            "content": testimonial.content,
            "rating": testimonial.rating,
            "image": testimonial.image.url if testimonial.image else None,
            "is_featured": testimonial.is_featured,
        }
        for testimonial in testimonials
    ]

@api.get("/faqs", response=list[dict], auth=None)
def get_faqs(request, category: str = None):
    faqs = FAQ.objects.filter(is_active=True)
    if category:
        faqs = faqs.filter(category=category)
    faqs = faqs.order_by('order', 'question')

    return [
        {
            "id": faq.id,
            "question": faq.question,
            "answer": faq.answer,
            "category": faq.category,
            "order": faq.order,
        }
        for faq in faqs
    ]

@api.get("/site-settings", response=SiteSettingsResponse, auth=None)
def get_site_settings(request):
    """Get site settings including social media links"""
    settings = SiteSettings.objects.first()
    if not settings:
        return {
            "facebook_url": "",
            "twitter_url": "",
            "instagram_url": "",
            "linkedin_url": "",
            "youtube_url": "",
            "contact_email": "",
            "contact_phone": "",
            "address": "",
        }
    
    return {
        "facebook_url": settings.facebook_url or "",
        "twitter_url": settings.twitter_url or "",
        "instagram_url": settings.instagram_url or "",
        "linkedin_url": settings.linkedin_url or "",
        "youtube_url": settings.youtube_url or "",
        "contact_email": settings.contact_email or "",
        "contact_phone": settings.contact_phone or "",
        "address": settings.address or "",
    }

@api.post("/contact", response=MessageResponse, auth=None)
def submit_contact(request, payload: ContactSubmissionSchema):
    ContactSubmission.objects.create(
        name=payload.name,
        email=payload.email,
        phone=payload.phone or "",
        subject=payload.subject,
        message=payload.message,
        service_interest=payload.service_interest or "",
    )
    return {"message": "Contact form submitted successfully"}

@api.post("/newsletter", response=MessageResponse, auth=None)
def subscribe_newsletter(request, email: str):
    subscription, created = NewsletterSubscription.objects.get_or_create(
        email=email,
        defaults={"is_active": True}
    )
    if created:
        return {"message": "Successfully subscribed to newsletter"}
    else:
        return {"message": "Email already subscribed"}


# ==================== STRIPE PAYMENT ====================

import stripe
from django.conf import settings

stripe.api_key = getattr(settings, 'STRIPE_SECRET_KEY', '')

class PaymentIntentSchema(Schema):
    amount: float
    currency: str = "USD"
    application_id: Optional[int] = None
    description: Optional[str] = None

class PaymentConfirmSchema(Schema):
    payment_intent_id: str

@api.post("/payments/create-intent", response=dict, auth=None)
def create_payment_intent(request, payload: PaymentIntentSchema):
    """Create a Stripe PaymentIntent"""
    if not request.user.is_authenticated:
        raise HttpError(401, "Authentication required")
    
    try:
        intent = stripe.PaymentIntent.create(
            amount=int(payload.amount * 100),  # Convert to cents
            currency=payload.currency.lower(),
            automatic_payment_methods={"enabled": True},
            metadata={
                "user_id": request.user.id,
                "application_id": payload.application_id or "",
                "description": payload.description or "",
            }
        )
        
        # Create payment record
        payment = Payment.objects.create(
            user=request.user,
            application_id=payload.application_id,
            amount=payload.amount,
            currency=payload.currency,
            status='pending',
            stripe_payment_intent_id=intent.id,
            description=payload.description or "",
        )
        
        return {
            "client_secret": intent.client_secret,
            "payment_intent_id": intent.id,
            "payment_id": payment.id,
        }
    except stripe.error.StripeError as e:
        return {"error": str(e)}, 400

@api.post("/payments/confirm", response=dict, auth=None)
def confirm_payment(request, payload: PaymentConfirmSchema):
    """Confirm payment status"""
    if not request.user.is_authenticated:
        raise HttpError(401, "Authentication required")
    
    try:
        intent = stripe.PaymentIntent.retrieve(payload.payment_intent_id)
        payment = Payment.objects.get(stripe_payment_intent_id=payload.payment_intent_id)
        
        if intent.status == "succeeded":
            payment.status = 'completed'
            payment.paid_at = timezone.now()
            if intent.charges.data:
                payment.stripe_charge_id = intent.charges.data[0].id
            payment.save()
            
            # Update application if linked
            if payment.application:
                payment.application.payment_status = 'paid'
                payment.application.save()
        
        return {
            "status": intent.status,
            "payment_id": payment.id,
        }
    except stripe.error.StripeError as e:
        return {"error": str(e)}, 400
    except Payment.DoesNotExist:
        return {"error": "Payment not found"}, 404

@api.get("/payments/my-payments", response=list[dict], auth=None)
def get_my_payments(request):
    """Get current user's payment history"""
    if not request.user.is_authenticated:
        raise HttpError(401, "Authentication required")
    
    payments = Payment.objects.filter(user=request.user).order_by('-created_at')
    return [
        {
            "id": p.id,
            "amount": float(p.amount),
            "currency": p.currency,
            "status": p.status,
            "payment_method": p.payment_method,
            "description": p.description,
            "created_at": p.created_at.isoformat() if p.created_at else None,
            "paid_at": p.paid_at.isoformat() if p.paid_at else None,
        }
        for p in payments
    ]

@api.get("/notifications/my-notifications", response=list[dict], auth=None)
def get_my_notifications(request):
    """Get current user's email notifications"""
    if not request.user.is_authenticated:
        raise HttpError(401, "Authentication required")
    
    notifications = EmailNotification.objects.filter(user=request.user).order_by('-sent_at')[:20]
    return [
        {
            "id": n.id,
            "notification_type": n.notification_type,
            "subject": n.subject,
            "recipient_email": n.recipient_email,
            "sent_at": n.sent_at.isoformat() if n.sent_at else None,
            "is_sent": n.is_sent,
        }
        for n in notifications
    ]

@api.get("/blog", response=list[dict], auth=None)
def get_blog_posts(request, category: str = None, featured: bool = False, limit: int = 10):
    """Get blog posts with optional filtering"""
    posts = BlogPost.objects.filter(is_published=True)
    
    if category:
        posts = posts.filter(category=category)
    if featured:
        posts = posts.filter(is_featured=True)
    
    posts = posts.order_by('-is_featured', '-published_at')[:limit]
    
    return [
        {
            "id": post.id,
            "title": post.title,
            "slug": post.slug,
            "excerpt": post.excerpt,
            "featured_image": post.featured_image.url if post.featured_image else None,
            "author": f"{post.author.first_name} {post.author.last_name}".strip() or post.author.username,
            "category": post.category,
            "tags": post.tags,
            "published_at": post.published_at.isoformat() if post.published_at else None,
            "view_count": post.view_count,
        }
        for post in posts
    ]

@api.get("/search", response=dict, auth=None)
def global_search(request, q: str, limit: int = 10):
    """Global search across services, blog posts, and FAQs"""
    if not q:
        return {"results": []}
    
    # Search services
    services = Service.objects.filter(
        is_active=True
    ).filter(
        models.Q(title__icontains=q) | models.Q(description__icontains=q)
    )[:limit]
    
    # Search blog posts
    blog_posts = BlogPost.objects.filter(
        is_published=True
    ).filter(
        models.Q(title__icontains=q) | models.Q(content__icontains=q) | models.Q(excerpt__icontains=q)
    )[:limit]
    
    # Search FAQs
    faqs = FAQ.objects.filter(
        is_active=True
    ).filter(
        models.Q(question__icontains=q) | models.Q(answer__icontains=q)
    )[:limit]
    
    return {
        "query": q,
        "services": [
            {
                "id": s.id,
                "title": s.title,
                "slug": s.slug,
                "description": s.description,
                "type": "service"
            }
            for s in services
        ],
        "blog_posts": [
            {
                "id": b.id,
                "title": b.title,
                "slug": b.slug,
                "excerpt": b.excerpt,
                "type": "blog"
            }
            for b in blog_posts
        ],
        "faqs": [
            {
                "id": f.id,
                "question": f.question,
                "answer": f.answer[:200] + "..." if len(f.answer) > 200 else f.answer,
                "type": "faq"
            }
            for f in faqs
        ],
        "total": len(services) + len(blog_posts) + len(faqs)
    }

@api.get("/chat/messages", response=list[dict], auth=None)
def get_chat_messages(request, session_id: str = None):
    """Get chat messages for current user or guest session"""
    if request.user.is_authenticated:
        messages = ChatMessage.objects.filter(user=request.user).order_by('created_at')[:50]
    elif session_id:
        messages = ChatMessage.objects.filter(session_id=session_id).order_by('created_at')[:50]
    else:
        return []
    
    return [
        {
            "id": m.id,
            "sender_type": m.sender_type,
            "message": m.message,
            "is_read": m.is_read,
            "created_at": m.created_at.isoformat() if m.created_at else None,
        }
        for m in messages
    ]

class ChatMessageSchema(Schema):
    message: str
    session_id: Optional[str] = None

@api.post("/chat/send", response=dict, auth=None)
def send_chat_message(request, payload: ChatMessageSchema):
    """Send a chat message - works for both authenticated and guest users"""
    
    # Generate session_id for guests if not provided
    session_id = payload.session_id
    if not request.user.is_authenticated and not session_id:
        import uuid
        session_id = str(uuid.uuid4())
    
    # Create user message
    if request.user.is_authenticated:
        chat_message = ChatMessage.objects.create(
            user=request.user,
            sender_type='user',
            message=payload.message,
        )
    else:
        chat_message = ChatMessage.objects.create(
            session_id=session_id,
            sender_type='user',
            message=payload.message,
        )
    
    # Enhanced auto-response system with session memory and comprehensive knowledge base
    auto_response = None
    msg_lower = payload.message.lower()
    
    # Get conversation context for session memory
    context_topics = []
    if request.user.is_authenticated:
        recent_messages = ChatMessage.objects.filter(user=request.user).order_by('-created_at')[:5]
    elif session_id:
        recent_messages = ChatMessage.objects.filter(session_id=session_id).order_by('-created_at')[:5]
    else:
        recent_messages = []
    
    # Analyze recent conversation topics
    for msg in recent_messages:
        msg_text = msg.message.lower()
        if any(word in msg_text for word in ['price', 'cost', 'fee', 'payment', 'how much']):
            context_topics.append('pricing')
        if any(word in msg_text for word in ['visa', 'immigration', 'permanent residency', 'work permit']):
            context_topics.append('immigration')
        if any(word in msg_text for word in ['university', 'college', 'study', 'education', 'school']):
            context_topics.append('education')
        if any(word in msg_text for word in ['document', 'certificate', 'legalization', 'attestation']):
            context_topics.append('documents')
    
    # Context-aware follow-up responses
    if context_topics and not any(keyword in msg_lower for keyword in ['hello', 'hi', 'hey', 'help', 'service', 'about']):
        # Follow-up on previous topics
        if 'pricing' in context_topics and any(word in msg_lower for word in ['more', 'detail', 'explain', 'tell me']):
            auto_response = "💰 Additional Pricing Information:\n\n🎓 Education Package: $500-$1,500\n• University application fees\n• Document evaluation\n• Counseling sessions\n• Visa application support\n\n🛂 Visa Package: $800-$2,500\n• Complete visa processing\n• Document preparation\n• Interview coaching\n• Follow-up support\n\n📄 Document Legalization: $25-$100 per document\n• Apostille services\n• Embassy attestation\n• Translation certified\n• Notarization\n\n💡 We offer payment plans! Pay 50% upfront and balance in installments."
        elif 'immigration' in context_topics and any(word in msg_lower for word in ['how', 'what', 'explain', 'more']):
            auto_response = "🛂 Immigration Pathways:\n\n🎯 Express Entry (Canada):\n• CRS score evaluation\n• Profile creation\n• Document submission\n• PR processing\n\n🎯 Skilled Worker Visas:\n• Points-based assessment\n• Job offer requirements\n• Language proficiency\n• Credential evaluation\n\n🎯 Family Sponsorship:\n• Spouse/partner visas\n• Parent/grandparent\n• Dependent children\n• Super visas\n\nWould you like details on a specific program?"
        elif 'education' in context_topics and any(word in msg_lower for word in ['how', 'what', 'explain', 'more']):
            auto_response = "🎓 Educational Services Deep Dive:\n\n📚 Admission Process:\n1. Profile Assessment (FREE)\n2. University Shortlisting\n3. Application Preparation\n4. Document Compilation\n5. Submission & Follow-up\n6. Offer Acceptance\n\n🌍 Popular Study Destinations:\n• Canada: Affordable tuition, PGWP\n• UK: 2-year PSW visa\n• Australia: Excellent work rights\n• Germany: Free/low tuition\n• USA: Top-ranked universities\n\n🎯 Scholarship Support:\n• Merit-based scholarships\n• Need-based aid\n• Country-specific grants\n• Application assistance\n\nWhat aspect interests you most?"
    
    # Greeting responses
    if auto_response is None and any(word in msg_lower for word in ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening']):
        # Context-aware greeting
        if context_topics:
            topic_names = {
                'pricing': 'pricing information',
                'immigration': 'immigration services',
                'education': 'educational opportunities',
                'documents': 'document processing'
            }
            previous_topics = [topic_names.get(t, t) for t in set(context_topics)]
            auto_response = f"Hello again! 👋 Welcome back. I see we were discussing {', '.join(previous_topics)}. How can I help you continue? Feel free to ask follow-up questions!"
        else:
            auto_response = "Hello! Welcome to IQ Corridors. I'm your AI assistant. I can help you with:\n\n• Educational consultancy services\n• Visa and immigration guidance\n• Document legalization\n• Career counseling\n• Pricing and timelines\n• Our service process\n\nWhat would you like to know about?"
    
    # Services overview
    if auto_response is None and any(word in msg_lower for word in ['service', 'what do you do', 'what is iq corridors', 'about you', 'help me with']):
        auto_response = "IQ Corridors provides comprehensive educational and immigration consultancy services:\n\n📚 Educational Services:\n• University admission assistance\n• Course and program selection\n• Scholarship application support\n• Student visa guidance\n\n🛂 Immigration Services:\n• Work visa assistance\n• Permanent residency guidance\n• Document legalization & attestation\n• Translation services\n\n💼 Career Services:\n• Career counseling\n• Resume building\n• Interview preparation\n• Job placement support\n\nWhich service would you like to explore?"
    
    # Pricing and fees
    elif any(word in msg_lower for word in ['price', 'cost', 'fee', 'charge', 'how much', 'payment', 'pay']):
        auto_response = "💰 Our Service Pricing:\n\n• Initial Consultation: FREE\n• Educational Counseling: Starting from $50\n• Visa Application Assistance: $150-$500 (varies by country and visa type)\n• Document Legalization: $25-$100 per document\n• Translation Services: $20-$50 per page\n• Complete Package (Education + Visa): Custom quote\n\n🎯 We offer:\n• Flexible payment plans\n• Money-back guarantee for visa rejections (terms apply)\n• Special discounts for bulk services\n• Student packages available\n\nFor a detailed quote tailored to your needs, please click 'Submit Application' or email us at contact@iqcorridors.com"
    
    # Processing time
    elif any(word in msg_lower for word in ['time', 'how long', 'duration', 'processing', 'timeline', 'when', 'fast']):
        auto_response = "⏱️ Typical Processing Timelines:\n\n📋 Consultation & Assessment: 1-3 business days\n🎓 University Applications: 2-6 weeks\n🛂 Visa Processing: \n   • Tourist/Visitor: 2-4 weeks\n   • Student: 4-8 weeks\n   • Work: 8-16 weeks\n   • Permanent Residency: 6-12 months\n📄 Document Legalization: 5-15 business days\n🔄 Translation: 2-5 business days\n\n⚡ Express services available for urgent cases (additional fees apply)\n\nNote: Actual processing times depend on:\n• Destination country\n• Type of service\n• Document completeness\n• Embassy/consulate workload"
    
    # Documents and requirements
    elif any(word in msg_lower for word in ['document', 'requirement', 'need', 'papers', 'certificate', 'transcript', 'passport']):
        auto_response = "📋 Required Documents by Service:\n\n🎓 For Educational Services:\n• Valid passport\n• Academic certificates & transcripts\n• English proficiency test results (IELTS/TOEFL)\n• Statement of purpose\n• Recommendation letters\n• CV/Resume\n\n🛂 For Visa Services:\n• Valid passport (6+ months validity)\n• Completed application forms\n• Proof of financial support\n• Acceptance letter (for student visas)\n• Employment contract (for work visas)\n• Medical examination results\n• Police clearance certificate\n\n📄 For Document Legalization:\n• Original documents\n• Passport copy\n• Authorization letter (if applicable)\n\nNeed help with a specific document? Let me know!"
    
    # Countries and destinations
    elif any(word in msg_lower for word in ['country', 'destination', 'where', 'canada', 'usa', 'uk', 'australia', 'germany', 'europe']):
        auto_response = "🌍 Popular Destinations We Support:\n\n🇨🇦 Canada: Study permits, PGWP, Express Entry, Provincial Nominee Programs\n🇺🇸 USA: F-1 Student visas, OPT, H-1B work visas, Green Card\n🇬🇧 UK: Student visas, Graduate visa, Skilled Worker visa\n🇦🇺 Australia: Student visas, Graduate visas, PR pathways\n🇩🇪 Germany: Student visas, Job Seeker visas, Blue Card\n🇳🇿 New Zealand: Student and work visas\n🇮🇪 Ireland: Student visas and work permits\n🇫🇷 France, 🇳🇱 Netherlands, 🇸🇪 Sweden: Student and work visas\n\nWe also support many other countries! Ask about your specific destination."
    
    # Process and how it works
    elif any(word in msg_lower for word in ['process', 'how does it work', 'step', 'start', 'apply', 'begin', 'procedure']):
        auto_response = "🔄 Our Simple 4-Step Process:\n\n1️⃣ FREE Initial Consultation\n   • Discuss your goals and requirements\n   • Evaluate your eligibility\n   • Recommend best options\n\n2️⃣ Document Preparation\n   • List of required documents\n   • Review and verification\n   • Translation & legalization (if needed)\n\n3️⃣ Application Submission\n   • Complete form filling\n   • Compile supporting documents\n   • Submit to relevant authorities\n\n4️⃣ Follow-up & Support\n   • Track application status\n   • Handle additional requests\n   • Pre-departure briefing\n\n✨ Ready to start? Click 'Submit Application' on our website!"
    
    # Contact and support
    elif any(word in msg_lower for word in ['contact', 'call', 'email', 'phone', 'reach you', 'office', 'location', 'address']):
        auto_response = "📞 Contact IQ Corridors:\n\n🌐 Website: www.iqcorridors.com\n📧 Email: contact@iqcorridors.com\n📱 Phone: +1 (555) 123-4567\n📍 Office: 123 Education Street, City, Country\n\n⏰ Business Hours:\nMonday - Friday: 9:00 AM - 6:00 PM\nSaturday: 10:00 AM - 2:00 PM\nSunday: Closed (Emergency support available)\n\n💬 You're already chatting with me! For complex queries, I can connect you with a human agent during business hours."
    
    # FAQ - success rate
    elif any(word in msg_lower for word in ['success', 'guarantee', 'approval', 'rate', 'chance', 'will i get']):
        auto_response = "📊 Our Track Record:\n\n✅ 95%+ visa approval rate for complete applications\n✅ 500+ students successfully placed in top universities\n✅ 1000+ documents legalized monthly\n✅ 50+ partner institutions worldwide\n\n⚠️ Important: We cannot guarantee visa approval as decisions are made by embassies/consulates. However, we:\n• Thoroughly review all applications\n• Ensure document completeness\n• Provide expert guidance\n• Offer re-application support if needed\n\nOur fee structure includes re-application support for genuine cases!"
    
    # FAQ - consultation booking
    elif any(word in msg_lower for word in ['book', 'appointment', 'schedule', 'consultation', 'meeting', 'talk to someone']):
        auto_response = "📅 Book a FREE Consultation:\n\nOption 1: Online Booking\n• Visit www.iqcorridors.com/consultation\n• Select your preferred date and time\n• Receive confirmation email\n\nOption 2: Phone/WhatsApp\n• Call/Text: +1 (555) 123-4567\n• Available for immediate booking\n\nOption 3: Walk-in\n• Visit our office during business hours\n• Address: 123 Education Street\n\n💡 Tip: For the most productive consultation, bring:\n• Your passport\n• Academic documents\n• Any specific questions you have"
    
    # Generic help
    elif any(word in msg_lower for word in ['help', 'support', 'assist', 'question', '?']):
        auto_response = "I'm here to help! Here are common topics I can assist with:\n\n🎯 Type keywords like:\n• 'services' - What we offer\n• 'price' - Cost information\n• 'documents' - What you need\n• 'timeline' - How long it takes\n• 'countries' - Where we can help\n• 'process' - How to get started\n• 'contact' - How to reach us\n\nOr simply ask your specific question and I'll do my best to answer!"
    
    # Check if an agent has already replied in this conversation
    # If so, don't send bot auto-response
    agent_has_replied = False
    if request.user.is_authenticated:
        agent_has_replied = ChatMessage.objects.filter(
            user=request.user, 
            sender_type='agent'
        ).exists()
    elif session_id:
        agent_has_replied = ChatMessage.objects.filter(
            session_id=session_id, 
            sender_type='agent'
        ).exists()
    
    if auto_response and not agent_has_replied:
        if request.user.is_authenticated:
            ChatMessage.objects.create(
                user=request.user,
                sender_type='bot',
                message=auto_response,
            )
        else:
            ChatMessage.objects.create(
                session_id=session_id,
                sender_type='bot',
                message=auto_response,
            )
    
    return {
        "id": chat_message.id,
        "message": "Message sent successfully",
        "auto_response": auto_response is not None,
        "session_id": session_id if not request.user.is_authenticated else None,
    }


class AdminReplySchema(Schema):
    message: str
    user_id: Optional[int] = None
    session_id: Optional[str] = None

@api.post("/chat/admin-reply", response=dict, auth=JWTAuth())
def admin_reply(request, payload: AdminReplySchema):
    """Allow admin/staff to reply to chat messages"""
    # Check if user is staff
    if not request.user.is_staff:
        return {"error": "Unauthorized - Staff only"}, 403
    
    # Validate target
    if not payload.user_id and not payload.session_id:
        return {"error": "Either user_id or session_id is required"}, 400
    
    # Create agent reply
    if payload.user_id:
        ChatMessage.objects.create(
            user_id=payload.user_id,
            sender_type='agent',
            message=payload.message,
            is_read=True
        )
    else:
        ChatMessage.objects.create(
            session_id=payload.session_id,
            sender_type='agent',
            message=payload.message,
            is_read=True
        )
    
    return {
        "message": "Reply sent successfully",
        "timestamp": datetime.now().isoformat()
    }


@api.get("/chat/conversation-context", response=dict, auth=None)
def get_conversation_context(request, session_id: str = None, user_id: int = None):
    """Get conversation context and history for better bot responses"""
    # Get recent conversation history
    if user_id:
        messages = ChatMessage.objects.filter(user_id=user_id).order_by('-created_at')[:20]
    elif session_id:
        messages = ChatMessage.objects.filter(session_id=session_id).order_by('-created_at')[:20]
    else:
        return {"error": "Either user_id or session_id is required"}, 400
    
    # Reverse to get chronological order
    messages = list(reversed(messages))
    
    # Build conversation context
    context = {
        "user_type": "registered" if user_id else "guest",
        "message_count": len(messages),
        "topics_discussed": [],
        "last_topic": None,
        "user_interests": [],
        "conversation_summary": []
    }
    
    # Analyze conversation topics
    for msg in messages:
        msg_lower = msg.message.lower()
        
        # Identify topics
        if any(word in msg_lower for word in ['price', 'cost', 'fee', 'payment']):
            if 'pricing' not in context["topics_discussed"]:
                context["topics_discussed"].append('pricing')
        if any(word in msg_lower for word in ['visa', 'immigration', 'permanent residency']):
            if 'immigration' not in context["topics_discussed"]:
                context["topics_discussed"].append('immigration')
        if any(word in msg_lower for word in ['university', 'college', 'study', 'education']):
            if 'education' not in context["topics_discussed"]:
                context["topics_discussed"].append('education')
        if any(word in msg_lower for word in ['document', 'certificate', 'legalization']):
            if 'documents' not in context["topics_discussed"]:
                context["topics_discussed"].append('documents')
        
        # Add to summary
        context["conversation_summary"].append({
            "sender": msg.sender_type,
            "preview": msg.message[:100],
            "timestamp": msg.created_at.isoformat() if msg.created_at else None
        })
    
    if context["topics_discussed"]:
        context["last_topic"] = context["topics_discussed"][-1]
    
    return context
