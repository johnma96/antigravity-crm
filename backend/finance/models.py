from django.db import models
from django.conf import settings

class Transaction(models.Model):
    class Type(models.TextChoices):
        INCOME = 'INCOME', 'Ingreso'
        EXPENSE = 'EXPENSE', 'Gasto'

    class Category(models.TextChoices):
        COMMISSION = 'COMMISSION', 'Comisión'
        MARKETING = 'MARKETING', 'Marketing'
        LEGAL = 'LEGAL', 'Legal'
        OFFICE = 'OFFICE', 'Oficina'
        OTHER = 'OTHER', 'Otro'

    title = models.CharField(max_length=200)
    transaction_type = models.CharField(
        max_length=10,
        choices=Type.choices,
        default=Type.INCOME,
    )
    category = models.CharField(
        max_length=20,
        choices=Category.choices,
        default=Category.OTHER,
    )
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    date = models.DateField()
    description = models.TextField(blank=True)
    
    # Financial data is often sensitive or related to specific deals
    property = models.ForeignKey(
        'properties.Property',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='transactions'
    )
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.title} ({self.amount})"

class Commission(models.Model):
    agent = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='commissions'
    )
    transaction = models.ForeignKey(
        Transaction,
        on_delete=models.CASCADE,
        related_name='commissions'
    )
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    percentage = models.FloatField(help_text="Commission percentage")
    
    status = models.CharField(
        max_length=20,
        choices=[('PENDING', 'Pendiente'), ('PAID', 'Pagado')],
        default='PENDING'
    )
    
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Commission for {self.agent} - {self.amount}"
