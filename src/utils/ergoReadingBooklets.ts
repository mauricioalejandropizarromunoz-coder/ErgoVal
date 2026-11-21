import type { CourseBookletTable, CourseVisualPlateId } from '../components/ErgoVisualPedagogy';

export type BookletWorkerPhotoKey =
  | 'kinoveaCleanImg'
  | 'biomecanicaCleanImg'
  | 'levantamientoImg'
  | 'repetitividadImg'
  | 'dinamometroImg'
  | 'tgbhImg'
  | 'rosaOficinaImg';

export interface CourseReadingSection {
  subtitle: string;
  content: string;
  bulletPoints?: string[];
  visualPlateId?: CourseVisualPlateId;
  photoKey?: BookletWorkerPhotoKey;
  photoCaption?: string;
  bookFigures?: Array<{ src: string; caption: string }>;
  referenceTable?: CourseBookletTable;
}

export interface CourseReadingBooklet {
  chapterId: string;
  chapterNumber: number;
  title: string;
  authorHeader: string;
  normativeHeader: string;
  executiveSummary: string;
  axiomBox: string;
  kinoveaNote?: string;
  disordersPrevented: string;
  sections: CourseReadingSection[];
  fieldChecklist: string[];
}

export const ERGO_READING_BOOKLETS: Record<string, CourseReadingBooklet> = {
  u01_fundamentos_metodo: {
    chapterId: 'u01_fundamentos_metodo',
    chapterNumber: 1,
    title: 'Fundamentos de Ergonomía, Peligro vs. Riesgo y Selección del Método',
    authorHeader: 'Cátedra de Ergonomía Laboral Aplicada · Prof. Mauricio Alejandro Pizarro Muñoz',
    normativeHeader: 'Ley 19.587 · Dec. 351/79 · Res. MTESS 295/03 · Res. SRT 886/15 · Res. SIyC 236/2024',
    executiveSummary:
      'Esta unidad establece los cimientos para técnicos y profesionales de Seguridad e Higiene: cómo reconocer cuándo una exigencia del puesto supera la tolerancia humana y cómo vincular cada peligro observado con el método ergonómico internacional adecuado según la normativa argentina.',
    axiomBox:
      'PRINCIPIO RECTOR OSHA / ISO 45001 / SRT 886/15:\nLos peligros se identifican; los riesgos se evalúan.\nEn ergonomía laboral, es más preciso hablar de «factor de riesgo ergonómico» (la condición o exigencia física presente en el puesto) que de peligro genérico; sin embargo, al auditar bajo normas OSHA y OHSAS ambos términos funcionan como equivalentes operativos. Primero identificamos si el factor existe (Planilla 1 y 2 de SRT 886/15), y recién si no es tolerable aplicamos el método cuantitativo para evaluar el nivel de riesgo.',
    kinoveaNote:
      'Aclaración metodológica sobre medición: Los creadores de los métodos originales no exigían softwares informáticos para estimar ángulos, sino rangos visuales directos. No obstante, medir sobre filmaciones del trabajador real mediante Kinovea aporta precisión geométrica, elimina la subjetividad y permite adjuntar evidencias visuales irrefutables en el informe técnico pericial.',
    disordersPrevented:
      'Prevención global de trastornos musculoesqueléticos: fatiga prematura, dolor lumbar en la espalda baja por manipulación de bultos pesados, contracturas de cuello y sobrecarga de hombros por alturas de trabajo inadecuadas.',
    sections: [
      {
        subtitle: '1. El objeto de la ergonomía: adaptar el puesto al ser humano',
        content:
          'Durante décadas la práctica laboral pretendió que el trabajador "aprendiera a doblar las rodillas" para levantar cargas de 50 kg. La experiencia mundial demostró que ese enfoque fracasa: la solución técnica reside en modificar el puesto, el embalaje y la herramienta. En Argentina, la Res. SRT 42/2018 y la Res. SIyC 236/2024 fijaron el límite de comercialización de bolsas de cemento en 25 kg. El rediseño de ingeniería siempre prevalece sobre la capacitación o la exigencia física del individuo.',
        visualPlateId: 'u01_srt886_flujo',
        bulletPoints: [
          'La exigencia física no debe superar la capacidad fisiológica del 90-95% de la población laboral.',
          'El puesto de trabajo se diseña para percentiles poblacionales representativos, no para el trabajador más fuerte.',
          'Toda intervención ergonómica debe demostrar una mejora medible en la Planilla 4 de la Res. SRT 886/15.',
        ],
      },
      {
        subtitle: '2. Matriz de correspondencia: qué método utilizar según el factor detectado',
        content:
          'Un error frecuente de quien recién se inicia es querer evaluar un puesto completo con una sola fórmula. Las tareas en planta y depósito suelen dividirse en subtareas independientes. Por ejemplo, en un depósito un operario levanta cajas durante 2 horas (exige NIOSH), empuja una zorra hidráulica 1 hora (exige Snook & Ciriello) y arma pallets agachado 3 horas (exige REBA u OWAS).',
        referenceTable: {
          title: 'Tabla 1.1 · Matriz Oficial de Selección del Método por Factor de Riesgo Expuesto',
          subtitle: 'Correspondencia directa entre el peligro identificado en Planilla 1/2 y el método de Planilla 3 (SRT 886/15)',
          headers: ['Factor de Riesgo / Peligro en el Puesto', 'Ejemplos Reales en Planta u Oficina', 'Método de Evaluación Correcto', 'Normativa Argentina / Estándar'],
          rows: [
            [
              { text: 'Postura estática de miembro superior y cuello', bold: true },
              { text: 'Ensamble sentado, laboratorio, línea electrónica' },
              { text: 'RULA (McAtamney & Corlett)', tone: 'accent', bold: true },
              { text: 'Res. SRT 886/15 (Factor 2A)' },
            ],
            [
              { text: 'Postura dinámica de cuerpo completo o inestable', bold: true },
              { text: 'Despaletizado, mantenimiento, enfermería, logística' },
              { text: 'REBA / OWAS', tone: 'accent', bold: true },
              { text: 'Res. SRT 886/15 (Factor 2A)' },
            ],
            [
              { text: 'Levantamiento o descenso manual de cargas', bold: true },
              { text: 'Cajas, bolsas de cemento 25 kg, carga a estiba' },
              { text: 'Tabla Res. 295/03 + Ecuación NIOSH', tone: 'ok', bold: true },
              { text: 'Res. MTESS 295/03 Anexo I · Res. SIyC 236/24' },
            ],
            [
              { text: 'Empuje, arrastre o transporte manual de carros', bold: true },
              { text: 'Zorras manuales, carros porta-bobinas, camillas' },
              { text: 'Snook & Ciriello (con dinamómetro)', tone: 'ok', bold: true },
              { text: 'Res. SRT 3345/15 · ISO 11228-2' },
            ],
            [
              { text: 'Movimientos repetitivos de ciclo corto (< 30 s)', bold: true },
              { text: 'Frigorífico, empaque, costura, autopartes' },
              { text: 'Checklist OCRA · JSI · NAM / HAL', tone: 'warn', bold: true },
              { text: 'Res. MTESS 295/03 · Res. SRT 886/15' },
            ],
            [
              { text: 'Puesto administrativo con computadora (PVD)', bold: true },
              { text: 'Oficinas, teletrabajo con notebook, call center' },
              { text: 'Método ROSA', tone: 'accent', bold: true },
              { text: 'IRAM 3753 · Res. SRT 886/15' },
            ],
            [
              { text: 'Ambiente térmico: estrés letal vs. confort fabril', bold: true },
              { text: 'Hornos/calderas vs. hilandería de telas de jean' },
              { text: 'TGBH (Estrés) / Fanger PMV-PPD (Confort)', tone: 'danger', bold: true },
              { text: 'Res. MTESS 295/03 Anexo II · ISO 7243 / 7730' },
            ],
          ],
        },
        bulletPoints: [
          'Miembros superiores y cuello en posturas estáticas o sedentes → Método RULA (1993).',
          'Cuerpo completo, trabajo de pie, posturas dinámicas o inestables → Método REBA (2000).',
          'Levantamiento o descenso manual de cargas en dos manos → Ecuación NIOSH Revisada (1991) y Res. 295/03.',
          'Empuje, arrastre o transporte manual continuo → Tablas de Snook & Ciriello con dinamómetro y Res. SRT 3345/15.',
          'Movimientos rápidos de ciclo corto en dedos y muñecas → Checklist OCRA, JSI o NAM (Res. 295/03).',
          'Puestos administrativos con computadora (PVD) → Método ROSA e IRAM 3753.',
          'Estrés térmico por fuentes radiantes o sol → Índice TGBH (Res. 295/03); confort en planta u oficinas → Fanger PMV/PPD.',
        ],
      },
    ],
    fieldChecklist: [
      '¿Verificaste si la tarea analizada es de ciclo repetitivo continuo o si alterna subtareas diversas a lo largo del turno?',
      '¿Completaste la Planilla 1 (Identificación de puestos y peligros) y Planilla 2 (Evaluación inicial SÍ/NO) antes de calcular puntajes?',
      '¿Identificaste si el factor expuesto es carga manual, postura forzada, repetitividad o ambiente térmico?',
      '¿Cuentas con las autorizaciones y consentimiento para filmar al trabajador en su plano de trabajo habitual?',
    ],
  },

  u02_kinovea_geometria: {
    chapterId: 'u02_kinovea_geometria',
    chapterNumber: 2,
    title: 'Medición de Ángulos Posturales con Kinovea y Geometría Sagital',
    authorHeader: 'Cátedra de Ergonomía Laboral Aplicada · Prof. Mauricio Alejandro Pizarro Muñoz',
    normativeHeader: 'Metodología Cinemática 2D · Papers originales RULA (1993) y REBA (2000)',
    executiveSummary:
      'Aprender a medir ángulos reales en ergonomía sin incurrir en los errores comunes de confundir el ángulo articular interno con la desviación postural. Esta guía enseña el principio de prolongación de ejes proximales en plano lateral puro.',
    axiomBox:
      'REGLA GEOMÉTRICA FUNDAMENTAL:\nEn los métodos originales de RULA y REBA, los ángulos de desviación se miden respecto de la línea neutra del cuerpo o de la PROLONGACIÓN DEL EJE PROXIMAL (Ángulo = 180° − ángulo interno entre huesos).\nEl antebrazo se mide respecto de la prolongación longitudinal del eje del brazo (húmero), y la pierna respecto de la prolongación del muslo (fémur). Jamás debe medirse el antebrazo respecto de la vertical plomada ni respecto del suelo.',
    kinoveaNote:
      'Kinovea como herramienta pericial: Los autores de RULA y REBA no requerían software; categorizaban las posturas por rangos (ej. 20° a 60°). Sin embargo, al medir con Kinovea sobre el propio trabajador, el profesional entrega un informe transparente y de alto valor documental, evitando discusiones subjetivas sobre si el codo estaba a 55° o a 65°.',
    disordersPrevented:
      'Identificación objetiva de desviaciones que provocan compresión cervical, pinzamiento subacromial en hombro y tensión ligamentaria en rodillas y codos.',
    sections: [
      {
        subtitle: '1. Condiciones de filmación: el plano sagital y la perpendicularidad',
        content:
          'Para que la medición angular en 2D sea válida, la cámara debe posicionarse a la altura de la cintura del trabajador y estrictamente perpendicular al plano del movimiento (plano sagital o de perfil). Si la toma es diagonal u oblicua, se produce distorsión por perspectiva ("efecto de escorzo"), falseando los grados reales.',
        photoKey: 'kinoveaCleanImg',
        photoCaption: 'Foto 2.1 · Toma sagital estricta en planta con referencias anatómicas de perfil para medición fotogramétrica con Kinovea.',
        bulletPoints: [
          'Distancia mínima recomendada de cámara: 2,5 a 3 metros con ligero zoom para evitar distorsión de lente angular.',
          'Altura del trípode alineada al centro geométrico del cuerpo evaluado (~1 metro del suelo).',
          'Calibración de línea vertical de plomada o referencia de escala conocida en la escena antes de filmar.',
        ],
      },
      {
        subtitle: '2. Trazado de ejes óseos y cálculo de la prolongación',
        content:
          'En Kinovea se colocan tres marcadores por articulación: segmento proximal, vértice articular y segmento distal. Para el codo: cabeza humeral → cóndilo lateral del húmero (codo) → apófisis estiloides del radio (muñeca). El ángulo anatómico de flexión es el suplemento del ángulo interno que encierran los huesos.',
        visualPlateId: 'u02_kinovea_angulos',
        bulletPoints: [
          'Cuello: Eje meato auditivo-vértebra C7 respecto de la prolongación del tronco o plomada vertical (0° a +20° neutro).',
          'Tronco: Eje trocánter mayor de cadera a vértebra C7 respecto de la vertical plomada (0° neutro, 0°-20° leve, 20°-60° moderada).',
          'Brazo: Eje acromion de hombro a codo respecto de la vertical del tronco (0°-20° neutro, 20°-45° leve, 45°-90° alta).',
          'Antebrazo: Eje codo-muñeca respecto a la prolongación del eje del brazo (60°-100° rango óptimo).',
        ],
      },
      {
        subtitle: '3. Taller Práctico Resuelto: Calibración y Error de Paralaje en Kinovea',
        content:
          'Enunciado del Ejercicio:\nDurante la auditoría de un puesto de empaque final, un analista junior filmó al operario con la cámara ubicada a 45° de oblicuidad en lugar de los 90° requeridos en plano sagital estricto. En pantalla midió un ángulo de flexión del brazo de 35°.\n\nDemostración Geométrica del Error de Paralaje:\nCuando el vector del brazo de longitud L se proyecta sobre un plano de cámara oblicuo con ángulo θ = 45°, la longitud aparente en el plano de proyección sufre una reducción por coseno: L_aparente = L · cos(45°) = 0,707 · L. Al reconstruir la posición tridimensional real mediante trigonometría pericial, la verdadera flexión del brazo respecto de la vertical no era 35°, sino 53°.\n\nConsecuencia en la Evaluación Ergonómica:\n• Con 35° erróneos por paralaje: RULA asigna 2 puntos al brazo.\n• Con 53° reales: RULA asigna 3 puntos al brazo, y al sumar hombro elevado (+1) el puntaje salta a 4 puntos.\nEste error de filmación falsea completamente el Nivel de Acción de la tarea, pasando un puesto de "Riesgo Medio" a "Aceptable" de manera fraudulenta.',
        bulletPoints: [
          'La perpendicularidad de la cámara respecto del plano de trabajo no es optativa: una desviación de 30° distorsiona las lecturas angulares entre un 15 % y un 35 %.',
          'Regla de oro de filmación pericial: colocar una cinta adhesiva en el suelo paralela al movimiento del operario y alinear el trípode con escuadra a 90° exactos.',
          'Uso de línea de calibración con objeto de dimensión conocida (vara métrica de 1 metro o regla graduada) en el mismo plano focal del cuerpo del trabajador.',
        ],
      },
    ],
    fieldChecklist: [
      '¿Ubicaste el trípode a 90° exactos del plano sagital del trabajador verificado con escuadra en el piso?',
      '¿Verificaste que la ropa del trabajador no oculte los puntos de referencia óseos principales (acromion, trocánter, codo, rodilla)?',
      '¿Calibraste la línea vertical plomada en Kinovea antes de medir desviaciones de tronco o cuello?',
      '¿Comprobaste que el ángulo de antebrazo esté medido respecto del brazo (180° − ángulo interno) y no respecto del suelo?',
      '¿Adjuntaste en el anexo del informe la captura con los vectores cinemáticos trazados para respaldo probatorio?',
    ],
  },

  u03_biomecanica_l5s1: {
    chapterId: 'u03_biomecanica_l5s1',
    chapterNumber: 3,
    title: 'Biomecánica Ocupacional y Palancas Corporales en la Columna L5–S1',
    authorHeader: 'Cátedra de Ergonomía Laboral Aplicada · Prof. Mauricio Alejandro Pizarro Muñoz',
    normativeHeader: 'Criterio Biomecánico NIOSH (1981) · Res. MTESS 295/03 Anexo I',
    executiveSummary:
      'Comprensión física del funcionamiento de la columna lumbosacra como palanca de primer género. Explica por qué sostener una carga a 50 cm del cuerpo multiplica por diez el esfuerzo del músculo erector espinal y genera fuerzas de compresión potencialmente lesivas.',
    axiomBox:
      'PRINCIPIO FÍSICO DE PALANCA CORPORAL:\nMovimiento = Fuerza × Brazo de palanca.\nEl brazo de palanca de los músculos espinales de la espalda es de apenas 5 cm. Cuando el trabajador levanta una carga situada a 50 cm del eje L5–S1, la relación de palanca es de 10 a 1: por cada 10 kg levantados con los brazos extendidos, los músculos lumbares deben ejercer más de 100 kg de tracción para evitar que el tronco caiga hacia adelante.',
    kinoveaNote:
      'Medición de la distancia horizontal (H): Con Kinovea se puede medir la distancia horizontal exacta desde el punto medio de los tobillos hasta el centro de agarre de las manos, variable clave para calcular el momento de flexión lumbar.',
    disordersPrevented:
      'Lumbago agudo, hernia discal lumbosacra, pinzamiento del nervio ciático y fatiga muscular crónica en la espalda baja.',
    sections: [
      {
        subtitle: '1. La articulación L5–S1: el fusible mecánico de la columna',
        content:
          'La unión entre la quinta vértebra lumbar (L5) y la primera sacra (S1) soporta la mayor concentración de fuerzas de compresión y cizallamiento de todo el cuerpo humano. La compresión total sobre el disco L5–S1 resulta de la suma del peso del tronco superior, el peso de la carga manipulada y la contracción compensatoria del músculo erector espinal.',
        photoKey: 'biomecanicaCleanImg',
        photoCaption: 'Foto 3.1 · Esquema anatómico de la palanca lumbosacra L5–S1 y distancia horizontal H durante el levantamiento.',
        bulletPoints: [
          'Límite de acción biomecánico recomendado por NIOSH: 3.400 N (~340 kg de fuerza sobre el disco). Por encima de este valor, aumenta la microfractura del platillo vertebral.',
          'Límite de riesgo máximo: 6.400 N (~640 kg), punto a partir del cual el daño tisular es inminente en la mayoría de las personas.',
          'El ángulo de flexión del tronco multiplica la masa del propio torso (~40-45 kg) proyectándola hacia adelante.',
        ],
      },
      {
        subtitle: '2. Criterios de rediseño de ingeniería para reducir la palanca',
        content:
          'Pedirle a una persona que levante una carga pesada con el tronco erguido y las rodillas flexionadas no siempre es posible si el puesto tiene obstáculos en el piso o si el contenedor es profundo. El rediseño debe priorizar acercar la carga al cuerpo, elevar la altura inicial del plano de apoyo y utilizar mesas pantográficas.',
        visualPlateId: 'u03_palanca_l5s1',
        bulletPoints: [
          'Reducir la distancia horizontal H de 50 cm a 25 cm reduce a la mitad el momento flexor sobre L5–S1.',
          'Evitar almacenar cargas pesadas en el piso: la altura ideal de agarre es la zona de nudillos a codos (75 a 100 cm).',
          'Eliminar la torsión del tronco al levantar bultos: el giro con carga combinada debilita el anillo fibroso del disco intervertebral.',
        ],
      },
    ],
    fieldChecklist: [
      '¿Mediste la distancia horizontal H desde los tobillos hasta el punto de agarre de la carga?',
      '¿Comprobaste si el trabajador debe inclinar el torso hacia adelante por falta de espacio para los pies debajo de la mesa?',
      '¿Verificaste si existen rotaciones o inclinaciones laterales del tronco durante el levantamiento?',
      '¿Calculaste la fuerza de compresión estimada con el simulador biomecánico para contrastar contra el umbral de 3.400 N?',
    ],
  },

  u04_rula_owas: {
    chapterId: 'u04_rula_owas',
    chapterNumber: 4,
    title: 'Evaluación Postural de Miembro Superior: Método RULA y OWAS',
    authorHeader: 'Cátedra de Ergonomía Laboral Aplicada · Prof. Mauricio Alejandro Pizarro Muñoz',
    normativeHeader: 'McAtamney & Corlett (1993) · Karhu, Härkönen & Kuorinka (1977) · Res. SRT 886/15',
    executiveSummary:
      'Dominio del método RULA para tareas sedentarias o con exigencia sobre brazos, cuello y muñecas, y comparación con el método OWAS para posturas globales y cambiantes en industrias pesadas.',
    axiomBox:
      'REGLA OPERATIVA DE ASIGNACIÓN:\nLos factores de riesgo posturales se identifican por segmento corporal expuesto; el nivel de riesgo se evalúa mediante la matriz del método.\nRULA se enfoca en extremidad superior (brazo, antebrazo, muñeca, cuello y tronco estático). No incorpora piernas complejas ni pesos pesados dinámicos. Para posturas globales de espalda, piernas y carga en obras o fundiciones, el método complementario es OWAS.',
    kinoveaNote:
      'Aclaración pericial en RULA: McAtamney y Corlett no diseñaron RULA exigiendo goniómetros ni software; las tablas agrupan rangos amplios (ej. brazo < 20°, 20°-45°, 45°-90°, > 90°). Usar Kinovea sobre la foto real del trabajador permite demostrar con certeza científica en qué rango cae la postura auditada.',
    disordersPrevented:
      'Tendinitis del manguito rotador en hombro por trabajo con brazos elevados, contracturas cervicales por cabeza inclinada hacia adelante, dolor y compresión en la muñeca (túnel carpiano) por desviaciones forzadas.',
    sections: [
      {
        subtitle: '1. Estructura de puntuación de RULA: láminas posturales 3D y niveles de acción',
        content:
          'RULA evalúa el hemicuerpo más expuesto (izquierdo o derecho) mediante dos grupos corporales: Grupo A (brazo, antebrazo, muñeca y giro de muñeca) y Grupo B (cuello, tronco y piernas). A las puntuaciones de postura de cada grupo se le suman los modificadores de uso muscular (estático/repetitivo, +1) y fuerza/carga (+0 a +3).',
        visualPlateId: 'u04_rula_monigotes',
        bookFigures: [
          {
            src: '/assets/aistudio/fig-4-04b_bd4e1564.png',
            caption: 'Fig. 4.1b · Modificadores de brazo en el texto de referencia: +1 si está abducido y −1 si cuenta con apoyo firme.',
          },
          {
            src: '/assets/aistudio/fig-4-10b.png_3fa530d4.jpg',
            caption: 'Fig. 4.1c · Rango crítico de muñeca (< −15° de extensión o > +15° de flexión → 3 puntos).',
          },
        ],
        referenceTable: {
          title: 'Tabla 4.1 · Niveles de Actuación Oficiales del Método RULA (Tabla C)',
          headers: ['Nivel de Actuación', 'Puntuación RULA Final', 'Interpretación Ergonómica y Conducta Exigida'],
          rows: [
            [
              { text: 'Nivel 1', tone: 'ok', bold: true },
              { text: '1 o 2 puntos', tone: 'ok', bold: true },
              { text: 'Postura aceptable si no se mantiene o repite durante períodos prolongados.', tone: 'ok' },
            ],
            [
              { text: 'Nivel 2', tone: 'accent', bold: true },
              { text: '3 o 4 puntos', tone: 'accent', bold: true },
              { text: 'Requiere investigación adicional; pueden ser necesarios cambios en el puesto.', tone: 'accent' },
            ],
            [
              { text: 'Nivel 3', tone: 'warn', bold: true },
              { text: '5 o 6 puntos', tone: 'warn', bold: true },
              { text: 'Se requiere investigación y rediseño de ingeniería a la brevedad (pronto).', tone: 'warn' },
            ],
            [
              { text: 'Nivel 4', tone: 'danger', bold: true },
              { text: '7 puntos (Máximo)', tone: 'danger', bold: true },
              { text: 'Riesgo inminente: se requieren cambios urgentes e inmediatos en el puesto.', tone: 'danger' },
            ],
          ],
        },
        bulletPoints: [
          'Puntaje C (combinación de Grupo A con carga) y Puntaje D (combinación de Grupo B con carga).',
          'Siempre evaluá el lado más exigido o ambos lados por separado si la tarea es asimétrica.',
        ],
      },
      {
        subtitle: '2. El método OWAS (Ovako Working Posture Analysis System) de 4 dígitos',
        content:
          'Cuando el operario cambia continuamente de postura durante la jornada (construcción, montaje pesado, mantenimiento o depósitos variables), RULA resulta insuficiente porque se enfoca solo en una postura estática crítica. El método OWAS resuelve esto mediante muestreo en intervalos regulares (cada 30 o 60 segundos), codificando cada observación con un número de 4 dígitos.',
        visualPlateId: 'u04_owas_matriz',
        referenceTable: {
          title: 'Tabla 4.2 · Categorías de Acción del Método OWAS',
          headers: ['Categoría OWAS', 'Gravedad sobre el Sistema Musculoesquelético', 'Plazo de Acción Correctiva'],
          rows: [
            [
              { text: 'Categoría 1', tone: 'ok', bold: true },
              { text: 'Postura normal y natural, sin efectos dañinos.', tone: 'ok' },
              { text: 'No requiere medidas correctivas.', tone: 'ok' },
            ],
            [
              { text: 'Categoría 2', tone: 'accent', bold: true },
              { text: 'Postura con posibilidad de causar daño a largo plazo.', tone: 'accent' },
              { text: 'Acciones correctivas en un futuro cercano.', tone: 'accent' },
            ],
            [
              { text: 'Categoría 3', tone: 'warn', bold: true },
              { text: 'Postura con efectos dañinos significativos.', tone: 'warn' },
              { text: 'Acciones correctivas lo antes posible.', tone: 'warn' },
            ],
            [
              { text: 'Categoría 4', tone: 'danger', bold: true },
              { text: 'Carga postural extremadamente nociva para espalda y piernas.', tone: 'danger' },
              { text: 'Acciones correctivas INMEDIATAS.', tone: 'danger' },
            ],
          ],
        },
      },
      {
        subtitle: '3. Taller Práctico Resuelto: Evaluación RULA en Línea de Ensamble Electromecánico',
        content:
          'Enunciado del Caso:\nUna operaria ensambla relés en un banco de trabajo fijo de 95 cm de altura durante un turno de 8 horas. Ritmo: 6 unidades por minuto. Mediciones angulares obtenidas con Kinovea sobre el hemicuerpo derecho:\n• Brazo: flexión de 52° respecto a la vertical del tronco (+3), con hombro ligeramente elevado (+1) y abducido (+1) → Puntuación de brazo = 5.\n• Antebrazo: flexión de 105° respecto a la prolongación del brazo (+2).\n• Muñeca: extensión de 25° (+3) con desviación radial de 12° (+1) → Puntuación de muñeca = 4.\n• Giro de muñeca: pronación extrema cerca del final del rango (+2).\n• Cuello: flexionado 28° (+2) con inclinación lateral (+1) → Puntuación de cuello = 3.\n• Tronco: erguido sentado con apoyo dorsal adecuado (+1).\n• Piernas: apoyadas firmemente con pies sobre tarima (+1).\n• Modificadores: Tarea repetitiva (> 4 veces/minuto, +1 muscular en Grupo A y B). Carga: piezas de 0,5 kg (+0 carga).\n\nResolución Tabular Paso a Paso:\n1) Tabla A (Brazo 5, Antebrazo 2, Muñeca 4, Giro 2) → Puntuación Postura A = 8.\n   Puntaje C = Postura A (8) + Muscular (1) + Carga (0) = 9.\n2) Tabla B (Cuello 3, Tronco 1, Piernas 1) → Puntuación Postura B = 3.\n   Puntaje D = Postura B (3) + Muscular (1) + Carga (0) = 4.\n3) Tabla C (Fila C = 9, Columna D = 4) → PUNTUACIÓN RULA FINAL = 7.\n\nDictamen Pericial y Nivel de Acción:\nNIVEL DE ACCIÓN 4 (Puntaje 7): «Se requieren cambios urgentes e inmediatos en el puesto de trabajo». Riesgo inminente de síndrome de pinzamiento subacromial y tendinitis de muñeca.\n\nMedidas de Ingeniería en Planilla 4:\n• Reducir la altura del plano de ensamble a 72 cm para que el brazo trabaje entre 0° y 20° (Puntaje de brazo cae de 5 a 1).\n• Instalar apoyabrazos regulables acolchados y plantillas inclinadas de fijación de relés para mantener la muñeca neutra (Puntaje de muñeca cae de 4 a 1).\n• Puntuación RULA post-intervención = 2 (Nivel de Acción 1: Postura aceptable).',
        bulletPoints: [
          'La elevación y abducción del brazo penalizan fuertemente la extremidad superior en la Tabla A.',
          'La repetitividad continua suma +1 tanto en el Grupo A como en el Grupo B.',
          'Bajar el plano de apoyo y orientar la pieza elimina simultáneamente la sobrecarga de hombro y el quiebre de muñeca.',
        ],
      },
    ],
    fieldChecklist: [
      '¿Identificaste el lado corporal más exigido o evaluaste ambos lados por separado?',
      '¿Verificaste si el brazo trabaja con el hombro elevado (+1) o abducido/separado del cuerpo (+1)?',
      '¿Comprobaste si la muñeca presenta flexión/extensión forzada o desvío radial/cubital (+1)?',
      '¿Consultaste si la postura se mantiene más de 1 minuto continuo o se repite más de 4 veces por minuto (+1 muscular)?',
      '¿Contrastaste el puntaje obtenido en la Tabla C para asignar el Nivel de Acción oficial del 1 al 4?',
    ],
  },

  u05_reba_cuerpo_completo: {
    chapterId: 'u05_reba_cuerpo_completo',
    chapterNumber: 5,
    title: 'Evaluación de Posturas de Cuerpo Completo: Método REBA',
    authorHeader: 'Cátedra de Ergonomía Laboral Aplicada · Prof. Mauricio Alejandro Pizarro Muñoz',
    normativeHeader: 'Hignett & McAtamney (2000) · Res. SRT 886/15 Planilla 3',
    executiveSummary:
      'Guía integral del método REBA para tareas dinámicas, de pie, en salud, logística o manufactura, donde intervienen piernas inestables, manipulación de cargas y cambios posturales rápidos.',
    axiomBox:
      'DISTINCIÓN RULA vs. REBA:\nRULA se diseñó para extremidad superior y postura sedente/estática; REBA evalúa el cuerpo entero en movimiento dinámico.\nEn REBA, el Grupo A contempla Tronco, Cuello y Piernas (apoyadas, inestables o en flexión profunda), mientras el Grupo B abarca Brazos, Antebrazos y Muñecas. Además, premia o castiga la calidad del agarre de la carga (bueno, regular, malo o inaceptable) y cambios posturales bruscos.',
    kinoveaNote:
      'Medición de rodillas y piernas en Kinovea: La flexión de rodilla se mide como suplemento del eje del muslo. Si el operario adopta una semisentadilla a 45° con un pie apoyado y el otro en el aire, REBA penaliza tanto el ángulo como la inestabilidad del soporte.',
    disordersPrevented:
      'Sobrecarga articular en rodillas y caderas, dolor lumbar agudo por levantamientos combinados con giros, y sobrecarga de hombro por agarre deficiente de objetos pesados.',
    sections: [
      {
        subtitle: '1. Puntuación del Grupo A (Tronco, Cuello, Piernas y Carga)',
        content:
          'El Grupo A de REBA refleja el soporte estructural del cuerpo. Las piernas se puntúan según el apoyo bilateral (1 punto), apoyo unilateral o inestable (2 puntos) y se suman puntos adicionales por flexión de rodillas entre 30° y 60° (+1) o mayor a 60° (+2). Al resultado de la Tabla A se suma la carga manipulada (0 a 3 puntos) y si la fuerza se aplica de manera rápida o brusca (+1).',
        bookFigures: [
          {
            src: '/assets/aistudio/fig-4-15b.png_2f790848.jpg',
            caption: 'Fig. 5.1a · Flexión de tronco en REBA: 20° a 60° (3 puntos) y mayor a 60° (4 puntos).',
          },
          {
            src: '/assets/aistudio/fig-4-16_e336c23b.png',
            caption: 'Fig. 5.1b · Penalización adicional de +1 punto en tronco cuando existe torsión axial o inclinación lateral.',
          },
        ],
        bulletPoints: [
          'Tronco: 1 (recto), 2 (0°-20° flexión/extensión), 3 (20°-60° flexión o >20° extensión), 4 (>60° flexión). Penalizaciones por torsión (+1) o inclinación (+1).',
          'Cuello: 1 (0°-20° flexión), 2 (>20° flexión o extensión). Penalización por giro o lateralización (+1).',
          'Carga: 0 (< 5 kg), 1 (5-10 kg), 2 (> 10 kg). Shock brusco: +1 punto.',
        ],
      },
      {
        subtitle: '2. Láminas 3D de Piernas, Calidad de Agarre (Grupo B) y Niveles de Riesgo REBA',
        content:
          'El Grupo B evalúa la extremidad superior durante la manipulación. Al puntaje articular de la Tabla B se suma la calidad del acoplamiento o agarre: 0 (bueno: asas moldeadas ergonómicas), 1 (regular: agarre aceptable sin asas pero con buen calce de dedos), 2 (malo: agarre difícil sin manijas), 3 (inaceptable: sin asas, objeto resbaladizo o peligroso). De la combinación de las Puntuaciones A y B en la Tabla C surge la puntuación D, a la que se suma la actividad muscular (+1 por postura estática > 1 min, +1 por repetición > 4 veces/min, +1 por cambio postural inestable o brusco).',
        visualPlateId: 'u05_reba_monigotes',
        referenceTable: {
          title: 'Tabla 5.1 · Clasificación de Riesgo y Niveles de Actuación del Método REBA (1 a 15)',
          headers: ['Puntuación REBA Final', 'Nivel de Acción', 'Nivel de Riesgo', 'Actuación Requerida'],
          rows: [
            [
              { text: '1 punto', tone: 'ok', bold: true },
              { text: '0', tone: 'ok', bold: true },
              { text: 'Inapreciable', tone: 'ok' },
              { text: 'No es necesaria actuación.', tone: 'ok' },
            ],
            [
              { text: '2 – 3 puntos', tone: 'accent', bold: true },
              { text: '1', tone: 'accent', bold: true },
              { text: 'Bajo', tone: 'accent' },
              { text: 'Puede ser necesaria alguna mejora preventiva.', tone: 'accent' },
            ],
            [
              { text: '4 – 7 puntos', tone: 'warn', bold: true },
              { text: '2', tone: 'warn', bold: true },
              { text: 'Medio', tone: 'warn' },
              { text: 'Es necesaria la actuación (estudio y corrección).', tone: 'warn' },
            ],
            [
              { text: '8 – 10 puntos', tone: 'danger', bold: true },
              { text: '3', tone: 'danger', bold: true },
              { text: 'Alto', tone: 'danger' },
              { text: 'Es necesaria la actuación cuanto antes (pronto).', tone: 'danger' },
            ],
            [
              { text: '11 – 15 puntos', tone: 'danger', bold: true },
              { text: '4', tone: 'danger', bold: true },
              { text: 'Muy Alto', tone: 'danger' },
              { text: 'Actuación INMEDIATA e inaplazable en el puesto.', tone: 'danger' },
            ],
          ],
        },
        bulletPoints: [
          'Diferencia clave frente a RULA: REBA castiga fuertemente las rodillas dobladas, el apoyo en una pierna y el mal agarre de la carga.',
        ],
      },
      {
        subtitle: '3. Taller Práctico Resuelto: Evaluación REBA en Depósito Logístico de Alimentos',
        content:
          'Enunciado del Caso:\nUn operario de depósito despaletiza sacos de harina de 20 kg desde la base de un pallet a nivel del suelo para cargarlos sobre una cinta transportadora. Análisis cinemático de la postura crítica con Kinovea:\n• Tronco: flexión de 65° hacia adelante (+4) con torsión de columna de 25° (+1) → Puntuación de tronco = 5.\n• Cuello: flexión de 25° (+2).\n• Piernas: apoyo bilateral con rodillas flexionadas a 45° (+1) sumado a postura inestable por esquivar el pallet (+1) → Puntuación de piernas = 3.\n• Carga manipulada: 20 kg (+2) con levantamiento brusco por inercia del saco (+1) → Carga = +3.\n• Brazo: flexión de 60° (+3) con abducción (+1) → Puntuación de brazo = 4.\n• Antebrazo: flexión de 110° respecto al brazo (+2).\n• Muñeca: flexión de 25° (+2).\n• Agarre: Malo (saco de tela sin manijas ni asas moldeadas, sujeción difícil) (+2).\n• Actividad muscular: mantenimiento de postura estática forzada durante más de 1 minuto continuo (+1).\n\nResolución Tabular Paso a Paso:\n1) Tabla A (Tronco 5, Cuello 2, Piernas 3) → Puntuación Postura A = 8.\n   Puntuación A = Postura A (8) + Carga (3) = 11.\n2) Tabla B (Brazo 4, Antebrazo 2, Muñeca 2) → Puntuación Postura B = 5.\n   Puntuación B = Postura B (5) + Agarre (2) = 7.\n3) Tabla C (Fila A = 11, Columna B = 7) → Puntuación C = 12.\n4) Puntuación REBA Final = Puntuación C (12) + Actividad (1) = 13.\n\nDictamen Pericial y Nivel de Acción:\nNIVEL DE ACCIÓN 4 (Puntuación 11-15): «Nivel de riesgo MUY ALTO. Actuación inmediata indispensable». Riesgo crítico de hernia discal lumbosacra aguda y desgarro muscular.\n\nMedidas de Ingeniería en Planilla 4:\n• Incorporación de mesa pantográfica elevadora neumática de pallets que mantenga los sacos permanentemente entre 75 y 100 cm de altura.\n• Instalación de manipulador neumático por vacío (ventosa industrial) que elimina la fuerza manual (carga pasa de 20 kg a 0 kg y agarre pasa a Excelente = 0).\n• Puntuación REBA post-intervención = 2 (Nivel de Acción 1: Riesgo bajo, aceptable).',
        bulletPoints: [
          'La combinación de flexión de tronco > 60° con torsión eleva el tronco a la puntuación máxima (5 puntos).',
          'El agarre deficiente sin asas y el levantamiento brusco agregan penalizaciones severas que disparan el puntaje.',
          'La eliminación del nivel de piso mediante pantógrafo e ingrávido reduce el riesgo en más de un 80 %.',
        ],
      },
    ],
    fieldChecklist: [
      '¿Verificaste si el trabajador tiene ambos pies apoyados uniformemente en el suelo o si traslada el peso a un solo miembro?',
      '¿Determinaste la calidad del agarre real de la caja o bulto (asas moldeadas vs caja plana sin manijas)?',
      '¿Comprobaste si hay sacudidas o movimientos bruscos en el momento de tomar o depositar el peso?',
      '¿Evaluaste el impacto de elevar la carga a una plataforma para evitar la flexión de rodillas mayor a 60°?',
      '¿Contrastaste el puntaje REBA en la matriz final para clasificar el Nivel de Acción del 0 al 4?',
    ],
  },

  u06_levantamiento_niosh: {
    chapterId: 'u06_levantamiento_niosh',
    chapterNumber: 6,
    title: 'Levantamiento Manual de Cargas: Res. MTESS 295/03 y Ecuación NIOSH',
    authorHeader: 'Cátedra de Ergonomía Laboral Aplicada · Prof. Mauricio Alejandro Pizarro Muñoz',
    normativeHeader: 'Res. MTESS 295/03 Anexo I · Waters, Putz-Anderson & Garg (1993) · Res. SRT 886/15',
    executiveSummary:
      'Estudio exhaustivo del marco normativo argentino para levantamiento y descenso manual de cargas. Se profundiza en la Tabla de Levantamiento Manual de Cargas de la Res. MTESS 295/03 (limitación por tiempo de exposición diaria y frecuencia), el análisis biomecánico que demuestra cómo un solo levantamiento de apenas 5 kg mal ejecutado puede causar una hernia discal aguda, y la Ecuación NIOSH Revisada para evaluación cuantitativa continua.',
    axiomBox:
      'PRINCIPIO LEGAL Y BIOMECÁNICO OBLIGATORIO (Res. MTESS 295/03):\n1) La Tabla de Levantamiento de la Res. MTESS 295/03 manda la limitación legal por TIEMPO DE EXPOSICIÓN DIARIA (< 2 horas/día vs. 2 a 8 horas/día) y FRECUENCIA (levantamientos por hora o por minuto).\n2) EL PELIGRO CRÍTICO DE LOS 5 KG: Es un mito peligroso asumir que cargas livianas de 5 kg no lastiman. Levantar 5 kg con los brazos estirados (distancia horizontal H = 75 cm), tronco inclinado a 60° y torsión genera más de 3.800 N de compresión en el disco lumbosacro L5–S1 (superando el límite de daño de 3.400 N), pudiendo provocar una rotura discal o lumbago agudo en UN SOLO LEVANTAMIENTO.\n3) En la propia Tabla de la Res. 295/03, para jornadas de más de 2 horas con levantamientos continuos y manos alejadas (> 60 cm), la norma establece expresamente: NO SE PERMITE LEVANTAR (0 kg).',
    kinoveaNote:
      'Medición milimétrica de H y V con Kinovea: Ubicar la cámara perpendicular y calibrar la línea de escala permite registrar la distancia horizontal H (desde los tobillos hasta el agarre) en el origen y en el destino, y medir el ángulo de asimetría A para alimentar la fórmula sin errores subjetivos.',
    disordersPrevented:
      'Fisura o rotura del anillo fibroso del disco lumbosacro L5–S1, hernia discal con compresión del nervio ciático, lumbago agudo invalidante por cizallamiento y sobreesfuerzo de la musculatura paravertebral.',
    sections: [
      {
        subtitle: '1. La Tabla de Levantamiento de la Res. MTESS 295/03 y el Tiempo de Exposición',
        content:
          'En Argentina, la Resolución MTESS 295/03 (Anexo I) contiene la tabla oficial de Límites Umbral de Levantamiento. El factor determinante que manda en la norma no es solo el peso del objeto, sino el TIEMPO TOTAL DE EXPOSICIÓN DIARIA dividido en dos categorías estrictas (< 2 h/día vs. 2 a 8 h/día) junto con la frecuencia horaria y el alcance horizontal.',
        visualPlateId: 'u06_tabla_295_levantamiento',
        photoKey: 'levantamientoImg',
        photoCaption: 'Foto 6.1 · Puesto real de levantamiento y estiba manual donde se auditan la altura vertical V y distancia horizontal H.',
        bulletPoints: [
          'Tareas de corta duración (menos de 2 horas al día): el cuerpo tolera límites superiores gracias a que la fatiga acumulada no agota la capacidad elástica de los tejidos.',
          'Tareas de jornada completa (de 2 a 8 horas al día): los límites de peso admisible caen drásticamente. Una carga permitida para 1 hora pasa a estar PROHIBIDA si supera 2 horas.',
          'Condición de PROHIBICIÓN ("NO SE PERMITE"): para tareas de más de 2 horas diarias, cuando las manos están lejos (> 60 cm) y por debajo de las rodillas o sobre el hombro, el peso admisible es CERO (0 kg).',
        ],
      },
      {
        subtitle: '2. Evidencia Biomecánica: Por qué 5 kg mal levantados pueden romper un disco en un único intento',
        content:
          'Existe una creencia muy difundida e incorrecta entre supervisores y trabajadores de que "cajas de 5 kg son inocuas y no hace falta evaluarlas". La física biomecánica demuestra lo contrario:\n\nEl tronco humano de un adulto medio representa aproximadamente el 60% del peso corporal (~45 kg). Cuando una persona se inclina hacia adelante 60° para recoger una caja de 5 kg ubicada en el piso a 75 cm de distancia de sus pies:\n\n1) La masa del propio torso proyectada hacia adelante genera un momento flexor enorme: 45 kg × 0,35 m = 15,75 kg·m.\n2) Los 5 kg de la caja a 75 cm agregan: 5 kg × 0,75 m = 3,75 kg·m.\n3) Momento flexor total en L5–S1 = 19,5 kg·m.\n\nDado que el músculo erector espinal tiene un brazo de palanca de apenas 5 cm (0,05 m), debe generar una fuerza de tracción de 19,5 / 0,05 = 390 kgf (~3.825 Newtons) solo para sostener el cuerpo. Sumando la componente de gravedad, la compresión neta sobre el disco L5–S1 supera los 4.200 Newtons, rebasando con amplitud el límite de daño tisular de 3.400 N fijado por NIOSH.',
        visualPlateId: 'u06_caso_5kg_niosh',
        bulletPoints: [
          'La distancia horizontal H actúa como un multiplicador letal de la carga.',
          'Nunca descartes una tarea por considerar que el objeto pesa "solo 5 kg": medí H, la altura V y el ángulo de torsión.',
          'La combinación más lesiva en ergonomía es: baja altura (V < 30 cm) + gran distancia horizontal (H > 60 cm) + giro de tronco (A > 30°).',
        ],
      },
      {
        subtitle: '3. La Ecuación NIOSH Revisada (1991) y el Índice de Levantamiento (IL)',
        content:
          'Para puestos con tareas continuas o variables complejas, se aplica la fórmula completa: LPR = LC × HM × VM × DM × AM × FM × CM, con LC = 23 kg de referencia.',
        bulletPoints: [
          'HM (Factor de Distancia Horizontal) = 25 / H. Si H = 50 cm, HM = 0,50 (se pierde el 50% de la capacidad de levantamiento).',
          'VM (Factor de Altura Vertical) = 1 − 0,003 · |V − 75|. Penaliza alejarse de los 75 cm de altura de nudillos.',
          'DM (Factor de Recorrido Vertical) = 0,82 + 4,5 / D. Penaliza desplazamientos largos de la carga.',
          'AM (Factor de Asimetría o Giro) = 1 − 0,0032 · A. Cada 10° de giro del tronco reducen un 3,2% el peso admisible.',
          'FM (Factor de Frecuencia): tabulado según número de levantamientos por minuto, duración (<1h, 1-2h, 2-8h) y altura V.',
          'CM (Factor de Agarre): Bueno (1,00), Regular (0,95–1,00) o Malo (0,90).',
          'Índice de Levantamiento (IL) = Peso Real Manipulado / LPR. Si IL > 1,0 hay riesgo; si IL > 3,0 el puesto es de alto riesgo crítico inaceptable.',
        ],
      },
      {
        subtitle: '4. Medidas de Rediseño de Ingeniería en la Fuente (Planilla 4 SRT 886/15)',
        content:
          'Bajo la Ley 19.587 y la Res. SRT 886/15, las medidas correctivas deben eliminar o aislar el peligro en la fuente mediante ingeniería antes de recurrir a la capacitación:',
        bulletPoints: [
          'Eliminar el almacenamiento a nivel del piso: elevar pallets con mesas pantográficas hidráulicas que mantengan la carga entre 75 y 100 cm.',
          'Acercar la carga al operador (reducir H a ≤ 25 cm): retirar travesaños o faldones de mesas que impidan meter los pies debajo.',
          'Eliminar la rotación de cintura: instalar platos giratorios (turn-tables) para que el trabajador no deba girar el torso con la carga.',
          'Fraccionar bultos: pasar de cajas de 20 kg a cajas de 10 kg, o incorporar manipuladores ingrávidos por vacío.',
        ],
      },
    ],
    fieldChecklist: [
      '¿Verificaste si la tarea de levantamiento supera las 2 horas diarias de exposición acumulada?',
      '¿Comprobaste si existen levantamientos donde las manos se alejen más de 60 cm del cuerpo?',
      '¿Identificaste levantamientos de cargas livianas (< 10 kg o 5 kg) realizados con tronco flexionado y rotado?',
      '¿Mediste la distancia horizontal H con cinta métrica desde el punto medio entre los tobillos hasta el agarre?',
      '¿Comprobaste si la Tabla de la Res. 295/03 marca "NO SE PERMITE" en alguna de las combinaciones del puesto?',
    ],
  },

  u07_empuje_arrastre_snook: {
    chapterId: 'u07_empuje_arrastre_snook',
    chapterNumber: 7,
    title: 'Empuje y Arrastre de Cargas: Dinamometría y Tablas de Snook & Ciriello',
    authorHeader: 'Cátedra de Ergonomía Laboral Aplicada · Prof. Mauricio Alejandro Pizarro Muñoz',
    normativeHeader: 'Snook & Ciriello (1991) · Res. SRT 3345/15 · ISO 11228-2',
    executiveSummary:
      'Cómo medir fuerzas con dinamómetros digitales en el puesto de trabajo, distinguir la fuerza inicial de la sostenida y contrastar los valores con las tablas psicofísicas de Snook y Ciriello homologadas en Argentina.',
    axiomBox:
      'REGLA TÉCNICA DE DINAMOMETRÍA:\nEn empuje y arrastre no se pesa el carro en una balanza: SE MIDE LA FUERZA REQUERIDA (en kgf o Newtons).\nExisten dos fuerzas distintas: 1) Fuerza Inicial (pico para vencer la inercia del reposo) y 2) Fuerza Sostenida (fuerza continua para mantener el carro en movimiento a velocidad constante). Ambas deben contrastarse con las tablas según el porcentaje de población protegida (mínimo 75-90% de mujeres y hombres).',
    kinoveaNote:
      'Comprobación de postura durante el empuje: Con Kinovea se audita la altura de las manos sobre la barra de empuje (altura óptima 95-110 cm) y la inclinación del tronco para evitar resbalones o sobrecarga lumbosacra.',
    disordersPrevented:
      'Sobrecarga en la zona lumbar baja por esfuerzo de tracción, esguinces de tobillo por resistencia de rodamiento y tendinitis de hombro y codo.',
    sections: [
      {
        subtitle: '1. Procedimiento de medición con dinamómetro de tracción/compresión',
        content:
          'El instrumento de medición debe estar calibrado y contar con certificado de calibración vigente. Se acopla a la barra de empuje o asa del carro a la altura habitual de trabajo y se realizan al menos 3 a 5 ensayos representativos en condiciones reales de piso (limpio, seco, con desniveles o rampas si existen).',
        photoKey: 'dinamometroImg',
        photoCaption: 'Foto 7.1 · Operario traccionando carro industrial con dinamómetro digital acoplado a la barra de empuje.',
        bulletPoints: [
          'Fuerza Inicial (Fuerza de arranque): se registra el valor pico que vence el rozamiento estático de las ruedas.',
          'Fuerza Sostenida (Fuerza de rodadura): se registra el valor promedio estabilizado a paso normal (~0.5 a 1 m/s).',
          'Variables de tabla: sexo del trabajador, altura de agarre, distancia total recorrida y frecuencia de empuje.',
        ],
      },
      {
        subtitle: '2. Tablas Psicofísicas de Snook & Ciriello y Criterios de Rediseño Mecánico',
        content:
          'Cuando la fuerza inicial o sostenida supera el límite psicofísico admisible en las tablas de Snook y Ciriello, la ergonomía prohíbe exigir más esfuerzo al trabajador; se debe intervenir los componentes mecánicos del sistema (diámetro de rueda, material y estado del piso).',
        visualPlateId: 'u07_snook_dinamometro',
        bulletPoints: [
          'Aumentar el diámetro de las ruedas: cambiar ruedas de 100 mm a ruedas de 150-200 mm reduce hasta un 40 % la fuerza de arranque inicial.',
          'Sustituir ruedas de goma blanda por ruedas de poliuretano rígido sobre pisos de hormigón liso.',
          'Mantenimiento periódico y lubricación de rodamientos de ruedas giratorias.',
          'Eliminar baches, juntas dilatadas rotas y pendientes excesivas en pasillos de circulación.',
        ],
      },
      {
        subtitle: '3. Taller Práctico Resuelto: Dinamometría y Tablas de Snook & Ciriello en Carro de Depósito',
        content:
          'Enunciado del Caso:\nEn una distribuidora de autopartes, un operario empuja una zorra manual de cuatro ruedas cargada con 420 kg de piezas mecánicas a lo largo de un pasillo de 20 metros de hormigón. Frecuencia: 1 viaje cada 10 minutos (6 viajes por hora) durante un turno de 8 horas. Altura del agarre en la barra: 95 cm.\n\nProcedimiento de Medición con Dinamómetro Digital Calibrado:\nSe conecta el dinamómetro a la barra de tracción y se efectúan 5 registros continuos en condiciones reales:\n• Fuerza Inicial (pico de arranque para vencer inercia): F_inicial = 29,2 kgf (≈ 286 N).\n• Fuerza Sostenida (promedio estabilizado a 0,8 m/s): F_sostenida = 18,5 kgf (≈ 181 N).\n\nContraste con las Tablas Psicofísicas de Snook & Ciriello (Res. SRT 3345/15 / ISO 11228-2):\nPara altura de agarre de 95 cm, distancia de 20 m y frecuencia de 1 traslado cada 10 min, protegiendo al 90 % de la población femenina y al 90 % de la masculina:\n• Límite admisible de Fuerza Inicial: 18,0 kgf para hombres / 14,0 kgf para mujeres.\n• Límite admisible de Fuerza Sostenida: 10,2 kgf para hombres / 8,0 kgf para mujeres.\n\nDictamen Pericial y Nivel de Riesgo:\nAMBAS FUERZAS SUPERAN AMPLIAMENTE EL LÍMITE ADMISIBLE. El valor inicial de 29,2 kgf casi duplica el umbral psicofísico seguro, sometiendo a las articulaciones lumbosacras y rodillas a un cizallamiento severo.\n\nMedidas de Ingeniería en Planilla 4:\n1. Diagnóstico del fallo mecánico: La zorra posee ruedas desgastadas de goma vulcanizada blanda de 100 mm de diámetro con rodamientos trabados por suciedad.\n2. Reemplazo por ruedas de poliuretano de alta resiliencia de 200 mm de diámetro montadas sobre rodamientos a bolas blindados y limpieza de juntas del piso.\n3. Nueva medición dinamométrica post-intervención:\n   • F_inicial cae de 29,2 kgf a 13,8 kgf (admisible para > 90 % de la población).\n   • F_sostenida cae de 18,5 kgf a 6,9 kgf (admisible para > 90 % de la población).',
        bulletPoints: [
          'Duplicar el diámetro de las ruedas (de 100 mm a 200 mm) reduce a la mitad el coeficiente de fricción por rodadura.',
          'El material de la rueda sobre el piso es crítico: el poliuretano rígido sobre hormigón liso minimiza la resistencia estática de arranque.',
          'Nunca se audita empuje y arrastre con la balanza del peso bruto: el criterio biomecánico y psicofísico evalúa la fuerza horizontal dinamométrica en Newtons.',
        ],
      },
    ],
    fieldChecklist: [
      '¿Verificaste que el dinamómetro esté en cero y colocado a la altura real de las manos del trabajador?',
      '¿Registraste por separado el pico de fuerza inicial y el valor estabilizado de fuerza sostenida tras 5 ensayos?',
      '¿Mediste la distancia en metros del recorrido total del carro y la frecuencia horaria de traslados?',
      '¿Revisaste el estado del piso, presencia de pendientes y el diámetro y material de las ruedas?',
      '¿Contrastaste los registros con las tablas de Snook & Ciriello para el percentil de protección del 90 %?',
    ],
  },

  u08_repetitividad_ocra_jsi: {
    chapterId: 'u08_repetitividad_ocra_jsi',
    chapterNumber: 8,
    title: 'Movimientos Repetitivos de Miembro Superior: OCRA, JSI y NAM',
    authorHeader: 'Cátedra de Ergonomía Laboral Aplicada · Prof. Mauricio Alejandro Pizarro Muñoz',
    normativeHeader: 'Colombini & Occhipinti (Checklist OCRA) · Moore & Garg (JSI) · ACGIH / Res. MTESS 295/03',
    executiveSummary:
      'Identificación y evaluación de tareas de ciclo corto en líneas de montaje, empaque, carnicería y confección mediante los tres métodos normativos más utilizados en Argentina.',
    axiomBox:
      'DEFINICIÓN OPERATIVA DE REPETITIVIDAD (Res. SRT 886/15):\nUn trabajo se considera repetitivo cuando el ciclo de trabajo dura menos de 30 segundos, o cuando durante más del 50% del tiempo de ciclo se repiten los mismos patrones de movimiento de dedos, mano y brazo.\nLos factores agravantes son la fuerza aplicada (escala de Borg), las posturas forzadas de muñeca/dedos y la falta de pausas de recuperación fisiológica.',
    kinoveaNote:
      'Conteo de acciones técnicas y ángulos de muñeca: Kinovea es ideal para reproducir en cámara lenta (0.25x o cuadro a cuadro) ciclos rápidos de 5 a 15 segundos y contar con exactitud las acciones técnicas por minuto.',
    disordersPrevented:
      'Síndrome del túnel carpiano (adormecimiento y pérdida de fuerza en dedos por compresión del nervio mediano), tendinitis de De Quervain en pulgar y epicondilitis (codo de tenista).',
    sections: [
      {
        subtitle: '1. Comparación metodológica: OCRA vs. JSI vs. NAM',
        content:
          'Cada método de repetitividad tiene su campo de aplicación según el grado de detalle requerido y la presencia de fuerza intensa en mano y muñeca:',
        photoKey: 'repetitividadImg',
        photoCaption: 'Foto 8.1 · Trabajo repetitivo de ciclo corto en línea de producción donde se miden acciones técnicas por minuto y desvío de muñeca.',
        visualPlateId: 'u08_ocra_nam_muneca',
        bulletPoints: [
          'Checklist OCRA (Índice de Exposición Ocupacional): evalúa acciones técnicas reales por minuto vs. acciones técnicas de referencia, penalizando factores de postura, fuerza, pausas y factores complementarios.',
          'Índice de Tensión (JSI - Job Strain Index): ideal para mano y muñeca donde hay uso de fuerza importante; multiplica 6 multiplicadores (Intensidad, Duración del esfuerzo, Esfuerzos por minuto, Postura muñeca, Velocidad y Duración diaria).',
          'Nivel de Actividad Manual (NAM - Res. 295/03): combina la frecuencia de movimientos de mano (escala 0 a 10) con el esfuerzo muscular pico medido en escala de Borg.',
        ],
      },
      {
        subtitle: '2. Criterios de rediseño y tabla comparativa de umbrales',
        content:
          'La fatiga tendinosa se produce cuando no se respeta la relación entre trabajo y descanso muscular. La tabla resume los umbrales de intervención para cada método:',
        referenceTable: {
          title: 'Tabla 8.1 · Umbrales de Decisión en Repetitividad de Miembro Superior',
          headers: ['Método', 'Zona Aceptable / Segura', 'Zona de Incertidumbre / Precaución', 'Zona Roja (Intervención Inmediata)'],
          rows: [
            [
              { text: 'Checklist OCRA', bold: true },
              { text: '≤ 11,0 (Óptimo ≤ 7,5)', tone: 'ok' },
              { text: '11,1 – 14,0', tone: 'warn' },
              { text: '> 14,0 (Crítico > 22,5)', tone: 'danger' },
            ],
            [
              { text: 'Job Strain Index (JSI)', bold: true },
              { text: '≤ 3,0 (Seguro)', tone: 'ok' },
              { text: '3,1 – 6,9 (Dudoso)', tone: 'warn' },
              { text: '≥ 7,0 (Riesgo Alto de TME)', tone: 'danger' },
            ],
            [
              { text: 'NAM / HAL (Res. 295/03)', bold: true },
              { text: 'Debajo del Límite de Acción (AL)', tone: 'ok' },
              { text: 'Entre AL y Valor Límite Umbral (TLV)', tone: 'warn' },
              { text: 'Por encima de la curva TLV', tone: 'danger' },
            ],
          ],
        },
        bulletPoints: [
          'Introducir pausas activas o micropausas de 5 a 10 minutos cada hora de trabajo continuo.',
          'Rotación entre puestos de trabajo con patrones musculares diferentes (no rotar entre tareas que usen la misma pinza de dedos).',
          'Rediseñar el mango de herramientas manuales para mantener la muñeca recta (en posición neutra de dar la mano).',
          'Automatizar operaciones de empaque de alta cadencia (> 30 acciones técnicas por minuto).',
        ],
      },
      {
        subtitle: '3. Taller Práctico Resuelto: Evaluación Checklist OCRA en Línea de Empaque de Conservas',
        content:
          'Enunciado del Caso:\nUna operaria envasa frascos de conserva en una línea de producción continua durante un turno de 8 horas con 30 minutos de pausa de almuerzo. Duración del ciclo de trabajo cronometrado: 10 segundos (6 ciclos por minuto). La tarea exige:\n1) Tomar 2 frascos de la cinta con agarre en pinza de dedos (pinch grip) (fuerza Borg = 3: moderada).\n2) Orientar e introducirlos en la caja de cartón con flexión y desviación ulnar forzada de muñeca de 25° durante más de 6 segundos por ciclo (> 60 % del tiempo).\n3) Empujar la caja terminada con la palma.\nTotal de acciones técnicas contadas con Kinovea en cámara lenta: 5 acciones técnicas por ciclo × 6 ciclos/min = 30 acciones técnicas por minuto en la mano derecha.\n\nCálculo de Factores del Checklist OCRA:\n• Factor de Recuperación (FR): Solo 1 pausa en 8 h (faltan 4 pausas mínimas de 10 min cada 2 horas) → Puntuación de recuperación = 8 (deficiente).\n• Factor de Frecuencia (FF): 30 acciones/minuto → Puntuación de frecuencia = 6.\n• Factor de Fuerza (FFz): Prensión en pinza de frascos (Borg 3) durante 40 % del ciclo → Puntuación de fuerza = 4.\n• Factor de Postura (FP): Muñeca con desvío ulnar > 20° más de la mitad del tiempo → Puntuación de postura = 5.\n• Factores Adicionales (FC): Ritmo impuesto por cinta transportadora mecánica (+1).\n• Multiplicador de Duración (MD): Tarea realizada durante 7,5 horas netas (450 minutos) → Multiplicador = 1,0.\n\nFórmula del Índice Checklist OCRA:\nÍndice OCRA = [ (FF + FFz + FP + FC) × MD ] + FR\nÍndice OCRA = [ (6 + 4 + 5 + 1) × 1,0 ] + 8 = 16 + 8 = 24,0.\n\nDictamen Pericial y Nivel de Riesgo:\nÍNDICE OCRA = 24,0 (ZONA ROJA: RIESGO ALTO NO TOLERABLE, > 22,5).\nDiagnóstico clínico-laboral: Riesgo inminente de Síndrome del Túnel Carpiano (compresión del nervio mediano) y Tenosinovitis de De Quervain en abductor largo del pulgar.\n\nMedidas de Ingeniería y Organización en Planilla 4:\n1. Organización: Introducir pausas activas obligatorias de 10 minutos cada 50 minutos de trabajo (el Factor de Recuperación FR cae de 8 a 0).\n2. Ingeniería: Cambiar el plano de encajonado a 15° de declive para que la mano deslice los frascos sin desvío ulnar (FP cae de 5 a 1) y utilizar pinzas de agarre por vacío para evitar el pinch grip manual (FFz cae de 4 a 0).\n3. Índice OCRA post-intervención = [ (6 + 0 + 1 + 1) × 1,0 ] + 0 = 8,0 (ZONA VERDE: RIESGO ACEPTABLE TOLERABLE).',
        bulletPoints: [
          'La ausencia de pausas horarias de recuperación fisiológica es el factor multiplicador más destructivo en tareas de alta cadencia.',
          'El agarre en pinza de dedos (pinch) somete a los tendones flexores a cuatro veces más tensión intramuscular que la toma palmar completa.',
          'La combinación de pausas programadas e ingeniería del ángulo de encajonado reduce el índice en dos tercios sin disminuir la meta diaria de producción.',
        ],
      },
    ],
    fieldChecklist: [
      '¿Cronometraste la duración del ciclo de trabajo de la tarea con al menos 10 repeticiones continuas?',
      '¿Contaste las acciones técnicas realizadas con la mano dominante y no dominante por separado cuadro a cuadro?',
      '¿Verificaste si el trabajador realiza prensión en pinza de dedos (pinch grip) o prensión palmar?',
      '¿Revisaste el esquema de pausas formales e informales en el turno para ponderar el factor de recuperación FR?',
      '¿Contrastaste el índice final contra las zonas del Checklist OCRA (Verde ≤ 11, Amarillo 11.1-14, Rojo suave 14.1-22.5, Rojo intenso > 22.5)?',
    ],
  },

  u09_ambiente_termico: {
    chapterId: 'u09_ambiente_termico',
    chapterNumber: 9,
    title: 'Ambiente Térmico Laboral: Estrés por Calor (Res. MTESS 295/03) y Confort Térmico Industrial (Fanger / ISO 7730)',
    authorHeader: 'Cátedra de Ergonomía Laboral Aplicada · Prof. Mauricio Alejandro Pizarro Muñoz',
    normativeHeader: 'Res. MTESS 295/03 Anexo II · Dec. 351/79 Cap. 8 · ISO 7243 (TGBH/WBGT) · ISO 7730 (PMV/PPD)',
    executiveSummary:
      'Tratamiento técnico y normativo integral del ambiente térmico en el trabajo. Se desarrolla la tabla obligatoria de Valores Límite Umbral (VLU) de la Res. MTESS 295/03 Anexo II por Gasto Metabólico y Regímenes de Trabajo/Descanso, los criterios de aclimatación y monitoreo fisiológico, y se desmonta la ceguera institucional que restringe el método Fanger a oficinas: demostración de por qué el confort térmico debe medirse en la planta industrial (caso hilandería y tejeduría de telas de jean) para vincular el disconfort con la caída drástica de productividad, fatiga neuromuscular y accidentología.',
    axiomBox:
      'PARADIGMA BIOFÍSICO Y PRINCIPIO DE IGUALDAD DE CONDICIONES LABORALES:\n1) ESTRÉS TÉRMICO (Res. MTESS 295/03 Anexo II / ISO 7243):\nEvalúa la sobrecarga fisiológica extrema mediante el índice TGBH (Temperatura de Globo y Bulbo Húmedo). Su objetivo es preventivo primario de la vida: evitar el golpe de calor, el síncope térmico y la deshidratación severa en fundiciones, calderas, hornos o trabajo a la intemperie.\n\n2) CONFORT TÉRMICO EN PLANTA INDUSTRIAL (Fanger / ISO 7730):\nEs un error metodológico grave del mainstream suponer que Fanger solo aplica a oficinas climatizadas. En el piso de fábrica donde NO hay estrés térmico letal (TGBH por debajo del umbral de la Res. 295/03), los trabajadores pueden sufrir un disconfort térmico severo (PMV > +2,0 / PPD > 80 %). Este disconfort produce vasodilatación periférica compensatoria, somnolencia, caída abrupta de la vigilancia, incremento de piezas defectuosas y pérdida de productividad neta. Bajo el principio de igualdad de condiciones laborales, el confort térmico es un derecho del operario fabril y una variable crítica de la rentabilidad del proceso.',
    kinoveaNote:
      'Determinación cinemática del Gasto Metabólico: Mediante el análisis visual de filmaciones de la tarea en Kinovea se desglosa el ciclo en posturas corporales (sentado, de pie, agachado) y tipos de movimiento (brazos, tronco, desplazamiento) para calcular el gasto metabólico real ponderado en W/m² o kcal/h según las tablas de la Res. MTESS 295/03 Anexo II e ISO 8996.',
    disordersPrevented:
      'Golpe de calor (colapso termorregulador con daño neurológico irreversible), deshidratación y agotamiento térmico, calambres por pérdida hidroelectrolítica, fatiga central prematura, pérdida de destreza motriz fina con atrapamiento en maquinaria y pérdidas económicas por defectos de fabricación.',
    sections: [
      {
        subtitle: '1. El Marco Legal Obligatorio: Res. MTESS 295/03 Anexo II y Tabla de Regímenes Horarios',
        content:
          'En Argentina, la Resolución MTESS 295/03 Anexo II establece las exigencias legales para evaluar la exposición a ambientes calurosos. El método oficial es el Índice TGBH (Temperatura de Globo y Bulbo Húmedo, equivalente al WBGT internacional ISO 7243).\n\nEl instrumento consta de tres sensores que deben estabilizarse entre 20 y 30 minutos antes de la lectura:\n• t_bh: Temperatura de bulbo húmedo natural (sensor cubierto por mecha de algodón humedecida exclusivamente con agua destilada; refleja el enfriamiento evaporativo del sudor).\n• t_g: Temperatura de globo negro (esfera hueca de cobre de 15 cm de diámetro pintada de negro mate con termómetro en su centro; capta la radiación térmica infrarroja ambiental).\n• t_a (o t_bs): Temperatura de bulbo seco del aire (protegida de la radiación directa).\n\nFórmulas oficiales de cálculo:\n1) En interiores o exteriores SIN carga solar directa: TGBH = 0,7 · t_bh + 0,3 · t_g\n2) En exteriores CON radiación solar directa: TGBH = 0,7 · t_bh + 0,2 · t_g + 0,1 · t_a',
        photoKey: 'tgbhImg',
        photoCaption: 'Foto 9.1 · Medidor de estrés térmico TGBH en planta mostrando la esfera negra de cobre (t_g), bulbo húmedo natural (t_bh) y bulbo seco (t_a).',
        visualPlateId: 'u09_tabla_295_tgbh',
        bulletPoints: [
          'El 70 % del índice TGBH depende siempre de la capacidad de evaporar sudor (t_bh). Si la humedad ambiental es alta, el riesgo térmico se dispara.',
          'Clasificación del Gasto Metabólico según Res. 295/03: Liviano (< 230 W), Moderado (230–400 W), Pesado (400–580 W), Muy Pesado (> 580 W).',
        ],
      },
      {
        subtitle: '2. Aclimatación, Factores de Vestimenta y Criterios Fisiológicos de Detención',
        content:
          'La Res. 295/03 y la buena práctica higiénica exigen ponderar las condiciones biológicas y de vestimenta reales del trabajador:\n\n1) Trabajador No Aclimatado:\nEl proceso de aclimatación al calor requiere entre 7 y 14 días de exposición progresiva. Para trabajadores no aclimatados, los límites admisibles de TGBH se reducen entre 2,0 °C y 3,0 °C respecto de los valores de la tabla oficial.\n\n2) Adiciones por Vestimenta (Corrección de Ropa):\nLa ropa que impide el paso del vapor de agua anula el enfriamiento del sudor. La norma manda sumar al TGBH medido: +1 °C a +2 °C para mameluco grueso, +3 °C para overol doble capa y +10 °C a +11 °C para trajes impermeables de barrera química.\n\n3) Monitoreo Fisiológico en Campo:\nCuando el TGBH bordea los límites umbral, se debe suspender la exposición si la frecuencia cardíaca supera [180 − edad] lpm o la temperatura corporal interna supera 38,5 °C (aclimatados) / 38,0 °C (no aclimatados).',
        bulletPoints: [
          'La hidratación obligatoria en estrés térmico: ingesta programada de 150 a 250 ml de agua fresca cada 15-20 minutos, sin esperar a tener sed.',
          'El régimen de trabajo-descanso debe cumplirse dentro de cada hora reloj: no se permite acumular descansos para el final de la jornada.',
          'Las zonas de descanso deben estar acondicionadas climáticamente a temperaturas de 22-25 °C para permitir la recuperación real del miocardio.',
        ],
      },
      {
        subtitle: '3. Ceguera Institucional en Higiene y Seguridad: Fanger en el Piso de Planta Fabril',
        content:
          'Existe una deformación doctrinaria muy extendida en la que los técnicos y licenciados asumen que el Confort Térmico de Fanger (ISO 7730) es "un método administrativo para empleados de banco sentados con aire acondicionado". Esta visión omite el principio rector de la ergonomía moderna:\n\nEn un entorno productivo fabril, el hecho de que el TGBH esté por debajo del límite de estrés térmico (por ejemplo, TGBH = 23,5 °C vs. límite de 27,5 °C) únicamente certifica que el operario no morirá por golpe de calor en la jornada. Sin embargo, no garantiza en absoluto que las condiciones físicas le permitan operar con lucidez, confort y eficiencia.\n\nCuando las condiciones térmicas de la nave generan un Voto Medio Estimado (PMV) desviado hacia la zona de disconfort (+1,5 a +2,5), se desencadena vasodilatación periférica compensatoria, somnolencia, caída de la vigilancia, incremento de piezas defectuosas y mayor frecuencia de accidentes.',
        referenceTable: {
          title: 'Tabla 9.2 · Escala de Voto Medio Estimado (PMV) y PPD de Fanger (ISO 7730)',
          headers: ['Valor PMV', 'Sensación Térmica', 'PPD (% Insatisfechos)', 'Impacto Productivo en Planta Fabril'],
          rows: [
            [
              { text: '−0,5 a +0,5', tone: 'ok', bold: true },
              { text: 'Neutro (Confort Óptimo)', tone: 'ok', bold: true },
              { text: '< 10 %', tone: 'ok' },
              { text: 'Máxima precisión manual, alerta cognitiva sostenida y mínima tasa de defectos.', tone: 'ok' },
            ],
            [
              { text: '+1,0', tone: 'accent', bold: true },
              { text: 'Ligeramente caluroso', tone: 'accent' },
              { text: '26 %', tone: 'accent' },
              { text: 'Inicio de incomodidad postural y sudoración leve en tareas moderadas.', tone: 'accent' },
            ],
            [
              { text: '+2,0', tone: 'warn', bold: true },
              { text: 'Caluroso (Disconfort severo)', tone: 'warn', bold: true },
              { text: '77 %', tone: 'warn' },
              { text: 'Fatiga temprana, sudor en manos, pérdida de destreza y aumento de fallas de calidad.', tone: 'warn' },
            ],
            [
              { text: '+3,0', tone: 'danger', bold: true },
              { text: 'Muy caluroso / Sofocante', tone: 'danger', bold: true },
              { text: '99 %', tone: 'danger' },
              { text: 'Caída crítica de productividad (+4x errores) y riesgo elevado de accidentes.', tone: 'danger' },
            ],
          ],
        },
        bulletPoints: [
          'El Confort Térmico en la planta es un requisito de diseño ergonómico de procesos, no un beneficio suntuario.',
          'Fanger cuantifica 4 variables del ambiente (t_a, t_rm, v_aire, HR) y 2 variables humanas (metabolismo M en met y resistencia del vestido I_cl en clo).',
          'Toda intervención que acerque el PMV industrial a la banda de neutralidad reporta aumentos directos de productividad fabril del 10 % al 25 %.',
        ],
      },
      {
        subtitle: '4. Caso de Estudio Industrial: Hilandería y Tejeduría de Telas de Jean (Denim)',
        content:
          'Analicemos un caso de peritaje ergonómico real en una planta textil de hilandería y tejeduría de denim:\n\n1) Condiciones del Proceso Productivo:\nPara procesar las fibras de algodón índigo y evitar que los hilos de urdimbre se corten por fricción en los telares, la ingeniería de proceso exige mantener Humedad Relativa elevada (HR = 70 %) y aire calmo (t_a = 25,5 °C, t_g = 26,0 °C, t_bh = 22,1 °C, v = 0,12 m/s).\n\n2) Evaluación por Estrés Térmico (Res. MTESS 295/03) vs. Confort de Fanger (ISO 7730):\n• TGBH = 0,7 × 22,1 + 0,3 × 26,0 = 23,27 °C (< 27,5 °C continuo para tarea moderada → Legalmente APROBADO).\n• Fanger con M = 3,3 met e I_cl = 1,05 clo (gabardina gruesa): PMV = +2,24 y PPD = 86,4 % de trabajadores insatisfechos.\n\n3) Diagnóstico de Productividad:\nEl 86,4 % del personal sufre sudoración continua no evaporada, aumentando un 18 % las paradas de telar por enhebrado torpe y cuadruplicando los defectos de trama en la tela jean.',
        visualPlateId: 'u09_fanger_hilanderia_jean',
        bulletPoints: [
          'La paradoja del cumplimiento legal: El puesto es legal bajo Res. 295/03 (sin estrés letal) pero inviable ergonómicamente bajo Fanger (86 % de insatisfacción y pérdida productiva).',
          'Solución de ingeniería ergonómica: Climatización localizada por desplazamiento (displacement ventilation) mediante toberas de impulsión a nivel de tobillos en pasillos (0,4 m/s) que refrigeran al operario sin interferir con la nube de humedad superior del hilado.',
          'Sustitución de vestimenta: Reemplazo de gabardina rígida por mamelucos técnicos transpirables (I_cl = 0,65 clo).',
          'Impacto post-intervención: El PMV bajó de +2,24 a +0,68 (PPD cayó de 86 % a 15 %), reduciendo un 14 % el tiempo de telares parados y recuperando 1.200 metros semanales de tela de primera calidad.',
        ],
      },
      {
        subtitle: '5. Taller de Cálculo Numérico: Ejercicio Práctico Integrado con Datos de Campo',
        content:
          'Enunciado del Caso Pericial:\nEn una planta manufacturera de plásticos inyectados, un operario retira piezas calientes de moldes y las estiba en cajas. Datos de la medición realizada con medidor de estrés térmico calibrado en el puesto de trabajo (interior sin carga solar):\n• Temperatura de bulbo seco: t_bs = 31,0 °C.\n• Temperatura de bulbo húmedo natural: t_bh = 26,0 °C.\n• Temperatura de globo negro: t_g = 38,0 °C.\n• Velocidad del aire: v = 0,15 m/s.\n• Humedad relativa: HR = 68 %.\n• Tarea: De pie, movimiento continuo de brazos y tronco estibando cajas de 8 kg (Gasto metabólico estimado por tablas: M = 320 W → Categoría Moderada).\n• Trabajador aclimatado, vestimenta estándar de trabajo (+0 °C de corrección).\n\nResolución Paso a Paso:\n\nPaso 1: Cálculo del TGBH interior\nTGBH = 0,7 × t_bh + 0,3 × t_g\nTGBH = 0,7 × 26,0 °C + 0,3 × 38,0 °C = 18,20 °C + 11,40 °C = 29,60 °C.\n\nPaso 2: Contraste con la Tabla de la Res. MTESS 295/03 Anexo II\nPara categoría Moderada (230 a 400 W):\n• Límite para 100 % trabajo continuo = 27,5 °C.\n• Límite para 75 % trabajo / 25 % descanso = 28,5 °C.\n• Límite para 50 % trabajo / 50 % descanso = 30,0 °C.\nComo 29,60 °C es superior a 28,5 °C pero inferior a 30,0 °C, el puesto NO puede operar en régimen continuo ni en 75/25. La empresa está OBLIGADA por ley a implementar un régimen de 50 % de trabajo y 50 % de descanso en cada hora reloj (ej. 30 minutos de trabajo alternados con 30 minutos de descanso en sala fresca a 23 °C).\n\nPaso 3: Evaluación del Confort y Balance Térmico de Fanger\nCon M = 320 W (~2,9 met) y t_g = 38,0 °C, el PMV supera +2,8 (PPD > 98 %). El personal sufre un colapso térmico inminente si se pretende mantener la producción continua.\n\nPaso 4: Propuesta en Planilla 4 de la Res. SRT 886/15\n1. Medida de Ingeniería: Pantalla reflectiva pulida interceptando la radiación del molde plástico (baja t_g de 38 °C a 29 °C → TGBH resultante cae a 26,90 °C, lo que restituye legalmente el régimen de trabajo continuo 100 % sin pausas improductivas).\n2. Ventilación: Extracción localizada de calor de la inyectora al exterior.',
        bulletPoints: [
          'La pantalla reflectiva aluminizada reduce el componente de globo negro (t_g) en más de 8 °C a 10 °C con costo de inversión mínimo.',
          'La ventilación general es ineficiente si no se ataca primero la radiación térmica de los moldes calientes.',
          'El cumplimiento legal del régimen 50/50 protege la salud pero reduce a la mitad la producción; la solución de ingeniería en la fuente restaura la jornada completa y garantiza confort térmico.',
        ],
      },
    ],
    fieldChecklist: [
      '¿Verificaste si el puesto evaluado se ubica en interiores o exteriores con exposición solar directa para aplicar la fórmula de 2 o 3 factores?',
      '¿Comprobaste que la mecha del sensor de bulbo húmedo estuviese completamente limpia y humedecida con agua destilada (no agua de grifo)?',
      '¿Aseguraste un tiempo de estabilización mínimo de 20 a 30 minutos para la inercia térmica de la esfera negra de cobre antes de registrar el dato?',
      '¿Clasificaste el Gasto Metabólico real (W o kcal/h) según las tablas de la Res. 295/03 considerando la postura y el esfuerzo físico?',
      '¿Verificaste si el trabajador está aclimatado al puesto (más de 14 días en la tarea) o si es ingresante reciente?',
      '¿Contemplaste los factores de corrección de ropa según el tipo de tejido e impermeabilidad de la indumentaria utilizada?',
      '¿Evaluaste el confort térmico de Fanger (PMV y PPD) en el personal de planta fabril para medir el impacto del clima en la productividad y la calidad?',
      '¿Documentaste en la Planilla 4 de la Res. SRT 886/15 las medidas de ingeniería (pantallas reflectivas, ventilación por desplazamiento) antes de proponer pausas pasivas?',
    ],
  },

  u10_rosa_protocolo_informe: {
    chapterId: 'u10_rosa_protocolo_informe',
    chapterNumber: 10,
    title: 'Puestos con Pantallas de Visualización (ROSA) e Informe Técnico Final',
    authorHeader: 'Cátedra de Ergonomía Laboral Aplicada · Prof. Mauricio Alejandro Pizarro Muñoz',
    normativeHeader: 'Sonne, Villalta & Andrews (2012) · Res. SRT 886/15 Planillas 1 a 4 · IRAM 3753',
    executiveSummary:
      'Evaluación rápida de oficinas y puestos con computadoras mediante el método ROSA, rediseño de estaciones de teletrabajo y ensamble del Informe Ergonómico Integrado bajo el marco legal de la SRT.',
    axiomBox:
      'UMBRAL DE ACCIÓN EN MÉTODO ROSA:\nPuntuación ROSA final de 1 a 10.\nUna puntuación ROSA de 5 o más indica que el puesto requiere intervención ergonómica para reducir factores de riesgo de cuello, hombro y muñeca.\nLos factores más críticos son la falta de soporte lumbar, el uso prolongado de notebooks sin teclado externo y la pantalla colocada por debajo de la línea visual.',
    kinoveaNote:
      'Fotografía de perfil del puesto de oficina: Una toma lateral perpendicular del trabajador sentado frente a su escritorio permite medir el ángulo visual hacia el monitor, el ángulo del codo respecto al teclado y la distancia del asiento al hueco poplíteo.',
    disordersPrevented:
      'Cervicalgia postural por flexión de cuello, síndrome del túnel carpiano por extensión forzada de muñeca sobre el teclado o mouse, y fatiga visual por brillo o distancia inadecuada de pantalla.',
    sections: [
      {
        subtitle: '1. Los dos bloques de evaluación del método ROSA y diseño PVD',
        content:
          'ROSA (Rapid Office Strain Assessment) divide el puesto administrativo en dos subsistemas: Sección A (La Silla) y Sección B (Pantalla, Teléfono, Teclado y Mouse). Una puntuación ROSA igual o mayor a 5 exige intervención ergonómica inmediata.',
        photoKey: 'rosaOficinaImg',
        photoCaption: 'Foto 10.1 · Puesto de oficina con computadora (PVD) auditado bajo criterios ROSA e IRAM 3753.',
        visualPlateId: 'u10_rosa_pvd_informe',
        bulletPoints: [
          'Sección A (La Silla): evalúa altura del asiento, profundidad del asiento (luz poplítea de 5–8 cm), reposabrazos y respaldo lumbar.',
          'Sección B (Periféricos y Pantalla): evalúa Monitor (altura ocular al borde superior, 45–75 cm de distancia), Teléfono (uso sin sostén cervical) y Teclado/Mouse neutros.',
          'Puntaje combinado y factor de tiempo de uso diario: si los periféricos se usan más de 4 horas continuas o más de 1 hora ininterrumpida, se suma +1 punto.',
        ],
      },
      {
        subtitle: '2. Protocolo Oficial y Estructura del Informe Técnico Final bajo Res. SRT 886/15',
        content:
          'El cierre pericial de toda auditoría ergonómica debe presentarse de manera formal ante el empleador, el servicio de Medicina del Trabajo y la ART según la secuencia legal obligatoria de las 4 Planillas:',
        referenceTable: {
          title: 'Tabla 10.1 · Estructura Obligatoria del Protocolo Res. SRT 886/15',
          headers: ['Planilla Oficial', 'Función Legal y Técnica', 'Error Común a Evitar en Auditoría'],
          rows: [
            [
              { text: 'Planilla 1', bold: true },
              { text: 'Identificación de puestos y factores de riesgo (peligros) presentes.' },
              { text: 'Omitir subtareas secundarias (ej. limpieza o carga de fin de turno).' },
            ],
            [
              { text: 'Planilla 2', bold: true },
              { text: 'Evaluación inicial SÍ / NO para discriminar riesgo tolerable vs. no tolerable.' },
              { text: 'Colocar puntajes RULA/NIOSH en lugar de responder el filtro básico.' },
            ],
            [
              { text: 'Planilla 3', tone: 'accent', bold: true },
              { text: 'Evaluación cuantitativa con método internacional (RULA, REBA, NIOSH, Snook, OCRA, ROSA).' },
              { text: 'Elegir un método incorrecto para el factor expuesto.' },
            ],
            [
              { text: 'Planilla 4', tone: 'ok', bold: true },
              { text: 'Plan de medidas preventivas de ingeniería, responsable, plazo y reevaluación.' },
              { text: 'Limitarse a recomendar "capacitación postural" sin rediseño físico.' },
            ],
          ],
        },
        bulletPoints: [
          'El informe técnico completo adjunta además las fotografías calibradas en Kinovea y los certificados de calibración del instrumental (dinamómetro / medidor TGBH).',
        ],
      },
      {
        subtitle: '3. Taller Práctico Resuelto: Evaluación ROSA en Teletrabajo y Auditoría SRT 886/15',
        content:
          'Enunciado del Caso:\nUn analista de sistemas realiza teletrabajo 8 horas diarias utilizando una notebook corporativa sobre una mesa de comedor fija de 76 cm de altura, sentado en una silla de madera de cuatro patas sin regulación de altura, sin apoyabrazos ni soporte lumbar. No utiliza teclado ni mouse externos.\n\nDesglose de Puntuación ROSA:\n1) Sección A (La Silla):\n• Altura del asiento: Demasiado baja respecto a la mesa; rodillas en ángulo agudo (< 90°) (+2).\n• Profundidad del asiento: Borde presiona el hueco poplíteo (+2).\n• Apoyabrazos: Inexistentes (+2).\n• Respaldo: Recto sin curvatura lordótica lumbar (+2) y ángulo a 90° (+1) → Puntuación de respaldo = 3.\n• Duración de uso: Más de 4 horas continuas (+1).\n→ Puntuación Combinada de Silla (Sección A) = 7.\n\n2) Sección B (Pantalla y Periféricos):\n• Monitor (Pantalla notebook): Ubicada 25 cm por debajo de la línea horizontal de los ojos, forzando una flexión cervical de 35° (+3). Distancia menor a 40 cm (+1) → Puntuación Pantalla = 4.\n• Teléfono: Uso de smartphone sujetado entre hombro y oreja ocasionalmente (+2).\n• Teclado y Mouse: Teclado de notebook integrado que obliga a apoyar los antebrazos sobre el filo cortante de la mesa con muñecas en extensión de 25° y desviación cubital (+3). Touchpad integrado que demanda micro-movimientos de dedos en tensión (+2). Tiempo > 4 h (+1) → Puntuación Periféricos = 6.\n→ Puntuación Combinada de Periféricos (Sección B) = 6.\n\n3) Matriz Final ROSA:\nCruzando Sección A (7) y Sección B (6) en la matriz ROSA → PUNTUACIÓN ROSA FINAL = 7.\n\nDictamen Pericial y Nivel de Acción:\nPUNTUACIÓN ROSA = 7 (Puntaje ≥ 5: RIESGO ALTO, REQUIERE INTERVENCIÓN INMEDIATA).\nDiagnóstico clínico: Síndrome de dolor cervical miofascial, compresión del nervio cubital en canal epitrocleo-olecraniano y lumbalgia postural.\n\nEnsamble Oficial del Expediente bajo Res. SRT 886/15:\n• Planilla 1: Identificación de puestos y peligros de la empresa (Puesto: Desarrollador / Teletrabajo).\n• Planilla 2: Evaluación inicial SÍ/NO (Carga Postural = SÍ por flexión de cuello > 20° y muñecas quebradas).\n• Planilla 3: Evaluación ergonómica detallada con método ROSA adjuntando capturas fotográficas sagitales calibradas (Puntaje 7).\n• Planilla 4: Plan de Medidas Preventivas de Ingeniería Ergonómica:\n  1. Provisión de soporte atril elevador para notebook que alinee el tercio superior de la pantalla con la altura de los ojos.\n  2. Provisión de teclado estándar extendido USB y mouse óptico ergonómico independiente.\n  3. Sustitución de silla por silla ergonómica certificada bajo norma IRAM 3753 (con regulación neumática de altura, soporte lumbar regulable en profundidad y apoyabrazos 3D regulables en altura).\n  4. Reevaluación pericial a 30 días: Nueva puntuación ROSA = 2 (Nivel de riesgo aceptable).',
        bulletPoints: [
          'El uso prolongado de computadoras portátiles sin periféricos externos es la causa número uno de cervicalgia y túnel carpiano en teletrabajo.',
          'La norma IRAM 3753 fija los requisitos mecánicos y antropométricos mínimos que debe cumplir una silla de oficina para ser legal en Argentina.',
          'El informe técnico carece de validez legal si no se presentan en conjunto las 4 planillas firmadas de la Res. SRT 886/15.',
        ],
      },
    ],
    fieldChecklist: [
      '¿Verificaste si el borde superior del monitor está alineado con la altura de los ojos del usuario sentado erguido?',
      '¿Comprobaste si quedan al menos 5 a 8 cm de luz libre entre el borde anterior de la silla y el hueco de la rodilla?',
      '¿Revisaste si el usuario de notebook cuenta con soporte elevador, teclado independiente y mouse óptico?',
      '¿Verificaste que la silla cuente con regulación de altura y soporte lumbar conforme a la norma IRAM 3753?',
      '¿Completaste y archivaste las Planillas 1, 2, 3 y 4 de la Res. SRT 886/15 con firma del profesional matriculado?',
    ],
  },
};
