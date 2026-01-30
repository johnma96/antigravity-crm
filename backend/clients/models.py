from django.db import models
from django.conf import settings

class Client(models.Model):
    class ClientType(models.TextChoices):
        LEAD = 'LEAD', 'Lead'
        PROSPECT = 'PROSPECT', 'Prospecto'
        BUYER = 'BUYER', 'Comprador'
        SELLER = 'SELLER', 'Vendedor'

    class Source(models.TextChoices):
        WHATSAPP = 'WHATSAPP', 'WhatsApp'
        WEBSITE = 'WEBSITE', 'Sitio Web'
        REFERRAL = 'REFERRAL', 'Referido'
        PORTAL = 'PORTAL', 'Portal Inmobiliario'
        OTHER = 'OTHER', 'Otro'

    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=20, help_text="WhatsApp number")
    
    client_type = models.CharField(
        max_length=20,
        choices=ClientType.choices,
        default=ClientType.LEAD,
    )
    source = models.CharField(
        max_length=20,
        choices=Source.choices,
        default=Source.WEBSITE,
    )
    
    budget = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    interest = models.TextField(blank=True, help_text="Properties or areas of interest")
    
    assigned_agent = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='clients'
    )
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.first_name} {self.last_name} ({self.get_client_type_display()})"
