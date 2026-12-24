import type { SiteContent } from "@toolsdevs/shared";
import { routes } from "@/app/routes";

export const es: SiteContent = {
  locale: "es",

  nav: [
    { label: "Servicios", href: routes.services },
    { label: "Proyectos", href: routes.projects },
    { label: "Cómo trabajamos", href: routes.process },
  ],

  hero: {
    eyebrow: "Desarrollo de software · Ciberseguridad · Tucumán, Argentina",
    title: "Creamos herramientas",
    subtitle: "Desarrollamos ideas, construimos soluciones.",
    description:
      "Transformamos los problemas de tu empresa en soluciones tecnológicas a medida — con la seguridad incorporada desde la primera línea de código.",
    ctaPrimary: { label: "Ver servicios", href: routes.services },
    ctaSecondary: { label: "Contactanos", href: routes.contact },
  },

  about: {
    eyebrow: "Quiénes somos",
    title: "Tres amigos, una misma idea",
    paragraphs: [
      "ToolsDevs nació de la mano de tres amigos y compañeros de la Facultad Regional Tucumán de la Universidad Tecnológica Nacional (UTN FRT), unidos por las mismas ganas: crecer y ofrecer al mercado soluciones que hasta entonces no existían, tanto para pequeñas como para grandes empresas.",
      "Somos una empresa joven que busca brindar servicios que le hagan la vida más fácil al comerciante y a cualquier empresa que necesite dar el salto hacia la tecnología, abriéndonos paso en el mercado con ideas frescas y soluciones a medida.",
    ],
    mission: {
      title: "Misión",
      text: "En ToolsDevs tomamos los problemas de nuestros clientes y los transformamos en soluciones tecnológicas de desarrollo y ciberseguridad, a medida y de vanguardia, que impulsan el crecimiento de su empresa.",
    },
    vision: {
      title: "Visión",
      text: "Ser una empresa referente en desarrollo tecnológico y ciberseguridad en todo el NOA, proyectando nuestras soluciones a nivel internacional, a través de la innovación constante y la creación de herramientas que resuelvan problemas reales del día a día.",
    },
  },

  team: {
    eyebrow: "Nuestro equipo",
    title: "Técnicos programadores, graduados de la UTN FRT",
    intro: "Trabajamos de manera integral en todas las áreas de la empresa.",
  },

  services: {
    eyebrow: "Qué hacemos",
    title: "Nuestros servicios",
    intro:
      "En ToolsDevs diseñamos y desarrollamos herramientas tecnológicas que ayudan a empresas y organizaciones a optimizar sus procesos, mejorar su productividad y afrontar los desafíos de la transformación digital.",
    groups: [
      {
        id: "desarrollo",
        title: "Desarrollo de Software",
        items: [
          "Desarrollo de sitios web institucionales",
          "Desarrollo de sistemas de gestión",
          "Desarrollo de aplicaciones web",
          "Desarrollo de aplicaciones de escritorio",
          "Automatización de procesos",
          "Integración de sistemas",
          "Soluciones SaaS (Software como Servicio)",
          "Desarrollo de herramientas a medida",
        ],
      },
      {
        id: "seguridad",
        title: "Ciberseguridad e Infraestructura",
        items: [
          "Auditorías de seguridad",
          "Seguridad en aplicaciones web",
          "Seguridad en redes Wi-Fi",
          "Infraestructura de redes",
          "Cableado estructurado",
          "Armado y organización de racks",
          "Implementación de buenas prácticas de seguridad",
        ],
      },
    ],
    callout:
      "Nuestro plus: desarrollamos cada aplicación web y de escritorio aplicando desde el diseño los mismos estándares de seguridad que utilizamos al auditar a nuestros clientes. La seguridad no se agrega al final: viene incorporada desde la primera línea de código.",
  },

  problems: {
    eyebrow: "Desafíos",
    title: "¿Qué problemas resolvemos?",
    intro:
      "La tecnología debe ser una herramienta para hacer crecer un negocio, no un obstáculo. En ToolsDevs ayudamos a resolver desafíos como:",
    items: [
      "Procesos manuales que consumen tiempo y recursos.",
      "Falta de organización de la información.",
      "Necesidad de digitalizar la operación de una empresa.",
      "Sitios web desactualizados o inexistentes.",
      "Sistemas que no se adaptan al crecimiento del negocio.",
      "Riesgos de seguridad informática.",
      "Redes poco eficientes o mal configuradas.",
      "Necesidad de centralizar información y automatizar tareas repetitivas.",
    ],
    callout:
      "Cada proyecto comienza entendiendo el problema del cliente para desarrollar una solución pensada específicamente para su realidad.",
  },

  process: {
    eyebrow: "Metodología",
    title: "¿Cómo trabajamos?",
    intro:
      "Creemos que un buen proyecto no comienza escribiendo código, sino entendiendo las necesidades de quien confía en nosotros. Por eso seguimos una metodología de trabajo clara y transparente:",
    steps: [
      {
        title: "Reunión inicial",
        text: "Escuchamos al cliente, comprendemos sus procesos y detectamos oportunidades de mejora.",
      },
      {
        title: "Análisis y planificación",
        text: "Estudiamos la mejor solución tecnológica, definimos el alcance del proyecto y elaboramos una propuesta personalizada.",
      },
      {
        title: "Diseño y desarrollo",
        text: "Construimos la herramienta utilizando tecnologías modernas y aplicando buenas prácticas de desarrollo y seguridad desde el inicio.",
      },
      {
        title: "Pruebas y validación",
        text: "Verificamos el correcto funcionamiento del sistema antes de su implementación.",
      },
      {
        title: "Implementación",
        text: "Ponemos la solución en funcionamiento acompañando al cliente durante todo el proceso.",
      },
      {
        title: "Soporte y mejora continua",
        text: "Continuamos brindando asistencia, mantenimiento y evolución del sistema para acompañar el crecimiento de la empresa.",
      },
    ],
  },

  projects: {
    eyebrow: "Trabajos realizados",
    title: "Proyectos que ya están online",
    intro:
      "Estos son algunos de los sitios y sistemas que construimos para clientes reales. Entrá y conocelos.",
    clientsEyebrow: "Empresas que confían en nosotros",
    comingSoonLabel: "Próximamente",
    visitLabel: "Visitar sitio",
    featured: {
      eyebrow: "Producto propio",
      name: "ToolsShop",
      tagline: "Tu tienda online y tu gestión, en un solo sistema",
      description:
        "Nuestro sistema destacado: una plataforma completa de e-commerce y gestión. Vendé online las 24 horas, controlá el stock entre sucursales, gestioná pedidos, clientes y roles, y tomá decisiones con datos reales. Todo con vistas separadas de administrador, vendedor y cliente.",
      badge: "Sistema destacado",
      cta: { label: "Quiero ToolsShop para mi empresa", href: routes.contact },
    },
    qupo: {
      eyebrow: "Producto propio",
      name: "QuPo",
      tagline: "Premiá a los clientes que vuelven",
      description:
        "QuPo es un sistema de fidelización: cada vez que un cliente vuelve a comprar o a atenderse en tu local, suma sellos o puntos. Cuando junta los necesarios, los cambia por los premios que vos elegiste: un descuento, un servicio gratis, un regalo. Es la tarjetita de cartón de toda la vida, pero en el celular y con todo anotado. Pensado para manicurías, barberías, peluquerías y comercios de barrio.",
      badge: "Nuevo",
      cta: { label: "Conocé QuPo", href: "https://qupo.com.ar" },
      secondaryCta: { label: "Quiero QuPo para mi negocio", href: routes.contact },
      steps: [
        "El cliente escanea el QR de tu local y queda anotado",
        "Cada vez que vuelve, suma sellos o puntos",
        "Cuando junta lo necesario, canjea el premio que vos elegiste",
      ],
      slides: [
        {
          image: "/qupo/01-que-es-qupo.webp",
          title: "La tarjetita de sellos, pero en el celular",
          description:
            "Esta es la página de QuPo. Acá la gente encuentra los locales adheridos y ve qué beneficios da cada uno. La idea es simple: el que vuelve a tu local gana algo. Así le das un motivo concreto para elegirte a vos y no al de enfrente.",
        },
        {
          image: "/qupo/02-sumate-con-qr.webp",
          title: "Tus clientes se suman con un QR",
          description:
            "Ponés el QR en el mostrador, lo imprimís o lo mandás por WhatsApp. El cliente lo escanea con la cámara del celular, se crea la cuenta en un minuto y ya queda anotado en tu local. No tiene que bajarse ninguna aplicación, y vos no tenés que cargar nada a mano.",
        },
        {
          image: "/qupo/03-tarjeta-en-el-celular.webp",
          title: "Su tarjeta, siempre en el bolsillo",
          description:
            "El cliente abre su tarjeta en el celular y ve cuántos sellos y puntos lleva, qué premios ya puede pedir y cuánto le falta para el próximo. Ver que le falta poco lo entusiasma a volver para completarla. Y se acabaron las tarjetas de cartón que se pierden o quedan olvidadas en un cajón.",
        },
        {
          image: "/qupo/04-cada-visita-suma.webp",
          title: "Cada vez que vuelve, suma",
          description:
            "Cuando el cliente viene, el que atiende busca su ficha o escanea su QR y marca el servicio que se hizo. Los sellos o puntos se suman solos. Si ya le alcanza para un premio, aparece el botón «Canjear» y se lo das en el momento, sin cuentas ni papelitos.",
        },
        {
          image: "/qupo/05-premios.webp",
          title: "Los premios los elegís vos",
          description:
            "Vos ponés las reglas, por ejemplo: 6 visitas = 20 % de descuento, o 150 puntos = una pedicura gratis. Podés usar sellos, puntos o las dos cosas. También podés regalar algo por el cumpleaños o premiar al que te trae un amigo. Elegí premios que te convengan y que al cliente le den ganas de volver.",
        },
        {
          image: "/qupo/06-clientes.webp",
          title: "Conocé a tus clientes",
          description:
            "Cada persona que se suma queda guardada con su nombre y su teléfono, y la encontrás en segundos. Se ve si se anotó sola con el QR o si la cargaste vos. Es tu propia lista de clientes, esa que antes quedaba en la memoria o en un cuaderno.",
        },
        {
          image: "/qupo/07-resumen.webp",
          title: "Sabé si te está funcionando",
          description:
            "Ves cuántas visitas tuviste, cuántos clientes distintos vinieron, cuántas tarjetas se completaron y cuántos premios entregaste, en las fechas que elijas. Así sabés con números, y no a ojo, si los premios te están trayendo a la gente de vuelta.",
        },
        {
          image: "/qupo/08-finanzas.webp",
          title: "Lo que entra y lo que sale",
          description:
            "Cada vez que cobrás un servicio queda anotado si te pagaron en efectivo, por transferencia o con tarjeta. Cargás también los gastos, como el alquiler o los insumos, y QuPo te muestra cuánto te quedó de ganancia en el período.",
        },
        {
          image: "/qupo/09-directorio.webp",
          title: "Más gente conoce tu local",
          description:
            "Tu negocio aparece en el directorio de QuPo con su descripción, su dirección y los premios que ofrece. Alguien que busca una manicuría o una barbería cerca te encuentra, y ya sabe qué beneficios tiene si se hace cliente.",
        },
      ],
    },
  },

  stack: {
    eyebrow: "Tecnologías",
    title: "Con qué trabajamos",
    intro:
      "Elegimos tecnologías modernas, con comunidad activa y soporte a largo plazo. No usamos algo porque esté de moda, sino porque el proyecto lo pide.",
    items: [
      { id: "react", name: "React", category: "frontend" },
      { id: "typescript", name: "TypeScript", category: "frontend" },
      { id: "tailwind", name: "Tailwind CSS", category: "frontend" },
      { id: "node", name: "Node.js", category: "backend" },
      { id: "express", name: "Express", category: "backend" },
      { id: "python", name: "Python", category: "backend" },
      { id: "postgresql", name: "PostgreSQL", category: "datos" },
      { id: "mysql", name: "MySQL", category: "datos" },
      { id: "docker", name: "Docker", category: "infraestructura" },
      { id: "linux", name: "Linux", category: "infraestructura" },
      { id: "nginx", name: "Nginx", category: "infraestructura" },
      { id: "redes", name: "Redes y cableado", category: "infraestructura" },
      { id: "auditorias", name: "Auditorías web", category: "seguridad" },
      { id: "hardening", name: "Hardening de servidores", category: "seguridad" },
      { id: "wifi", name: "Seguridad Wi-Fi", category: "seguridad" },
    ],
  },

  homeTeasers: {
    services: {
      eyebrow: "Servicios",
      title: "Soluciones a medida para tu empresa",
      highlights: [
        "Desarrollamos sistemas de gestión y automatizamos procesos repetitivos",
        "Creamos sitios web y aplicaciones con seguridad incorporada desde el diseño",
        "Ofrecemos soluciones SaaS con cuota mensual, sin inversión inicial alta",
      ],
      cta: { label: "Ver todos los servicios", href: routes.services },
    },
    process: {
      eyebrow: "Metodología",
      title: "Cómo encaramos cada proyecto",
      highlights: [
        "Empezamos escuchando: entendemos tu problema antes de escribir código",
        "Proponemos una solución a medida con alcance y presupuesto claro",
        "Te acompañamos en la implementación y después del lanzamiento",
      ],
      cta: { label: "Conocé nuestra metodología", href: routes.process },
    },
  },

  whyUs: {
    eyebrow: "Nos eligen porque...",
    title: "¿Por qué elegirnos?",
    intro:
      "Porque entendemos que cada empresa es diferente y creemos que la tecnología debe adaptarse al negocio, y no al revés. En ToolsDevs trabajamos como socios tecnológicos de nuestros clientes, involucrándonos en cada proyecto para desarrollar herramientas que generen resultados reales.",
    homeCta: { label: "Ver por qué nos eligen", href: routes.process },
    reasons: [
      "Desarrollamos soluciones completamente personalizadas.",
      "Analizamos cada necesidad antes de proponer una solución.",
      "Incorporamos seguridad desde el diseño del proyecto.",
      "Utilizamos tecnologías modernas y escalables.",
      "Brindamos comunicación directa con quienes desarrollan el sistema.",
      "Ofrecemos acompañamiento antes, durante y después de cada implementación.",
      "Trabajamos con compromiso, transparencia y orientación a resultados.",
      "Creamos herramientas pensadas para crecer junto a cada empresa.",
    ],
  },

  philosophy: {
    eyebrow: "Filosofía",
    title: "Nuestra filosofía",
    paragraphs: [
      "En ToolsDevs no creemos que todas las empresas necesiten el mismo sistema. Creemos que cada negocio tiene procesos, objetivos y desafíos propios.",
      "Por eso no desarrollamos soluciones genéricas: creamos herramientas tecnológicas pensadas para resolver problemas reales, simplificar el trabajo diario y acompañar el crecimiento de quienes confían en nosotros.",
    ],
    quote: "No vendemos software. Creamos herramientas.",
  },

  ui: {
    skipToContent: "Saltar al contenido",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    mainNav: "Principal",
    contactCta: "Contactanos",
    languageLabel: "Cambiar idioma",
    switchToLight: "Cambiar a tema claro",
    switchToDark: "Cambiar a tema oscuro",
    allProjects: "Ver todos los proyectos",
    notFoundTitle: "Esta página no existe",
    notFoundText:
      "El enlace puede estar mal escrito o la página pudo haberse movido. Volvé al inicio y seguí desde ahí.",
    notFoundCta: "Ir al inicio",
    contactHeading: "Convertimos el problema de tu empresa en una herramienta",
    contactText: "Contanos qué necesitás y te respondemos a la brevedad.",
    contactEyebrow: "Contacto",
    loading: "Cargando…",
    backToTop: "Volver arriba",
    form: {
      title: "Escribinos",
      nameLabel: "Nombre",
      emailLabel: "Email",
      companyLabel: "Empresa",
      phoneLabel: "Teléfono",
      messageLabel: "¿En qué te podemos ayudar?",
      optional: "opcional",
      submit: "Enviar consulta",
      sending: "Enviando…",
      successTitle: "¡Gracias por escribirnos!",
      successText: "Recibimos tu consulta y te respondemos a la brevedad.",
      errorGeneric:
        "No pudimos enviar la consulta. Probá de nuevo o escribinos por WhatsApp.",
      serviceLabel: "Servicio de interés",
    },
    diagnosis: {
      eyebrow: "Diagnóstico",
      title: "¿No sabés por dónde empezar?",
      intro:
        "Contanos un poco de tu negocio y en cinco pasos armamos una propuesta pensada para tu rubro. Cada respuesta ajusta lo que te recomendamos.",
      start: "Empezar",
      rubroStep: {
        id: "rubro",
        question: "¿A qué se dedica tu negocio?",
        options: [
          { id: "tienda", label: "Comercio, tienda o venta de productos" },
          { id: "salud", label: "Salud: consultorio, clínica o profesional" },
          { id: "gastronomia", label: "Gastronomía: restaurante, café o delivery" },
          { id: "profesional", label: "Estudio o servicios profesionales" },
          { id: "educacion", label: "Educación: instituto, academia o cursos" },
          { id: "industria", label: "Industria, logística o distribución" },
          { id: "institucion", label: "Institución, ONG u organización" },
          { id: "medios", label: "Medios, contenido o comunicación" },
          { id: "otro", label: "Otro rubro / todavía no encaja" },
        ],
      },
      branches: {
        tienda: [
          {
            id: "tienda1",
            question: "¿Cómo vendés hoy?",
            options: [
              { id: "local", label: "Solo en el local físico" },
              { id: "redes", label: "Por redes y WhatsApp" },
              { id: "online", label: "Ya tengo tienda online" },
              { id: "empezando", label: "Todavía no vendo, estoy empezando" },
            ],
          },
          {
            id: "tienda2",
            question: "¿Qué es lo que más te complica?",
            options: [
              { id: "stock", label: "Controlar el stock" },
              { id: "pedidos", label: "Tomar y organizar los pedidos" },
              { id: "encontrar", label: "Que me encuentren y compren online" },
              { id: "cobrar", label: "Cobrar y facturar" },
            ],
          },
        ],
        salud: [
          {
            id: "salud1",
            question: "¿Cómo manejás los turnos hoy?",
            options: [
              { id: "telefono", label: "Por teléfono o WhatsApp" },
              { id: "papel", label: "Con agenda en papel o planilla" },
              { id: "sistema", label: "Con un sistema, pero incómodo" },
              { id: "ninguno", label: "No manejo turnos" },
            ],
          },
          {
            id: "salud2",
            question: "¿Qué querés mejorar para tus pacientes?",
            options: [
              { id: "info", label: "Que encuentren info y especialidades" },
              { id: "autoturno", label: "Que saquen turno solos" },
              { id: "seguimiento", label: "Recordatorios y seguimiento" },
              { id: "confianza", label: "Presencia y confianza online" },
            ],
          },
        ],
        gastronomia: [
          {
            id: "gastro1",
            question: "¿Cómo recibís los pedidos?",
            options: [
              { id: "telefono", label: "Por teléfono y WhatsApp" },
              { id: "apps", label: "Por apps de delivery de terceros" },
              { id: "mostrador", label: "En el mostrador" },
              { id: "ninguno", label: "Todavía no vendo online" },
            ],
          },
          {
            id: "gastro2",
            question: "¿Qué te gustaría sumar?",
            options: [
              { id: "carta", label: "Carta digital siempre actualizada" },
              { id: "pedidos", label: "Pedidos online propios" },
              { id: "reservas", label: "Reservas de mesas" },
              { id: "fidelizar", label: "Fidelizar a los que vuelven" },
            ],
          },
        ],
        profesional: [
          {
            id: "prof1",
            question: "¿Cómo llegan hoy tus clientes?",
            options: [
              { id: "boca", label: "Recomendación de boca en boca" },
              { id: "redes", label: "Por redes sociales" },
              { id: "web", label: "Ya tengo web, pero floja" },
              { id: "poco", label: "Casi no llegan por internet" },
            ],
          },
          {
            id: "prof2",
            question: "¿Qué te ayudaría más?",
            options: [
              { id: "confianza", label: "Una web que dé confianza" },
              { id: "agenda", label: "Agendar consultas online" },
              { id: "automatizar", label: "Automatizar formularios y respuestas" },
              { id: "seguimiento", label: "Ordenar el seguimiento de clientes" },
            ],
          },
        ],
        educacion: [
          {
            id: "edu1",
            question: "¿Cómo se inscriben hoy tus alumnos?",
            options: [
              { id: "mensaje", label: "Por mensaje o teléfono" },
              { id: "formularios", label: "Con formularios sueltos" },
              { id: "sistema", label: "Con un sistema, pero limitado" },
              { id: "presencial", label: "Presencial únicamente" },
            ],
          },
          {
            id: "edu2",
            question: "¿Qué querés ofrecer?",
            options: [
              { id: "captar", label: "Mostrar la propuesta y captar alumnos" },
              { id: "pagos", label: "Inscripción y pagos online" },
              { id: "cursos", label: "Cursos y contenido online" },
              { id: "seguimiento", label: "Seguimiento de alumnos" },
            ],
          },
        ],
        industria: [
          {
            id: "ind1",
            question: "¿Cómo llevás la operación hoy?",
            options: [
              { id: "excel", label: "Con planillas de Excel" },
              { id: "papel", label: "Con papeles y WhatsApp" },
              { id: "sistema", label: "Un sistema, pero incompleto" },
              { id: "nada", label: "Sin un sistema claro" },
            ],
          },
          {
            id: "ind2",
            question: "¿Qué necesitás ordenar primero?",
            options: [
              { id: "stock", label: "Stock e inventario" },
              { id: "repartos", label: "Repartos y logística" },
              { id: "reportes", label: "Reportes y estadísticas" },
              { id: "integrar", label: "Integrar áreas que hoy no se hablan" },
            ],
          },
        ],
        institucion: [
          {
            id: "inst1",
            question: "¿Cuál es tu objetivo principal?",
            options: [
              { id: "comunicar", label: "Comunicar tu propuesta" },
              { id: "sumar", label: "Sumar miembros o afiliados" },
              { id: "eventos", label: "Organizar eventos o campañas" },
              { id: "transparencia", label: "Transparencia e información" },
            ],
          },
          {
            id: "inst2",
            question: "¿Cómo se comunican hoy?",
            options: [
              { id: "redes", label: "Solo por redes sociales" },
              { id: "web", label: "Con una web desactualizada" },
              { id: "boca", label: "De boca en boca" },
              { id: "nada", label: "Todavía no tenemos presencia" },
            ],
          },
        ],
        medios: [
          {
            id: "med1",
            question: "¿Dónde publicás hoy?",
            options: [
              { id: "redes", label: "Solo en redes sociales" },
              { id: "blog", label: "En un blog o web básica" },
              { id: "portal", label: "En un portal, pero lento o viejo" },
              { id: "empezando", label: "Recién empezamos" },
            ],
          },
          {
            id: "med2",
            question: "¿Qué te importa más?",
            options: [
              { id: "lectura", label: "Velocidad y experiencia de lectura" },
              { id: "autonomia", label: "Publicar fácil, sin depender de nadie" },
              { id: "audiencia", label: "Crecer en audiencia y SEO" },
              { id: "monetizar", label: "Sumar suscripciones o pauta" },
            ],
          },
        ],
        otro: [
          {
            id: "otro1",
            question: "¿Qué describe mejor tu situación?",
            options: [
              { id: "idea", label: "Tengo una idea nueva" },
              { id: "digitalizar", label: "Quiero digitalizar mi negocio" },
              { id: "problema", label: "Necesito resolver un problema puntual" },
              { id: "asesor", label: "Busco asesoramiento general" },
            ],
          },
          {
            id: "otro2",
            question: "¿Qué tenés hoy armado?",
            options: [
              { id: "nada", label: "Nada todavía" },
              { id: "redes", label: "Redes sociales" },
              { id: "web", label: "Una web básica" },
              { id: "sistema", label: "Un sistema que quedó corto" },
            ],
          },
        ],
      },
      commonSteps: [
        {
          id: "necesidad",
          question: "Para cerrar, ¿qué tipo de solución te imaginás?",
          options: [
            { id: "vender", label: "Vender online y mostrar mi catálogo" },
            { id: "gestion", label: "Ordenar la gestión: stock, pedidos y clientes" },
            { id: "presencia", label: "Una web profesional que me represente" },
            { id: "medida", label: "Un sistema o app a la medida de mi trabajo" },
            { id: "automatizar", label: "Automatizar tareas manuales y repetitivas" },
            { id: "seguridad", label: "Proteger mis datos, mi web o mi red" },
            { id: "infraestructura", label: "Mejorar mi red o infraestructura" },
            { id: "asesoramiento", label: "No estoy seguro, quiero asesoramiento" },
          ],
        },
        {
          id: "etapa",
          question: "¿Para cuándo lo necesitás?",
          options: [
            { id: "explorando", label: "Estoy explorando, sin apuro" },
            { id: "pronto", label: "En las próximas semanas" },
            { id: "urgente", label: "Lo antes posible, es urgente" },
          ],
        },
      ],
      back: "Atrás",
      resultTitle: "Lo que pensamos para vos",
      recommendations: {
        tienda:
          "Para un comercio como el tuyo, lo ideal es una tienda online con catálogo, carrito y control de stock —incluso entre sucursales—, más un panel para gestionar pedidos, clientes y ventas. Es justo lo que resuelve ToolsShop: vendés las 24 horas y ordenás la trastienda en un solo lugar.",
        salud:
          "Para un consultorio o centro de salud armamos un sitio claro con tus especialidades, profesionales y contacto directo por WhatsApp, y si lo necesitás, un sistema para ordenar turnos y pacientes. Que la gente encuentre todo sin tener que llamar.",
        gastronomia:
          "Para gastronomía combinamos una web apetecible con tu carta siempre actualizada y, si querés, pedidos online, reservas o delivery. Menos llamados y mensajes sueltos, más pedidos que entran ordenados.",
        profesional:
          "Para un estudio o servicio profesional, una web que transmita confianza y capte consultas, con la opción de automatizar turnos, formularios y el seguimiento de cada cliente. Que tu presencia digital trabaje por vos.",
        educacion:
          "Para una institución educativa, un sitio claro para mostrar tu propuesta e inscribir alumnos, y si sumás cursos online, una plataforma para gestionar contenidos, pagos y seguimiento. Que anotarse sea tan simple como un clic.",
        industria:
          "Para industria o logística desarrollamos sistemas de gestión a medida —stock, repartos, reportes en tiempo real— y automatizamos lo que hoy vive en planillas y mensajes. Una única fuente de verdad para todo el equipo.",
        institucion:
          "Para una institución u organización armamos una plataforma para comunicar tu propuesta, sumar miembros o afiliados y ordenar la información, como hicimos con el Partido Demócrata Progresista. Que tu mensaje llegue y la gente se sume fácil.",
        medios:
          "Para un medio o proyecto de contenido, un portal estilo revista, rápido y cómodo de leer, con tu propio panel para publicar sin depender de nadie, como La Posta 381. Que tu contenido sea el protagonista.",
        otro:
          "Trabajamos con rubros muy distintos, así que arrancamos escuchando tu caso y te proponemos la solución a medida —desarrollo, gestión, seguridad o infraestructura— que mejor encaje. Contanos y lo pensamos juntos.",
      },
      services: {
        vender: "Tienda online y control de stock (ToolsShop)",
        gestion: "Sistema de gestión (stock, pedidos y clientes)",
        presencia: "Sitio web institucional",
        medida: "Aplicación web a medida",
        automatizar: "Automatización de procesos",
        seguridad: "Ciberseguridad y auditoría",
        infraestructura: "Infraestructura y redes",
        asesoramiento: "Asesoramiento a medida",
      },
      toForm: "Hablemos de esto",
      restart: "Empezar de nuevo",
      progress: "Paso {current} de {total}",
    },
  },
};
