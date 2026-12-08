# Portafolio — Darwin Noriega Martinez

Portafolio web de **Darwin Noriega Martinez**, desarrollador de software enfocado en la construcción de soluciones sólidas, arquitectura limpia y desarrollo **Backend** con **Java** y **Spring Boot**.

## Acerca de mí

Desarrollador de software orientado a construir sistemas estructurados, escalables y funcionales, con interés en arquitecturas a la medida, servicios en la nube y automatización de procesos para resolver problemas reales.

### Stack tecnológico principal

- **Lenguajes y Backend:** Java, Spring Boot
- **Bases de datos:** PostgreSQL, MySQL
- **Frontend:** HTML, CSS, JavaScript, Bootstrap 5
- **Control de versiones y arquitectura:** Git / GitHub, MVC, JWT

## Interfaz del portafolio

- Subbarra de navegación por nombres debajo de la barra superior, con pestaña activa y ajuste en dos filas en móvil.
- El visor principal se limita a la altura de un escritorio y desplaza su contenido verticalmente, evitando que la página crezca de más.
- Cada proyecto y colaboración se presenta en **dos tarjetas**:
  - **Ficha del proyecto:** tipo de desarrollo, rol, descripción, logros, tecnologías y enlaces.
  - **Evidencia:** fragmento de código con resaltado, numeración de líneas y botón para copiar, o la lista de **endpoints REST** cuando la API está documentada con Swagger.
- Enlaces directos a **GitHub** (frontend/backend), **Swagger** y al **despliegue** cuando el proyecto está publicado.
- Carrusel horizontal con flechas, puntos de navegación, contador y soporte de teclado.
- Formulario de contacto que prepara el mensaje en el correo del autor y botón directo a **WhatsApp**.
- Diseño responsive para escritorio, tablet y móvil.

## Proyectos y colaboraciones destacados

### Proyectos

- **Aplicación Web — Aguapal:** desarrollo de backend para un sistema de facturación de servicio público (liquidación, generación e impresión de facturas, administración y gestión de clientes) con `Git`, `Java`, `Spring Boot`, `PostgreSQL` y `MVC`.
  - [Repositorio](https://github.com/DwDarwin/Sistema-Facturacion-Acueducto)

### Colaboraciones

- **Aplicativo Web Gestión de Nómina — KontAgro 2.0:** implementación de funcionalidades para la persistencia de datos de nómina y reportes en un sistema web agrícola (`Git`, `Java`, `Spring Boot`, `PostgreSQL`, `MVC`). Repositorio privado del cliente.
- **Ecommerce — Raíces del Valle:** desarrollo de la interfaz de catálogo, productos, carrito de compras y navbar; gestión de productos y seguridad con **JWT** (`Git`, `HTML`, `CSS`, `JavaScript`, `Java`, `Spring Boot`, `MySQL`, `Swagger`, `MVC`).
  - [Demo](https://raices-del-valle.dwmotog5.workers.dev/)
  - [API](https://raices-del-valle-api.onrender.com)
  - [Swagger](https://raices-del-valle-api.onrender.com/swagger-ui/index.html)
  - [Repositorio frontend](https://github.com/DwDarwin/Raices-del-valle)
  - [Repositorio backend](https://github.com/DwDarwin/raices-del-valle-backend)

## Contacto

- **Correo:** [darwinnoriega206@gmail.com](mailto:darwinnoriega206@gmail.com)
- **WhatsApp:** [+57 310 459 9665](https://wa.me/573104599665)

El formulario de la sección **Contáctame** arma un `mailto:` con el nombre, correo y mensaje del visitante, de modo que el envío se complete desde su propio cliente de correo. El botón de WhatsApp abre la conversación con el mensaje ya escrito.

## Cómo actualizar el contenido

Toda la información de las tarjetas está en `script.js`, en los arreglos `proyectosData` y `colaboracionesData`. Cada elemento admite estos campos:

```js
{
    titulo: 'Nombre del proyecto',
    rol: 'Rol desempeñado',
    tipo: 'backend', // 'backend' | 'frontend' | 'fullstack'
    periodo: '2025',
    descripcion: 'Descripción breve del proyecto.',
    logros: ['Punto clave 1', 'Punto clave 2'],
    contexto: 'Detalle de arquitectura, seguridad o despliegue.',
    tecnologias: ['Java', 'Spring Boot', 'PostgreSQL'],
    repoUrl: 'https://github.com/usuario/repositorio', // null si es privado
    repoUrlBackend: 'https://github.com/usuario/repositorio-backend', // opcional
    repoPrivado: false,
    demoUrl: 'https://mi-demo.com', // null si no está desplegado
    swaggerUrl: 'https://mi-api.com/swagger-ui/index.html', // opcional
    origenCodigo: 'repositorio', // 'repositorio' | 'adaptado' | 'ilustrativo'
    // Opción A: fragmentos de código
    codigo: [
        {
            archivo: 'MiServicio.java',
            lenguaje: 'java', // 'java' | 'javascript'
            lenguajeLabel: 'Java',
            codigo: `// fragmento de código`
        }
    ],
    // Opción B: endpoints REST (reemplaza a codigo)
    endpoints: [
        {
            grupo: 'Productos',
            rutas: [
                { metodo: 'GET', ruta: '/api/productos', desc: 'Listar catálogo' },
                { metodo: 'POST', ruta: '/api/productos', desc: 'Crear producto (ADMIN)' }
            ]
        }
    ]
}
```

Si un proyecto no tiene despliegue, deja `demoUrl: null`: la tarjeta mostrará el estado **Sin demo** en lugar de un enlace roto. Para repositorios privados usa `repoUrl: null` y `repoPrivado: true`. Si defines `endpoints`, la segunda tarjeta muestra la API en lugar del código; si además defines `swaggerUrl`, aparece el enlace a la documentación interactiva.

Para cambiar el correo o el WhatsApp del formulario, edita las constantes `CORREO_CONTACTO` y `WHATSAPP_CONTACTO` al final de `script.js` (el número va en formato internacional, sin `+`).
