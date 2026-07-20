# Smart Learn - Contexto del Proyecto (Junio 2026)

## Resumen Ejecutivo

Smart Learn es una plataforma educativa compuesta por:

1.  Aplicación Web (Vue.js)
2.  Backend API REST (Spring Boot)
3.  Aplicación Móvil Android
4.  Base de datos SQL Server
5.  Servicios externos (Cloudinary, JWT, 2FA)

Actualmente el proyecto ya cuenta con una **primera entrega funcional
del prototipo**, incluyendo:

-   Gestión de usuarios.
-   Gestión de materias.
-   Dashboard de estadísticas.
-   Sistema de autenticación.
-   Infraestructura desplegada.
-   Integración backend-web.

------------------------------------------------------------------------

# Arquitectura General

## Frontend Web

Responsable de:

-   Administración académica.
-   Gestión de contenidos.
-   Dashboards.
-   Gestión de usuarios.
-   Gestión de materias.
-   Administración general.

### Tecnologías

  Tecnología   Uso
  ------------ ---------------------
  Vue 3        Framework principal
  Vue Router   Navegación
  Pinia        Estado global
  Axios        Consumo de API
  ApexCharts   Dashboards
  CSS3         Estilos
  Vite         Build y desarrollo

------------------------------------------------------------------------

## Backend

API REST central del sistema.

### Tecnologías

  Tecnología        Uso
  ----------------- --------------------
  Java              Lenguaje principal
  Spring Boot       Backend
  Spring Security   Seguridad
  JWT               Autenticación
  Hibernate / JPA   Persistencia
  SQL Server        Base de datos
  Maven             Dependencias

------------------------------------------------------------------------

## Aplicación Android

Cliente móvil para estudiantes.

### Tecnologías previstas

  Tecnología        Uso
  ----------------- ------------------
  Android Studio    IDE
  Java              Desarrollo móvil
  Retrofit          Consumo API
  Material Design   UI
  JWT               Autenticación

La aplicación móvil consumirá los mismos endpoints que la web.

------------------------------------------------------------------------

# Estado Actual del Proyecto

## Completado

### Usuarios

CRUD funcional.

Incluye:

-   Registro.
-   Inicio de sesión.
-   Roles.
-   Relación usuario-materia.

### Materias

CRUD funcional.

Incluye:

-   Crear materia.
-   Editar materia.
-   Eliminar materia.
-   Relación usuario-materia.
-   Imagen de portada.

### Dashboard

Implementado.

Incluye:

-   Materias registradas.
-   Temas por materia.
-   Teorías por materia.
-   Ejercicios por materia.
-   Actividad de estudiantes.
-   Usuarios activos/inactivos.

### Seguridad

Implementado:

-   JWT.
-   Refresh Token.
-   2FA.
-   Trusted Devices.
-   Códigos de recuperación.

### Recursos

Implementado:

-   Cloudinary.
-   Carga de imágenes.
-   Asociación de imagen a materia.

------------------------------------------------------------------------

# Modelo Académico

La jerarquía académica es:

Materia └── Tema └── Subtema ├── Teoría └── Ejercicio

Relaciones:

-   Una materia contiene múltiples temas.
-   Un tema contiene múltiples subtemas.
-   Un subtema contiene teorías y ejercicios.

------------------------------------------------------------------------

# Endpoints Relevantes

## Materias

-   GET /materia
-   GET /materia/{id}
-   POST /materia
-   PUT /materia/{id}
-   DELETE /materia/{id}

## Usuario-Materia

-   GET /usuario-materia
-   POST /usuario-materia
-   GET /usuario-materia/usuario/{id}/materias

## Imágenes

-   POST /imagenes/subir

Parámetros:

-   file
-   idMateria

Resultado:

-   Sube imagen a Cloudinary.
-   Actualiza materia.slug con URL pública.

------------------------------------------------------------------------

# Convención Actual Importante

Actualmente:

materia.slug

se utiliza para almacenar:

-   URL de Cloudinary.

No se usa como slug SEO tradicional.

Ejemplo:

https://res.cloudinary.com/...

Esto es importante porque la web utiliza:

background-image

directamente desde dicho campo.

------------------------------------------------------------------------

# Infraestructura

## Backend

Desplegado en Azure.

## Base de datos

SQL Server.

## Recursos multimedia

Cloudinary.

------------------------------------------------------------------------

# Situación Actual de la Web

## Finalizado

-   Login.
-   Registro.
-   CRUD Usuarios.
-   CRUD Materias.
-   Dashboards.
-   Integración Cloudinary.
-   Navegación principal.

## Pendiente o en expansión

-   CRUD Temas.
-   CRUD Subtemas.
-   CRUD Teorías.
-   CRUD Ejercicios.
-   Mejoras UX/UI.
-   Reportes avanzados.
-   Analítica avanzada.

------------------------------------------------------------------------

# Consideraciones para Nuevos Desarrolladores

1.  La web utiliza Composition API.
2.  El estado global utiliza Pinia.
3.  Axios centraliza las llamadas HTTP.
4.  El backend sigue una arquitectura por capas:
    -   Controlador
    -   Servicio
    -   Repositorio
5.  La autenticación se basa en JWT.
6.  El sistema ya soporta 2FA.
7.  Las imágenes se almacenan en Cloudinary.
8.  Los dashboards utilizan ApexCharts.

------------------------------------------------------------------------

# Prioridades Posteriores al Prototipo

1.  Completar gestión académica.
2.  Mejorar experiencia móvil.
3.  Optimizar rendimiento.
4.  Incrementar cobertura de dashboards.
5.  Integrar completamente Android.
6.  Fortalecer monitoreo y métricas.
7.  Preparar despliegue para usuarios reales.

------------------------------------------------------------------------

# Información Importante del Proyecto

Smart Learn es el primer proyecto de una startup.

Por ello:

-   El alcance debe mantenerse controlado.
-   Se priorizan funcionalidades con alto impacto demostrable.
-   Debe privilegiarse la estabilidad antes que funcionalidades
    experimentales.
