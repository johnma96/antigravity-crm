from django.contrib.auth.models import AbstractUser
from django.db import models

class CustomUser(AbstractUser):
    class Role(models.TextChoices):
        ADMIN = 'ADMIN', 'Administrador'
        MANAGER = 'MANAGER', 'Gerente'
        AGENT = 'AGENT', 'Asesor'
        COORDINATOR = 'COORDINATOR', 'Coordinador'
        ACCOUNTING = 'ACCOUNTING', 'Contabilidad'

    role = models.CharField(
        max_length=20,
        choices=Role.choices,
        default=Role.AGENT,
    )

    def __str__(self):
        return f"{self.username} ({self.get_role_display()})"
