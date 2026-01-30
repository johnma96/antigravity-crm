from django.db import models
from django.conf import settings

class Property(models.Model):
    class PropertyType(models.TextChoices):
        APARTMENT = 'APARTMENT', 'Apartamento'
        HOUSE = 'HOUSE', 'Casa'
        COMMERCIAL = 'COMMERCIAL', 'Local Comercial'
        LAND = 'LAND', 'Lote'

    class Status(models.TextChoices):
        AVAILABLE = 'AVAILABLE', 'Disponible'
        SOLD = 'SOLD', 'Vendido'
        RENTED = 'RENTED', 'Arrendado'
        IN_NEGOTIATION = 'IN_NEGOTIATION', 'En negociación'

    title = models.CharField(max_length=200)
    description = models.TextField()
    property_type = models.CharField(
        max_length=20,
        choices=PropertyType.choices,
        default=PropertyType.APARTMENT,
    )
    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.AVAILABLE,
    )
    price = models.DecimalField(max_digits=12, decimal_places=2)
    address = models.CharField(max_length=255)
    city = models.CharField(max_length=100)
    
    # Details
    bedrooms = models.IntegerField(default=0)
    bathrooms = models.IntegerField(default=0)
    area_sqm = models.FloatField(help_text="Area in square meters")
    
    # Metadata
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL, 
        on_delete=models.CASCADE, 
        related_name='properties'
    )

    def __str__(self):
        return f"{self.title} ({self.get_status_display()})"
