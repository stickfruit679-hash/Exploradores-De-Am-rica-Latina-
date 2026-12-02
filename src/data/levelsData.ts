import { LevelData, MapRegionTarget } from '../types/curriculum';

export const IMG_PATHS = {
  heroMap: '/src/assets/images/portada_ambientes_latam_1796169687658.jpg',
  andes: '/src/assets/images/relieve_andes_cordillera_1796168772871.jpg',
  tepuy: '/src/assets/images/relieve_tepuy_guayana_1796168774528.jpg',
  amazonas: '/src/assets/images/relieve_llanura_amazonas_1796168773752.jpg',
  patagonia: '/src/assets/images/bioma_estepa_patagonia_1796168774264.jpg',
  sociedad: '/src/assets/images/ambiente_sociedad_adaptacion_1796168774522.jpg',
};

export const RELIEF_MAP_REGIONS: MapRegionTarget[] = [
  { id: 'andes', label: 'Cordillera de los Andes', x: 37, y: 58, category: 'relief' },
  { id: 'guayana', label: 'Macizo de Guayana', x: 56, y: 31, category: 'relief' },
  { id: 'amazonica', label: 'Llanura amazónica', x: 56, y: 44, category: 'relief' },
  { id: 'brasil', label: 'Sierras y mesetas de Brasil', x: 75, y: 51, category: 'relief' },
  { id: 'patagonia', label: 'Meseta patagónica', x: 46, y: 82, category: 'relief' },
];

export const HYDRO_MAP_REGIONS: MapRegionTarget[] = [
  { id: 'grande_colorado', label: 'Ríos Grande y Colorado', x: 22, y: 12, category: 'river' },
  { id: 'orinoco', label: 'Cuenca del Orinoco', x: 50, y: 29, category: 'basin' },
  { id: 'amazonas_cuenca', label: 'Cuenca del Amazonas', x: 56, y: 43, category: 'basin' },
  { id: 'plata', label: 'Cuenca del Río de la Plata', x: 59, y: 69, category: 'basin' },
];

export const LEVELS_DATA: LevelData[] = [
  {
    id: 1,
    title: 'Los ambientes y la sociedad',
    subtitle: 'Qué es el ambiente y cómo las personas se adaptan y transforman la naturaleza.',
    themeColor: 'emerald',
    coverImage: IMG_PATHS.sociedad,
    exploreCards: [
      {
        id: 'l1_c1',
        title: '¿Qué es el ambiente?',
        summary:
          'El ambiente surge de la relación entre la naturaleza y la sociedad. Incluye los elementos naturales y las construcciones y modificaciones realizadas por las personas.',
        example: 'Un espacio donde conviven ríos, suelos y construcciones sociales.',
        visualType: 'society',
        accentColor: 'emerald',
      },
      {
        id: 'l1_c2',
        title: 'Cómo las personas se adaptan a la naturaleza',
        summary:
          'En muchos lugares, las sociedades organizan sus viviendas y cultivos ajustándose a las condiciones naturales sin modificarlas por completo.',
        example: 'Las casas sobre pilotes cerca de los ríos y el cultivo de arroz en zonas con mucha agua.',
        image: IMG_PATHS.sociedad,
        accentColor: 'sky',
      },
      {
        id: 'l1_c3',
        title: 'Cómo las personas transforman la naturaleza',
        summary:
          'Las sociedades también modifican el entorno natural para poder cultivar, vivir o desplazarse en relieves difíciles.',
        example: 'Las terrazas incas en las montañas y las rutas elevadas en Medellín.',
        visualType: 'society',
        accentColor: 'amber',
      },
      {
        id: 'l1_c4',
        title: 'Pequeños campesinos y grandes empresas',
        summary:
          'Existen diferencias en la transformación ambiental: los pequeños campesinos producen en menor escala y modifican menos el entorno, mientras que las grandes empresas transforman grandes extensiones.',
        example: 'Una pequeña parcela campesina frente a grandes emprendimientos empresariales.',
        visualType: 'society',
        accentColor: 'emerald',
      },
    ],
    activities: [
      {
        id: 'l1_a1',
        type: 'true_false',
        statement:
          'El ambiente está formado únicamente por la naturaleza y no tiene relación con la sociedad.',
        isTrue: false,
        explanation:
          'Falso. El ambiente es el resultado de la relación entre la naturaleza y la sociedad.',
      },
      {
        id: 'l1_a2',
        type: 'choice',
        prompt:
          'Observá la ilustración de las casas sobre pilotes junto al río. ¿Qué muestran principalmente?',
        image: IMG_PATHS.sociedad,
        imageCaption: 'Casas sobre pilotes y cultivo de arroz.',
        options: [
          'Un ejemplo de cómo las personas se adaptan a la naturaleza y a las crecidas del agua.',
          'Un ejemplo de minería de oro, plata y cobre en los Andes centrales.',
          'Un ejemplo de cría de ovejas en la Meseta patagónica.',
          'Un ejemplo de rutas elevadas construidas en Medellín.',
        ],
        correctIndex: 0,
        explanation:
          '¡Correcto! Las casas sobre pilotes muestran cómo las personas se adaptan a las características naturales del lugar.',
      },
      {
        id: 'l1_a3',
        type: 'classify',
        prompt:
          'Clasificá cada ejemplo según muestre adaptación a la naturaleza o transformación de la naturaleza:',
        categories: [
          {
            id: 'adaptacion',
            label: 'Adaptación a la naturaleza',
            description: 'Ajustarse a las condiciones naturales.',
            color: 'sky',
          },
          {
            id: 'transformacion',
            label: 'Transformación de la naturaleza',
            description: 'Modificar el entorno natural.',
            color: 'amber',
          },
        ],
        items: [
          { id: 'pilotes', label: 'Casas sobre pilotes', categoryId: 'adaptacion' },
          { id: 'arroz', label: 'Cultivo de arroz', categoryId: 'adaptacion' },
          { id: 'terrazas', label: 'Terrazas incas', categoryId: 'transformacion' },
          { id: 'medellin', label: 'Rutas elevadas en Medellín', categoryId: 'transformacion' },
        ],
        explanation:
          'Las casas sobre pilotes y el cultivo de arroz son ejemplos de adaptación, mientras que las terrazas incas y las rutas elevadas en Medellín transforman la naturaleza.',
      },
      {
        id: 'l1_a4',
        type: 'fill_blank',
        prompt: 'Completá la oración con los ejemplos estudiados:',
        sentenceParts: [
          'Para aprovechar las laderas montañosas se construyeron ',
          ', y en la ciudad de ',
          ' se realizaron rutas elevadas.',
        ],
        correctWords: ['terrazas incas', 'Medellín'],
        distractorWords: ['pantanos', 'mareas', 'estepas'],
        explanation:
          'Las terrazas incas y las rutas elevadas en Medellín muestran cómo la sociedad transforma el relieve.',
      },
      {
        id: 'l1_a5',
        type: 'choice',
        prompt:
          '¿Qué diferencia hay entre los pequeños campesinos y las grandes empresas en la transformación ambiental?',
        options: [
          'Las grandes empresas producen transformaciones ambientales mucho más intensas y extensas que los pequeños campesinos.',
          'Los pequeños campesinos siempre transforman el ambiente mucho más que las grandes empresas.',
          'Ni los pequeños campesinos ni las grandes empresas se relacionan con la naturaleza.',
          'Las grandes empresas solo construyen casas sobre pilotes.',
        ],
        correctIndex: 0,
        explanation:
          'Los pequeños campesinos generan transformaciones menores, mientras que las grandes empresas modifican el ambiente en gran escala.',
      },
      {
        id: 'l1_a6',
        type: 'true_false',
        statement:
          'Las personas pueden tanto adaptarse a las condiciones de la naturaleza como transformarla para satisfacer sus necesidades.',
        isTrue: true,
        explanation:
          'Verdadero. La relación entre naturaleza y sociedad incluye formas de adaptación y formas de transformación.',
      },
    ],
  },
  {
    id: 2,
    title: 'Los recursos naturales',
    subtitle: 'Qué son, cómo cambia su valoración, los pantanos y su clasificación.',
    themeColor: 'amber',
    exploreCards: [
      {
        id: 'l2_c1',
        title: '¿Qué son los recursos naturales y cómo cambia su valoración?',
        summary:
          'Son los elementos de la naturaleza que la sociedad valora y utiliza. Su valoración cambia a lo largo del tiempo según las necesidades y los conocimientos de cada época.',
        example: 'Elementos que antes no se valoraban pasan a ser muy importantes con el tiempo.',
        visualType: 'resources',
        accentColor: 'amber',
      },
      {
        id: 'l2_c2',
        title: 'La importancia de los pantanos',
        summary:
          'La valoración de los pantanos cambió a lo largo del tiempo: hoy se reconoce su gran importancia en el ambiente.',
        example: 'Son espacios naturales valiosos que hoy se busca cuidar y conservar.',
        visualType: 'resources',
        accentColor: 'sky',
      },
      {
        id: 'l2_c3',
        title: 'Permanentes y Renovables',
        summary:
          '1. Permanentes: el sol, el viento y las mareas. 2. Renovables: los bosques, los ríos y los animales.',
        example: 'Los recursos renovables requieren cuidados para poder seguir renovándose.',
        visualType: 'resources',
        accentColor: 'emerald',
      },
      {
        id: 'l2_c4',
        title: 'No renovables y Potenciales',
        summary:
          '3. No renovables: el petróleo, el oro y el suelo fértil. 4. Potenciales: recursos que todavía no podemos aprovechar por falta de tecnología.',
        example: 'El suelo fértil forma parte de los recursos no renovables.',
        visualType: 'resources',
        accentColor: 'amber',
      },
    ],
    activities: [
      {
        id: 'l2_a1',
        type: 'choice',
        prompt: '¿Qué ocurre con la valoración de los recursos naturales a lo largo del tiempo?',
        options: [
          'Va cambiando según lo que cada sociedad necesita, valora y puede aprovechar.',
          'Permanece siempre igual desde el origen del planeta.',
          'Depende únicamente de la altura de la Cordillera de los Andes.',
          'Nunca puede cambiar aunque aparezcan nuevas tecnologías.',
        ],
        correctIndex: 0,
        explanation:
          'La valoración de los recursos naturales cambia a lo largo del tiempo junto con las necesidades y la tecnología de la sociedad.',
      },
      {
        id: 'l2_a2',
        type: 'true_false',
        statement:
          'Los pantanos son un ejemplo de ambiente cuya valoración cambió con el tiempo y hoy se reconoce su importancia.',
        isTrue: true,
        explanation:
          'Verdadero. Hoy se reconoce la importancia de los pantanos, a diferencia de épocas anteriores en que no se los valoraba.',
      },
      {
        id: 'l2_a3',
        type: 'classify',
        prompt: 'Arrastrá o tocá cada recurso para ubicarlo en su clasificación correspondiente:',
        categories: [
          {
            id: 'permanente',
            label: 'Permanentes',
            description: 'Sol, viento y mareas.',
            color: 'sky',
          },
          {
            id: 'renovable',
            label: 'Renovables',
            description: 'Bosques, ríos y animales.',
            color: 'emerald',
          },
          {
            id: 'no_renovable',
            label: 'No renovables',
            description: 'Petróleo, oro y suelo fértil.',
            color: 'amber',
          },
          {
            id: 'potencial',
            label: 'Potenciales',
            description: 'Sin tecnología aún para aprovecharlos.',
            color: 'teal',
          },
        ],
        items: [
          { id: 'sol', label: 'Sol', categoryId: 'permanente' },
          { id: 'viento', label: 'Viento', categoryId: 'permanente' },
          { id: 'mareas', label: 'Mareas', categoryId: 'permanente' },
          { id: 'bosques', label: 'Bosques', categoryId: 'renovable' },
          { id: 'rios', label: 'Ríos', categoryId: 'renovable' },
          { id: 'animales', label: 'Animales', categoryId: 'renovable' },
          { id: 'petroleo', label: 'Petróleo', categoryId: 'no_renovable' },
          { id: 'oro', label: 'Oro', categoryId: 'no_renovable' },
          { id: 'suelo', label: 'Suelo fértil', categoryId: 'no_renovable' },
          { id: 'potencial_item', label: 'Recursos sin tecnología para aprovecharlos', categoryId: 'potencial' },
        ],
        explanation:
          'Permanentes: sol, viento y mareas. Renovables: bosques, ríos y animales. No renovables: petróleo, oro y suelo fértil. Potenciales: los que aún no podemos aprovechar por falta de tecnología.',
      },
      {
        id: 'l2_a4',
        type: 'choice',
        prompt: 'Dentro de la clasificación de los recursos naturales, ¿en qué grupo se ubican el petróleo, el oro y el suelo fértil?',
        options: [
          'Recursos no renovables.',
          'Recursos permanentes.',
          'Recursos renovables.',
          'Recursos potenciales.',
        ],
        correctIndex: 0,
        explanation:
          'El petróleo, el oro y el suelo fértil corresponden a los recursos no renovables.',
      },
      {
        id: 'l2_a5',
        type: 'fill_blank',
        prompt: 'Completá la oración sobre los recursos naturales:',
        sentenceParts: [
          'El sol, el viento y las mareas son recursos ',
          ', mientras que los recursos ',
          ' son aquellos que todavía no podemos aprovechar por falta de ',
          '.',
        ],
        correctWords: ['permanentes', 'potenciales', 'tecnología'],
        distractorWords: ['pantanos', 'mesetas', 'lluvias'],
        explanation:
          'Los recursos permanentes están siempre disponibles, y los potenciales aún no se aprovechan por falta de tecnología.',
      },
      {
        id: 'l2_a6',
        type: 'match',
        prompt: 'Relacioná cada categoría de recurso natural con sus ejemplos:',
        pairs: [
          { id: 'p1', left: 'Permanentes', right: 'Sol, viento y mareas' },
          { id: 'p2', left: 'Renovables', right: 'Bosques, ríos y animales' },
          { id: 'p3', left: 'No renovables', right: 'Petróleo, oro y suelo fértil' },
          { id: 'p4', left: 'Potenciales', right: 'Todavía no se aprovechan por falta de tecnología' },
        ],
        explanation:
          'Estos son los cuatro grupos en que se clasifican los recursos naturales.',
      },
    ],
  },
  {
    id: 3,
    title: 'Los relieves de América Latina',
    subtitle: 'Cordillera de los Andes, Macizo de Guayana, Sierras y mesetas de Brasil, Meseta patagónica y Llanura amazónica.',
    themeColor: 'amber',
    coverImage: IMG_PATHS.andes,
    exploreCards: [
      {
        id: 'l3_c1',
        title: 'Cordillera de los Andes y sus sectores',
        summary:
          'La Cordillera de los Andes se divide en tres sectores: Andes septentrionales, Andes centrales y Andes meridionales o australes.',
        example: 'Recorre el oeste de América Latina con grandes montañas.',
        image: IMG_PATHS.andes,
        accentColor: 'amber',
      },
      {
        id: 'l3_c2',
        title: 'Macizo de Guayana y sus tepuyes',
        summary:
          'El Macizo de Guayana es un relieve antiguo ubicado al norte de Sudamérica, donde se destacan sus característicos tepuyes de cimas planas.',
        example: 'Los tepuyes forman mesetas elevadas de paredes muy empinadas.',
        image: IMG_PATHS.tepuy,
        accentColor: 'emerald',
      },
      {
        id: 'l3_c3',
        title: 'Sierras y mesetas de Brasil · Meseta patagónica',
        summary:
          'En América Latina también se encuentran las Sierras y mesetas de Brasil en el este y la Meseta patagónica en el sur.',
        example: 'Son grandes relieves con formas de mesetas y sierras.',
        image: IMG_PATHS.patagonia,
        accentColor: 'amber',
      },
      {
        id: 'l3_c4',
        title: 'Llanura amazónica',
        summary:
          'La Llanura amazónica es una inmensa extensión plana y baja atravesada por el río Amazonas.',
        example: 'Contrasta con las alturas de las montañas y las mesetas.',
        image: IMG_PATHS.amazonas,
        accentColor: 'emerald',
      },
    ],
    activities: [
      {
        id: 'l3_a1',
        type: 'choice',
        prompt: 'Observá la imagen de estas elevaciones de cima plana. ¿Qué relieve de América Latina representa?',
        image: IMG_PATHS.tepuy,
        imageCaption: 'Relieve ubicado en el norte de América del Sur.',
        options: [
          'El Macizo de Guayana y sus tepuyes.',
          'La Llanura amazónica.',
          'La Meseta patagónica.',
          'Los Andes meridionales o australes.',
        ],
        correctIndex: 0,
        explanation:
          '¡Exacto! La imagen muestra el Macizo de Guayana y sus tepuyes.',
      },
      {
        id: 'l3_a2',
        type: 'map_select',
        prompt: 'Ubicá en el mapa el Macizo de Guayana:',
        mapMode: 'reliefs',
        targetId: 'guayana',
        regions: RELIEF_MAP_REGIONS,
        explanation:
          'El Macizo de Guayana se ubica en el norte de América del Sur.',
      },
      {
        id: 'l3_a3',
        type: 'map_select',
        prompt: 'Ahora ubicá en el mapa la Meseta patagónica:',
        mapMode: 'reliefs',
        targetId: 'patagonia',
        regions: RELIEF_MAP_REGIONS,
        explanation:
          '¡Muy bien! La Meseta patagónica se encuentra en el sur de América del Sur.',
      },
      {
        id: 'l3_a4',
        type: 'match',
        prompt: 'Relacioná cada forma de relieve con su característica principal:',
        pairs: [
          { id: 'r1', left: 'Montañas (Cordillera de los Andes)', right: 'Gran altura y cumbres elevadas' },
          { id: 'r2', left: 'Mesetas (Patagónica, Brasil y tepuyes)', right: 'Superficies planas pero elevadas' },
          { id: 'r3', left: 'Llanuras (Llanura amazónica)', right: 'Terrenos bajos y planos' },
        ],
        explanation:
          'Las montañas tienen grandes alturas, las mesetas son elevadas pero planas arriba, y las llanuras son bajas y planas.',
      },
      {
        id: 'l3_a5',
        type: 'choice',
        prompt: '¿Cuáles son los tres sectores en los que se divide la Cordillera de los Andes?',
        options: [
          'Andes septentrionales, Andes centrales y Andes meridionales o australes.',
          'Sierras de Brasil, Macizo de Guayana y Llanura amazónica.',
          'Meseta patagónica, Altiplano boliviano y Llanura del Orinoco.',
          'Cuenca del Amazonas, Cuenca del Orinoco y Cuenca del Río de la Plata.',
        ],
        correctIndex: 0,
        explanation:
          'La Cordillera de los Andes comprende los Andes septentrionales, los Andes centrales y los Andes meridionales o australes.',
      },
      {
        id: 'l3_a6',
        type: 'fill_blank',
        prompt: 'Completá la oración sobre los relieves de América Latina:',
        sentenceParts: [
          'En el norte de Sudamérica se encuentra el ',
          ' con sus tepuyes; hacia el este se extienden las ',
          ' de Brasil, y en el centro-norte la extensa ',
          '.',
        ],
        correctWords: ['Macizo de Guayana', 'sierras y mesetas', 'Llanura amazónica'],
        distractorWords: ['Meseta patagónica', 'cuenca del Plata'],
        explanation:
          'Estos tres grandes relieves forman parte fundamental del mapa físico de América Latina.',
      },
    ],
  },
  {
    id: 4,
    title: 'Aprovechamiento de los recursos naturales',
    subtitle: 'Actividades económicas en llanuras, montañas y mesetas.',
    themeColor: 'emerald',
    exploreCards: [
      {
        id: 'l4_c1',
        title: 'Aprovechamiento en las llanuras',
        summary:
          'Llanura chacopampeana: ganadería vacuna, cereales y oleaginosas. Llanura amazónica: frutas tropicales, ganadería y soja. Llanura del Orinoco: ganadería, frutales y extracción de petróleo.',
        example: 'Cada llanura combina distintos cultivos, ganadería y otros recursos.',
        visualType: 'economy',
        accentColor: 'emerald',
      },
      {
        id: 'l4_c2',
        title: 'Aprovechamiento en las montañas',
        summary:
          'Altos Andes: agricultura bajo riego y ganadería trashumante. Andes centrales: minería de oro, plata, cobre y otros recursos. Andes patagónico-fueguinos: turismo, actividad forestal y frutas finas.',
        example: 'La Cordillera de los Andes ofrece actividades muy distintas en cada sector.',
        visualType: 'economy',
        accentColor: 'sky',
      },
      {
        id: 'l4_c3',
        title: 'Aprovechamiento en las mesetas',
        summary:
          'Meseta patagónica: cría de ovejas e hidrocarburos. Meseta brasileña y macizos de Guayana: minería y turismo. Altiplano boliviano: salar de Uyuni, litio y cultivo de quinua.',
        example: 'En el Altiplano boliviano se aprovechan el salar de Uyuni, el litio y la quinua.',
        visualType: 'economy',
        accentColor: 'amber',
      },
    ],
    activities: [
      {
        id: 'l4_a1',
        type: 'match',
        prompt: 'Asociá cada llanura con sus aprovechamientos:',
        pairs: [
          { id: 'll1', left: 'Llanura chacopampeana', right: 'Ganadería vacuna, cereales y oleaginosas' },
          { id: 'll2', left: 'Llanura amazónica', right: 'Frutas tropicales, ganadería y soja' },
          { id: 'll3', left: 'Llanura del Orinoco', right: 'Ganadería, frutales y extracción de petróleo' },
        ],
        explanation:
          'Llanura chacopampeana: ganadería vacuna, cereales y oleaginosas. Amazónica: frutas tropicales, ganadería y soja. Orinoco: ganadería, frutales y petróleo.',
      },
      {
        id: 'l4_a2',
        type: 'match',
        prompt: 'Relacioná cada sector montañoso con sus actividades económicas:',
        pairs: [
          { id: 'm1', left: 'Altos Andes', right: 'Agricultura bajo riego y ganadería trashumante' },
          { id: 'm2', left: 'Andes centrales', right: 'Minería de oro, plata, cobre y otros recursos' },
          { id: 'm3', left: 'Andes patagónico-fueguinos', right: 'Turismo, actividad forestal y frutas finas' },
        ],
        explanation:
          'Cada sector andino tiene aprovechamientos propios según sus características.',
      },
      {
        id: 'l4_a3',
        type: 'choice',
        prompt: '¿Qué recursos y cultivos caracterizan al Altiplano boliviano?',
        options: [
          'El salar de Uyuni, el litio y el cultivo de quinua.',
          'La ganadería vacuna, los cereales y las oleaginosas.',
          'Las frutas tropicales y la extracción de petróleo en la llanura.',
          'La actividad forestal y las frutas finas de los Andes patagónico-fueguinos.',
        ],
        correctIndex: 0,
        explanation:
          'En el Altiplano boliviano se destacan el salar de Uyuni, el litio y el cultivo de quinua.',
      },
      {
        id: 'l4_a4',
        type: 'classify',
        prompt: 'Clasificá cada actividad según se desarrolle en Llanuras, Montañas o Mesetas:',
        categories: [
          { id: 'llanura', label: 'Llanuras', description: 'Chacopampeana, Amazónica y del Orinoco', color: 'emerald' },
          { id: 'montana', label: 'Montañas', description: 'Sectores de la Cordillera de los Andes', color: 'sky' },
          { id: 'meseta', label: 'Mesetas', description: 'Patagónica, brasileña, Guayana y Altiplano', color: 'amber' },
        ],
        items: [
          { id: 'c1', label: 'Ganadería vacuna, cereales y oleaginosas (Chacopampeana)', categoryId: 'llanura' },
          { id: 'c2', label: 'Ganadería, frutales y extracción de petróleo (Orinoco)', categoryId: 'llanura' },
          { id: 'c3', label: 'Minería de oro, plata y cobre (Andes centrales)', categoryId: 'montana' },
          { id: 'c4', label: 'Turismo, actividad forestal y frutas finas (Andes patagónico-fueguinos)', categoryId: 'montana' },
          { id: 'c5', label: 'Cría de ovejas e hidrocarburos (Meseta patagónica)', categoryId: 'meseta' },
          { id: 'c6', label: 'Salar de Uyuni, litio y quinua (Altiplano boliviano)', categoryId: 'meseta' },
        ],
        explanation:
          'Cada ambiente de llanura, montaña y meseta ofrece distintos recursos aprovechados por la sociedad.',
      },
      {
        id: 'l4_a5',
        type: 'choice',
        prompt: '¿Qué se aprovecha en la Meseta patagónica y qué en la Meseta brasileña y macizos de Guayana?',
        options: [
          'En la Meseta patagónica, cría de ovejas e hidrocarburos; en la brasileña y Guayana, minería y turismo.',
          'En ambas únicamente cultivo de arroz y casas sobre pilotes.',
          'En la Meseta patagónica solo soja y en Guayana solo ganado vacuno.',
          'En ninguna meseta se realizan actividades económicas.',
        ],
        correctIndex: 0,
        explanation:
          '¡Correcto! La Meseta patagónica combina cría de ovejas e hidrocarburos, mientras la Meseta brasileña y los macizos de Guayana destacan por la minería y el turismo.',
      },
      {
        id: 'l4_a6',
        type: 'fill_blank',
        prompt: 'Completá la oración sobre los aprovechamientos en las montañas:',
        sentenceParts: [
          'En los Altos Andes se practican la agricultura bajo riego y la ganadería ',
          ', mientras que en los Andes patagónico-fueguinos se destacan el turismo, la actividad forestal y las ',
          '.',
        ],
        correctWords: ['trashumante', 'frutas finas'],
        distractorWords: ['oleaginosas', 'hidrocarburos', 'soja'],
        explanation:
          'Altos Andes: agricultura bajo riego y ganadería trashumante. Andes patagónico-fueguinos: turismo, actividad forestal y frutas finas.',
      },
    ],
  },
  {
    id: 5,
    title: 'Hidrografía y cuencas hidrográficas',
    subtitle: 'Aguas continentales, cuencas, afluentes y grandes ríos de América Latina.',
    themeColor: 'sky',
    coverImage: IMG_PATHS.amazonas,
    exploreCards: [
      {
        id: 'l5_c1',
        title: '¿Qué es la hidrografía y cuáles son las aguas continentales?',
        summary:
          'La hidrografía estudia las aguas. Las aguas continentales comprenden ríos, arroyos, lagos, lagunas, esteros, bañados, glaciares y napas subterráneas.',
        example: 'Todos estos cuerpos de agua se encuentran dentro de los continentes.',
        visualType: 'hydro',
        accentColor: 'sky',
      },
      {
        id: 'l5_c2',
        title: 'Cuencas hidrográficas y afluentes',
        summary:
          'Una cuenca hidrográfica es el territorio cuyas aguas escurren hacia un mismo río principal. Los afluentes son los ríos o arroyos que vuelcan sus aguas en un río principal.',
        example: 'Muchos afluentes alimentan a los grandes ríos de cada cuenca.',
        visualType: 'hydro',
        accentColor: 'emerald',
      },
      {
        id: 'l5_c3',
        title: 'Las tres grandes cuencas y otros ríos',
        summary:
          'Las tres grandes cuencas de América Latina son: Amazonas (siendo el río Amazonas el más caudaloso del mundo), Orinoco y Río de la Plata. En América del Norte se destacan los ríos Grande y Colorado, y muchos ríos se alimentan por el deshielo de los Andes.',
        example: 'El deshielo de los Andes alimenta numerosos ríos que nacen en la cordillera.',
        image: IMG_PATHS.amazonas,
        accentColor: 'sky',
      },
    ],
    activities: [
      {
        id: 'l5_a1',
        type: 'fill_blank',
        prompt: 'Completá las definiciones sobre hidrografía:',
        sentenceParts: [
          'La ',
          ' estudia las aguas. Una ',
          ' reúne las aguas de un territorio hacia un río principal, el cual recibe aguas de otros ríos llamados ',
          '.',
        ],
        correctWords: ['hidrografía', 'cuenca hidrográfica', 'afluentes'],
        distractorWords: ['latitud', 'estepa', 'meseta'],
        explanation:
          '¡Muy bien! Así se definen hidrografía, cuenca hidrográfica y afluentes.',
      },
      {
        id: 'l5_a2',
        type: 'classify',
        prompt: 'Clasificá estas aguas continentales según correspondan:',
        categories: [
          { id: 'corrientes', label: 'Ríos y arroyos', description: 'Aguas que corren por un cauce', color: 'sky' },
          { id: 'lagos_humedales', label: 'Lagos, lagunas, esteros y bañados', description: 'Cuerpos de agua y áreas anegadas', color: 'emerald' },
          { id: 'reservas', label: 'Glaciares y napas subterráneas', description: 'Aguas congeladas o bajo el suelo', color: 'teal' },
        ],
        items: [
          { id: 'h1', label: 'Ríos', categoryId: 'corrientes' },
          { id: 'h2', label: 'Arroyos', categoryId: 'corrientes' },
          { id: 'h3', label: 'Lagos y lagunas', categoryId: 'lagos_humedales' },
          { id: 'h4', label: 'Esteros y bañados', categoryId: 'lagos_humedales' },
          { id: 'h5', label: 'Glaciares', categoryId: 'reservas' },
          { id: 'h6', label: 'Napas subterráneas', categoryId: 'reservas' },
        ],
        explanation:
          'Las aguas continentales incluyen ríos, arroyos, lagos, lagunas, esteros, bañados, glaciares y napas subterráneas.',
      },
      {
        id: 'l5_a3',
        type: 'map_select',
        prompt: 'Ubicá en el mapa la Cuenca del Río de la Plata:',
        mapMode: 'hydro',
        targetId: 'plata',
        regions: HYDRO_MAP_REGIONS,
        explanation:
          'La Cuenca del Río de la Plata es una de las tres grandes cuencas de América Latina.',
      },
      {
        id: 'l5_a4',
        type: 'map_select',
        prompt: 'Ubicá en el mapa los ríos Grande y Colorado en América del Norte:',
        mapMode: 'hydro',
        targetId: 'grande_colorado',
        regions: HYDRO_MAP_REGIONS,
        explanation:
          'Los ríos Grande y Colorado se encuentran en América del Norte.',
      },
      {
        id: 'l5_a5',
        type: 'choice',
        prompt: '¿Qué río es el más caudaloso del mundo y cómo se alimentan varios ríos que nacen en la cordillera?',
        options: [
          'El río Amazonas es el más caudaloso del mundo, y varios ríos se alimentan por el deshielo de los Andes.',
          'El río Colorado es el más caudaloso del mundo y todos los ríos nacen de las mareas.',
          'El río Orinoco no tiene afluentes y el Amazonas está congelado todo el año.',
          'Ningún río recibe agua del deshielo de los Andes.',
        ],
        correctIndex: 0,
        explanation:
          '¡Correcto! El río Amazonas es el más caudaloso del mundo, y numerosos ríos se alimentan del deshielo de los Andes.',
      },
      {
        id: 'l5_a6',
        type: 'true_false',
        statement:
          'Las tres grandes cuencas de América Latina son la del Amazonas, la del Orinoco y la del Río de la Plata.',
        isTrue: true,
        explanation:
          'Verdadero. Amazonas, Orinoco y Río de la Plata son las tres grandes cuencas de América Latina.',
      },
    ],
  },
  {
    id: 6,
    title: 'Los climas de América Latina',
    subtitle: 'Latitud, altitud, barreras montañosas y evaporación.',
    themeColor: 'sky',
    exploreCards: [
      {
        id: 'l6_c1',
        title: '1. Latitud · 2. Altitud',
        summary:
          '1. Latitud: produce calor cerca del Ecuador. 2. Altitud: a mayor altura hace más frío, como ocurre con el frío de altura en el volcán Chimborazo.',
        example: 'Calor cerca del Ecuador y frío de altura en el volcán Chimborazo.',
        visualType: 'climate',
        accentColor: 'amber',
      },
      {
        id: 'l6_c2',
        title: '3. Barreras montañosas',
        summary:
          '3. Barreras montañosas: la Cordillera de los Andes influye sobre los vientos actuando como una barrera natural.',
        example: 'La influencia de la cordillera de los Andes sobre los vientos.',
        visualType: 'climate',
        accentColor: 'sky',
      },
      {
        id: 'l6_c3',
        title: '4. Evaporación',
        summary:
          '4. Evaporación: aporta la humedad proveniente del océano Atlántico y explica las lluvias abundantes en América Central y el norte de Sudamérica.',
        example: 'Humedad del océano Atlántico y lluvias abundantes en América Central y el norte de Sudamérica.',
        visualType: 'climate',
        accentColor: 'emerald',
      },
    ],
    activities: [
      {
        id: 'l6_a1',
        type: 'match',
        prompt: 'Relacioná los cuatro factores del clima con su ejemplo correspondiente:',
        pairs: [
          { id: 'cl1', left: 'Latitud', right: 'El calor cerca del Ecuador' },
          { id: 'cl2', left: 'Altitud', right: 'El frío de altura en el volcán Chimborazo' },
          { id: 'cl3', left: 'Barreras montañosas', right: 'La influencia de la cordillera de los Andes sobre los vientos' },
          { id: 'cl4', left: 'Evaporación', right: 'La humedad del océano Atlántico y lluvias en América Central y norte de Sudamérica' },
        ],
        explanation:
          'Estos son los cuatro factores que influyen en el clima de América Latina junto con sus ejemplos.',
      },
      {
        id: 'l6_a2',
        type: 'choice',
        prompt: '¿Qué ejemplo muestra cómo influye la altitud en el clima de América Latina?',
        options: [
          'El frío de altura en el volcán Chimborazo.',
          'La humedad proveniente del océano Atlántico.',
          'El calor cerca del Ecuador en las zonas bajas.',
          'Las mareas del mar.',
        ],
        correctIndex: 0,
        explanation:
          '¡Exacto! El frío de altura en el volcán Chimborazo ejemplifica la influencia de la altitud en el clima.',
      },
      {
        id: 'l6_a3',
        type: 'fill_blank',
        prompt: 'Completá la oración sobre las barreras montañosas y la evaporación:',
        sentenceParts: [
          'La ',
          ' influye sobre los vientos como una barrera montañosa, y la humedad proveniente del océano ',
          ' produce lluvias abundantes en ',
          ' y el norte de Sudamérica.',
        ],
        correctWords: ['Cordillera de los Andes', 'Atlántico', 'América Central'],
        distractorWords: ['Meseta patagónica', 'Llanura chacopampeana'],
        explanation:
          'La Cordillera de los Andes influye sobre los vientos y la evaporación desde el océano Atlántico aporta humedad y lluvias abundantes.',
      },
      {
        id: 'l6_a4',
        type: 'true_false',
        statement:
          'Los cuatro factores que influyen en el clima son la latitud, la altitud, las barreras montañosas y la evaporación.',
        isTrue: true,
        explanation:
          'Verdadero. Esos son exactamente los cuatro factores climáticos trabajados.',
      },
      {
        id: 'l6_a5',
        type: 'classify',
        prompt: 'Ubicá cada ejemplo junto al factor climático que representa:',
        categories: [
          { id: 'latitud', label: 'Latitud', description: 'Cercanía o lejanía al Ecuador', color: 'amber' },
          { id: 'altitud', label: 'Altitud', description: 'Altura del relieve', color: 'sky' },
          { id: 'barreras', label: 'Barreras montañosas', description: 'Obstáculo para los vientos', color: 'teal' },
          { id: 'evaporacion', label: 'Evaporación', description: 'Humedad oceánica y lluvias', color: 'emerald' },
        ],
        items: [
          { id: 'ex1', label: 'El calor cerca del Ecuador', categoryId: 'latitud' },
          { id: 'ex2', label: 'El frío de altura en el volcán Chimborazo', categoryId: 'altitud' },
          { id: 'ex3', label: 'La influencia de la cordillera de los Andes sobre los vientos', categoryId: 'barreras' },
          { id: 'ex4', label: 'La humedad del océano Atlántico y lluvias en América Central y el norte de Sudamérica', categoryId: 'evaporacion' },
        ],
        explanation:
          'Cada ejemplo corresponde directamente a uno de los cuatro factores del clima.',
      },
      {
        id: 'l6_a6',
        type: 'choice',
        prompt: '¿Dónde se producen lluvias abundantes gracias a la humedad proveniente del océano Atlántico?',
        options: [
          'En América Central y el norte de Sudamérica.',
          'Únicamente en el volcán Chimborazo.',
          'Solamente en el salar de Uyuni.',
          'En las napas subterráneas de la Meseta patagónica.',
        ],
        correctIndex: 0,
        explanation:
          'La humedad proveniente del océano Atlántico genera lluvias abundantes en América Central y el norte de Sudamérica.',
      },
    ],
  },
  {
    id: 7,
    title: 'Biomas y cuidado del ambiente',
    subtitle: 'Selvas, praderas, estepas, biodiversidad y cuidado de los recursos.',
    themeColor: 'emerald',
    coverImage: IMG_PATHS.patagonia,
    exploreCards: [
      {
        id: 'l7_c1',
        title: '¿Qué son los biomas y de qué dependen?',
        summary:
          'Los biomas resultan de la relación entre el clima, el relieve y la hidrografía, que permiten el desarrollo de distintas formas de vegetación y biodiversidad.',
        example: 'Selvas y bosques tropicales, praderas y pastizales, y estepas.',
        visualType: 'biomes',
        accentColor: 'emerald',
      },
      {
        id: 'l7_c2',
        title: 'Selvas, praderas y estepas',
        summary:
          'En América Latina encontramos selvas y bosques tropicales con gran biodiversidad, praderas y pastizales en zonas templadas, y estepas como las de la Meseta patagónica donde también habitan guanacos y ovejas.',
        example: 'Cada bioma se relaciona con su clima, relieve e hidrografía.',
        image: IMG_PATHS.patagonia,
        accentColor: 'amber',
      },
      {
        id: 'l7_c3',
        title: 'Transformación de los biomas y cuidado ambiental',
        summary:
          'Las actividades humanas transforman los biomas y pueden provocar deterioro ambiental y riesgo para las especies. Por eso es fundamental cuidar los recursos naturales.',
        example: 'Cuidar los recursos naturales protege la biodiversidad y los biomas.',
        visualType: 'biomes',
        accentColor: 'sky',
      },
    ],
    activities: [
      {
        id: 'l7_a1',
        type: 'choice',
        prompt: 'Observá esta ilustración de la Patagonia con pastos bajos y relieve de meseta. ¿Qué bioma representa?',
        image: IMG_PATHS.patagonia,
        imageCaption: 'Paisaje del sur de América Latina.',
        options: [
          'La estepa.',
          'La selva y el bosque tropical.',
          'Un pantano tropical.',
          'La Llanura amazónica.',
        ],
        correctIndex: 0,
        explanation:
          '¡Correcto! La imagen representa el bioma de estepa.',
      },
      {
        id: 'l7_a2',
        type: 'match',
        prompt: 'Relacioná cada bioma con su característica:',
        pairs: [
          { id: 'b1', left: 'Selvas y bosques tropicales', right: 'Gran biodiversidad en zonas de clima cálido y lluvias abundantes' },
          { id: 'b2', left: 'Praderas y pastizales', right: 'Vegetación de pastos en áreas de llanura y clima templado' },
          { id: 'b3', left: 'Estepas', right: 'Pastos bajos adaptados a condiciones más frías o secas' },
        ],
        explanation:
          'Los biomas principales estudiados son selvas y bosques tropicales, praderas y pastizales, y estepas.',
      },
      {
        id: 'l7_a3',
        type: 'choice',
        prompt: '¿Con qué elementos naturales se relacionan directamente los biomas?',
        options: [
          'Con el clima, el relieve y la hidrografía.',
          'Únicamente con las rutas elevadas y el petróleo.',
          'Solo con los recursos potenciales.',
          'Únicamente con la minería de oro y plata.',
        ],
        correctIndex: 0,
        explanation:
          'Los biomas se forman a partir de la relación entre el clima, el relieve y la hidrografía.',
      },
      {
        id: 'l7_a4',
        type: 'classify',
        prompt: 'Clasificá estas ideas según representen deterioro ambiental o cuidado ambiental:',
        categories: [
          { id: 'deterioro', label: 'Deterioro ambiental', description: 'Afecta los biomas y pone en riesgo especies', color: 'amber' },
          { id: 'cuidado', label: 'Cuidado del ambiente', description: 'Protege los recursos naturales y la biodiversidad', color: 'emerald' },
        ],
        items: [
          { id: 'd1', label: 'Transformación sin control de selvas, praderas y pastizales', categoryId: 'deterioro' },
          { id: 'd2', label: 'Deterioro ambiental que pone en riesgo a las especies', categoryId: 'deterioro' },
          { id: 'd3', label: 'Protección de la biodiversidad en los distintos biomas', categoryId: 'cuidado' },
          { id: 'd4', label: 'Uso responsable y cuidado de los recursos naturales', categoryId: 'cuidado' },
        ],
        explanation:
          'El deterioro ambiental por actividades humanas pone en riesgo a las especies; cuidar los recursos naturales protege los biomas.',
      },
      {
        id: 'l7_a5',
        type: 'true_false',
        statement:
          'Las transformaciones humanas sobre los biomas pueden causar deterioro ambiental y poner en riesgo a las especies.',
        isTrue: true,
        explanation:
          'Verdadero. Por eso es tan importante cuidar los recursos naturales y proteger la biodiversidad.',
      },
      {
        id: 'l7_a6',
        type: 'fill_blank',
        prompt: 'Completá la oración sobre los biomas y el cuidado del ambiente:',
        sentenceParts: [
          'Los ',
          ' dependen de la relación entre el clima, el relieve y la ',
          '. Cuidar los recursos naturales ayuda a proteger la ',
          ' y evitar el deterioro ambiental.',
        ],
        correctWords: ['biomas', 'hidrografía', 'biodiversidad'],
        distractorWords: ['minería', 'mareas', 'petróleo'],
        explanation:
          'Clima, relieve e hidrografía se combinan en los biomas, donde cuidar los recursos protege la biodiversidad.',
      },
    ],
  },
];
