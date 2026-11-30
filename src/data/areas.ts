export interface AreaSection {
  title?: string;
  description?: string;
  items?: string[];
  footerLines?: string[];
}

export interface AreaLink {
  type: 'website' | 'instagram' | 'other';
  label: string;
  url: string;
}

export interface AreaInfo {
  id: string;
  name: string;
  description: string;
  image: string;
  fullDescription: string;
  highlightText?: string;
  hideDefaultDescription?: boolean;
  sections?: AreaSection[];
  gallery?: string[];
  externalLinks?: AreaLink[];
}

export const areasData: AreaInfo[] = [
  {
    id: "agrimensura",
    name: "Agrimensura",
    description: "Medición y delimitación de predios, relevamientos topográficos y cartografía.",
    image: "https://akhydra.com.ar/wp-content/uploads/2023/01/agrimensura_nuevo_3.jpg",
    fullDescription: "Nuestro departamento de agrimensura combina tecnología GPS de última generación con métodos tradicionales de precisión para garantizar la exacta delimitación de parcelas, relevamientos altimétricos y apoyo técnico a proyectos de infraestructura de gran escala.",
    gallery: [
      "https://akhydra.com.ar/wp-content/uploads/2023/01/agrimensura_nuevo_2.jpg",
      "https://akhydra.com.ar/wp-content/uploads/2023/01/agrimensura_nuevo_1.jpg",
      "https://akhydra.com.ar/wp-content/uploads/2021/05/agrimensura_1.jpg",
      "https://akhydra.com.ar/wp-content/uploads/2021/05/agrimensura_3.jpg"
    ]
  },
  {
    id: "ambiente",
    name: "Ambiente",
    description: "Estudios de impacto, gestión de residuos, diagnóstico y saneamiento ambiental.",
    image: "https://akhydra.com.ar/wp-content/uploads/2023/10/ambiental0001-scaled.jpg",
    fullDescription: "AKHYDRA Ambiente posee extensa experiencia en diseño, asesoramiento y ejecución de PGAyS en proyectos de gran envergadura, la particularidad de este servicio recae en la asistencia técnica al disponer de un grupo interdisciplinario de profesionales especializados en la materia.",
    highlightText: "Implementamos leyes ambientales para cada provincia de la República Argentina",
    sections: [
      {
        title: "Asesoría ambiental y social",
        items: [
          "Estudios de Impacto Ambiental y Social (EIA)",
          "Estudios de Línea de Base Ambiental y Social",
          "Relaciones Comunitarias y Responsabilidad Social",
          "Informe Monitoreo Ambiental Anual (IMAA)"
        ]
      },
      {
        title: "Diagnóstico y Saneamiento Ambiental",
        items: [
          "Estudios de Hidrogeología Ambiental",
          "Monitoreos de Calidad de Agua",
          "Análisis de Suelo (Cromatografía y Físico-químico)",
          "Análisis de Biodiversidad Animal y Vegetal",
          "Estudios de Sitios Fase I y II",
          "Caracterización de Plumas de Contaminación",
          "Matriz de Riesgos",
          "Restauración, Revegetación",
          "Diseño e implementación de Sistema de Remediación in situ / ex situ"
        ]
      },
      {
        title: "Gestión de proyectos",
        items: []
      }
    ],
    gallery: [
      "https://akhydra.com.ar/wp-content/uploads/2022/08/ambiental_001.jpeg",
      "https://akhydra.com.ar/wp-content/uploads/2022/08/ambiental_002.jpeg",
      "https://akhydra.com.ar/wp-content/uploads/2022/08/ambiental_003.jpeg",
      "https://akhydra.com.ar/wp-content/uploads/2023/10/ambiental0002-1024x472.jpg",
      "https://akhydra.com.ar/wp-content/uploads/2021/05/ambiental_2.jpg"
    ]
  },
  {
    id: "arquitectura",
    name: "Arquitectura",
    description: "Diseño espacial, funcional y estético de edificaciones dinámicas.",
    image: "https://akhydra.com.ar/wp-content/uploads/2021/05/arquitectura_1.jpg",
    fullDescription: "Integramos la ingeniería con la arquitectura para crear espacios que no solo sean estructuralmente sólidos, sino también funcionales y estéticamente inspiradores, optimizando el uso de recursos y mejorando la calidad de vida de los usuarios.",
    externalLinks: [
      {
        type: 'website',
        label: 'https://espacioarkhy.com.ar/',
        url: 'https://espacioarkhy.com.ar/'
      },
      {
        type: 'instagram',
        label: 'https://www.instagram.com/espacioarkhy/',
        url: 'https://www.instagram.com/espacioarkhy/'
      }
    ],
    gallery: [
      "https://akhydra.com.ar/wp-content/uploads/2021/05/arquitectura_3.jpg",
      "https://akhydra.com.ar/wp-content/uploads/2021/05/arquitectura_2.jpg",
      "https://akhydra.com.ar/wp-content/uploads/2021/05/arquitectura_5.jpg",
      "https://akhydra.com.ar/wp-content/uploads/2021/05/arquitectura_6.jpg"
    ]
  },
  {
    id: "asesoramiento",
    name: "Asesoramiento",
    description: "Consultoría estratégica para la toma de decisiones técnicas.",
    image: "https://akhydra.com.ar/wp-content/uploads/2021/06/legal_2.jpg",
    fullDescription: "Acompañamos a nuestros clientes en todas las etapas de sus proyectos, ofreciendo asesoramiento técnico, económico y legal que permite minimizar riesgos y maximizar el retorno de la inversión en obras de ingeniería civil e industrial.",
    gallery: [
      "https://akhydra.com.ar/wp-content/uploads/2021/06/papeles_legales.jpg",
      "https://akhydra.com.ar/wp-content/uploads/2021/06/legal_3.jpg"
    ]
  },
  {
    id: "civil",
    name: "Civil",
    description: "Cálculo estructural, diseño de cimientos y supervisión de obra.",
    image: "https://akhydra.com.ar/wp-content/uploads/2023/07/civil_06-1024x768.jpg",
    fullDescription: "La ingeniería civil es el pilar de nuestra empresa. Diseñamos estructuras resistentes, duraderas y seguras, aplicando las últimas normas de cálculo y utilizando materiales de alta tecnología para garantizar la estabilidad de cada construcción.",
    gallery: [
      "https://akhydra.com.ar/wp-content/uploads/2023/07/civil_05-1024x768.jpg",
      "https://akhydra.com.ar/wp-content/uploads/2023/07/civil_04-1024x768.jpg",
      "https://akhydra.com.ar/wp-content/uploads/2021/05/civil_01.jpg",
      "https://akhydra.com.ar/wp-content/uploads/2021/05/civil_02.jpg",
      "https://akhydra.com.ar/wp-content/uploads/2021/05/civil_03.jpg"
    ]
  },
  {
    id: "eng-renovables",
    name: "Eng. Renovables",
    description: "Sistemas fotovoltaicos, eólicos y eficiencia energética.",
    image: "http://akhydra.com.ar/wp-content/uploads/2021/05/energia_01.jpg",
    fullDescription: "Desarrollamos proyectos de energías limpias que permiten a empresas y municipios reducir su huella de carbono. Nos especializamos en la implementación de parques solares, energía eólica y sistemas híbridos de generación.",
    gallery: [
      "http://akhydra.com.ar/wp-content/uploads/2021/05/energia_02.jpg",
      "http://akhydra.com.ar/wp-content/uploads/2021/05/energia_03.jpg"
    ]
  },
  {
    id: "ferrocarril",
    name: "Ferrocarril",
    description: "Ingeniería de vías, señalización e infraestructura ferroviaria.",
    image: "https://akhydra.com.ar/wp-content/uploads/2023/08/ferrocarril_01.jpg",
    fullDescription: "Contamos con especialistas en transporte ferroviario para el diseño y mantenimiento de vías, estaciones y sistemas de señalización, optimizando la logística y seguridad en el transporte de cargas y pasajeros.",
    gallery: [
      "https://akhydra.com.ar/wp-content/uploads/2021/06/ferrocaril_02.jpg",
      "https://akhydra.com.ar/wp-content/uploads/2021/06/ferrocaril_03.jpg",
      "https://akhydra.com.ar/wp-content/uploads/2021/06/ferrocaril_04.jpg",
      "https://akhydra.com.ar/wp-content/uploads/2023/10/ferrocarril_01-1024x528.jpg"
    ]
  },
  {
    id: "geologia",
    name: "Geología",
    description: "Estudio de suelos, rocas y procesos terrestres aplicados.",
    image: "https://akhydra.com.ar/wp-content/uploads/2023/10/geologia_2023-1024x472.jpg",
    fullDescription: "El conocimiento del terreno es crucial. Realizamos estudios geológicos detallados para identificar potenciales riesgos naturales, ubicar recursos hídricos subterráneos y proveer los datos base para cualquier cimentación profunda.",
    gallery: [
      "https://akhydra.com.ar/wp-content/uploads/2022/08/geologia_02.jpg",
      "https://akhydra.com.ar/wp-content/uploads/2021/06/geologia.jpg",
      "https://akhydra.com.ar/wp-content/uploads/2024/07/Geologia-1-1024x683.jpeg",
      "https://akhydra.com.ar/wp-content/uploads/2024/07/Geologia-2-790x1024.jpeg"
    ]
  },
  {
    id: "geotecnia",
    name: "Geotecnia",
    description: "Mecánica de suelos y diseño de fundaciones especiales.",
    image: "https://akhydra.com.ar/wp-content/uploads/2021/06/geotecnia.jpg",
    fullDescription: "Analizamos el comportamiento de los suelos bajo cargas estructurales. Diseñamos pilotes, muros de contención y soluciones de estabilización de taludes, asegurando que la obra tenga la base más sólida posible.",
    gallery: [
      "https://akhydra.com.ar/wp-content/uploads/2025/01/GEOTECNIA.2.jpg",
      "https://akhydra.com.ar/wp-content/uploads/2021/06/geotecnia_01.jpg",
      "https://akhydra.com.ar/wp-content/uploads/2025/01/GEOTECNIA.1.jpg",
      "https://akhydra.com.ar/wp-content/uploads/2021/06/geotecnia_03.jpg"
    ]
  },
  {
    id: "gestoria",
    name: "Gestoría",
    description: "Gestión de trámites, permisos y habilitaciones ante entes reguladores.",
    image: "http://akhydra.com.ar/wp-content/uploads/2023/07/gestoria_01.jpg",
    fullDescription: "Agilizamos el camino burocrático de sus proyectos. Nos encargamos de todas las gestiones ante entes reguladores, asegurando la obtención de permisos y habilitaciones en los tiempos planificados.",
    hideDefaultDescription: true,
    sections: [
      {
        title: "Autoridad del Agua (ADA) Res. 1746/25:",
        items: [
          "Prefactibilidades: prefactibilidad hidráulica / de explotación del recurso hídrico subterráneo (disponibilidad) | de vuelco de efluentes líquidos cloacales previamente tratados.",
          "Aptitud Hidráulica de Obra/ Aptitud para obra de Vuelco/para obra de Explotación Subterránea/ para obra de Explotación Superficial",
          "Permiso Hidráulica de Obra; para obra de Vuelco; para obra de Explotación Subterránea; para obra de Explotación Superficial",
          "Demarcación de la línea de ribera",
          "Visado de planos de mensura",
          "Consultas y seguimientos de expedientes",
          "Programa GELFI"
        ],
        footerLines: [
          "Ministerio de Ambiente de la provincia de Buenos Aires (ex OPDS)",
          "AYSA",
          "Dirección de vialidad",
          "Otros (¡consultanos!)"
        ]
      }
    ],
    gallery: [
      "http://akhydra.com.ar/wp-content/uploads/2023/07/gestoria_02.jpg",
      "http://akhydra.com.ar/wp-content/uploads/2023/07/gestoria_03.jpg",
      "http://akhydra.com.ar/wp-content/uploads/2023/07/gestoria_04.jpg",
      "http://akhydra.com.ar/wp-content/uploads/2023/07/gestoria_05.jpg",
      "http://akhydra.com.ar/wp-content/uploads/2023/07/gestoria_06-611x1024.jpg"
    ]
  },
  {
    id: "hidraulica",
    name: "Hidráulica",
    description: "Cursos de agua, obras de arte, desagües pluviales, estudios hidrológicos. Prefactibilidades, aptitudes y permisos de obra hidráulica.",
    image: "https://akhydra.com.ar/wp-content/uploads/2021/06/hidraulica_01.png",
    fullDescription: "AKHYDRA tiene sus raíces en la ingeniería hidráulica. Diseñamos infraestructuras para el manejo inteligente del agua, desde sistemas de drenaje urbano hasta complejos hidromecánicos de gran escala.",
    gallery: [
      "https://akhydra.com.ar/wp-content/uploads/2022/08/hidraulica_00.jpg",
      "https://akhydra.com.ar/wp-content/uploads/2021/06/hidraulica_02.png",
      "https://akhydra.com.ar/wp-content/uploads/2021/06/hidraulica_03.png"
    ]
  },
  {
    id: "higiene-seguridad",
    name: "Higiene & Seguridad",
    description: "Prevención de riesgos laborales y normativas de seguridad.",
    image: "https://akhydra.com.ar/wp-content/uploads/2021/06/seguridad_01.jpg",
    fullDescription: "Protegemos el capital humano. Desarrollamos planes de Higiene y Seguridad en el Trabajo, capacitaciones y auditorías en obra para garantizar un entorno laboral seguro y libre de accidentes.",
    gallery: [
      "https://akhydra.com.ar/wp-content/uploads/2021/06/seguridad_02.jpg"
    ]
  },
  {
    id: "industrial",
    name: "Industrial",
    description: "Plantas industriales, naves y procesos de producción.",
    image: "https://akhydra.com.ar/wp-content/uploads/2021/06/industrial_01.jpg",
    fullDescription: "Diseñamos y optimizamos espacios de producción. Desde naves logísticas hasta plantas de proceso pesado, enfocándonos en la eficiencia operativa y la integración tecnológica de los sistemas industriales.",
    gallery: [
      "https://akhydra.com.ar/wp-content/uploads/2021/06/industrial_02.jpg"
    ]
  },
  {
    id: "mecanica",
    name: "Mecánica",
    description: "Diseño de maquinaria, estructuras metálicas y sistemas HVAC.",
    image: "http://akhydra.com.ar/wp-content/uploads/2021/06/refrigeracion.jpg",
    fullDescription: "Especialistas en ingeniería mecánica para el diseño de componentes, estructuras metálicas complejas y sistemas de climatización industrial, garantizando el correcto funcionamiento térmico y cinético de las instalaciones.",
    gallery: [
      "http://akhydra.com.ar/wp-content/uploads/2021/06/kelvineau-1024x448.png",
      "http://akhydra.com.ar/wp-content/uploads/2021/06/mecanica.jpeg"
    ]
  },
  {
    id: "sanitaria",
    name: "Sanitaria",
    description: "Tratamiento de efluentes, potabilización y redes cloacales.",
    image: "https://akhydra.com.ar/wp-content/uploads/2022/11/sanitaria-1024x471.jpeg",
    fullDescription: "Desarrollamos soluciones para el saneamiento básico, diseñando plantas potabilizadoras y de tratamiento de aguas residuales que garantizan la salud pública y la protección de los cursos de agua.",
    gallery: [
      "https://akhydra.com.ar/wp-content/uploads/2021/06/asequia.jpg",
      "https://akhydra.com.ar/wp-content/uploads/2021/06/drenaje_urbano1.jpg",
      "https://akhydra.com.ar/wp-content/uploads/2021/06/agua1.jpg"
    ]
  },
  {
    id: "vial",
    name: "Vial",
    description: "Realizamos proyectos integrales de pavimentación urbana y rural y evaluamos el estado de pavimentos rígidos y flexibles.",
    image: "http://akhydra.com.ar/wp-content/uploads/2022/11/Vial-1-1024x576.jpeg",
    fullDescription: "Con respecto a la ingeniería vial les presentamos nuestros servicios:",
    sections: [
      {
        title: "Proyectos integrales de pavimentación urbana y rural",
        items: [
          "RELEVAMIENTOS PLANIALTIMÉTRICOS GEORREFERENCIADOS – MDT.",
          "PLANOS GENERALES Y DE DETALLES.",
          "DISEÑO ESTRUCTURAL DEL PAVIMENTO.",
          "ESPECIFICACIONES TÉCNICAS.",
          "CÓMPUTOS MÉTRICOS Y PRESUPUESTO.",
          "ANÁLISIS DE PRECIOS.",
          "CONFECCIÓN DE PLIEGOS LICITATORIOS."
        ]
      },
      {
        title: "Evaluación de estado de pavimentos rígidos y flexibles",
        description: "Se evalúa el estado actual del pavimento utilizando metodología estandarizada por la Dirección Nacional de Vialidad, y en función de los datos recolectados se establecen políticas de intervención.",
        items: [
          "ESTUDIOS Y CLASIFICACIONES DE REDES VIALES.",
          "EVALUACIÓN DE PARÁMETROS ESTRUCTURALES.",
          "CÁLCULO DE REHABILITACIÓN Y REFUERZO DE PAVIMENTOS.",
          "ESTUDIOS GEOTÉCNICOS Y DE MATERIALES VIALES."
        ]
      },
      {
        title: "Análisis y estudio técnico-económico de propuestas y alternativas de proyectos viales.",
        items: [
          "ASESORAMIENTO PARA LA ELABORACIÓN DE PLANES DIRECTORES VIALES EN REDES DE CAMINOS RURALES.",
          "ANÁLISIS GEOTÉCNICOS DE SUELOS LOCALES Y ESTUDIOS TÉCNICO-ECONÓMICOS DE PROPUESTAS DE ESTABILIZACIÓN Y MEJORA DE CAMINOS RURALES."
        ]
      }
    ],
    gallery: [
      "http://akhydra.com.ar/wp-content/uploads/2022/11/Vial-2-1024x472.jpeg",
      "http://akhydra.com.ar/wp-content/uploads/2022/11/Vial-3-1024x471.jpeg",
      "http://akhydra.com.ar/wp-content/uploads/2021/06/pavimento_1.jpg",
      "http://akhydra.com.ar/wp-content/uploads/2021/06/pavimento.png"
    ]
  }
];
