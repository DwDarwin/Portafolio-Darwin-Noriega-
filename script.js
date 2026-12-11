document.addEventListener('DOMContentLoaded', () => {

    /* =========================================================================
       DATOS EDITABLES
       Cada elemento genera dos tarjetas: ficha del proyecto + evidencia de código.
       Campos principales:
       - tipo: 'backend' | 'frontend' | 'fullstack'
       - repoUrl: enlace al repositorio en GitHub (null si es privado)
       - demoUrl: enlace al despliegue (null si no está desplegado)
       - codigo: uno o varios fragmentos { archivo, lenguaje, lenguajeLabel, codigo }
       - endpoints: grupos de rutas REST { grupo, rutas: [{ metodo, ruta, desc }] } (reemplaza a codigo)
       - repoUrlBackend / swaggerUrl: enlaces adicionales opcionales
       - origenCodigo: 'repositorio' | 'adaptado' | 'ilustrativo'
       ========================================================================= */

    const proyectosData = [
        {
            titulo: 'Aplicación Web — Aguapal',
            rol: 'Desarrollo Backend · Sistema de facturación',
            tipo: 'backend',
            periodo: '2026',
            descripcion: 'Backend para el sistema de facturación de un servicio público: liquidación, generación e impresión de facturas, administración y manejo de clientes.',
            logros: [
                'Generación automática de facturas por periodo',
                'Liquidaciones y aplicación de beneficios',
                'Administración de suscriptores y cuentas de servicio'
            ],
            contexto: 'Arquitectura MVC con Spring Boot y Spring Data JPA sobre PostgreSQL.',
            tecnologias: ['Git', 'Java', 'Spring Boot', 'PostgreSQL', 'MVC'],
            repoUrl: 'https://github.com/DwDarwin/Sistema-Facturacion-Acueducto',
            demoUrl: null,
            origenCodigo: 'adaptado',
            codigo: [
                {
                    archivo: 'FacturacionService.java',
                    lenguaje: 'java',
                    lenguajeLabel: 'Java',
                    codigo: `@Transactional
public int generarPeriodo(YearMonth periodo) {
    int generadas = 0;

    for (CuentaServicio cuenta :
            cuentaRepository.findByEstado(EstadoCuenta.ACTIVA)) {
        // Evita duplicar la factura del mismo periodo
        boolean yaFacturada = facturaRepository
                .existsByCuentaServicioIdAndPeriodoAnioAndPeriodoMes(
                        cuenta.getId(),
                        periodo.getYear(),
                        periodo.getMonthValue());

        if (yaFacturada) continue;

        Factura factura = construirFactura(cuenta, periodo);
        facturaRepository.save(factura);
        generadas++;
    }

    return generadas;
}`
                }
            ]
        }
    ];

    const colaboracionesData = [
        {
            titulo: 'Ecommerce — Raíces del Valle',
            rol: 'Frontend + Backend · Catálogo y seguridad JWT',
            tipo: 'fullstack',
            periodo: '2026',
            descripcion: 'Interfaz de catálogo, productos, carrito de compras y navbar; gestión de productos y seguridad de la aplicación con JWT sobre una API REST.',
            logros: [
                'Catálogo, carrito y panel de administración',
                'Autenticación y autorización con JWT',
                'Frontend en Cloudflare y API en Render documentada con Swagger'
            ],
            contexto: 'API REST por capas (Controller → Service → Repository → MySQL) con Spring Security + JWT y documentación interactiva en Swagger.',
            tecnologias: ['Git', 'HTML', 'CSS', 'JavaScript', 'Java', 'Spring Boot', 'MySQL', 'JWT', 'Swagger', 'MVC'],
            repoUrl: 'https://github.com/DwDarwin/Raices-del-valle',
            repoUrlBackend: 'https://github.com/DwDarwin/raices-del-valle-backend',
            demoUrl: 'https://raices-del-valle.dwmotog5.workers.dev/',
            apiUrl: 'https://raices-del-valle-api.onrender.com',
            swaggerUrl: 'https://raices-del-valle-api.onrender.com/swagger-ui/index.html',
            endpoints: [
                {
                    grupo: 'Autenticación',
                    rutas: [
                        { metodo: 'POST', ruta: '/auth/registro', desc: 'Registro de clientes' },
                        { metodo: 'POST', ruta: '/auth/login', desc: 'Login y emisión del JWT' },
                        { metodo: 'POST', ruta: '/auth/restablecer-contrasena', desc: 'Recuperación de acceso' }
                    ]
                },
                {
                    grupo: 'Productos',
                    rutas: [
                        { metodo: 'GET', ruta: '/api/productos', desc: 'Listar catálogo' },
                        { metodo: 'GET', ruta: '/api/productos/buscar', desc: 'Búsqueda por nombre' },
                        { metodo: 'GET', ruta: '/api/productos/categoria/{categoria}', desc: 'Filtrar por categoría' },
                        { metodo: 'GET', ruta: '/api/productos/{id}', desc: 'Detalle del producto' },
                        { metodo: 'POST', ruta: '/api/productos', desc: 'Crear producto (ADMIN)' },
                        { metodo: 'PUT', ruta: '/api/productos/{id}', desc: 'Actualizar producto' },
                        { metodo: 'DELETE', ruta: '/api/productos/{id}', desc: 'Eliminación lógica' }
                    ]
                },
                {
                    grupo: 'Pedidos',
                    rutas: [
                        { metodo: 'POST', ruta: '/api/pedidos', desc: 'Registrar pedido' },
                        { metodo: 'GET', ruta: '/api/pedidos', desc: 'Listar pedidos' },
                        { metodo: 'GET', ruta: '/api/pedidos/codigo/{codigo}', desc: 'Seguimiento por código' },
                        { metodo: 'PATCH', ruta: '/api/pedidos/{id}/estado', desc: 'Cambiar estado' },
                        { metodo: 'DELETE', ruta: '/api/pedidos/{id}', desc: 'Eliminar pedido' }
                    ]
                },
                {
                    grupo: 'Usuarios',
                    rutas: [
                        { metodo: 'GET', ruta: '/api/usuarios', desc: 'Listar usuarios (ADMIN)' },
                        { metodo: 'PUT', ruta: '/api/usuarios/{id}', desc: 'Actualizar perfil' },
                        { metodo: 'PATCH', ruta: '/api/usuarios/{id}/estado', desc: 'Activar / desactivar cuenta' }
                    ]
                }
            ]
        },
        {
            titulo: 'Gestión de nómina — KontAgro 2.0',
            rol: 'Desarrollo Backend · Sistema de gestión agrícola',
            tipo: 'backend',
            periodo: '2026',
            descripcion: 'Implementación de funcionalidades para la persistencia de datos de nómina y reportes en el sistema web para la gestión agrícola.',
            logros: [
                'Persistencia de novedades y datos de nómina',
                'Reportes operativos del sistema agrícola',
                'Modelo relacional sobre PostgreSQL'
            ],
            contexto: 'Servicios REST y persistencia relacional para el módulo de nómina.',
            tecnologias: ['Git', 'Java', 'Spring Boot', 'PostgreSQL', 'MVC'],
            repoUrl: null,
            repoPrivado: true,
            demoUrl: null,
            origenCodigo: 'ilustrativo',
            codigo: [
                {
                    archivo: 'NominaService.java',
                    lenguaje: 'java',
                    lenguajeLabel: 'Java',
                    codigo: `@Transactional
public Nomina registrarNomina(NominaRequest request) {
    Empleado empleado = request.empleado();

    BigDecimal devengado = empleado.getSalarioBase()
            .add(request.horasExtra())
            .add(request.auxilioTransporte());
    BigDecimal deducciones = calcularDeducciones(devengado);

    Nomina nomina = new Nomina(
            empleado,
            request.periodo(),
            devengado,
            deducciones
    );
    return nominaRepository.save(nomina);
}`
                }
            ]
        }
    ];

    const trayectoriaData = [
        {
            periodo: '2026 - Actualidad',
            cargo: 'Proyectos de Software independientes',
            descripcion: 'Diseño y construcción de software web estructurados para soluciones a problemas específicos, aplicando buenas prácticas de desarrollo y metodologías ágiles para garantizar la calidad y eficiencia del producto final.'
        },
        {
            periodo: '2025 - 2026',
            cargo: 'Asistente de proyectos.',
            descripcion: '●	Participé activamente en la coordinación y requerimientos de los proyectos desarrollados por la compañía, ●	Gestioné la comunicación, seguimiento y requerimientos para más de 10 clientes activos del área de telecomunicaciones.'
        },

        {
            periodo: '2024 - 2025',
            cargo: 'Asistente de proyectos.',
            descripcion: '●	Participé activamente en la coordinación y requerimientos de los proyectos desarrollados por la compañía, ●	Gestioné la comunicación.'
        },
        {
            periodo: '2023 - 2024',
            cargo: 'Analista de proyecto.',
            descripcion: '● Lideré el levantamiento técnico de los proyectos de telecomunicaciones, logrando un 100% de aceptabilidad en los resultados.● Elaboré informes de seguimiento.●	Coordiné las liquidaciones de proyectos para la facturación de OC.'

        }
    ];

    /* =========================================================================
       UTILIDADES DE RENDERIZADO
       ========================================================================= */

    const TIPOS_PROYECTO = {
        backend: { label: 'Backend', icono: 'bi-hdd-stack', clase: 'is-backend' },
        frontend: { label: 'Frontend', icono: 'bi-window', clase: 'is-frontend' },
        fullstack: { label: 'Fullstack', icono: 'bi-layers', clase: 'is-fullstack' }
    };

    const CARACTERES_HTML = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };

    function escapeHtml(valor) {
        return String(valor ?? '').replace(/[&<>"']/g, caracter => CARACTERES_HTML[caracter]);
    }

    function escapeCodeLine(linea) {
        return linea
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    const PALABRAS_CLAVE = {
        java: /(\/\/.*$)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(@[A-Za-z_][\w.]*)|\b(abstract|boolean|break|case|catch|class|continue|default|do|double|else|enum|extends|final|finally|float|for|if|implements|import|instanceof|int|interface|long|new|null|package|private|protected|public|record|return|short|static|super|switch|this|throw|throws|try|var|void|while|true|false|String|List|BigDecimal|LocalDate|YearMonth|RoundingMode)\b|\b(\d+(?:\.\d+)?[fFdDlL]?)\b/g,
        javascript: /(\/\/.*$)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|(@[A-Za-z_][\w.]*)|\b(async|await|break|case|catch|class|const|continue|default|delete|do|else|export|extends|false|finally|for|from|function|if|import|in|instanceof|let|new|null|of|return|super|switch|this|throw|true|try|typeof|undefined|var|while|document|window|fetch|console)\b|\b(\d+(?:\.\d+)?[fFdDlL]?)\b/g
    };

    function resaltarLinea(linea, lenguaje) {
        const patron = PALABRAS_CLAVE[lenguaje];
        if (!patron) return escapeCodeLine(linea);

        const texto = escapeCodeLine(linea);
        return texto.replace(
            new RegExp(patron.source, 'g'),
            (coincidencia, comentario, cadena, anotacion, palabra, numero) => {
                if (comentario) return `<span class="tok-com">${comentario}</span>`;
                if (cadena) return `<span class="tok-str">${cadena}</span>`;
                if (anotacion) return `<span class="tok-ann">${anotacion}</span>`;
                if (palabra) return `<span class="tok-key">${palabra}</span>`;
                if (numero) return `<span class="tok-num">${numero}</span>`;
                return coincidencia;
            }
        );
    }

    function resaltarCodigo(codigo, lenguaje) {
        const lineas = String(codigo)
            .replace(/\r/g, '')
            .replace(/\t/g, '    ')
            .split('\n');

        return lineas.map((linea, indice) => {
            const contenido = resaltarLinea(linea, lenguaje) || '&nbsp;';
            return `<span class="code-line"><span class="code-line-no" aria-hidden="true">${indice + 1}</span><span class="code-line-text">${contenido}</span></span>`;
        }).join('');
    }

    function renderEnlacesProyecto(item) {
        const enlaces = [];

        if (item.repoUrl) {
            const etiquetaRepo = item.repoUrlBackend ? 'Frontend' : 'GitHub';
            enlaces.push(`<a class="project-link" href="${escapeHtml(item.repoUrl)}" target="_blank" rel="noopener noreferrer" title="Ver repositorio en GitHub">
                    <i class="bi bi-github" aria-hidden="true"></i><span>${etiquetaRepo}</span>
               </a>`);
        } else {
            enlaces.push(`<span class="project-link is-disabled" title="${item.repoPrivado ? 'Repositorio privado del cliente' : 'Repositorio no disponible'}">
                    <i class="bi bi-github" aria-hidden="true"></i><span>${item.repoPrivado ? 'Privado' : 'Sin repo'}</span>
               </span>`);
        }

        if (item.repoUrlBackend) {
            enlaces.push(`<a class="project-link" href="${escapeHtml(item.repoUrlBackend)}" target="_blank" rel="noopener noreferrer" title="Ver repositorio del backend">
                    <i class="bi bi-github" aria-hidden="true"></i><span>Backend</span>
               </a>`);
        }

        if (item.swaggerUrl) {
            enlaces.push(`<a class="project-link project-link--swagger" href="${escapeHtml(item.swaggerUrl)}" target="_blank" rel="noopener noreferrer" title="Abrir documentación Swagger">
                    <i class="bi bi-braces" aria-hidden="true"></i><span>Swagger</span>
               </a>`);
        }

        const enlaceDemo = item.demoUrl
            ? `<a class="project-link" href="${escapeHtml(item.demoUrl)}" target="_blank" rel="noopener noreferrer" title="Abrir despliegue">
                    <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i><span>Demo</span>
               </a>`
            : `<span class="project-link is-disabled" title="Proyecto sin despliegue público">
                    <i class="bi bi-cloud-slash" aria-hidden="true"></i><span>Sin demo</span>
               </span>`;

        enlaces.push(enlaceDemo);

        return enlaces.join('');
    }

    function renderTarjetaEndpoints(item) {
        const grupos = item.endpoints;
        const total = grupos.reduce((cantidad, grupo) => cantidad + grupo.rutas.length, 0);
        const swagger = item.swaggerUrl
            ? `<a class="code-copy endpoint-doc-link" href="${escapeHtml(item.swaggerUrl)}" target="_blank" rel="noopener noreferrer" title="Abrir documentación Swagger">
                    <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i><span>Swagger</span>
               </a>`
            : '';

        return `
            <article class="code-card endpoints-card" aria-label="Endpoints de la API de ${escapeHtml(item.titulo)}">
                <div class="code-card-top">
                    <span class="code-card-label"><i class="bi bi-hdd-network" aria-hidden="true"></i> endpoints_api</span>
                    <span class="code-lang-pill">REST</span>
                </div>
                <div class="code-body endpoint-body">
                    ${grupos.map(grupo => `
                        <section class="endpoint-group">
                            <h4 class="endpoint-group-title">
                                <i class="bi bi-folder2-open" aria-hidden="true"></i>${escapeHtml(grupo.grupo)}
                            </h4>
                            <ul class="endpoint-list">
                                ${grupo.rutas.map(ruta => `
                                    <li class="endpoint-row">
                                        <span class="endpoint-method method-${escapeHtml(ruta.metodo.toLowerCase())}">${escapeHtml(ruta.metodo)}</span>
                                        <code class="endpoint-path">${escapeHtml(ruta.ruta)}</code>
                                        <span class="endpoint-desc">${escapeHtml(ruta.desc)}</span>
                                    </li>
                                `).join('')}
                            </ul>
                        </section>
                    `).join('')}
                </div>
                <div class="code-card-footer">
                    <span class="code-origin">
                        <i class="bi bi-check2-circle" aria-hidden="true"></i>
                        ${total} endpoints documentados
                    </span>
                    ${swagger}
                </div>
            </article>
        `;
    }

    function renderTarjetaEvidencia(item) {
        if (Array.isArray(item.endpoints) && item.endpoints.length) {
            return renderTarjetaEndpoints(item);
        }
        return renderTarjetaCodigo(item);
    }

    function renderTarjetaCodigo(item) {
        const tipo = TIPOS_PROYECTO[item.tipo] || TIPOS_PROYECTO.backend;
        const fragmentos = Array.isArray(item.codigo) ? item.codigo : [];
        if (!fragmentos.length) return '';

        const primerFragmento = fragmentos[0];
        const tienePestanas = fragmentos.length > 1;
        const origen = item.origenCodigo || 'repositorio';
        const esIlustrativo = origen === 'ilustrativo';
        const esAdaptado = origen === 'adaptado';
        const textoOrigen = esIlustrativo
            ? 'Fragmento ilustrativo de la solución'
            : esAdaptado
                ? 'Fragmento adaptado del proyecto'
                : 'Fragmento del repositorio';
        const iconoOrigen = (esIlustrativo || esAdaptado) ? 'bi-info-circle' : 'bi-check2-circle';
        const claseOrigen = esIlustrativo ? 'is-illustrative' : esAdaptado ? 'is-adapted' : '';

        const pestanas = tienePestanas
            ? `<div class="code-tabs" role="tablist" aria-label="Fragmentos de código de ${escapeHtml(item.titulo)}">
                    ${fragmentos.map((fragmento, indice) => `
                        <button class="code-tab ${indice === 0 ? 'active' : ''}" type="button" role="tab"
                            aria-selected="${indice === 0}" data-tab="${indice}"
                            data-lang="${escapeHtml(fragmento.lenguajeLabel || fragmento.lenguaje)}">
                            <i class="bi bi-file-earmark-code" aria-hidden="true"></i>${escapeHtml(fragmento.archivo)}
                        </button>
                    `).join('')}
               </div>`
            : '';

        const paneles = fragmentos.map((fragmento, indice) => `
            <pre class="code-pane ${indice === 0 ? 'active' : ''}" data-pane="${indice}" role="tabpanel" aria-label="${escapeHtml(fragmento.archivo)}">${resaltarCodigo(fragmento.codigo, fragmento.lenguaje)}</pre>
        `).join('');

        return `
            <article class="code-card" aria-label="Evidencia de código de ${escapeHtml(item.titulo)}">
                <div class="code-card-top">
                    <span class="code-card-label"><i class="bi bi-code-slash" aria-hidden="true"></i> evidencia_codigo</span>
                    <span class="code-lang-pill" data-code-lang>${escapeHtml(primerFragmento.lenguajeLabel || primerFragmento.lenguaje)}</span>
                </div>
                ${pestanas}
                <div class="code-body">
                    ${paneles}
                </div>
                <div class="code-card-footer">
                    <span class="code-origin ${claseOrigen}">
                        <i class="bi ${iconoOrigen}" aria-hidden="true"></i>
                        ${textoOrigen}
                    </span>
                    <button class="code-copy" type="button" title="Copiar fragmento de código">
                        <i class="bi bi-clipboard" aria-hidden="true"></i><span>Copiar</span>
                    </button>
                </div>
            </article>
        `;
    }

    function renderProyecto(item) {
        const tipo = TIPOS_PROYECTO[item.tipo] || TIPOS_PROYECTO.backend;
        const logros = Array.isArray(item.logros) ? item.logros : [];
        const tecnologias = Array.isArray(item.tecnologias) ? item.tecnologias : [];
        const tieneEvidencia = (Array.isArray(item.codigo) && item.codigo.length > 0)
            || (Array.isArray(item.endpoints) && item.endpoints.length > 0);

        return `
            <div class="project-slide ${tieneEvidencia ? '' : 'project-slide--single'}">
                <article class="project-card" aria-label="Ficha de ${escapeHtml(item.titulo)}">
                    <div class="project-card-body">
                        <div class="project-card-top">
                            <span class="project-type-badge ${tipo.clase}">
                                <i class="bi ${tipo.icono}" aria-hidden="true"></i>${tipo.label}
                            </span>
                            <span class="project-period">${escapeHtml(item.periodo)}</span>
                        </div>
                        <h3 class="project-title">${escapeHtml(item.titulo)}</h3>
                        <p class="project-role">${escapeHtml(item.rol)}</p>
                        <p class="project-description">${escapeHtml(item.descripcion)}</p>
                        <ul class="project-highlights">
                            ${logros.map(logro => `
                                <li>
                                    <i class="bi bi-check2-circle" aria-hidden="true"></i>
                                    <span>${escapeHtml(logro)}</span>
                                </li>
                            `).join('')}
                        </ul>
                        ${item.contexto ? `
                            <div class="project-context">
                                <i class="bi bi-diagram-3" aria-hidden="true"></i>
                                <span>${escapeHtml(item.contexto)}</span>
                            </div>
                        ` : ''}
                    </div>
                    <div class="project-card-footer">
                        <div class="d-flex flex-wrap gap-1">
                            ${tecnologias.map(tech => `<span class="tech-badge">${escapeHtml(tech)}</span>`).join('')}
                        </div>
                        <div class="project-links">
                            ${renderEnlacesProyecto(item)}
                        </div>
                    </div>
                </article>
                ${renderTarjetaEvidencia(item)}
            </div>
        `;
    }

    function renderCards(containerId, items) {
        const container = document.getElementById(containerId);
        if (!container) return;
        container.innerHTML = items.map(renderProyecto).join('');
    }

    function renderTimeline(containerId, items) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = items.map((item, indice) => {
            const esActual = indice === 0;
            const anio = (String(item.periodo || '').match(/\d{4}/) || [''])[0];
            const puntos = String(item.descripcion || '')
                .split('●')
                .map(texto => texto.trim())
                .filter(Boolean);

            return `
                <article class="timeline-item ${esActual ? 'is-current' : ''}">
                    <span class="timeline-node" aria-hidden="true">${String(indice + 1).padStart(2, '0')}</span>
                    <div class="timeline-card">
                        <span class="timeline-watermark" aria-hidden="true">${escapeHtml(anio)}</span>
                        <div class="timeline-meta">
                            <span class="timeline-year">${escapeHtml(item.periodo)}</span>
                            ${esActual ? '<span class="timeline-now"><span class="timeline-now-dot" aria-hidden="true"></span>En curso</span>' : ''}
                        </div>
                        <h4 class="timeline-role">${escapeHtml(item.cargo)}</h4>
                        <ul class="timeline-points">
                            ${puntos.map(punto => `<li>${escapeHtml(punto)}</li>`).join('')}
                        </ul>
                    </div>
                </article>
            `;
        }).join('');
    }

    renderCards('projects-track', proyectosData);
    renderCards('collabs-track', colaboracionesData);
    renderTimeline('timeline-track', trayectoriaData);


    /* =========================================================================
       CARRUSEL DE PROYECTOS Y COLABORACIONES
       ========================================================================= */

    function setupCarousel({ trackId, prevId, nextId, dotsId, counterId }) {
        const track = document.getElementById(trackId);
        const prevBtn = document.getElementById(prevId);
        const nextBtn = document.getElementById(nextId);
        const dots = document.getElementById(dotsId);
        const counter = document.getElementById(counterId);
        if (!track || !dots || !counter) return;

        const slides = Array.from(track.querySelectorAll('.project-slide'));
        const total = slides.length;
        if (!total) return;

        const controls = prevBtn ? prevBtn.closest('.carousel-controls') : null;
        const meta = track.closest('.content-section')?.querySelector('.slider-meta');

        if (total <= 1) {
            if (controls) controls.classList.add('is-hidden');
            if (meta) meta.classList.add('is-hidden');
        }

        dots.innerHTML = slides.map((_, indice) => `
            <button class="slider-dot ${indice === 0 ? 'active' : ''}" type="button"
                data-index="${indice}" aria-label="Ir al proyecto ${indice + 1}"
                aria-current="${indice === 0}"></button>
        `).join('');

        function posicionDe(indice) {
            const slide = slides[indice];
            const posicionTrack = track.getBoundingClientRect().left;
            return slide.getBoundingClientRect().left - posicionTrack + track.scrollLeft;
        }

        function indiceActual() {
            const posicionTrack = track.getBoundingClientRect().left;
            let cercano = 0;
            let distanciaMinima = Infinity;

            slides.forEach((slide, indice) => {
                const distancia = Math.abs(slide.getBoundingClientRect().left - posicionTrack);
                if (distancia < distanciaMinima) {
                    distanciaMinima = distancia;
                    cercano = indice;
                }
            });

            return cercano;
        }

        function actualizarUI() {
            const indice = indiceActual();

            dots.querySelectorAll('.slider-dot').forEach((dot, posicion) => {
                const activo = posicion === indice;
                dot.classList.toggle('active', activo);
                dot.setAttribute('aria-current', String(activo));
            });

            counter.textContent = `${String(indice + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

            if (prevBtn) prevBtn.disabled = indice === 0;
            if (nextBtn) nextBtn.disabled = indice === total - 1;
        }

        function irA(indice) {
            const destino = Math.min(total - 1, Math.max(0, indice));
            track.scrollTo({ left: posicionDe(destino), behavior: 'smooth' });
        }

        if (prevBtn) prevBtn.addEventListener('click', () => irA(indiceActual() - 1));
        if (nextBtn) nextBtn.addEventListener('click', () => irA(indiceActual() + 1));

        dots.addEventListener('click', evento => {
            const dot = evento.target.closest('.slider-dot');
            if (!dot) return;
            irA(Number(dot.dataset.index));
        });

        let framePendiente = false;
        track.addEventListener('scroll', () => {
            if (framePendiente) return;
            framePendiente = true;
            requestAnimationFrame(() => {
                actualizarUI();
                framePendiente = false;
            });
        }, { passive: true });

        track.addEventListener('keydown', evento => {
            if (evento.key === 'ArrowRight') {
                evento.preventDefault();
                irA(indiceActual() + 1);
            } else if (evento.key === 'ArrowLeft') {
                evento.preventDefault();
                irA(indiceActual() - 1);
            }
        });

        window.addEventListener('resize', actualizarUI);
        actualizarUI();
    }

    setupCarousel({
        trackId: 'projects-track',
        prevId: 'prev-project',
        nextId: 'next-project',
        dotsId: 'projects-dots',
        counterId: 'projects-counter'
    });

    setupCarousel({
        trackId: 'collabs-track',
        prevId: 'prev-collab',
        nextId: 'next-collab',
        dotsId: 'collabs-dots',
        counterId: 'collabs-counter'
    });


    /* =========================================================================
       PESTAÑAS DE CÓDIGO + COPIAR FRAGMENTO
       ========================================================================= */

    function activarPestanaCodigo(tab) {
        const tarjeta = tab.closest('.code-card');
        if (!tarjeta) return;

        const indice = tab.dataset.tab;

        tarjeta.querySelectorAll('.code-tab').forEach(t => {
            const activo = t === tab;
            t.classList.toggle('active', activo);
            t.setAttribute('aria-selected', String(activo));
        });

        tarjeta.querySelectorAll('.code-pane').forEach(panel => {
            panel.classList.toggle('active', panel.dataset.pane === indice);
        });

        const etiquetaLenguaje = tarjeta.querySelector('[data-code-lang]');
        if (etiquetaLenguaje && tab.dataset.lang) {
            etiquetaLenguaje.textContent = tab.dataset.lang;
        }
    }

    async function copiarAlPortapapeles(texto) {
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(texto);
                return true;
            }
        } catch (error) {
            // Se intenta el método alternativo
        }

        const area = document.createElement('textarea');
        area.value = texto;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();

        let copiado = false;
        try {
            copiado = document.execCommand('copy');
        } catch (error) {
            copiado = false;
        }

        area.remove();
        return copiado;
    }

    document.addEventListener('click', async evento => {
        const tab = evento.target.closest('.code-tab');
        if (tab) {
            activarPestanaCodigo(tab);
            return;
        }

        const botonCopiar = evento.target.closest('.code-copy');
        if (!botonCopiar) return;

        const tarjeta = botonCopiar.closest('.code-card');
        const panelActivo = tarjeta?.querySelector('.code-pane.active');
        if (!panelActivo) return;

        const texto = Array.from(panelActivo.querySelectorAll('.code-line-text'))
            .map(linea => linea.textContent.replace(/\u00a0/g, ' '))
            .join('\n');

        const contenidoOriginal = botonCopiar.innerHTML;
        const copiado = await copiarAlPortapapeles(texto);

        botonCopiar.innerHTML = copiado
            ? '<i class="bi bi-check2" aria-hidden="true"></i><span>Copiado</span>'
            : '<i class="bi bi-x-circle" aria-hidden="true"></i><span>Error</span>';
        botonCopiar.disabled = true;

        setTimeout(() => {
            botonCopiar.innerHTML = contenidoOriginal;
            botonCopiar.disabled = false;
        }, 1600);
    });


    /* =========================================================================
       NAVEGACIÓN, SINCRONIZACIÓN Y AUTO-SCROLL
       ========================================================================= */

    const navItems = document.querySelectorAll('.subnav-item');
    const sections = document.querySelectorAll('.content-section');
    const windowTitle = document.getElementById('window-title');
    const windowIcon = document.getElementById('window-icon');
    const viewport = document.getElementById('contenedor-5');
    const subnav = document.querySelector('.subnav');
    const subnavShell = document.querySelector('.subnav-shell');

    function actualizarIndicadoresSubnav() {
        if (!subnav || !subnavShell) return;

        const desplazamientoMax = subnav.scrollWidth - subnav.clientWidth;
        const esDesplazable = desplazamientoMax > 2;

        subnavShell.classList.toggle('is-scrollable', esDesplazable);
        subnavShell.classList.toggle('is-at-start', !esDesplazable || subnav.scrollLeft <= 2);
        subnavShell.classList.toggle('is-at-end', !esDesplazable || subnav.scrollLeft >= desplazamientoMax - 2);
    }

    function centrarItemSubnav(item) {
        if (!subnav || !item || subnav.scrollWidth <= subnav.clientWidth + 2) return;

        const navRect = subnav.getBoundingClientRect();
        const itemRect = item.getBoundingClientRect();
        const delta = (itemRect.left + itemRect.width / 2) - (navRect.left + navRect.width / 2);

        subnav.scrollTo({ left: subnav.scrollLeft + delta, behavior: 'smooth' });
    }

    if (subnav) {
        subnav.addEventListener('scroll', actualizarIndicadoresSubnav, { passive: true });
        window.addEventListener('resize', actualizarIndicadoresSubnav);
        window.addEventListener('load', actualizarIndicadoresSubnav);
        requestAnimationFrame(actualizarIndicadoresSubnav);
    }

    const subnavHint = document.querySelector('.subnav-scroll-hint');
    if (subnav && subnavHint) {
        subnavHint.addEventListener('click', () => {
            const paso = Math.max(140, subnav.clientWidth * 0.75);
            subnav.scrollBy({ left: paso, behavior: 'smooth' });
        });
    }

    const windowIcons = {
        'view-quien-soy': 'bi-person-badge',
        'view-proyectos': 'bi-code-slash',
        'view-colaboraciones': 'bi-people',
        'view-tecnologias': 'bi-stack',
        'view-trayectoria': 'bi-briefcase',
        'view-proyecto-vida': 'bi-compass',
        'view-contactame': 'bi-envelope'
    };

    function activarSeccion(targetId, titleText, shouldScroll = true) {

        windowTitle.textContent = titleText;
        if (windowIcon && windowIcons[targetId]) {
            windowIcon.className = `bi ${windowIcons[targetId]} window-title-icon`;
        }

        navItems.forEach(item => {
            const activo = item.dataset.target === targetId;
            item.classList.toggle('active', activo);
            item.setAttribute('aria-current', String(activo));
        });

        sections.forEach(sec => {
            sec.classList.toggle('active', sec.id === targetId);
        });

        if (shouldScroll) {
            if (viewport) {
                viewport.scrollTop = 0;
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            activarSeccion(item.dataset.target, item.dataset.title, true);
            centrarItemSubnav(item);
            actualizarIndicadoresSubnav();
        });
    });

    function setupHorizontalScroll(prevBtnId, nextBtnId, trackId, scrollAmount) {
        const prevBtn = document.getElementById(prevBtnId);
        const nextBtn = document.getElementById(nextBtnId);
        const track = document.getElementById(trackId);

        if (prevBtn && nextBtn && track) {
            prevBtn.addEventListener('click', () => {
                track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            });
            nextBtn.addEventListener('click', () => {
                track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            });
        }
    }

    setupHorizontalScroll('prev-timeline', 'next-timeline', 'timeline-track', 298);


    // FORMULARIO DE CONTACTO
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');
    const btnWhatsapp = document.getElementById('send-whatsapp');
    const CORREO_CONTACTO = 'darwinnoriega206@gmail.com';
    const WHATSAPP_CONTACTO = '573104599665';

    function datosContacto() {
        return {
            nombre: document.getElementById('sender-name')?.value.trim() || '',
            email: document.getElementById('sender-email')?.value.trim() || '',
            mensaje: document.getElementById('sender-message')?.value.trim() || ''
        };
    }

    function mostrarFeedback(texto, tipo = 'ok') {
        if (!formFeedback) return;
        formFeedback.textContent = texto;
        formFeedback.classList.toggle('is-error', tipo === 'error');
        clearTimeout(mostrarFeedback.timer);
        mostrarFeedback.timer = setTimeout(() => {
            formFeedback.textContent = '';
            formFeedback.classList.remove('is-error');
        }, 7000);
    }

    if (contactForm) {
        const emailInput = document.getElementById('sender-email');

        contactForm.addEventListener('input', () => {
            if (formFeedback?.classList.contains('is-error')) {
                formFeedback.textContent = '';
                formFeedback.classList.remove('is-error');
            }
        });

        contactForm.addEventListener('submit', (evento) => {
            evento.preventDefault();
            const { nombre, email, mensaje } = datosContacto();

            if (!email || !mensaje) {
                mostrarFeedback('Completa tu correo y el mensaje para continuar.', 'error');
                return;
            }

            if (emailInput && !emailInput.checkValidity()) {
                mostrarFeedback('Escribe un correo electrónico válido.', 'error');
                return;
            }

            const asunto = `Contacto desde el portafolio${nombre ? ` — ${nombre}` : ''}`;
            const cuerpo = [
                nombre ? `Nombre: ${nombre}` : '',
                `Correo: ${email}`,
                '',
                mensaje
            ].filter((linea, indice) => linea !== '' || indice === 2).join('\n');

            window.location.href = `mailto:${CORREO_CONTACTO}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
            mostrarFeedback(`Mensaje preparado. Se abrirá tu cliente de correo dirigido a ${CORREO_CONTACTO}.`);
        });

        if (btnWhatsapp) {
            btnWhatsapp.addEventListener('click', () => {
                const { nombre, email, mensaje } = datosContacto();
                const presentacion = nombre
                    ? `Hola Darwin, soy ${nombre}.`
                    : 'Hola Darwin, vi tu portafolio.';
                const texto = [
                    presentacion,
                    mensaje || 'Me gustaría hablar contigo sobre un proyecto.',
                    email ? `Mi correo: ${email}` : ''
                ].filter(Boolean).join('\n\n');

                window.open(`https://wa.me/${WHATSAPP_CONTACTO}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
                mostrarFeedback('Abriendo WhatsApp con tu mensaje listo para enviar.');
            });
        }
    }
});
