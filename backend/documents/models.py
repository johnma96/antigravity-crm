from django.db import models
from django.conf import settings

class Document(models.Model):
    class DocumentType(models.TextChoices):
        ID_CARD = 'ID_CARD', 'Cédula'
        CONTRACT = 'CONTRACT', 'Contrato'
        DEED = 'DEED', 'Escritura'
        CERTIFICATE = 'CERTIFICATE', 'Certificado de Libertad'
        INVOICE = 'INVOICE', 'Factura'
        OTHER = 'OTHER', 'Otro'

    title = models.CharField(max_length=200)
    document_type = models.CharField(
        max_length=20,
        choices=DocumentType.choices,
        default=DocumentType.OTHER,
    )
    file = models.FileField(upload_to='documents/%Y/%m/%d/')
    
    # Relationships (Optional links to Client or Property)
    client = models.ForeignKey(
        'clients.Client',
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name='documents'
    )
    property = models.ForeignKey(
        'properties.Property',
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name='documents'
    )
    
    uploaded_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        related_name='uploaded_documents'
    )
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.title} ({self.get_document_type_display()})"
