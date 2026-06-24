export const trustMessages = [
  "100 % online",
  "Para PVC y aluminio",
  "Sin instalaciones complejas",
  "Desde el taller, oficina o terreno",
  "Acompañamiento comercial para Latinoamérica",
] as const;

export const problems = [
  {
    title: "Cálculos repetitivos",
    description:
      "Cada proyecto exige volver a calcular perfiles, herrajes y vidrios desde cero.",
  },
  {
    title: "Cotizaciones lentas",
    description:
      "El cliente espera una respuesta rápida y el proceso manual retrasa el cierre.",
  },
  {
    title: "Errores en medidas y materiales",
    description:
      "Un dato mal copiado puede generar compras incorrectas o retrabajos en taller.",
  },
  {
    title: "Compras innecesarias",
    description:
      "Sin un listado claro, es fácil pedir de más o de menos material.",
  },
  {
    title: "Información dispersa",
    description:
      "Medidas en un archivo, cotización en otro y fabricación en una tercera fuente.",
  },
  {
    title: "Dependencia de una sola persona",
    description:
      "Si quien cotiza no está disponible, el flujo comercial se detiene.",
  },
  {
    title: "Respuesta lenta al cliente",
    description:
      "Revisar planillas y recalcular retrasa la entrega de propuestas comerciales.",
  },
  {
    title: "Presentaciones poco profesionales",
    description:
      "Cotizaciones improvisadas no reflejan el nivel real de tu empresa.",
  },
] as const;

export const beforeItems = [
  "Planillas dispersas",
  "Cálculos manuales",
  "Información duplicada",
  "Cotizaciones lentas",
  "Mayor riesgo de errores",
] as const;

export const afterItems = [
  "Información centralizada",
  "Cotizaciones profesionales",
  "Materiales claramente identificados",
  "Resumen de vidrios",
  "Pautas para fabricación",
  "Acceso online",
] as const;

export const processSteps = [
  {
    step: 1,
    title: "Crea tu cuenta",
    description: "Regístrate y accede a la plataforma online de NuveraPRO.",
  },
  {
    step: 2,
    title: "Configura tu empresa y logo",
    description: "Personaliza cotizaciones con la identidad de tu negocio.",
  },
  {
    step: 3,
    title: "Selecciona marcas y series",
    description: "Elige los perfiles y sistemas que utilizas en tus proyectos.",
  },
  {
    step: 4,
    title: "Ingresa el diseño y las medidas",
    description: "Define el tipo de ventana y las dimensiones del proyecto.",
  },
  {
    step: 5,
    title: "Genera la cotización",
    description: "Obtén una propuesta comercial clara para tu cliente.",
  },
  {
    step: 6,
    title: "Obtén materiales, vidrios y pautas",
    description: "Accede al listado de materiales y pautas de corte para fabricar.",
  },
] as const;

export const features = [
  {
    id: "cotizaciones",
    title: "Cotizaciones profesionales",
    what: "Genera propuestas comerciales con el logo y datos de tu empresa.",
    problem:
      "Evita documentos improvisados que no transmiten confianza al cliente.",
    result: "Entregas cotizaciones claras y presentables en menos tiempo.",
    icon: "file-text" as const,
  },
  {
    id: "materiales",
    title: "Listado de materiales",
    what: "Identifica perfiles, herrajes y componentes necesarios por proyecto.",
    problem: "Reduce la incertidumbre al momento de comprar material.",
    result: "Compras con mayor claridad y menos idas y vueltas con proveedores.",
    icon: "list" as const,
  },
  {
    id: "vidrios",
    title: "Resumen de vidrios",
    what: "Consolida medidas y cantidades de vidrios por proyecto.",
    problem: "Evita errores al pedir o cortar vidrios.",
    result: "Facilita la coordinación entre venta, compras y fabricación.",
    icon: "grid" as const,
  },
  {
    id: "pautas",
    title: "Pautas de corte",
    what: "Obtén orientación para cortar perfiles según el diseño cotizado.",
    problem: "Disminuye retrabajos por cortes mal calculados.",
    result: "El taller recibe información más ordenada para fabricar.",
    icon: "ruler" as const,
  },
  {
    id: "materiales-tipo",
    title: "PVC y aluminio",
    what: "Trabaja con los sistemas de perfiles que utiliza tu empresa.",
    problem: "Unifica el flujo sin depender de herramientas separadas.",
    result: "Cotizas y organizas proyectos en un mismo entorno online.",
    icon: "layers" as const,
  },
  {
    id: "identidad",
    title: "Identidad de tu empresa",
    what: "Incorpora logo y datos comerciales en tus documentos.",
    problem: "Las cotizaciones genéricas no reflejan tu marca.",
    result: "Proyectas una imagen más profesional ante cada cliente.",
    icon: "building" as const,
  },
  {
    id: "online",
    title: "Acceso online",
    what: "Utiliza la plataforma desde navegador sin instalaciones complejas.",
    problem: "Evita depender de un solo equipo o ubicación fija.",
    result: "Accedes cuando lo necesitas, desde donde trabajes.",
    icon: "globe" as const,
  },
  {
    id: "dispositivos",
    title: "Múltiples dispositivos",
    what: "Consulta y trabaja desde computador, tablet o dispositivo móvil.",
    problem: "La información queda atrapada en un solo lugar.",
    result: "Ventas, oficina y taller pueden consultar el mismo proyecto.",
    icon: "monitor-smartphone" as const,
  },
] as const;

export const companyProfiles = [
  {
    id: "taller",
    title: "Taller pequeño",
    headline: "Cotiza profesionalmente sin depender de planillas complejas.",
    points: [
      "Organiza medidas y cotizaciones en un solo lugar.",
      "Presenta propuestas más claras a tus clientes.",
      "Reduce tareas manuales en el día a día del taller.",
    ],
  },
  {
    id: "crecimiento",
    title: "Empresa en crecimiento",
    headline:
      "Ordena información, materiales y procesos para responder más rápido.",
    points: [
      "Estandariza cómo se cotiza en tu equipo.",
      "Facilita el traspaso entre venta y fabricación.",
      "Accede a proyectos desde distintos dispositivos.",
    ],
  },
  {
    id: "consolidado",
    title: "Fabricante consolidado",
    headline:
      "Estandariza cotizaciones y facilita el trabajo entre áreas y dispositivos.",
    points: [
      "Centraliza información de múltiples proyectos.",
      "Mantén coherencia en documentos comerciales.",
      "Escala el uso según las marcas que empleas.",
    ],
  },
] as const;

export const benefits = [
  {
    title: "Responder más rápido a clientes",
    description:
      "Agiliza la preparación de cotizaciones cuando llega una nueva consulta.",
  },
  {
    title: "Presentar cotizaciones más profesionales",
    description:
      "Entrega documentos con la identidad de tu empresa y mayor claridad.",
  },
  {
    title: "Reducir tareas manuales",
    description:
      "Disminuye cálculos repetitivos y copiado de datos entre archivos.",
  },
  {
    title: "Organizar mejor materiales y vidrios",
    description:
      "Consolida listados que facilitan compras y fabricación.",
  },
  {
    title: "Facilitar el traspaso entre venta y fabricación",
    description:
      "Comparte información estructurada entre áreas comercial y de taller.",
  },
  {
    title: "Trabajar desde distintos lugares",
    description:
      "Accede online desde oficina, taller o visita en terreno.",
  },
  {
    title: "Escalar según las marcas utilizadas",
    description:
      "El plan mensual se adapta a las marcas y series que emplea tu empresa.",
  },
] as const;

export const pricingHighlights = [
  "Sin contratos extensos",
  "Usuarios y dispositivos sin límite",
  "Prueba inicial de 15 días",
  "Soporte y capacitación proporcionados por NuveraPRO",
] as const;

/**
 * Estructura preparada para precios por país (Fase futura).
 * No mostrar hasta que existan datos confirmados.
 */
export const regionalPricing = {
  enabled: false,
  countries: [] as Array<{
    countryCode: string;
    countryName: string;
    currency: string;
    plans: Array<{
      name: string;
      description: string;
      priceLabel: string;
    }>;
  }>,
} as const;
