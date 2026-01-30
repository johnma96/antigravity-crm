# 🏢 CRM Inmobiliario con IA - Antigravity

Sistema CRM integral para empresas inmobiliarias en Colombia, diseñado para centralizar operaciones, automatizar procesos e integrar inteligencia artificial para optimizar la gestión de propiedades, clientes y documentación legal.

## 📋 Tabla de Contenidos

- [Descripción del Proyecto](#-descripción-del-proyecto)
- [Características Principales](#-características-principales)
- [Stack Tecnológico](#-stack-tecnológico)
- [Arquitectura](#-arquitectura)
- [Instalación y Configuración](#-instalación-y-configuración)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Funcionalidades Implementadas](#-funcionalidades-implementadas)
- [Datos de Prueba](#-datos-de-prueba)
- [Próximos Pasos](#-próximos-pasos)
- [Recursos](#-recursos)

## 🎯 Descripción del Proyecto

**Antigravity** es un CRM PropTech diseñado específicamente para el mercado inmobiliario colombiano, enfocado en startups y empresas que operan con 10-50 usuarios. El sistema centraliza toda la operación inmobiliaria en una plataforma única, desde la captación de propiedades hasta el cierre de negocios.

### Objetivos Clave

- **Centralización**: Unificar gestión de propiedades, clientes, documentos y reportes
- **Automatización**: Reducir tareas manuales mediante flujos de trabajo inteligentes
- **Escalabilidad**: Arquitectura preparada para crecer como producto SaaS
- **Cumplimiento**: Adherencia a normativas colombianas (Ley 1581 de 2012 - Habeas Data)

### Contexto del Negocio

El sistema aborda los principales pain points del sector inmobiliario:
- Dispersión de información en múltiples herramientas (WhatsApp, Excel, email)
- Falta de trazabilidad en procesos de venta
- Dificultad para generar reportes y KPIs en tiempo real
- Gestión ineficiente de documentación legal

## ✨ Características Principales

### Core Features (Implementados)

1. **Gestión de Propiedades**
   - Catálogo completo de inmuebles (apartamentos, casas, locales, lotes)
   - Estados: Disponible, Vendido, Arrendado, En Negociación
   - Información detallada: precio, ubicación, área, características

2. **Gestión de Clientes (CRM)**
   - Clasificación: Leads, Prospectos, Compradores, Vendedores
   - Fuentes de captación: WhatsApp, Web, Referidos, Portales
   - Seguimiento de presupuesto e intereses

3. **Documentación Legal**
   - Repositorio centralizado de documentos
   - Tipos: Cédulas, Contratos, Escrituras, Certificados
   - Vinculación con clientes y propiedades

4. **Dashboard y Reportes**
   - KPIs en tiempo real (total propiedades, clientes, valor portafolio)
   - Gráficos de distribución por tipo, estado, fuente
   - Resumen ejecutivo con métricas clave

5. **Autenticación y Seguridad**
   - Login con token authentication
   - Roles de usuario: Admin, Gerente, Asesor, Coordinador, Contabilidad
   - Protección de endpoints con permisos

### Features Planificados (Roadmap)

- **Inteligencia Artificial**: Asistente virtual, análisis predictivo, recomendaciones
- **WhatsApp Integration**: Bot automatizado, notificaciones, gestión de conversaciones
- **Calendario y Citas**: Agendamiento de visitas, recordatorios
- **Gestión Financiera**: Comisiones, pagos, facturación
- **Reportes Avanzados**: Dashboards personalizables, exportación de datos

## 🛠 Stack Tecnológico

### Backend
- **Framework**: Django 6.0.1
- **API**: Django REST Framework 3.16.1
- **Base de Datos**: SQLite (desarrollo) / PostgreSQL (producción recomendada)
- **Autenticación**: Token-based authentication (DRF)
- **CORS**: django-cors-headers

### Frontend
- **Framework**: Next.js 16.1.6 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: CSS Vanilla (Variables CSS para theming)
- **HTTP Client**: Axios
- **Iconos**: Lucide React

### DevOps y Herramientas
- **Control de Versiones**: Git (estrategia de feature branches)
- **Gestión de Dependencias**: pip (backend), npm (frontend)
- **Entorno Virtual**: venv (Python)

## 🏗 Arquitectura

### Arquitectura General

```
┌─────────────────────────────────────────────────────────┐
│                    FRONTEND (Next.js)                   │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌─────────┐ │
│  │Dashboard │  │Properties│  │ Clients  │  │Documents│ │
│  └──────────┘  └──────────┘  └──────────┘  └─────────┘ │
│         │              │              │            │     │
│         └──────────────┴──────────────┴────────────┘     │
│                        │                                 │
│                   Axios Client                           │
└────────────────────────┼────────────────────────────────┘
                         │ HTTP/REST
                         │
┌────────────────────────┼────────────────────────────────┐
│                   BACKEND (Django)                       │
│  ┌──────────────────────────────────────────────────┐   │
│  │           Django REST Framework                  │   │
│  │  ┌────────┐  ┌────────┐  ┌────────┐  ┌────────┐ │   │
│  │  │ Users  │  │Property│  │ Client │  │Document│ │   │
│  │  │  API   │  │  API   │  │  API   │  │  API   │ │   │
│  │  └────────┘  └────────┘  └────────┘  └────────┘ │   │
│  └──────────────────────────────────────────────────┘   │
│                        │                                 │
│  ┌──────────────────────────────────────────────────┐   │
│  │              Django ORM Models                   │   │
│  └──────────────────────────────────────────────────┘   │
│                        │                                 │
│  ┌──────────────────────────────────────────────────┐   │
│  │              SQLite Database                     │   │
│  └──────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

### Estructura de Branches

```
main
  └── develop
       ├── backend/feature/users
       ├── backend/feature/properties
       ├── backend/feature/clients
       ├── backend/feature/documents
       ├── backend/feature/finance
       ├── backend/feature/calendar
       ├── backend/feature/reports
       ├── backend/feature/ai
       ├── backend/feature/whatsapp
       ├── frontend/feature/users
       ├── frontend/feature/dashboard
       ├── frontend/feature/properties
       ├── frontend/feature/clients
       ├── frontend/feature/documents
       ├── frontend/feature/finance
       ├── frontend/feature/calendar
       └── frontend/feature/reports
```

## 🚀 Instalación y Configuración

### Prerrequisitos

- Python 3.12+
- Node.js 18+ y npm
- Git

### Backend Setup

```bash
# 1. Clonar el repositorio
git clone <repository-url>
cd antigravity

# 2. Crear y activar entorno virtual
cd backend
python -m venv venv
source venv/Scripts/activate  # Windows
# source venv/bin/activate    # Linux/Mac

# 3. Instalar dependencias
pip install -r requirements.txt

# 4. Ejecutar migraciones
python manage.py migrate

# 5. Crear superusuario
python manage.py createsuperuser

# 6. Iniciar servidor
python manage.py runserver 0.0.0.0:8000
```

### Frontend Setup

```bash
# 1. Navegar al directorio frontend
cd frontend

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo
npm run dev
```

### Acceso a la Aplicación

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000/api/
- **Admin Django**: http://localhost:8000/admin/

**Credenciales de prueba**:
- Usuario: `admin`
- Contraseña: `admin`

## 📁 Estructura del Proyecto

```
antigravity/
├── backend/
│   ├── config/              # Configuración Django
│   │   ├── settings.py      # Settings principales
│   │   └── urls.py          # URLs raíz
│   ├── users/               # App de usuarios
│   │   ├── models.py        # CustomUser con roles
│   │   ├── urls.py          # Endpoint de login
│   │   └── views.py         # Login view
│   ├── properties/          # App de propiedades
│   │   ├── models.py        # Property model
│   │   ├── serializers.py   # PropertySerializer
│   │   ├── views.py         # PropertyViewSet
│   │   └── urls.py          # Router
│   ├── clients/             # App de clientes
│   │   ├── models.py        # Client model
│   │   ├── serializers.py   # ClientSerializer
│   │   ├── views.py         # ClientViewSet
│   │   └── urls.py          # Router
│   ├── documents/           # App de documentos
│   │   ├── models.py        # Document model
│   │   ├── serializers.py   # DocumentSerializer
│   │   ├── views.py         # DocumentViewSet
│   │   └── urls.py          # Router
│   ├── db.sqlite3           # Base de datos
│   └── manage.py            # CLI Django
│
├── frontend/
│   ├── app/
│   │   ├── dashboard/       # Dashboard routes
│   │   │   ├── page.tsx     # Dashboard home
│   │   │   ├── properties/  # Propiedades
│   │   │   ├── clients/     # Clientes
│   │   │   ├── documents/   # Documentos
│   │   │   ├── reports/     # Reportes
│   │   │   ├── settings/    # Configuración
│   │   │   └── layout.tsx   # Layout con Sidebar
│   │   ├── login/           # Login page
│   │   │   └── page.tsx
│   │   ├── globals.css      # Estilos globales + Design System
│   │   └── layout.tsx       # Root layout
│   ├── components/
│   │   └── ui/
│   │       └── Sidebar.tsx  # Navegación lateral
│   ├── lib/
│   │   └── api.ts           # Axios client configurado
│   └── package.json
│
├── prompts/                 # Documentación de contexto
│   ├── SOP.md              # Procedimiento estándar
│   └── start-CRM-context.md # Contexto del proyecto
│
└── README.md               # Este archivo
```

## 🎨 Funcionalidades Implementadas

### 1. Dashboard Home
- **4 KPI Cards**: Propiedades, Clientes, Documentos, Valor Total
- **Actividad Reciente**: Últimas propiedades y clientes agregados
- **Datos en Tiempo Real**: Calculados dinámicamente desde APIs

### 2. Gestión de Propiedades
- **Listado Completo**: Tarjetas con imagen placeholder, título, precio, ciudad, área
- **Estados Visuales**: Badges de color según disponibilidad
- **Integración API**: Consume `/api/properties/`

### 3. Gestión de Clientes
- **Información Completa**: Nombre, email, teléfono, tipo, presupuesto
- **Clasificación Visual**: Badges por tipo (Lead, Prospecto, Comprador, Vendedor)
- **Integración API**: Consume `/api/clients/`

### 4. Documentación Legal
- **Listado de Documentos**: Título, tipo, fecha de creación
- **Botón de Descarga**: Preparado para descargar archivos
- **Integración API**: Consume `/api/documents/`

### 5. Reportes y KPIs
- **3 KPIs Principales**: Valor portafolio, precio promedio, tasa de conversión
- **4 Gráficos de Barras**: Distribución por tipo, estado, fuente
- **Resumen Ejecutivo**: Estadísticas consolidadas

### 6. Configuración
- **Selector de Idioma**: Español/English con persistencia en localStorage
- **Perfil de Usuario**: Información básica (expandible)

### 7. Autenticación
- **Login**: Formulario con validación y conexión a API
- **Logout**: Limpieza de token y redirección
- **Protección de Rutas**: Token enviado automáticamente en headers

## 📊 Datos de Prueba

El sistema incluye datos sintéticos para demostración:

### Propiedades (3)
1. **Apartamento Moderno en Chapinero** - $450,000,000 COP
2. **Casa Campestre en La Calera** - $850,000,000 COP
3. **Local Comercial Centro** - $320,000,000 COP

### Clientes (4)
1. **Carlos Rodríguez** - Comprador (WhatsApp) - Presupuesto: $500M
2. **María González** - Vendedor (Sitio Web)
3. **Juan Pérez** - Lead (Referido) - Presupuesto: $300M
4. **Ana Martínez** - Prospecto (Portal) - Presupuesto: $650M

### Documentos (3)
1. Cédula Carlos Rodríguez (ID_CARD)
2. Contrato Apartamento Chapinero (CONTRACT)
3. Certificado Libertad Casa La Calera (CERTIFICATE)

## 🔮 Próximos Pasos

### Corto Plazo (1-2 meses)

#### Funcionalidades Core
- [ ] **CRUD Completo**: Formularios para crear/editar propiedades, clientes y documentos
- [ ] **Búsqueda y Filtros**: Sistema de filtrado avanzado en todas las listas
- [ ] **Paginación**: Implementar paginación en listas largas
- [ ] **Validaciones**: Mejorar validaciones de formularios (frontend y backend)
- [ ] **Manejo de Errores**: Mensajes de error más descriptivos y user-friendly

#### UX/UI
- [ ] **Carga de Imágenes**: Sistema para subir fotos de propiedades
- [ ] **Responsive Design**: Optimización para tablets y móviles
- [ ] **Dark Mode**: Implementación completa del tema oscuro
- [ ] **Animaciones**: Transiciones suaves y micro-interacciones
- [ ] **Toasts/Notificaciones**: Sistema de notificaciones en tiempo real

#### Seguridad
- [ ] **Refresh Tokens**: Implementar renovación automática de tokens
- [ ] **Permisos Granulares**: Control de acceso por rol en cada endpoint
- [ ] **Rate Limiting**: Protección contra abuso de API
- [ ] **HTTPS**: Configuración SSL para producción

### Mediano Plazo (3-6 meses)

#### Inteligencia Artificial
- [ ] **Asistente Virtual**: Chatbot para consultas básicas
- [ ] **Análisis Predictivo**: Predicción de precios y tiempos de venta
- [ ] **Recomendaciones**: Matching automático cliente-propiedad
- [ ] **OCR Documentos**: Extracción automática de datos de documentos

#### Integraciones
- [ ] **WhatsApp Business API**: Gestión de conversaciones desde el CRM
- [ ] **Portales Inmobiliarios**: Integración con Fincaraíz, MetroCuadrado
- [ ] **Firma Electrónica**: Integración con proveedores de firma digital
- [ ] **Pasarelas de Pago**: Procesamiento de pagos y comisiones

#### Gestión Avanzada
- [ ] **Calendario y Citas**: Sistema de agendamiento de visitas
- [ ] **Gestión Financiera**: Módulo de comisiones, pagos y facturación
- [ ] **Email Marketing**: Campañas automatizadas para clientes
- [ ] **Reportes Personalizables**: Constructor de reportes custom

### Largo Plazo (6-12 meses)

#### Escalabilidad
- [ ] **Multi-tenancy**: Arquitectura para múltiples empresas
- [ ] **Migración a PostgreSQL**: Base de datos robusta para producción
- [ ] **Caché con Redis**: Optimización de rendimiento
- [ ] **CDN**: Distribución de assets estáticos
- [ ] **Microservicios**: Separación de servicios críticos

#### Producto SaaS
- [ ] **Sistema de Suscripciones**: Planes y facturación recurrente
- [ ] **Onboarding**: Flujo de registro y configuración inicial
- [ ] **Marketplace**: Tienda de integraciones y plugins
- [ ] **API Pública**: Documentación y acceso para terceros

#### Analytics y BI
- [ ] **Gráficos Avanzados**: Integración con Chart.js o Recharts
- [ ] **Exportación de Datos**: CSV, Excel, PDF
- [ ] **Dashboards Personalizables**: Widgets arrastrables
- [ ] **Alertas Inteligentes**: Notificaciones basadas en métricas

## 📚 Recursos

### Documentación Técnica
- [Django Documentation](https://docs.djangoproject.com/)
- [Django REST Framework](https://www.django-rest-framework.org/)
- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

### Contexto del Proyecto
- [SOP - Procedimiento Estándar](./prompts/SOP.md)
- [Contexto CRM Inmobiliario](./prompts/start-CRM-context.md)

### Normativas Colombianas
- [Ley 1581 de 2012 - Habeas Data](https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981)
- [Decreto 1377 de 2013](https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=53646)

---

**Desarrollado con ❤️ para el sector inmobiliario colombiano**

*Última actualización: Enero 30, 2026*