import type { CourseAvatarPresetOption } from '../components/CourseAvatar3DViewport';
import type { CourseAnnotationKind } from '../components/AnnotatedCourseMedia';

import kinoveaCleanImg from '../assets/images/kinovea_captura_perfil_limpia_1795152907970.jpg';
import biomecanicaCleanImg from '../assets/images/biomecanica_lumbar_limpia_1795152908398.jpg';
import levantamientoImg from '../assets/images/levantamiento_cargas_planta_1795152908921.jpg';
import repetitividadImg from '../assets/images/movimientos_repetitivos_linea_1795152909159.jpg';
import dinamometroImg from '../assets/images/dinamometro_empuje_arrastre_1795149832587.jpg';
import tgbhImg from '../assets/images/medidor_tgbh_estres_termico_1795149831865.jpg';
import rosaOficinaImg from '../assets/images/estacion_oficina_rosa_1795149832261.jpg';

export type CourseInteractiveLabKind =
  | 'method_selector'
  | 'kinovea_calibrator'
  | 'l5s1_lever'
  | 'rula_stepper'
  | 'reba_stepper'
  | 'niosh_calc'
  | 'snook_push_pull'
  | 'nam_ocra_sim'
  | 'tgbh_regime'
  | 'rosa_office_sim';

export interface CourseQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanationEs: string;
}

export interface CourseWorkedExampleStep {
  stepTitle: string;
  calculation: string;
  cells?: Array<{ label: string; score: string; active?: boolean }>;
}

export interface CourseWorkedExample {
  title: string;
  scenario: string;
  steps: CourseWorkedExampleStep[];
  conclusion: string;
  redesignImpact: string;
}

export interface CourseRedesignComparison {
  title: string;
  beforeLabel: string;
  afterLabel: string;
  metrics: Array<{
    factor: string;
    beforeVal: string;
    afterVal: string;
    improvement: string;
  }>;
}

export interface CourseSlide {
  id: string;
  stepTag: string;
  title: string;
  subtitle: string;
  argentinaNormNote: string;
  keyPoints: Array<{ heading: string; detail: string }>;
  formulaOrTable?: {
    title: string;
    formula: string;
    rows: Array<{ label: string; value: string; riskNote: string }>;
  };
  workedExample?: CourseWorkedExample;
  redesignComparison?: CourseRedesignComparison;
  photoAsset?: {
    src: string;
    alt: string;
    caption: string;
    annotationKind?: CourseAnnotationKind;
  };
  avatar3DPresets?: CourseAvatarPresetOption[];
  avatarDefaultView?: 'left' | 'front' | 'iso' | 'right';
  allow3DSliders?: boolean;
  showProlongationHighlight?: boolean;
  interactiveLab?: CourseInteractiveLabKind;
  axiomCallout?: string;
  interspersedQuestion?: CourseQuizQuestion;
  narrationScript: string;
}

export interface CourseChapter {
  id: string;
  number: number;
  shortTitle: string;
  title: string;
  subtitle: string;
  durationLabel: string;
  normativeTag: string;
  slides: CourseSlide[];
  quiz: CourseQuizQuestion[];
}

export const ERGO_ARGENTINA_CHAPTERS: CourseChapter[] = [
  // =========================================================================
  // UNIDAD 1: FUNDAMENTOS, FACTORES DE RIESGO Y SELECCIÓN DEL MÉTODO
  // =========================================================================
  {
    id: 'u01_fundamentos_metodo',
    number: 1,
    shortTitle: 'Selección de Método',
    title: 'Fundamentos, Factores de Riesgo y Selección del Método',
    subtitle: 'Cómo pasar de observar un puesto de trabajo a elegir el método ergonómico exacto en Argentina.',
    durationLabel: '25 min',
    normativeTag: 'Ley 19.587 · Res. SRT 886/15 · Res. SIyC 236/2024',
    slides: [
      {
        id: 'u01_s1',
        stepTag: '1. Peligro vs. Riesgo',
        title: 'Por qué existe la ergonomía laboral y qué exige la ley argentina',
        subtitle: 'Del esfuerzo histórico al rediseño del puesto: el peligro se identifica, el riesgo se evalúa',
        argentinaNormNote:
          'En Argentina rige la Ley 19.587, el Dec. 351/79, la Res. MTESS 295/03, la Res. SRT 886/15 y la reducción de bolsas de cemento de 50 kg a 25 kg (Res. SRT 42/2018 y Res. SIyC 236/2024).',
        keyPoints: [
          {
            heading: 'Cambiar el objeto, no pedirle fuerza al trabajador',
            detail:
              'Durante décadas se levantaron bolsas de cemento de 50 kg "doblando las rodillas". Hoy la normativa argentina obliga a bajar el envase a 25 kg: primero se adapta el trabajo a la persona, no al revés.',
          },
          {
            heading: 'El peligro se identifica; el riesgo se evalúa',
            detail:
              'En la Res. SRT 886/15, la Planilla 1 y la Planilla 2 responden SÍ/NO si un peligro está presente y si es tolerable o no. Nunca pongas un puntaje RULA o NIOSH donde solo corresponde identificar.',
          },
          {
            heading: 'La tríada de los trastornos musculoesqueléticos (TME)',
            detail:
              'Un trastorno aparece cuando se combinan Carga física excesiva, Duración prolongada de la exposición y Falta de recuperación suficiente entre ciclos o turnos.',
          },
        ],
        formulaOrTable: {
          title: 'Las 4 preguntas previas antes de sacar el cronómetro o el equipo',
          formula: 'Método válido = Factor identificado + Subtarea aislada + Instrumento trazable',
          rows: [
            { label: '1. ¿Qué peligro físico predomina?', value: 'Postura / Carga / Repetitividad / Calor', riskNote: 'Define la familia de métodos' },
            { label: '2. ¿La tarea es estática o variable?', value: 'Ciclo corto vs. rotación múltiple', riskNote: 'RULA/OCRA vs. REBA/OWAS' },
            { label: '3. ¿Qué mide realmente el instrumento?', value: 'Ángulo / Fuerza N / °C / Vibración', riskNote: 'Exige calibración vigente' },
            { label: '4. ¿El trabajador se adapta o el puesto falla?', value: 'Nivel Básico → Nivel Avanzado', riskNote: 'Planilla 3 y 4 SRT 886/15' },
          ],
        },
        axiomCallout:
          'Principio rector OSHA / ISO 45001 / SRT 886/15: Los peligros (o factores de riesgo) se identifican en el puesto; los riesgos se evalúan mediante el método cuantitativo.',
        narrationScript:
          'Bienvenidos a la primera unidad del curso de Ergonomía Laboral Aplicada. No necesitás conocimientos previos: vamos a construir tu criterio paso a paso. El principio central de nuestra disciplina es adaptar el trabajo al ser humano. En Argentina pasamos de exigir levantar bolsas de cemento de cincuenta kilos a exigir envases de veinticinco kilos por normativa vigente. Además recordá esta regla de oro de la Resolución 886 barra 15: primero identificás si el peligro existe, y recién cuando no es tolerable elegís el método cuantitativo para evaluarlo.',
      },
      {
        id: 'u01_s2',
        stepTag: '2. Qué Método Elegir',
        title: 'Regla clave: un puesto casi nunca se evalúa entero con un solo método',
        subtitle: 'Dividí el puesto en subtareas y asociá cada factor expuesto a su herramienta internacional',
        argentinaNormNote:
          'Res. SRT 886/15 Planilla 3: el profesional selecciona el método internacional reconocido acorde al factor de riesgo detectado en la Planilla 2.',
        keyPoints: [
          {
            heading: 'Postura forzada según dominio corporal',
            detail:
              'Si trabaja sentado o con brazos y muñecas → RULA. Si camina, carga o adopta posturas inestables de cuerpo entero → REBA. Si cambia de postura cada pocos segundos en obra o depósito → OWAS.',
          },
          {
            heading: 'Cargas manuales: levantar vs. empujar vs. transportar',
            detail:
              'Para levantar o bajar cajas → NIOSH / Res. 295/03. Para empujar, arrastrar carros o transportar a pie → Snook & Ciriello (dinamómetro) y Res. SRT 3345/15.',
          },
          {
            heading: 'Repetitividad, oficinas y ambiente térmico',
            detail:
              'Ciclos rápidos en línea → Checklist/OCRA, JSI o NAM. Puesto administrativo con computadora → ROSA e IRAM 3753. Calor intenso en hornos → TGBH; confort en oficina → Fanger.',
          },
        ],
        photoAsset: {
          src: 'diagram:seleccion_metodo',
          alt: 'Guía de Navegación Rápida de Métodos Ergonómicos por Factor de Riesgo',
          caption: 'Usá esta tabla como mapa permanente del curso: según lo que observás en planta u oficina, elegís el método correcto.',
          annotationKind: 'seleccion_metodo_flujo',
        },
        narrationScript:
          'El error número uno de quien empieza en ergonomía es querer aplicar RULA o NIOSH a todo. Un operario de depósito puede levantar cajas durante dos horas, empujar un carro durante una hora y permanecer agachado limpiando otro sector. Un puesto casi nunca se evalúa entero: se divide en subtareas y cada factor expuesto pide su propio método. En el esquema podés ver la guía rápida: posturas estáticas de brazos van a RULA, cuerpo completo inestable a REBA, levantamiento a NIOSH, carros a Snook y Ciriello, repetitividad a OCRA o NAM, calor extremo a TGBH y oficinas a ROSA.',
      },
      {
        id: 'u01_s3',
        stepTag: '3. Práctica: Selector',
        title: 'Entrenamiento práctico: elegí el método correcto ante cada caso real',
        subtitle: 'Seis escenarios reales de industrias y oficinas argentinas para entrenar tu criterio profesional',
        argentinaNormNote:
          'Una mala elección de método invalida el protocolo SRT 886/15 ante una auditoría de ART o inspección laboral.',
        keyPoints: [
          {
            heading: 'Leé la tarea completa antes de responder',
            detail:
              'Identificá cuál es la exigencia biomecánica o ambiental dominante (fuerza, postura estática, frecuencia por minuto, calor radiante o mobiliario PVD).',
          },
          {
            heading: 'Dominá la distinción Salud vs. Confort térmico',
            detail:
              'Si un trabajador está frente a un horno o bajo el sol, evaluar con Fanger es un error grave: corresponde TGBH porque hay riesgo de golpe de calor.',
          },
        ],
        interactiveLab: 'method_selector',
        interspersedQuestion: {
          id: 'iq_u01_1',
          question:
            'Pregunta de Criterio Docente: En una auditoría de planta, un supervisor afirma que en su sector "evaluó los peligros" y "detectó los riesgos". Desde el punto de vista normativo (OSHA / SRT 886/15), ¿cuál es la formulación técnica correcta?',
          options: [
            'Los peligros (o factores de riesgo) se identifican en el puesto; los niveles de riesgo se evalúan mediante el método cuantitativo.',
            'Los riesgos se identifican y los peligros se evalúan con fórmulas.',
            'Ambos términos son exactamente lo mismo y pueden intercambiarse sin importar el procedimiento técnico.',
            'Solo se evalúan los peligros cuando hay un accidente laboral registrado.',
          ],
          correctIndex: 0,
          explanationEs:
            '¡Correcto! Es un principio fundamental que debés incorporar: la condición física presente en el puesto (el peligro o factor de riesgo) se IDENTIFICA (Planilla 1 y 2). El nivel de severidad o probabilidad de daño (el riesgo) se EVALÚA mediante el método correspondiente (Planilla 3).',
        },
        narrationScript:
          'Antes de aprender las fórmulas o ángulos, probemos tu ojo clínico con seis situaciones reales de planta y oficina. Elegí en cada caso qué método aplicarías y verificá la explicación técnica de por qué corresponde ese método y no otro.',
      },
      {
        id: 'u01_s4',
        stepTag: '4. Circuito SRT 886/15',
        title: 'El Circuito Documental Obligatorio: Planillas 1, 2, 3 y 4',
        subtitle: 'Cómo armar el Programa de Ergonomía Integrado con trazabilidad pericial y legal ante la ART',
        argentinaNormNote:
          'La Res. SRT 886/15 es de cumplimiento obligatorio para todo establecimiento con personal en relación de dependencia.',
        keyPoints: [
          {
            heading: 'Planilla 1: Identificación inicial del puesto y tareas',
            detail:
              'Mapeo general de la planta o empresa: descripción de puestos, puestos similares, nómina de trabajadores expuestos y presencia de tareas con esfuerzo físico.',
          },
          {
            heading: 'Planilla 2: Evaluación inicial cualitativa (Planillas 2A a 2I)',
            detail:
              'Cuestionarios de cribado rápido SÍ/NO por cada factor de riesgo (levantamiento, empuje, posturas forzadas, repetitividad, vibraciones, etc.). Si el factor no está presente o es tolerable, la evaluación concluye ahí sin necesidad de cálculos.',
          },
          {
            heading: 'Planilla 3 y 4: Evaluación cuantitativa y medidas de ingeniería',
            detail:
              'Si en la Planilla 2 el factor resulta No Tolerable, se abre la Planilla 3 aplicando el método internacional correspondiente. Todas las conclusiones derivan obligatoriamente en la Planilla 4 con acciones concretas de ingeniería y plazos de ejecución.',
          },
        ],
        formulaOrTable: {
          title: 'Secuencia Obligatoria del Programa de Ergonomía Integrado (PEI)',
          formula: 'Planilla 1 (Puestos) → Planilla 2 (Cribado SÍ/NO) → Planilla 3 (Método Científico) → Planilla 4 (Rediseño)',
          rows: [
            { label: 'Paso 1: Mapeo y Puestos Similares', value: 'Planilla 1', riskNote: 'Relevamiento censal' },
            { label: 'Paso 2: Tolerabilidad Inicial', value: 'Planillas 2A a 2I', riskNote: 'Filtro cualitativo SÍ/NO' },
            { label: 'Paso 3: Evaluación de Nivel Avanzado', value: 'Planilla 3', riskNote: 'RULA, REBA, NIOSH, etc.' },
            { label: 'Paso 4: Plan de Mejoras y Seguimiento', value: 'Planilla 4', riskNote: 'Vigencia anual obligatoria' },
          ],
        },
        narrationScript:
          'En Argentina, el marco administrativo y legal del Programa de Ergonomía Integrado está regulado por la Resolución 886 de la Superintendencia de Riesgos del Trabajo. Este circuito se compone de cuatro planillas obligatorias: la Planilla uno mapea los puestos y trabajadores expuestos; la Planilla dos realiza un cribado inicial por cada factor de riesgo para determinar si es tolerable o no. Recién cuando un factor resulta no tolerable se pasa a la Planilla tres, donde aplicamos los métodos cuantitativos reconocidos. Finalmente, la Planilla cuatro define las medidas correctivas de ingeniería en la fuente y los plazos de cumplimiento.',
      },
      {
        id: 'u01_s5',
        stepTag: '5. Errores de Auditoría',
        title: 'Los 4 Errores Graves que Invalidan un Informe Ergonómico',
        subtitle: 'Criterio técnico para peritajes judiciales y auditorías de ART sin caer en vicios de forma',
        argentinaNormNote:
          'Un informe ergonómico mal categorizado carece de validez pericial ante un reclamo por enfermedad profesional.',
        keyPoints: [
          {
            heading: 'Error 1: Aplicar un solo método a todo el puesto de trabajo',
            detail:
              'Evaluar a un operario que levanta cajas y empuja carros utilizando únicamente RULA es técnicamente nulo: RULA no cuantifica kilogramos de carga en empuje ni levantamientos dinámicos.',
          },
          {
            heading: 'Error 2: Evaluar la persona en vez de evaluar el puesto',
            detail:
              'La ergonomía adapta el trabajo al hombre. Concluir que el riesgo se soluciona "pidiéndole al operario que tenga cuidado" o "haciendo gimnasia laboral" viola la jerarquía de control de la Ley 19.587.',
          },
          {
            heading: 'Error 3: Omitir la calibración geométrica de los ángulos',
            detail:
              'Presentar capturas fotográficas tomadas en ángulo diagonal con deformación de perspectiva invalida las mediciones cinemáticas ante una contraparte técnica.',
          },
          {
            heading: 'Error 4: Confundir confort térmico con estrés térmico',
            detail:
              'Medir con Fanger en un sector de hornos o fundición es un error grave: cuando hay fuentes radiantes intensas, la única metodología legalmente válida es el medidor TGBH.',
          },
        ],
        photoAsset: {
          src: 'diagram:u01_srt886_flujo',
          alt: 'Flujograma legal Res. SRT 886/15 Planillas 1 a 4',
          caption: 'Secuencia pericial obligatoria en Argentina: identificar peligros (Planillas 1-2), evaluar con método correcto (Planilla 3) y rediseñar en fuente (Planilla 4).',
        },
        narrationScript:
          'Como futuros técnicos y profesionales de higiene y seguridad, deben evitar cuatro errores frecuentes que anulan un informe pericial: primero, pretender evaluar puestos mixtos con una sola herramienta; segundo, culpar al trabajador o pretender solucionar fallas de diseño con capacitaciones aisladas; tercero, medir ángulos en fotografías diagonales con distorsión de lente; y cuarto, evaluar sectores con calor radiante usando confort de Fanger en lugar del índice T-G-B-H. El rigor profesional es lo que otorga solidez jurídica a sus dictámenes.',
      },
    ],
    quiz: [
      {
        id: 'q_u01_1',
        question: 'En el marco de la Resolución SRT 886/15, ¿cuál es la diferencia correcta entre "identificar el peligro" y "evaluar el riesgo"?',
        options: [
          'Son exactamente lo mismo y ambos requieren calcular el índice NIOSH.',
          'El peligro se identifica (SÍ/NO en Planillas 1 y 2) para saber si el factor existe; el riesgo se evalúa cuantitativamente recién en Planilla 3 si resulta No Tolerable.',
          'Primero se calcula el puntaje RULA de todos los operarios y después se llena la Planilla 1.',
          'La Planilla 3 reemplaza por completo la identificación previa del puesto.',
        ],
        correctIndex: 1,
        explanationEs:
          'Según la SRT 886/15, el Nivel Básico (Planillas 1 y 2) identifica peligros y define tolerabilidad; el Nivel Avanzado (Planilla 3) cuantifica el riesgo mediante métodos específicos.',
      },
      {
        id: 'q_u01_2',
        question: 'Un trabajador empuja un carro pesado con ruedas trabadas por un pasillo durante 3 horas. ¿Qué método corresponde seleccionar?',
        options: [
          'Método RULA de miembro superior.',
          'Tablas de Snook & Ciriello (con medición en campo mediante dinamómetro) enlazadas a Res. SRT 3345/15.',
          'Método ROSA de oficina.',
          'Ecuación NIOSH de levantamiento vertical.',
        ],
        correctIndex: 1,
        explanationEs:
          'NIOSH aplica solo a levantamiento/descenso sin desplazamiento horizontal largo. El empuje y tracción de carros se evalúa con dinamómetro y criterios de Snook & Ciriello (Res. SRT 3345/15).',
      },
      {
        id: 'q_u01_3',
        question: 'En una línea de montaje electrónico, una operaria realiza 48 inserciones manuales por minuto sentada frente al banco. ¿Qué método evalúa específicamente esa sobrecarga repetitiva?',
        options: [
          'Índice TGBH de carga térmica.',
          'Checklist / Índice OCRA (complementado con JSI o NAM Res. 295/03).',
          'Método OWAS de posturas globales.',
          'Evaluación Fanger de confort.',
        ],
        correctIndex: 1,
        explanationEs:
          'Cuando el peligro dominante son ciclos cortos con alta frecuencia de acciones técnicas de mano y muñeca, se selecciona OCRA, JSI y/o NAM/HAL de la Res. 295/03.',
      },
      {
        id: 'q_u01_4',
        question: '¿Qué principio establece la normativa argentina respecto a las bolsas de cemento que históricamente pesaban 50 kg?',
        options: [
          'Deben levantarse de a una sola persona capacitándola en flexión de rodillas.',
          'Se redujo el peso máximo del envase a 25 kg (Res. SRT 42/2018 y Res. SIyC 236/2024) para adaptar la carga al límite humano.',
          'Se permite hasta 60 kg si el trabajador usa faja lumbar.',
          'Solo aplica a oficinas administrativas.',
        ],
        correctIndex: 1,
        explanationEs:
          'La ergonomía prioriza el control en la fuente: bajar la carga a 25 kg reduce directamente la compresión en el disco L5-S1 sin depender de fajas ni esfuerzo individual.',
      },
      {
        id: 'q_u01_5',
        question: 'Un puesto de oficina presenta quejas de temperatura en un ambiente con aire acondicionado a 25 °C. ¿Qué método corresponde?',
        options: [
          'Método Fanger (PMV/PPD) para confort térmico y ROSA para el mobiliario con PVD.',
          'Índice TGBH con globo negro para golpe de calor extremo.',
          'Muestreo OWAS cada 30 segundos.',
          'Ecuación NIOSH.',
        ],
        correctIndex: 0,
        explanationEs:
          'En oficinas climatizadas se analiza el bienestar/confort mediante Fanger (PMV/PPD), reservando TGBH para estrés térmico con riesgo para la salud.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 2: FOTOGRAMETRÍA CON KINOVEA Y GEOMETRÍA ANGULAR (SIN SPOILERS)
  // =========================================================================
  {
    id: 'u02_kinovea_geometria',
    number: 2,
    shortTitle: 'Kinovea y Geometría',
    title: 'Fotogrametría con Kinovea y Medición Angular Anatómica',
    subtitle: 'Cómo filmar sin error de perspectiva y medir ángulos por prolongación según los papers originales.',
    durationLabel: '40 min',
    normativeTag: 'Kinovea 2D · McAtamney & Corlett (1993) · Hignett & McAtamney (2000)',
    slides: [
      {
        id: 'u02_s1',
        stepTag: '1. Captura en Planta',
        title: 'Perpendicularidad de cámara y vertical verdadera (0°)',
        subtitle: 'Antes de tocar un goniómetro digital, la imagen debe mostrar verdaderas magnitudes',
        argentinaNormNote:
          'Un ángulo medido sobre una foto sacada en diagonal puede falsear la postura entre 15 % y 30 %, invalida la trazabilidad ante auditorías.',
        keyPoints: [
          {
            heading: 'Eje óptico a 90° del plano sagital',
            detail:
              'Ubicá la cámara estrictamente perpendicular al costado del trabajador (mínimo 3 metros de distancia y altura aproximada de la cadera). Evitá lentes gran angular muy cerca.',
          },
          {
            heading: 'Plomada gravitacional fija (Vertical = 0°)',
            detail:
              'El primer trazo en Kinovea siempre es una línea vertical verdadera. El ángulo del tronco se mide respecto a esa vertical, nunca respecto al borde inclinado de una máquina o estantería.',
          },
          {
            heading: 'Los 7 reparos anatómicos de perfil',
            detail:
              'Marcá visualmente: conducto auditivo / C7, acromion (hombro), epicóndilo lateral (codo), estiloides radial (muñeca), trocánter mayor (cadera), cóndilo femoral (rodilla) y maléolo externo (tobillo).',
          },
        ],
        photoAsset: {
          src: kinoveaCleanImg,
          alt: 'Captura fotogramétrica lateral perpendicular con plomada vertical y ejes anatómicos',
          caption: 'Pulsá "Comparar vs. error interno" arriba de la imagen para ver la diferencia geométrica exacta en el codo y la rodilla.',
          annotationKind: 'kinovea_prolongacion',
        },
        axiomCallout:
          'Aclaración pericial: McAtamney y Corlett (RULA) e Hignett y McAtamney (REBA) no exigían software de medición de ángulos en sus papers originales; estimaban rangos visualmente. Sin embargo, medir con Kinovea sobre el propio trabajador aporta precisión geométrica, rigor documental y una prueba visual contundente en el informe técnico.',
        narrationScript:
          'En esta segunda unidad aprendemos a medir el cuerpo humano con precisión usando Kinovea, antes de estudiar cualquier método de puntuación. Primer requisito técnico: la cámara debe colocarse perpendicular al perfil del trabajador y a una distancia prudente para evitar deformaciones. Segundo requisito: siempre dibujamos una plomada vertical verdadera que marca cero grados para tronco y cuello.',
      },
      {
        id: 'u02_s2',
        stepTag: '2. Regla de Prolongación',
        title: 'Cómo se miden Antebrazo y Pierna según los autores originales',
        subtitle: 'Criterio textual de RULA (1993) y REBA (2000): 0° es el miembro extendido, nunca 180°',
        argentinaNormNote:
          'Corrección crítica de cátedra: evitá usar el ángulo interno cerrado entre dos huesos; los métodos ergonómicos internacionales definen la flexión desde la prolongación del segmento anterior.',
        keyPoints: [
          {
            heading: 'Antebrazo respecto a la prolongación del brazo',
            detail:
              'Extendé imaginariamente el eje del húmero más allá del codo (línea punteada ámbar en Katy 3D). El ángulo real del antebrazo es el desvío desde esa prolongación hacia la muñeca.',
          },
          {
            heading: 'Pierna respecto a la prolongación del muslo',
            detail:
              'Extendé el eje del fémur más allá de la rodilla. Si la persona está de pie con pierna recta, la lectura es 0°. Al flexionar hacia atrás o agacharse, la cifra sube desde 0° hasta 120°+.',
          },
          {
            heading: 'Fórmula de rescate si Kinovea midió el ángulo interno',
            detail:
              'Si el software te entregó el ángulo interno cerrado entre dos huesos, convertilo siempre con la fórmula: Ángulo Prolongación = 180° − Ángulo Interno.',
          },
        ],
        formulaOrTable: {
          title: 'Conversión geométrica universal (Interno ↔ Prolongación)',
          formula: 'Ángulo Prolongación = 180° − Ángulo Interno',
          rows: [
            { label: 'Brazo y antebrazo totalmente estirados', value: 'Interno 180° → Prolongación 0°', riskNote: 'Posición anatómica neutra' },
            { label: 'Codo flexionado en escuadra perfecta', value: 'Interno 90° → Prolongación 90°', riskNote: 'Único caso donde coinciden' },
            { label: 'Flexión leve de rodilla al agacharse', value: 'Interno 140° → Prolongación 40°', riskNote: 'Flexión real de 40°' },
          ],
        },
        interspersedQuestion: {
          id: 'iq_u02_1',
          question:
            'Pregunta de Criterio Docente: Si en una filmación de perfil el ángulo interno cerrado entre el brazo y el antebrazo da 110°, ¿cuál es el ángulo anatómico de flexión que debés consignar en la tabla ergonómica?',
          options: [
            '70° (suplemento desde la prolongación del húmero: 180° − 110° = 70°).',
            '110° (el ángulo directo que arrojó el compás interno).',
            '20° (la diferencia contra el ángulo recto).',
            'No se puede saber sin medir respecto de la línea horizontal del suelo.',
          ],
          correctIndex: 0,
          explanationEs:
            '¡Correcto! En los métodos ergonómicos originales, la posición neutra estirada es 0° (prolongación del eje proximal). Por lo tanto: 180° − 110° = 70°. El valor 70° cae en el rango óptimo de antebrazo (60° a 100°).',
        },
        avatarDefaultView: 'left',
        showProlongationHighlight: true,
        avatar3DPresets: [
          {
            id: 'k2_neutro',
            label: 'Miembro recto (0°)',
            caption: 'En posición anatómica extendida, brazo-antebrazo y muslo-pierna marcan cerca de 0° desde su prolongación.',
            cameraView: 'left',
            sceneProp: 'plumb',
            highlightKeys: ['trunk', 'armL', 'forearmL', 'kneeL'],
            squatKneeDeg: 4,
            paramsPatch: { neckFlexDeg: 0, trunkFlexDeg: 2, shoulderLFlexDeg: 6, elbowLFlexDeg: 10 },
          },
          {
            id: 'k2_codo90',
            label: 'Escuadra (90°)',
            caption: 'Antebrazo horizontal formando 90° exactos respecto a la prolongación vertical del brazo.',
            cameraView: 'left',
            sceneProp: 'plumb',
            highlightKeys: ['armL', 'forearmL', 'trunk'],
            squatKneeDeg: 5,
            paramsPatch: { neckFlexDeg: 5, trunkFlexDeg: 4, shoulderLFlexDeg: 10, elbowLFlexDeg: 90 },
          },
          {
            id: 'k2_flex_mixta',
            label: 'Flexión rodilla 55° + codo 40°',
            caption: 'Observá las líneas punteadas ámbar: tanto en el codo como en la rodilla medimos la separación respecto al eje proximal.',
            cameraView: 'left',
            sceneProp: 'plumb',
            highlightKeys: ['trunk', 'forearmL', 'kneeL'],
            squatKneeDeg: 55,
            paramsPatch: { neckFlexDeg: 14, trunkFlexDeg: 26, shoulderLFlexDeg: 28, elbowLFlexDeg: 40 },
          },
        ],
        narrationScript:
          'Este es el punto geométrico más importante de todo el curso. Cuando medís un codo o una rodilla en fotografía, mucha gente comete el error de dejar el goniómetro midiendo el ángulo interno entre los dos huesos. En ergonomía, tanto McAtamney y Corlett en 1993 como Hignett y McAtamney en el año 2000 definieron que el antebrazo se mide respecto a la prolongación del eje del brazo, y la pierna respecto a la prolongación del eje del muslo. Mirá la línea punteada ámbar en Katy 3D: extendido es cero grados, y si Kinovea te da ciento cuarenta grados internos, restalos a ciento ochenta para obtener los cuarenta grados reales de flexión.',
      },
      {
        id: 'u02_s3',
        stepTag: '3. Taller Práctico',
        title: 'Laboratorio angular interactivo: mové a Katy y convertí lecturas Kinovea',
        subtitle: 'Comprobá en tiempo real la diferencia entre el ángulo anatómico correcto y el ángulo interno',
        argentinaNormNote:
          'Dominar esta lectura limpia evita arrastrar errores matemáticos a todas las planillas posteriores del curso.',
        keyPoints: [
          {
            heading: 'Activá "Comparar interno" en el visor 3D',
            detail:
              'Compará el arco azul correcto contra el arco rojo interno al modificar los grados del codo o las rodillas.',
          },
          {
            heading: 'Resolvé el conversor Kinovea debajo',
            detail:
              'Practicá transformar ángulos internos capturados en video a flexión anatómica verdadera por prolongación.',
          },
        ],
        avatarDefaultView: 'left',
        allow3DSliders: true,
        showProlongationHighlight: true,
        avatar3DPresets: [
          {
            id: 'k2_lab',
            label: 'Laboratorio Libre 3D',
            caption: 'Mové los deslizadores de tronco, brazo, antebrazo y rodillas mientras Katy mantiene los pies firmes en el piso.',
            cameraView: 'left',
            sceneProp: 'plumb',
            highlightKeys: ['neck', 'trunk', 'armL', 'forearmL', 'kneeL'],
            squatKneeDeg: 22,
            paramsPatch: { neckFlexDeg: 10, trunkFlexDeg: 16, shoulderLFlexDeg: 25, elbowLFlexDeg: 65 },
          },
        ],
        interactiveLab: 'kinovea_calibrator',
        narrationScript:
          'Probá ahora en el taller práctico. Deslizá los controles de Katy en tres dimensiones para ver cómo las líneas punteadas ámbar prolongan el eje del brazo y del muslo en cualquier postura. Luego usá el conversor Kinovea para validar el desafío de ciento treinta y cinco grados internos.',
      },
      {
        id: 'u02_s4',
        stepTag: '4. Paralaje y Calibración',
        title: 'Error de paralaje en cámara oblicua y calibración métrica de escena',
        subtitle: 'Por qué filmar a 45° destruye la validez angular y cómo calibrar distancias horizontales H y verticales V',
        argentinaNormNote:
          'Una medición sin línea de calibración conocida (vara de 1 m en el mismo plano sagital) impide obtener H y V en centímetros para aplicar NIOSH o Res. 295/03.',
        keyPoints: [
          {
            heading: 'Efecto coseno en tomas oblicuas',
            detail:
              'Si la cámara está rotada 45° respecto al perfil real del operario, un brazo flexionado realmente a 53° se proyecta en pantalla como si estuviera a 35°, pasando falsamente de 3 a 2 puntos en RULA.',
          },
          {
            heading: 'Calibración espacial previa en Kinovea',
            detail:
              'Antes de retirar el trípode, colocá una regla o cinta de 1,00 m paralela al cuerpo del trabajador y definí esa escala en Kinovea para medir distancias reales en centímetros.',
          },
          {
            heading: 'Marcadores visibles sin invadir la tarea',
            detail:
              'Si la ropa suelta oculta la articulación de la cadera (trocánter) o el hombro (acromion), marcá discretamente con cinta de contraste para evitar errores de ±10°.',
          },
        ],
        workedExample: {
          title: 'Demostración Trigonométrica · Auditoría en Empaque con Cámara Oblicua',
          scenario: 'Un evaluador junior filma a 45° de oblicuidad y mide un brazo aparentemente a 35°. El análisis de reconstrucción 3D revela el valor verdadero.',
          steps: [
            {
              stepTitle: '1. Proyección falsa vs. Ángulo real',
              calculation: 'L_proyectado = L · cos(45°) = 0,707 · L → Lectura aparente 35° vs. Flexión real 53° (error de 18°).',
              cells: [
                { label: 'Lectura Oblicua (45°)', score: '35° → +2 RULA', active: false },
                { label: 'Ángulo Sagital Real', score: '53° → +3 RULA', active: true },
                { label: 'Desvío Pericial', score: 'Subestima riesgo', active: true },
              ],
            },
          ],
          conclusion: 'El error de perspectiva cambió un puesto de Riesgo Medio-Alto a Aceptable de manera inválida.',
          redesignImpact: 'Alinear la cámara con escuadra sobre línea de piso a 90° exactos y usar zoom óptico a ≥ 3 metros elimina el paralaje.',
        },
        narrationScript:
          'Un error gravísimo al filmar en planta es ubicar el celular o la cámara en diagonal porque hay una máquina que estorba. Cuando filmás a cuarenta y cinco grados de oblicuidad, la perspectiva acorta los segmentos y un brazo elevado a cincuenta y tres grados reales aparece en pantalla como treinta y cinco grados. Esa diferencia falsa cambia la puntuación de la tabla y puede hacer que apruebes un puesto riesgoso. Además, para medir distancias de carga necesitás calibrar la escena colocando una regla métrica conocida en el mismo plano del trabajador.',
      },
      {
        id: 'u02_s5',
        stepTag: '5. Verificación Pericial',
        title: 'Protocolo de validación fotogramétrica y prueba rápida de criterio',
        subtitle: 'Checklist de campo para adjuntar anexos fotográficos irrefutables en la Planilla 3 SRT 886/15',
        argentinaNormNote:
          'Los peritos y auditores de ART exigen ver el frame congelado con la plomada vertical y los ángulos trazados sobre el puesto real.',
        keyPoints: [
          {
            heading: 'Capturar los 3 momentos críticos del ciclo',
            detail:
              'Documentá siempre: 1) Postura de alcance máximo, 2) Postura de mayor fuerza/peso, y 3) Postura sostenida más prolongada del turno.',
          },
          {
            heading: 'Anotación transparente en el informe',
            detail:
              'Indicá en el pie de imagen: fecha, sector, altura de cámara, distancia focal y aclaración de que las flexiones están calculadas por prolongación de eje proximal.',
          },
        ],
        interspersedQuestion: {
          id: 'iq_u02_s5',
          question:
            'Al revisar una foto de perfil en Kinovea de un operario agachado, medís el ángulo interno detrás de la rodilla (entre muslo y pantorrilla) y marca 125°. ¿Qué ángulo de flexión de pierna debés cargar en la tabla REBA?',
          options: [
            '125° (corresponde +2 puntos).',
            '55° (180° − 125° = 55°, corresponde al rango de 30° a 60°, +1 punto adicional).',
            '35° (90° − 55°).',
            '0° porque los pies están en el suelo.',
          ],
          correctIndex: 1,
          explanationEs:
            'Exacto: En REBA la flexión de rodilla se mide desde la prolongación del muslo (recto = 0°). Restando 180° − 125° obtenés 55°, que entra en el tramo de 30° a 60° (+1 punto adicional sobre la base de piernas).',
        },
        photoAsset: {
          src: 'diagram:u02_kinovea_angulos',
          alt: 'Láminas 3D comparando plano sagital perpendicular vs. error de paralaje y prolongación en Kinovea',
          caption: 'Verificá siempre la perpendicularidad de cámara a 90° y el ángulo anatómico suplementario (180° − interno).',
        },
        narrationScript:
          'Para cerrar esta unidad, recordá siempre documentar los tres instantes críticos de la tarea: el alcance máximo, la fuerza pico y la postura más sostenida. Respondé la verificación final de rodilla para asegurarte de no confundir nunca más el ángulo interno con la flexión real por prolongación antes de pasar al examen.',
      },
    ],
    quiz: [
      {
        id: 'q_u02_1',
        question: 'Para obtener medidas angulares confiables en Kinovea sin distorsión de perspectiva, ¿cómo debe colocarse la cámara respecto al trabajador?',
        options: [
          'En ángulo diagonal de 45° desde arriba para ver toda la planta.',
          'Estrictamente perpendicular (90°) al plano del movimiento analizado y con distancia suficiente (≥ 3 m).',
          'A menos de 60 cm con lente ojo de pez.',
          'Moviéndola libremente en la mano mientras camina.',
        ],
        correctIndex: 1,
        explanationEs:
          'Solo cuando el plano de la cámara es paralelo al plano sagital del trabajador (eje óptico a 90°) se proyectan verdaderas magnitudes sin deformación geométrica.',
      },
      {
        id: 'q_u02_2',
        question: 'Según la regla original de los autores internacionales, ¿desde dónde se mide el ángulo de flexión del antebrazo?',
        options: [
          'Desde una línea horizontal fija del piso.',
          'Desde la prolongación longitudinal del eje del brazo (húmero) hacia el eje del antebrazo.',
          'Midendo el ángulo interno cerrado entre bíceps y antebrazo.',
          'Respecto a la vertical del cuello.',
        ],
        correctIndex: 1,
        explanationEs:
          'El antebrazo se mide prolongando el eje del brazo más allá del codo: brazo y antebrazo alineados marcan 0°, y el desvío marca la flexión real.',
      },
      {
        id: 'q_u02_3',
        question: 'Si al analizar un video en Kinovea trazaste por error el ángulo interno de la rodilla y obtuviste 145°, ¿cuánto vale la flexión de la pierna desde la prolongación del muslo?',
        options: ['145°', '35° (180° − 145°)', '55°', '90°'],
        correctIndex: 1,
        explanationEs:
          'Al restar el ángulo interno de 180° se obtiene el suplementario desde la prolongación del muslo: 180° − 145° = 35°.',
      },
      {
        id: 'q_u02_4',
        question: 'Cuando un trabajador está de pie completamente erguido con las piernas estiradas, ¿qué valor angular corresponde a la flexión de la rodilla desde la prolongación del muslo?',
        options: ['180°', '90°', '0°', '45°'],
        correctIndex: 2,
        explanationEs:
          'Si muslo y pierna están en la misma línea recta, la pierna no se ha desviado de la prolongación del muslo: su flexión es 0°.',
      },
      {
        id: 'q_u02_5',
        question: '¿Qué referencia debe usarse en Kinovea para medir la inclinación del tronco hacia adelante?',
        options: [
          'El borde de la mesa de trabajo o un carro cercano.',
          'Una plomada gravitacional vertical verdadera (0°).',
          'La dirección de la mirada.',
          'La línea del hombro respecto al pie trasero.',
        ],
        correctIndex: 1,
        explanationEs:
          'El tronco se evalúa en relación con la vertical gravitacional verdadera (0°), independiente de la inclinación del piso o mobiliario.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 3: BIOMECÁNICA LABORAL Y SISTEMA DE PALANCAS (COLUMNA L5–S1)
  // =========================================================================
  {
    id: 'u03_biomecanica_l5s1',
    number: 3,
    shortTitle: 'Biomecánica L5–S1',
    title: 'Biomecánica Laboral y Sistema de Palancas Vertebrales',
    subtitle: 'Por qué 5 kg mal levantados multiplican su fuerza compresiva sobre el disco L5–S1.',
    durationLabel: '30 min',
    normativeTag: 'Límite NIOSH 3.400 N · Res. MTESS 295/03 · Res. SRT 886/15',
    slides: [
      {
        id: 'u03_s1',
        stepTag: '1. La Palanca L5–S1',
        title: 'Por qué la columna trabaja siempre en desventaja mecánica',
        subtitle: 'El disco lumbosacro L5–S1 actúa como fulcro de una palanca con brazo interno de solo 5 cm',
        argentinaNormNote:
          'El umbral biomecánico internacional de seguridad adoptado por NIOSH y la normativa argentina es de 3.400 Newton (≈ 346 kgf) de compresión sobre L5–S1.',
        keyPoints: [
          {
            heading: 'El brazo de palanca interno mide apenas 5 cm',
            detail:
              'Los músculos erectores de la espalda traccionan desde atrás de la columna a tan solo 5 cm del centro del disco L5–S1. Para sostener una caja a 50 cm por delante, el músculo debe hacer 10 veces más fuerza que el peso levantado.',
          },
          {
            heading: 'La regla de "5 kg mal levantados"',
            detail:
              'Además de la caja, el músculo debe sostener el propio peso del torso inclinado (~35 kg). Por eso flexionar el tronco con una carga leve y alejada dispara la compresión discal igual que un peso grande pegado al abdomen.',
          },
          {
            heading: 'Tres esfuerzos simultáneos en el disco',
            detail:
              'El disco sufre Compresión axial (riesgo de hernia/protrusión), Cizallamiento anteroposterior al inclinarse, y Tracción ligamentaria si se realiza torsión.',
          },
        ],
        photoAsset: {
          src: biomecanicaCleanImg,
          alt: 'Corte biomecánico de columna lumbar L5-S1 y distancia horizontal H',
          caption: 'Observá en amarillo el fulcro L5–S1 y en azul el brazo muscular corto de 5 cm frente a la distancia externa H en rojo.',
          annotationKind: 'biomecanica_l5s1',
        },
        narrationScript:
          'Ahora que sabés medir ángulos reales, entendamos por qué esos ángulos duelen o lesionan. En la columna lumbar, específicamente entre la quinta vértebra lumbar y el sacro, existe una palanca desigual. El músculo que sostiene tu espalda está a solo cinco centímetros del centro del disco. Cuando vos estiras los brazos o inclinas el tronco para tomar una caja a cincuenta centímetros, multiplicas el esfuerzo diez veces. Sumado al peso de la parte superior de tu propio cuerpo, podés superar fácilmente el límite de tres mil cuatrocientos Newton establecido por NIOSH.',
      },
      {
        id: 'u03_s2',
        stepTag: '2. Efecto Distancia H',
        title: 'Comparación física real: caja pegada al cuerpo vs. caja alejada',
        subtitle: 'Acercar la caja con ambas manos reduce el momento flexor más que bajar unos pocos kilos de carga',
        argentinaNormNote:
          'Reducir la distancia horizontal H eliminando obstáculos frente a la estantería es la medida de ingeniería más rentable en depósitos argentinos.',
        keyPoints: [
          {
            heading: 'Postura protectora (H = 25 cm)',
            detail:
              'Tronco casi vertical, codos cerca del cuerpo y caja sostenida contra el abdomen/cintura: la tensión del erector espinal se mantiene muy por debajo del límite de daño.',
          },
          {
            heading: 'Postura agresiva (H = 55 cm)',
            detail:
              'Al obligar al operario a estirarse sobre un pallet ancho sin poder dar un paso, la flexión del tronco y la distancia H duplican el torque lumbar.',
          },
        ],
        avatarDefaultView: 'left',
        showProlongationHighlight: false,
        avatar3DPresets: [
          {
            id: 'b_cerca',
            label: 'Caja pegada al cuerpo (H = 25 cm)',
            caption: 'Katy toma la caja pegada al torso con tronco casi vertical: mínimo brazo de palanca externo.',
            cameraView: 'left',
            sceneProp: 'box_close',
            boxDistM: 0.25,
            highlightKeys: ['trunk', 'forearmL'],
            squatKneeDeg: 14,
            paramsPatch: { neckFlexDeg: 10 },
          },
          {
            id: 'b_lejos',
            label: 'Caja alejada con tronco inclinado (H = 55 cm)',
            caption: 'Katy debe inclinar el tronco y extender los brazos para sostener la caja más lejos: se dispara la compresión en L5–S1.',
            cameraView: 'left',
            sceneProp: 'box_far',
            boxDistM: 0.55,
            highlightKeys: ['trunk', 'armL', 'forearmL'],
            squatKneeDeg: 22,
            paramsPatch: { neckFlexDeg: 16 },
          },
        ],
        narrationScript:
          'Mirá a Katy sosteniendo la caja con ambas manos. Cambiá entre los dos botones superiores: cuando toma la caja pegada al cuerpo a veinticinco centímetros, su tronco permanece erguido y el momento lumbar es moderado. Cuando aparece un obstáculo que la obliga a tomar la misma caja a cincuenta y cinco centímetros, su columna se flexiona y la fuerza en los músculos lumbares se multiplica de forma crítica.',
      },
      {
        id: 'u03_s3',
        stepTag: '3. Simulador L5–S1',
        title: 'Laboratorio interactivo: comprobá cómo reacciona Katy al variar H y el peso W',
        subtitle: 'Buscá la combinación máxima segura por debajo de 3.400 N mientras observás el alcance corporal',
        argentinaNormNote:
          'Control de ingeniería: diseñar mesas recortadas, estantes deslizables o pallets giratorios ataca directamente la variable H.',
        keyPoints: [
          {
            heading: 'Variá la distancia H (cm) y mirá la postura 3D',
            detail:
              'Al mover el control de distancia horizontal H, el tronco y los brazos de Katy se adaptan automáticamente sosteniendo la caja entre sus manos.',
          },
        ],
        avatarDefaultView: 'left',
        showProlongationHighlight: false,
        avatar3DPresets: [
          {
            id: 'b_sim',
            label: 'Caja en manos (dinámica según H)',
            caption: 'Mové los controles de Masa W y Distancia H en el simulador inferior para ver la compresión sobre L5–S1.',
            cameraView: 'left',
            sceneProp: 'box_far',
            boxDistM: 0.45,
            highlightKeys: ['trunk', 'armL', 'forearmL'],
            squatKneeDeg: 18,
            paramsPatch: { neckFlexDeg: 12 },
          },
        ],
        interactiveLab: 'l5s1_lever',
        narrationScript:
          'En este laboratorio sincronizamos el calculador mecánico de palanca lumbar con el modelo 3D. Probá reducir la distancia horizontal H de cincuenta y cinco a veinticinco centímetros y vas a comprobar cuánta compresión le ahorrás al disco sin siquiera cambiar el peso de la caja.',
      },
      {
        id: 'u03_s4',
        stepTag: '4. Cizallamiento y Giro',
        title: 'Cizallamiento y Torsión: La Rotura Asimétrica del Disco Intervertebral',
        subtitle: 'Por qué girar el tronco con una carga multiplica el riesgo de hernia aguda',
        argentinaNormNote:
          'El ángulo de asimetría A penaliza drásticamente en los métodos cuantitativos debido a la pérdida de resistencia de las fibras del disco.',
        keyPoints: [
          {
            heading: 'Fuerzas de cizallamiento anteroposterior',
            detail:
              'Al inclinar el tronco, la gravedad no solo comprime el disco hacia abajo, sino que empuja la vértebra L5 hacia adelante sobre el sacro. El límite seguro de cizallamiento es de apenas 500 N a 1.000 N, muy inferior a los 3.400 N de compresión axial.',
          },
          {
            heading: 'La trampa del giro (torsión discal)',
            detail:
              'El anillo fibroso del disco intervertebral está formado por capas cruzadas a 60°. Cuando el operario rota la cintura para depositar una carga, la mitad de las fibras se relajan y la otra mitad soporta toda la tensión, reduciendo la resistencia estructural al 50%.',
          },
        ],
        interspersedQuestion: {
          id: 'iq_u03_1',
          question:
            'Pregunta de Criterio Docente: ¿Por qué en la capacitación de operarios y en el diseño del puesto se prohíbe terminantemente girar el tronco mientras se sostiene una carga con las manos?',
          options: [
            'Porque al rotar la columna, el 50% de las fibras del anillo fibroso del disco se distienden y la otra mitad soporta toda la fuerza, duplicando el riesgo de rotura discal o hernia.',
            'Porque la persona puede marearse al girar la cabeza.',
            'Porque el calzado de seguridad pierde adherencia con giros superiores a 10°.',
            'No está prohibido; girar con carga es una técnica recomendada para no mover los pies.',
          ],
          correctIndex: 0,
          explanationEs:
            '¡Correcto! La torsión combinada con carga es el mecanismo lesional por excelencia de la hernia discal: somete al anillo fibroso a tensión asimétrica extrema cuando sus fibras cruzadas están trabajando a media capacidad.',
        },
        photoAsset: {
          src: 'diagram:u03_palanca_l5s1',
          alt: 'Diagrama de palanca física L5-S1 y alturas de plano de trabajo',
          caption: 'La palanca lumbosacra multiplica por 10 el esfuerzo del músculo erector espinal; ajustar la altura de mesa evita inclinar y girar el tronco.',
        },
        narrationScript:
          'La compresión no es la única fuerza peligrosa sobre la columna. Al inclinarse, se produce una fuerza de cizallamiento que empuja la vértebra hacia adelante. Pero lo más destructivo es el giro o rotación del tronco con carga. El disco lumbosacro está formado por capas de fibras cruzadas. Cuando el trabajador gira el torso sin mover los pies, la mitad de esas fibras queda inutilizada y la otra mitad soporta toda la presión, facilitando que el material gelatinoso interno se rompa y forme una hernia discal. La regla pericial de oro es: los pies deben girar, el tronco no.',
      },
      {
        id: 'u03_s5',
        stepTag: '5. Alturas Antropométricas',
        title: 'Criterios de Altura en Puestos de Trabajo de Pie según la Tarea',
        subtitle: 'Diseño ergonómico de mesas y bancos para anular la flexión de tronco y cuello',
        argentinaNormNote:
          'Pautas de diseño ergonómico de puestos de trabajo bajo Dec. 351/79 Cap. 5 y pautas internacionales ISO 14738.',
        keyPoints: [
          {
            heading: 'Trabajo pesado con esfuerzo físico (75 a 90 cm)',
            detail:
              'El plano de apoyo debe situarse entre 10 y 25 cm por debajo de la altura del codo del operario. Esto permite utilizar el peso de la parte superior del cuerpo para ejercer fuerza hacia abajo sin arquear la espalda.',
          },
          {
            heading: 'Trabajo liviano y empaque general (90 a 100 cm)',
            detail:
              'El plano se alinea exactamente a la altura del codo (5 a 10 cm por debajo). Permite apoyar antebrazos y mantener el tronco vertical sin fatiga de hombro.',
          },
          {
            heading: 'Trabajo de precisión visual (100 a 110 cm)',
            detail:
              'El plano se eleva entre 5 y 10 cm por encima del codo para acercar la pieza a los ojos y evitar que el trabajador doble el cuello hacia adelante, con apoyo acolchado para codos.',
          },
        ],
        formulaOrTable: {
          title: 'Alturas de Banco de Trabajo de Pie (Población Argentina)',
          formula: 'Altura del Banco = Altura de Codos ± Factor de Esfuerzo',
          rows: [
            { label: 'Trabajo Pesado (fuerza hacia abajo)', value: '75 a 90 cm (Codo − 15 cm)', riskNote: 'Permite transferir peso corporal' },
            { label: 'Trabajo Liviano / Ensamble', value: '90 a 100 cm (Codo − 5 cm)', riskNote: 'Postura neutra óptima' },
            { label: 'Trabajo de Precisión / Relojería', value: '100 a 110 cm (Codo + 10 cm)', riskNote: 'Evita flexión de cuello > 20°' },
          ],
        },
        narrationScript:
          'Para corregir los problemas de palanca en planta debemos diseñar las alturas de los bancos según la tarea: si el operario hace fuerza pesada hacia abajo, la mesa debe estar baja, entre setenta y cinco y noventa centímetros, para que use su propio peso corporal. Si es trabajo liviano o embalaje, la altura ideal es entre noventa y cien centímetros, a nivel de los codos. Y si es una tarea de precisión milimétrica, la mesa debe subir a más de un metro con apoyabrazos acolchados para que no doble el cuello hacia adelante.',
      },
    ],
    quiz: [
      {
        id: 'q_u03_1',
        question: 'Aproximadamente, ¿cuánto mide el brazo de palanca interno de la musculatura erectora de la columna respecto al centro del disco L5–S1?',
        options: ['50 centímetros (0,50 m)', '5 centímetros (0,05 m)', '25 centímetros (0,25 m)', '1 centímetro (0,01 m)'],
        correctIndex: 1,
        explanationEs:
          'Los músculos extensores lumbares actúan con un brazo interno de apenas ~5 cm detrás del centro discal L5-S1, provocando una desventaja mecánica cercana a 10:1.',
      },
      {
        id: 'q_u03_2',
        question: '¿Cuál es el valor límite máximo de compresión discal en L5–S1 fijado como criterio de acción protectora por NIOSH y la normativa ergonómica argentina?',
        options: ['1.200 N', '3.400 N', '6.800 N', '500 N'],
        correctIndex: 1,
        explanationEs:
          'NIOSH fijó 3.400 N como el umbral a partir del cual comienzan a incrementarse las microfracturas en las placas vertebrales terminales.',
      },
      {
        id: 'q_u03_3',
        question: 'Un depósito tiene cajas de 16 kg ubicadas detrás de una baranda que obliga al trabajador a extender los brazos (H = 55 cm). ¿Cuál es la intervención ergonómica más efectiva?',
        options: [
          'Entregar fajas lumbares elásticas a todo el turno.',
          'Quitar la baranda o acercar la estantería para reducir la distancia horizontal H por debajo de 30 cm.',
          'Pintar carteles recordando doblar las rodillas.',
          'Aumentar la altura del estante por encima de los hombros.',
        ],
        correctIndex: 1,
        explanationEs:
          'Reducir H mediante diseño del puesto ataca directamente la causa del momento flexor lumbar. Las fajas lumbares no reducen el riesgo compresivo en L5-S1.',
      },
      {
        id: 'q_u03_4',
        question: '¿Por qué incluso "5 kg mal levantados" con el tronco muy flexionado hacia adelante generan riesgo lumbar?',
        options: [
          'Porque los brazos pesan 40 kg.',
          'Porque el erector espinal debe equilibrar también el momento generado por el propio peso del torso superior (~35 kg) más el de la carga alejada.',
          'Porque la gravedad aumenta cerca del suelo.',
          'Porque las rodillas absorben toda la presión.',
        ],
        correctIndex: 1,
        explanationEs:
          'Al inclinar el tronco, el centro de masa de cabeza, tórax y brazos genera por sí solo ~800-1.500 N adicionales de compresión en L5-S1.',
      },
      {
        id: 'q_u03_5',
        question: '¿Qué combinación geométrica dispara fuerzas de cizallamiento peligrosas sobre los discos intervertebrales?',
        options: [
          'Estar de pie con tronco recto y carga de 3 kg pegada al abdomen.',
          'Flexión profunda de tronco combinada con torsión (giro axial de cintura) al depositar la carga.',
          'Caminar con las manos vacías.',
          'Sentarse con apoyo lumbar firme y codos a 90°.',
        ],
        correctIndex: 1,
        explanationEs:
          'Flexionar y rotar la columna bajo carga somete a las fibras del anillo fibroso a tensión asimétrica y cizallamiento.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 4: CARGA POSTURAL: MÉTODO RULA Y MUESTREO OWAS
  // =========================================================================
  {
    id: 'u04_rula_owas',
    number: 4,
    shortTitle: 'RULA y OWAS',
    title: 'Carga Postural: Método RULA y Muestreo OWAS',
    subtitle: 'Evaluación focalizada en miembro superior (RULA) y tareas globales variables (OWAS) con caso real resuelto.',
    durationLabel: '45 min',
    normativeTag: 'McAtamney & Corlett (1993) · OWAS (1977) · Res. SRT 886/15',
    slides: [
      {
        id: 'u04_s1',
        stepTag: '1. Alcance RULA',
        title: 'Cuándo seleccionar RULA y cómo organiza sus dos grupos anatómicos',
        subtitle: 'Ideal para puestos fijos, sentados o de pie con alta exigencia en brazos, antebrazos y muñecas',
        argentinaNormNote:
          'En Res. SRT 886/15 (Planilla 3), RULA se utiliza habitualmente para evaluar posturas forzadas sostenidas del miembro superior y cuello en líneas de armado o laboratorio.',
        keyPoints: [
          {
            heading: 'Grupo A (Miembro Superior)',
            detail:
              'Brazo (1–4, +1 abducción/hombro elevado), Antebrazo medido por prolongación (1 si 60°–100°, 2 si < 60° o > 100°), Muñeca (1–3 + desviación radial/cubital) y Giro/Pronosupinación.',
          },
          {
            heading: 'Grupo B (Eje Corporal)',
            detail:
              'Cuello (1–4 + giro o inclinación), Tronco (1–4 + giro o inclinación lateral) y Piernas (1 si bien apoyadas y equilibradas, 2 si no).',
          },
          {
            heading: 'Penalizaciones de Actividad Muscular y Fuerza',
            detail:
              'A las puntuaciones de tabla A y B se les suma +1 por postura estática > 1 min o repetida > 4 veces/min, y 0 a +3 por carga/fuerza.',
          },
        ],
        formulaOrTable: {
          title: 'Niveles de Actuación RULA (Escala 1 a 7)',
          formula: 'Final RULA = Tabla C (Puntuación C [Grupo A] × Puntuación D [Grupo B])',
          rows: [
            { label: '1 o 2 puntos', value: 'Nivel 1 · Aceptable', riskNote: 'Postura aceptable si no se mantiene largo tiempo' },
            { label: '3 o 4 puntos', value: 'Nivel 2 · Investigar', riskNote: 'Pueden requerirse cambios en la estación' },
            { label: '5 o 6 puntos', value: 'Nivel 3 · Cambios pronto', riskNote: 'Requiere rediseño e investigación a corto plazo' },
            { label: '7 puntos', value: 'Nivel 4 · Urgente', riskNote: 'Intervención y rediseño inmediato' },
          ],
        },
        photoAsset: {
          src: 'diagram:u04_rula_monigotes',
          alt: 'Láminas posturales 3D RULA del libro de cátedra con ángulos de brazo, antebrazo, muñeca, cuello y tronco',
          caption: 'Referencia gráfica directa de los rangos angulares de RULA (Grupo A y Grupo B) y sus modificadores.',
        },
        narrationScript:
          'Llegamos al método RULA, diseñado originalmente para analizar puestos donde la carga principal recae sobre brazos, muñecas, cuello y espalda, típicos de líneas de montaje, empaque o tareas sedentes. RULA divide el cuerpo en Grupo A para brazo, antebrazo y muñeca, y Grupo B para cuello, tronco y piernas. Recordá que para el antebrazo ingresamos siempre el ángulo desde la prolongación del brazo: entre sesenta y cien grados vale solo un punto por ser la zona óptima de trabajo.',
      },
      {
        id: 'u04_s2',
        stepTag: '2. Caso Resuelto Libro',
        title: 'Caso resuelto del libro: Montaje en línea (Final RULA 6 → 3)',
        subtitle: 'Seguimiento paso a paso de ángulos en Katy 3D, celdas activas de puntuación y rediseño del banco',
        argentinaNormNote:
          'Evaluar solo el lado más cargado o evaluar ambos lados por separado (izq./der.) dejando constancia escrita en Planilla 3.',
        keyPoints: [
          {
            heading: 'Lectura angular inicial del operario',
            detail:
              'Banco demasiado bajo y alejado: Brazo 40° (+2), Antebrazo 110° por prolongación (+2), Muñeca desviada (+3), Cuello 20° (+2) y Tronco 25° (+3).',
          },
          {
            heading: 'Por qué el rediseño ataca la altura del plano',
            detail:
              'Subir y acercar la bandeja de armado pone el tronco vertical (+1) y lleva el antebrazo a la franja óptima de 80° (+1), reduciendo la puntuación final a Nivel 2.',
          },
        ],
        workedExample: {
          title: 'Planilla Paso a Paso · Montaje en Línea (Lado Derecho)',
          scenario: 'Operario ensamblando piezas de 2,5 kg en postura mantenida (> 1 min continuo) en mesa baja.',
          steps: [
            {
              stepTitle: 'Grupo A · Miembro Superior',
              calculation: 'Brazo 40° (+2) · Antebrazo 110° prolong. (+2) · Muñeca 18° (+3) · Giro (+1) → Tabla A = 4 + Músculo (+1) + Fuerza (+1) = C = 6',
              cells: [
                { label: 'Brazo 20°–45°', score: '+2', active: true },
                { label: 'Antebrazo > 100°', score: '+2', active: true },
                { label: 'Muñeca > 15°', score: '+3', active: true },
                { label: 'Tabla A → C', score: '6', active: true },
              ],
            },
            {
              stepTitle: 'Grupo B · Cuello, Tronco y Piernas',
              calculation: 'Cuello 20° (+2) · Tronco 25° (+3) · Piernas estables (+1) → Tabla B = 4 + Músculo (+1) + Fuerza (+1) = D = 6',
              cells: [
                { label: 'Cuello 10°–20°', score: '+2', active: true },
                { label: 'Tronco 20°–60°', score: '+3', active: true },
                { label: 'Piernas bipodal', score: '+1', active: true },
                { label: 'Tabla B → D', score: '6', active: true },
              ],
            },
          ],
          conclusion: 'Cruce Tabla C (C=6, D=6) → Puntuación Final RULA = 6 (Nivel 3 · Cambios pronto).',
          redesignImpact: 'Al acercar y elevar la mesa de montaje 14 cm: Tronco baja a 5° (+1), Antebrazo entra en 80° (+1) y Brazo en 18° (+1) → Final RULA baja de 6 a 3.',
        },
        avatarDefaultView: 'left',
        showProlongationHighlight: true,
        avatar3DPresets: [
          {
            id: 'rula_antes',
            label: 'Antes: Banco bajo (RULA 6)',
            caption: 'Tronco flexionado 25° y antebrazo extendido a 110° por mesa baja y alejada (Nivel 3).',
            cameraView: 'left',
            sceneProp: 'workbench',
            highlightKeys: ['trunk', 'neck', 'armL', 'forearmL'],
            squatKneeDeg: 10,
            paramsPatch: { neckFlexDeg: 20, trunkFlexDeg: 25, shoulderLFlexDeg: 40, elbowLFlexDeg: 110, apoL: 'none', apoR: 'none' },
          },
          {
            id: 'rula_despues',
            label: 'Después: Rediseño ergonómico (RULA 3)',
            caption: 'Plano elevado y pieza cercana: tronco erguido (6°) y antebrazo en zona óptima de 82°.',
            cameraView: 'left',
            sceneProp: 'workbench',
            highlightKeys: ['trunk', 'neck', 'armL', 'forearmL'],
            squatKneeDeg: 6,
            paramsPatch: { neckFlexDeg: 10, trunkFlexDeg: 6, shoulderLFlexDeg: 16, elbowLFlexDeg: 82, apoL: 'none', apoR: 'none' },
          },
        ],
        narrationScript:
          'Veamos el ejercicio resuelto en nuestro libro de consulta. En un puesto de montaje en mesa baja, el operario flexiona veinticinco grados el tronco y estira su antebrazo a ciento diez grados por prolongación. Eso dispara el puntaje final RULA a seis, que es Nivel Tres. Si observás el botón de rediseño en Katy 3D, al elevar el plano de trabajo unos catorce centímetros y acercar las bandejas, el tronco queda casi vertical y el antebrazo vuelve a ochenta y dos grados óptimos, bajando el puntaje final a tres.',
      },
      {
        id: 'u04_s3',
        stepTag: '3. OWAS y Práctica',
        title: 'Cuándo pasar a OWAS y laboratorio interactivo RULA',
        subtitle: 'Muestreo por código de 4 dígitos para tareas no cíclicas y cálculo práctico en vivo',
        argentinaNormNote:
          'Si un trabajador alterna entre caminar, agacharse, estibar y subirse a un peldaño durante la hora, RULA pierde validez y debés aplicar OWAS.',
        keyPoints: [
          {
            heading: 'Código OWAS de 4 dígitos (Espalda · Brazos · Piernas · Carga)',
            detail:
              'Se toman fotografías o registros cada 30–60 segundos a lo largo de 20–40 min. Cada postura recibe un código de 4 números y una Categoría de Riesgo (1 a 4) según el % de la jornada en esa postura.',
          },
          {
            heading: 'Ventaja de OWAS en mantenimiento y construcción',
            detail:
              'Permite detectar si, aunque una postura parezca normal por separado, pasar más del 30 % del turno con la espalda doblada o de rodillas genera riesgo acumulado.',
          },
        ],
        redesignComparison: {
          title: 'Impacto cuantitativo de rediseñar el plano de montaje',
          beforeLabel: 'Puesto original (Banco bajo)',
          afterLabel: 'Con mesa regulada + bandeja inclinada',
          metrics: [
            { factor: 'Inclinación de tronco', beforeVal: '25° (+3 pts)', afterVal: '6° (+1 pt)', improvement: '−76 % flexión lumbar' },
            { factor: 'Antebrazo (prolongación)', beforeVal: '110° (+2 pts)', afterVal: '82° (+1 pt)', improvement: 'Entra en rango 60°–100°' },
            { factor: 'Puntuación Final RULA', beforeVal: '6 (Nivel 3)', afterVal: '3 (Nivel 2)', improvement: 'Sale de zona crítica' },
          ],
        },
        interactiveLab: 'rula_stepper',
        narrationScript:
          '¿Y qué pasa cuando el trabajador no está quieto frente a una mesa sino recorriendo una obra o haciendo mantenimiento? Ahí usamos OWAS: registramos muestras periódicas con un código de cuatro dígitos para espalda, brazos, piernas y carga, evaluando cuánto porcentaje de la jornada permanece en cada postura. Debajo podés practicar combinando puntajes en el evaluador interactivo RULA.',
      },
      {
        id: 'u04_s4',
        stepTag: '4. Muñeca y Giro RULA',
        title: 'Mecánica fina de muñeca, desviación radial/cubital y taller electromecánico',
        subtitle: 'Por qué pequeños giros de pronosupinación y desvíos laterales disparan la puntuación de la Tabla A',
        argentinaNormNote:
          'En tareas de ensamble liviano (< 2 kg) el riesgo real proviene de la postura mantenida de muñeca y la abducción de hombro, no del peso.',
        keyPoints: [
          {
            heading: 'Modificadores invisibles del Brazo y la Muñeca',
            detail:
              'Un brazo a 30° vale solo +2, pero si el hombro está encogido (+1) y el codo separado del costado (+1), el brazo sube a 4 puntos sin superar los 45°.',
          },
          {
            heading: 'Desviación cubital/radial y giro de muñeca',
            detail:
              'Si el operario dobla la muñeca hacia los costados (desvío radial o cubital) suma +1 adicional sobre la flexo-extensión, y si gira el antebrazo cerca del límite suma +2 en giro.',
          },
        ],
        workedExample: {
          title: 'Taller Resuelto · Ensamble de Relés en Banco Alto (95 cm)',
          scenario: 'Operaria ensamblando 6 piezas/minuto en banco fijo alto de 95 cm. Carga < 1 kg pero alta exigencia de hombro y muñeca derecha.',
          steps: [
            {
              stepTitle: 'Grupo A · Penalizaciones combinadas',
              calculation: 'Brazo 52° (+3) + hombro elevado (+1) + abducido (+1) = 5 · Antebrazo 105° (+2) · Muñeca ext. 25° (+3) + desvío (+1) = 4 · Giro (+2) → Tabla A = 8 + Músculo (+1) = C = 9',
              cells: [
                { label: 'Brazo total', score: '5 pts', active: true },
                { label: 'Muñeca total', score: '4 pts', active: true },
                { label: 'Puntuación C', score: '9', active: true },
              ],
            },
            {
              stepTitle: 'Grupo B y Dictamen Final',
              calculation: 'Cuello 28° (+2) + lateralizado (+1) = 3 · Tronco recto (+1) · Piernas (+1) → Tabla B = 3 + Músculo (+1) = D = 4 → Tabla C (9,4) = 7',
              cells: [
                { label: 'Puntuación D', score: '4', active: true },
                { label: 'RULA Final', score: '7 (Nivel 4)', active: true },
              ],
            },
          ],
          conclusion: 'Puntaje RULA = 7 (Nivel 4 · Intervención Inmediata) aun manipulando piezas de apenas 500 gramos.',
          redesignImpact: 'Bajar banco de 95 a 72 cm + plantilla inclinada de fijación + apoyabrazos regulables → RULA cae de 7 a 2 (Nivel 1).',
        },
        narrationScript:
          'Un error muy común en evaluadores novatos es pensar que si la pieza pesa medio kilo el puesto es seguro. Fijate en este taller de ensamble de relés en un banco demasiado alto: el peso es nulo, pero la operaria eleva el hombro, separa los codos y tuerce la muñeca seis veces por minuto. Esos modificadores llevan el brazo a cinco puntos y la muñeca a cuatro, disparando la puntuación final RULA a siete, nivel cuatro de urgencia inmediata. Bajando el plano a setenta y dos centímetros e inclinando la pieza, el puntaje cae a dos.',
      },
      {
        id: 'u04_s5',
        stepTag: '5. Auditoría RULA vs. OWAS',
        title: 'Decisión pericial: Selección de hemicuerpo, muestreo y verificación',
        subtitle: 'Cuándo evaluar lado izquierdo y derecho por separado y criterios de muestreo en planta',
        argentinaNormNote:
          'Si el trabajo es asimétrico, la SRT exige consignar el hemicuerpo más comprometido o presentar las dos columnas en Planilla 3.',
        keyPoints: [
          {
            heading: 'Evaluación bilateral en tareas asimétricas',
            detail:
              'Un soldador suele sostener la pieza con la izquierda en postura estática (+1 muscular) mientras maniobra la torcha con la derecha en movimiento. Evaluá ambos lados.',
          },
          {
            heading: 'Muestreo temporal mínimo en OWAS',
            detail:
              'Para que el porcentaje de la jornada en OWAS sea estadísticamente representativo, registrá al menos 100 observaciones a intervalos fijos de 30 segundos.',
          },
        ],
        interspersedQuestion: {
          id: 'iq_u04_s5',
          question:
            'Un operario tiene el brazo a solo 30° de flexión (+2), pero trabaja con el hombro encogido (+1) y el codo abducido hacia afuera (+1) y la muñeca con desvío lateral (+1). ¿Cuál es el error si el evaluador no marca esos modificadores?',
          options: [
            'Ninguno, los modificadores son opcionales.',
            'Subestima el riesgo de tendinitis del manguito rotador y síndrome del túnel carpiano, arrojando un puntaje RULA artificialmente bajo.',
            'Duplica el peso de la carga en NIOSH.',
            'Invalida la medición del dinamómetro.',
          ],
          correctIndex: 1,
          explanationEs:
            'Correcto: La elevación del hombro, la abducción y la desviación lateral de muñeca generan compresión tendinosa severa incluso en ángulos bajos; omitirlos invalida el dictamen RULA.',
        },
        photoAsset: {
          src: 'diagram:u04_owas_matriz',
          alt: 'Códigos posturales OWAS de 4 dígitos para espalda, brazos, piernas y carga',
          caption: 'En tareas dinámicas de obra, mantenimiento o logística variable se complementa RULA con el muestreo de 4 dígitos OWAS.',
        },
        narrationScript:
          'Para cerrar la unidad cuatro, recordá que en tareas asimétricas donde una mano sostiene y la otra opera herramientas, debemos evaluar ambos lados por separado. Y cuando utilices muestreo OWAS en mantenimiento u obra, registrá al menos cien instantes a intervalos fijos para tener respaldo estadístico. Respondé la pregunta de control antes de rendir el examen.',
      },
    ],
    quiz: [
      {
        id: 'q_u04_1',
        question: 'En el método RULA, ¿cuál es el rango angular del antebrazo (medido desde la prolongación del brazo) que recibe la puntuación mínima de +1 punto?',
        options: ['Entre 0° y 30°', 'Entre 60° y 100°', 'Entre 120° y 160°', 'Exactamente 180°'],
        correctIndex: 1,
        explanationEs:
          'El rango óptimo de trabajo del codo/antebrazo según McAtamney & Corlett (1993) va de 60° a 100° (+1). Por debajo de 60° o por encima de 100° suma +2 puntos.',
      },
      {
        id: 'q_u04_2',
        question: '¿Qué suma RULA en sus grupos A y B si una postura del brazo o del tronco se mantiene estática durante más de 1 minuto seguido?',
        options: ['No suma puntos.', 'Suma +1 punto de actividad muscular.', 'Multiplica el total por 2.', 'Resta 1 punto si apoya los pies.'],
        correctIndex: 1,
        explanationEs:
          'Una postura estática mantenida > 1 min (o acciones repetitivas > 4 veces/min) añade +1 a la puntuación muscular del grupo afectado.',
      },
      {
        id: 'q_u04_3',
        question: 'Un análisis RULA arroja Puntuación Final = 6 (Nivel 3). ¿Qué indica ese nivel de actuación?',
        options: [
          'Postura totalmente aceptable sin acciones.',
          'Se requiere investigar más a fondo y efectuar cambios pronto en el puesto.',
          'Se debe clausurar de inmediato el establecimiento.',
          'Solo aplica a trabajos con más de 30 kg.',
        ],
        correctIndex: 1,
        explanationEs:
          'En la escala RULA (1–7), 5 y 6 corresponden al Nivel 3: se requieren investigaciones complementarias e introducir cambios en el diseño a corto plazo.',
      },
      {
        id: 'q_u04_4',
        question: 'Si un operario de mantenimiento cambia constantemente entre agacharse, caminar, arrodillarse y levantar tapas sin ciclo fijo, ¿por qué conviene OWAS en lugar de RULA?',
        options: [
          'Porque RULA está prohibido en Argentina.',
          'Porque OWAS realiza muestreo sistemático de múltiples posturas variables a lo largo del tiempo, ponderando espalda, brazos, piernas y carga como porcentaje de la jornada.',
          'Porque OWAS mide decibeles y estrés térmico.',
          'Porque OWAS no evalúa las piernas.',
        ],
        correctIndex: 1,
        explanationEs:
          'OWAS se creó específicamente para trabajos no repetitivos con gran variedad postural, usando códigos de 4 dígitos y frecuencias temporales.',
      },
      {
        id: 'q_u04_5',
        question: '¿Cómo actúa el cuerpo en el Grupo A y Grupo B de RULA comparado con el enfoque típico de miembro superior?',
        options: [
          'Grupo A evalúa Brazo, Antebrazo y Muñeca; Grupo B evalúa Cuello, Tronco y Piernas.',
          'Grupo A evalúa solo piernas; Grupo B evalúa solo dedos.',
          'RULA no utiliza tablas de cruce.',
          'RULA incluye una puntuación directa para agarre de cargas inestables.',
        ],
        correctIndex: 0,
        explanationEs:
          'RULA pone en Grupo A el miembro superior (brazo, antebrazo, muñeca y giro) y en Grupo B el eje cuello-tronco-piernas.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 5: CARGA POSTURAL CUERPO COMPLETO: MÉTODO REBA
  // =========================================================================
  {
    id: 'u05_reba_cuerpo_completo',
    number: 5,
    shortTitle: 'Método REBA',
    title: 'Carga Postural de Cuerpo Completo: Método REBA',
    subtitle: 'Evaluación postural global en tareas de pie, dinámicas o con agarres imprevisibles.',
    durationLabel: '40 min',
    normativeTag: 'Hignett & McAtamney (2000) · ISO 11226 · Res. SRT 886/15',
    slides: [
      {
        id: 'u05_s1',
        stepTag: '1. Diferencia REBA vs. RULA',
        title: 'Por qué REBA invierte los grupos A y B y pondera piernas y agarre',
        subtitle: 'De la mesa sedente al cuerpo entero en movimiento: escala de 1 a 15 puntos en cinco niveles',
        argentinaNormNote:
          'REBA es el estándar predilecto en industrias, logística y salud (movilización de pacientes o bultos) para documentar la Planilla 2A de la SRT 886/15.',
        keyPoints: [
          {
            heading: 'Inversión de grupos respecto a RULA',
            detail:
              'En REBA, el Grupo A reúne Tronco + Cuello + Piernas (más la Carga); y el Grupo B reúne Brazo + Antebrazo + Muñeca (más la calidad del Agarre).',
          },
          {
            heading: 'Piernas medidas por prolongación del muslo',
            detail:
              'Base bipodal recta = 1 pt (inestable o unipodal = 2 pts). Luego se suma +1 si la rodilla flexiona entre 30° y 60° (desde la prolongación del muslo) y +2 si supera los 60°.',
          },
          {
            heading: 'Calidad de Agarre (0 a +3) y Actividad (+1)',
            detail:
              'Un bulto sin asas obliga a pinzar o sostener con dedos (+2 o +3). Además, cambios rápidos e inestables de postura también suman +1 en Actividad.',
          },
        ],
        formulaOrTable: {
          title: 'Niveles de Riesgo REBA (Escala 1 a 15)',
          formula: 'REBA Final = Tabla C (Grupo A + Carga, Grupo B + Agarre) + Actividad',
          rows: [
            { label: '1 punto', value: 'Nivel 0 · Inapreciable', riskNote: 'No es necesaria actuación' },
            { label: '2 a 3 puntos', value: 'Nivel 1 · Bajo', riskNote: 'Puede ser necesaria actuación' },
            { label: '4 a 7 puntos', value: 'Nivel 2 · Medio', riskNote: 'Necesaria actuación e investigación' },
            { label: '8 a 10 puntos', value: 'Nivel 3 · Alto', riskNote: 'Actuación pronta necesaria' },
            { label: '11 a 15 puntos', value: 'Nivel 4 · Muy Alto', riskNote: 'Actuación inmediata obligatoria' },
          ],
        },
        photoAsset: {
          src: 'diagram:u05_reba_monigotes',
          alt: 'Láminas posturales 3D REBA del libro de cátedra para tronco, cuello, piernas, rodillas y calidad de agarre',
          caption: 'REBA evalúa el cuerpo entero dinámico, penalizando el apoyo en una sola pierna, rodillas > 60° y agarres deficientes.',
        },
        narrationScript:
          'Cuando el trabajador está de pie, flexiona las rodillas, se inclina con todo el cuerpo o manipula bultos con mal agarre, RULA queda corto porque no penaliza suficiente las piernas ni el acoplamiento de las manos. Para eso usamos REBA, creado por Hignett y McAtamney en el año dos mil. Fijate en la inversión clave: en REBA el Grupo A evalúa tronco, cuello y piernas, mientras que el Grupo B evalúa brazo, antebrazo, muñeca y calidad de agarre. Las piernas y los codos siguen midiendo la flexión desde la prolongación del muslo y del brazo.',
      },
      {
        id: 'u05_s2',
        stepTag: '2. Caso Resuelto Libro',
        title: 'Caso resuelto del libro: Transferencia Pallet bajo → Cinta (REBA 11)',
        subtitle: 'Lectura combinada de postura crítica en Katy 3D y celdas activas de puntuación REBA',
        argentinaNormNote:
          'En Nivel 4 (≥ 11 puntos), la Planilla 4 de SRT 886/15 exige cronograma inmediato de medidas de ingeniería.',
        keyPoints: [
          {
            heading: 'Lectura del caso de planta',
            detail:
              'Operario toma bulto de 12 kg sin asas desde pallet a ras de piso: Tronco +48° (+3), Cuello +1, Piernas 45° por prolongación (+1 base +1 rodilla = 2), Carga 12 kg (+2).',
          },
          {
            heading: 'Por qué llega a Riesgo Muy Alto (11 puntos)',
            detail:
              'La combinación de flexión de tronco severa (+3), carga > 10 kg (+2), brazos elevados a 65° (+3) y agarre malo sin manijas (+2) empuja la Tabla C a Nivel 4.',
          },
        ],
        workedExample: {
          title: 'Planilla Paso a Paso · Trasvase Pallet Bajo → Cinta Transportadora',
          scenario: 'Operario toma cajas de 12 kg sin asas desde el nivel inferior de un pallet con cambios rápidos posturales.',
          steps: [
            {
              stepTitle: 'Grupo A · Tronco, Cuello, Piernas y Carga',
              calculation: 'Tronco 48° (+3) · Cuello 12° (+1) · Piernas 45° prolong. (1+1=2) → Tabla A = 5 + Carga 12 kg (+2) = Puntuación A = 7',
              cells: [
                { label: 'Tronco 20°–60°', score: '+3', active: true },
                { label: 'Rodilla 30°–60°', score: '1 + 1', active: true },
                { label: 'Carga > 10 kg', score: '+2', active: true },
                { label: 'Total Grupo A', score: '7', active: true },
              ],
            },
            {
              stepTitle: 'Grupo B · Miembro Superior y Agarre',
              calculation: 'Brazo 65° (+3) · Antebrazo 40° prolong. (+2) · Muñeca 16° (+2) → Tabla B = 5 + Agarre malo (+2) = Puntuación B = 7',
              cells: [
                { label: 'Brazo 45°–90°', score: '+3', active: true },
                { label: 'Antebrazo < 60°', score: '+2', active: true },
                { label: 'Agarre malo', score: '+2', active: true },
                { label: 'Total Grupo B', score: '7', active: true },
              ],
            },
          ],
          conclusion: 'Cruce Tabla C (A=7, B=7) = 10 + Actividad cambio rápido (+1) → Puntuación Final REBA = 11 (Nivel 4 · Muy Alto).',
          redesignImpact: 'Colocar el pallet sobre elevador de tijera autonivelante elimina la flexión de tronco (+1) y de piernas (+1) → REBA Final baja de 11 a 4.',
        },
        avatarDefaultView: 'left',
        showProlongationHighlight: true,
        avatar3DPresets: [
          {
            id: 'reba_pallet_critico',
            label: 'Pallet al ras del piso (REBA 11)',
            caption: 'Tronco 48°, brazos 65°, antebrazo 40° y rodillas 45° (ambos pies apoyados): Nivel 4 Muy Alto.',
            cameraView: 'left',
            sceneProp: 'box_far',
            boxDistM: 0.48,
            highlightKeys: ['trunk', 'armL', 'forearmL', 'kneeL'],
            squatKneeDeg: 45,
            paramsPatch: { neckFlexDeg: 14, trunkFlexDeg: 48, shoulderLFlexDeg: 65, elbowLFlexDeg: 40 },
          },
          {
            id: 'reba_elevador_ok',
            label: 'Con elevador tijera (REBA 4)',
            caption: 'El nivel de toma sube a la cintura: tronco 8°, piernas 10°, antebrazo óptimo 78°.',
            cameraView: 'left',
            sceneProp: 'box_close',
            boxDistM: 0.25,
            highlightKeys: ['trunk', 'armL', 'forearmL', 'kneeL'],
            squatKneeDeg: 10,
            paramsPatch: { neckFlexDeg: 8, trunkFlexDeg: 8, shoulderLFlexDeg: 18, elbowLFlexDeg: 78 },
          },
        ],
        narrationScript:
          'Analicemos el caso resuelto de REBA del libro. El trabajador levanta cajas de doce kilos desde la fila inferior de un pallet sin manijas. Su tronco se inclina cuarenta y ocho grados, las rodillas flexionan cuarenta y cinco grados desde la prolongación del muslo, los brazos suben a sesenta y cinco grados y el antebrazo marca cuarenta grados. El resultado en Tabla C más actividad es once puntos: Nivel Cuatro, intervención inmediata. Al instalar una plataforma elevadora de tijera, observá en Katy 3D cómo la espalda queda recta y el REBA cae de once a cuatro.',
      },
      {
        id: 'u05_s3',
        stepTag: '3. Práctica REBA',
        title: 'Evaluador práctico REBA y análisis de sensibilidad postural',
        subtitle: 'Probá cuánto baja el nivel de riesgo cuando mejorás el agarre y corregís las rodillas',
        argentinaNormNote:
          'Al comparar varios puestos en una auditoría (por ej., montador vs. operador de hidrogrúa del Cap. 11 del libro), REBA ordena qué puesto se interviene primero.',
        keyPoints: [
          {
            heading: 'Simulá en el evaluador inferior',
            detail:
              'Comprobá cómo el solo hecho de incorporar manijas troqueladas (agarre bueno = 0) y elevar el plano de trabajo reduce la categoría de riesgo.',
          },
        ],
        interactiveLab: 'reba_stepper',
        narrationScript:
          'Usá el evaluador interactivo REBA para probar diferentes combinaciones de tronco, piernas por prolongación y calidad de agarre. Notá cómo en un puesto crítico varias correcciones simples suman una caída abrupta del riesgo final.',
      },
      {
        id: 'u05_s4',
        stepTag: '4. Caso Sacos de Harina',
        title: 'Taller resuelto: Despaletizado de sacos de harina de 20 kg (REBA = 13)',
        subtitle: 'Impacto combinado de agarre malo (+2), shock brusco (+1) y torsión de tronco con flexión profunda',
        argentinaNormNote:
          'El levantamiento de bolsas blandas sin manijas obliga a combinar REBA (para postura extrema y agarre) con NIOSH / Res. 295/03 (para límite de peso).',
        keyPoints: [
          {
            heading: 'Anatomía de un puntaje extremo (13 de 15)',
            detail:
              'Flexión de tronco 65° (+4) con torsión (+1) = 5; rodillas 45° (+1) en base inestable (+1+1) = 3; carga 20 kg (+2) aplicada de golpe (+1) = 3 → Grupo A = 11.',
          },
          {
            heading: 'Por qué falla la bolsa sin manijas en Grupo B',
            detail:
              'Un saco de tela liso obliga a apretar la tela con las puntas de los dedos (+2 Agarre malo), llevando el Grupo B a 7 puntos y el cruce en Tabla C a 13 (Nivel 4).',
          },
        ],
        workedExample: {
          title: 'Caso Industrial · Despaletizador de Sacos de Harina (20 kg)',
          scenario: 'Operario toma bolsas de 20 kg desde base de pallet al ras del suelo y las lanza sobre cinta con postura estática sostenida en espera.',
          steps: [
            {
              stepTitle: 'Grupo A + Carga y Shock',
              calculation: 'Tronco 65°+giro (5) · Cuello 25° (2) · Piernas 45°+inestable (3) → Tabla A = 8 + Carga 20kg (2) + Brusco (1) = 11',
              cells: [
                { label: 'Tronco + Giro', score: '5 pts', active: true },
                { label: 'Piernas inest.', score: '3 pts', active: true },
                { label: 'Carga + Brusco', score: '+3 pts', active: true },
                { label: 'Total Grupo A', score: '11', active: true },
              ],
            },
            {
              stepTitle: 'Grupo B + Agarre + Final',
              calculation: 'Brazo 60°+abduc. (4) · Antebrazo 110° (2) · Muñeca 25° (2) → Tabla B = 5 + Agarre malo (2) = 7 → Tabla C (11,7)=12 + Estática (1) = 13',
              cells: [
                { label: 'Grupo B total', score: '7 pts', active: true },
                { label: 'Tabla C + Activ.', score: '12 + 1', active: true },
                { label: 'REBA Final', score: '13 / 15 (Nivel 4)', active: true },
              ],
            },
          ],
          conclusion: 'REBA = 13 (Nivel 4 · Muy Alto): Exposición lesiva severa con altísimo riesgo de hernia discal aguda.',
          redesignImpact: 'Mesa pantográfica neumática + manipulador por vacío (ventosa) → Carga manual pasa a 0 kg, tronco recto y REBA cae a 2.',
        },
        narrationScript:
          'Analicemos este caso industrial de depósito con sacos de harina de veinte kilos. Al tomar la bolsa desde el ras del suelo, el trabajador combina sesenta y cinco grados de inclinación con giro de columna, pies inestables sobre la madera del pallet, tirón brusco para vencer la inercia y agarre malo porque el saco no tiene asas. Esa suma dispara el Grupo A a once y el Grupo B a siete, arrojando un REBA final de trece sobre quince. Con una mesa pantográfica y un manipulador por vacío, el puntaje desciende a dos.',
      },
      {
        id: 'u05_s5',
        stepTag: '5. Salud y Logística',
        title: 'REBA en movilización de pacientes, estabilidad unipodal y verificación',
        subtitle: 'Criterios originales de Hignett & McAtamney para enfermería, logística y mantenimiento en altura',
        argentinaNormNote:
          'REBA nació originalmente en el ámbito hospitalario para evaluar enfermeras movilizando pacientes, por eso castiga con severidad el agarre impredecible y el apoyo sobre un pie.',
        keyPoints: [
          {
            heading: 'Apoyo unipodal o inestable (+2 base piernas)',
            detail:
              'Si el trabajador apoya el peso en una sola pierna, pisa un borde irregular o trabaja arrodillado/en cuclillas inestables, la base de piernas arranca en 2 puntos antes de sumar flexión de rodilla.',
          },
          {
            heading: 'Acoplamiento Inaceptable (+3)',
            detail:
              'Cuando el objeto es resbaladizo, caliente, voluminoso o se trata de una persona que puede moverse bruscamente, el agarre puntúa +3 y la fuerza brusca suma otro +1.',
          },
        ],
        interspersedQuestion: {
          id: 'iq_u05_s5',
          question:
            'Un enfermero transfiere a un paciente sin grúa mecánica, apoyando su peso sobre un solo pie inclinado (+2 base piernas) con rodilla flexionada a 50° (+1) y agarre inaceptable (+3). ¿Por qué REBA resulta muy superior a RULA en este escenario?',
          options: [
            'Porque RULA mide estrés térmico.',
            'Porque REBA incorpora la estabilidad de piernas en carga, la flexión de rodillas, el agarre asimétrico/inaceptable y las fuerzas bruscas en un solo método.',
            'Porque RULA solo evalúa oficinas.',
            'Porque REBA no requiere observar la postura del tronco.',
          ],
          correctIndex: 1,
          explanationEs:
            'Exacto: REBA fue diseñado específicamente para capturar inestabilidad de miembros inferiores, cambios posturales rápidos y agarres complejos en cuerpo completo.',
        },
        photoAsset: {
          src: '/assets/aistudio/fig-4-15b.png_2f790848.jpg',
          alt: 'Rangos angulares de flexión de tronco en REBA (20-60° y >60°)',
          caption: 'Referencia visual de flexión de tronco (> 60° = 4 puntos, +1 si hay torsión o inclinación lateral).',
        },
        narrationScript:
          'Conviene recordar por qué nació el método REBA: sus autoras lo desarrollaron originalmente para evaluar a personal de enfermería movilizando pacientes, donde el peso es inestable, los pies pierden equilibrio y el agarre no tiene manijas cómodas. Siempre que tengas apoyo sobre un solo pie, rodillas muy flexionadas o bultos resbaladizos, REBA es tu herramienta principal. Completá la pregunta de comprobación antes de pasar al examen.',
      },
    ],
    quiz: [
      {
        id: 'q_u05_1',
        question: 'En comparación con RULA, ¿qué diferencia estructural presenta el método REBA en la composición de sus grupos?',
        options: [
          'REBA evalúa únicamente los dedos de la mano.',
          'REBA coloca Tronco, Cuello y Piernas en el Grupo A, y Miembro Superior más calidad de Agarre en el Grupo B.',
          'REBA elimina las tablas de cruce y usa solo promedio simple.',
          'REBA solo sirve para personas sentadas en escritorio.',
        ],
        correctIndex: 1,
        explanationEs:
          'REBA invierte los grupos frente a RULA para dar protagonismo al cuerpo completo, las piernas y el tipo de acoplamiento de la mano con la carga.',
      },
      {
        id: 'q_u05_2',
        question: '¿Cómo se puntúan las piernas en REBA cuando el trabajador tiene apoyo bipodal equilibrado y una flexión de rodilla de 45° medida desde la prolongación del muslo?',
        options: [
          '1 punto base, sin recargo por flexión.',
          '1 punto base por apoyo estable + 1 punto adicional por flexión entre 30° y 60° (Total 2 puntos).',
          '4 puntos automáticos.',
          '0 puntos.',
        ],
        correctIndex: 1,
        explanationEs:
          'Base bipodal = 1; al encontrarse la flexión de rodilla en el tramo 30°–60° desde la prolongación del muslo, REBA suma +1 adicional.',
      },
      {
        id: 'q_u05_3',
        question: 'En el método REBA, ¿qué puntuación final indica Riesgo Muy Alto (Nivel 4) que exige actuación inmediata?',
        options: ['4 a 7 puntos', '8 a 10 puntos', '11 a 15 puntos', '2 puntos'],
        correctIndex: 2,
        explanationEs:
          'A partir de 11 puntos (escala 1–15), REBA clasifica la tarea en Nivel 4 Muy Alto con necesidad de intervención inmediata.',
      },
      {
        id: 'q_u05_4',
        question: '¿Qué parámetro exclusivo evalúa REBA en el Grupo B cuando se manipula un objeto?',
        options: [
          'El nivel metabólico en kcal/h.',
          'La calidad del agarre / acoplamiento mano-objeto (0 Bueno, +1 Regular, +2 Malo, +3 Inaceptable).',
          'La temperatura del globo negro.',
          'El ancho del asiento de la silla.',
        ],
        correctIndex: 1,
        explanationEs:
          'REBA incorpora una tabla específica para la calidad del agarre de la carga u herramienta (+0 a +3).',
      },
      {
        id: 'q_u05_5',
        question: 'Si una operaria manipula cajas sin manijas haciendo fuerza con las puntas de los dedos (+2 agarre), ¿por qué el agregado de asas troqueladas reduce su REBA?',
        options: [
          'Porque aumenta el peso de la caja.',
          'Porque lleva el factor Agarre de +2 a 0 (Bueno), disminuyendo la puntuación del Grupo B y el valor final en Tabla C.',
          'Porque anula el cálculo de las piernas.',
          'Porque reemplaza la Planilla 1 de SRT 886/15.',
        ],
        correctIndex: 1,
        explanationEs:
          'Mejorar el acoplamiento mediante asas ergonómicas permite tomar con toda la palma en posición neutra y elimina la penalización de agarre.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 6: LEVANTAMIENTO MANUAL DE CARGAS: NIOSH Y RES. MTESS 295/03
  // =========================================================================
  {
    id: 'u06_levantamiento_niosh',
    number: 6,
    shortTitle: 'NIOSH y Res. 295/03',
    title: 'Levantamiento Manual de Cargas: Ecuación NIOSH y Res. 295/03',
    subtitle: 'Cuándo usar la tabla del Anexo A argentino y cómo calcular el LPR y el Índice de Levantamiento.',
    durationLabel: '35 min',
    normativeTag: 'Ecuación NIOSH (1991) · Res. MTESS 295/03 Anexo I · Res. SRT 886/15',
    slides: [
      {
        id: 'u06_s1',
        stepTag: '1. Tabla Res. 295/03 y Tiempo',
        title: 'La Tabla de Levantamiento de la Res. MTESS 295/03 y el Tiempo de Exposición',
        subtitle: 'La norma argentina manda por duración acumulada diaria (< 2 h vs. 2 a 8 h) y frecuencia de ciclos',
        argentinaNormNote:
          'Res. MTESS 295/03 Anexo I: Tabla de Levantamiento Manual de Cargas simple por zonas de alcance y tiempo de exposición.',
        keyPoints: [
          {
            heading: 'La duración acumulada diaria divide la legalidad del puesto',
            detail:
              'La Res. MTESS 295/03 clasifica las tareas en dos regímenes estrictos: Menos de 2 horas al día (< 2 h/día) y de 2 a 8 horas al día (jornada completa). Una carga que es tolerable durante 1 hora pasa a estar prohibida si la tarea se prolonga más de 2 horas debido a la fatiga biológica de los tejidos.',
          },
          {
            heading: 'Zonas de alcance horizontal y alturas verticales',
            detail:
              'La tabla cruza la altura del agarre (sobre hombros > 140 cm, nudillos a hombros 75-140 cm, o bajo nudillos < 75 cm) con la distancia horizontal: Cerca (< 30 cm), Intermedia (30 a 60 cm) y Lejos (60 a 80 cm).',
          },
          {
            heading: 'La condición legal de PROHIBICIÓN ("NO SE PERMITE")',
            detail:
              'Para tareas de más de 2 horas diarias, cuando las manos están lejos (> 60 cm) por debajo de las rodillas o sobre el hombro, el límite fijado por la norma argentina es CERO (0 kg): no se permite levantar bajo ninguna circunstancia.',
          },
        ],
        formulaOrTable: {
          title: 'Extracto de Criterios de la Tabla Res. MTESS 295/03 Anexo I',
          formula: 'Límite admisible = f(Duración diaria, Frecuencia por hora, Altura V, Alcance H)',
          rows: [
            { label: 'Cerca (< 30 cm) · Altura Nudillos · < 2 h/día · ≤ 12 lev/h', value: 'Hasta 23 kg', riskNote: 'Condición óptima de referencia' },
            { label: 'Cerca (< 30 cm) · Altura Nudillos · 2 a 8 h/día · ≤ 12 lev/h', value: 'Hasta 14 kg', riskNote: 'Caída de 9 kg por jornada completa' },
            { label: 'Lejos (> 60 cm) · Altura Suelo · 2 a 8 h/día · > 12 lev/h', value: 'NO SE PERMITE (0 kg)', riskNote: 'Prohibición estricta por norma argentina' },
          ],
        },
        photoAsset: {
          src: levantamientoImg,
          alt: 'Operario industrial midiendo distancia horizontal H y altura vertical V en planta',
          caption: 'La Res. MTESS 295/03 exige medir la distancia H desde los tobillos y la altura V para clasificar el levantamiento.',
          annotationKind: 'levantamiento_zonas',
        },
        axiomCallout:
          'Principio legal obligatorio: En la Res. MTESS 295/03 el factor determinante es el TIEMPO DE EXPOSICIÓN DIARIA. Un peso permitido para menos de 2 horas diarias se vuelve ilegal e inadmisible si el operario lo manipula durante la jornada completa.',
        narrationScript:
          'Comenzamos el estudio profundo del levantamiento manual de cargas. En Argentina, el marco regulatorio central es el Anexo uno de la Resolución 295 del Ministerio de Trabajo. Esta norma establece una tabla con una regla clave que muchos profesionales pasan por alto: la limitación por tiempo de exposición diaria. La tabla divide las tareas en menos de dos horas por día y entre dos y ocho horas diarias. Una carga que el trabajador puede levantar de forma segura durante una hora pasa a estar prohibida si la tarea supera las dos horas. Además, cuando las manos trabajan lejos del cuerpo a más de sesenta centímetros en jornada completa, la norma estipula expresamente que no se permite levantar ningún peso.',
      },
      {
        id: 'u06_s2',
        stepTag: '2. El Caso de los 5 kg',
        title: 'Por qué 5 kg mal levantados pueden causar una hernia discal en un solo segundo',
        subtitle: 'Desmontando el mito de que los pesos bajos no lesionan: la palanca lumbar no perdona',
        argentinaNormNote:
          'Criterio biomecánico NIOSH: el límite de compresión discal sobre L5–S1 es de 3.400 Newtons. Superado este umbral, el riesgo de fisura discal es inmediato.',
        keyPoints: [
          {
            heading: 'El peso del propio torso es la carga dominante',
            detail:
              'El tronco superior de un adulto pesa aproximadamente 45 kg. Al inclinarse 60° hacia adelante, esa masa se proyecta a 35 cm del eje lumbosacro, generando por sí sola 15,75 kg·m de momento flexor sobre la espalda baja.',
          },
          {
            heading: '5 kg a 75 cm de distancia horizontal multiplican el daño',
            detail:
              'Al estirar los brazos a 75 cm para recoger una caja de 5 kg, se suman 3,75 kg·m adicionales. El momento total de 19,5 kg·m obliga a los músculos de la columna a traccionar con casi 400 kgf de fuerza para no caerse.',
          },
          {
            heading: 'Compresión neta superior a 3.800 Newtons en un único levantamiento',
            detail:
              'La compresión discal sobre L5–S1 supera con creces el límite fisiológico de 3.400 N. Si además el operario gira el tronco 30° con la carga en las manos, las fibras del disco se rompen en una fracción de segundo, provocando una hernia discal o lumbago agudo con solo 5 kg.',
          },
        ],
        interspersedQuestion: {
          id: 'iq_u06_1',
          question:
            'Pregunta de Criterio Docente: En un depósito, un trabajador levanta una caja de apenas 5 kg ubicada en el fondo de una estantería (a 75 cm de sus pies) flexionando la espalda 60° y girando el tronco. ¿Por qué existe un riesgo real de hernia discal inmediata?',
          options: [
            'Porque el peso del propio torso proyectado hacia adelante más los 5 kg con palanca de 75 cm generan más de 3.800 N de compresión en L5–S1 en un solo intento.',
            'Porque la caja de 5 kg es demasiado pesada para los brazos del trabajador.',
            'Porque la ley argentina prohíbe todo levantamiento que no sea de 25 kg exactos.',
            'No existe ningún riesgo de lesión porque 5 kg es un peso insignificante para la columna humana.',
          ],
          correctIndex: 0,
          explanationEs:
            '¡Exacto! Es un concepto técnico fundamental: la distancia horizontal y la flexión del propio tronco multiplican la fuerza interna. Un solo levantamiento de 5 kg en una postura desfavorable puede generar más de 3.800 N de compresión discal y provocar una hernia aguda en un instante.',
        },
        photoAsset: {
          src: 'diagram:u06_tabla_295_levantamiento',
          alt: 'Tabla oficial de Levantamiento Manual de Cargas Res. MTESS 295/03 Anexo I',
          caption: 'Tabla de Límites Umbral de la Res. 295/03: observá cómo cambian los topes entre < 2 h y 2–8 h diarias y las celdas "NO SE PERMITE".',
        },
        narrationScript:
          'Existe una creencia muy peligrosa en las empresas: pensar que una caja de cinco kilos nunca puede lastimar. La biomecánica demuestra todo lo contrario. Cuando un operario se inclina hacia adelante para levantar apenas cinco kilos con los brazos estirados a setenta y cinco centímetros, el peso de su propio tronco más la carga generan un momento flexor que obliga a los músculos lumbares a ejercer casi cuatrocientos kilos de tracción. La compresión sobre el disco L cinco S uno supera los tres mil ochocientos Newtons, rebasando el límite de daño de tres mil cuatrocientos Newtons. Si a esto le sumamos un giro de cintura, el disco puede romperse en un solo levantamiento. Nunca subestimes una carga liviana si se manipula lejos del cuerpo.',
      },
      {
        id: 'u06_s3',
        stepTag: '3. Ecuación NIOSH',
        title: 'La Ecuación NIOSH Revisada: Constante de 23 kg y 6 Multiplicadores',
        subtitle: 'Cómo calcular el Límite de Peso Recomendado (LPR) y el Índice de Levantamiento (IL)',
        argentinaNormNote:
          'Waters, Putz-Anderson & Garg (1991) · Adoptada oficialmente por la Res. MTESS 295/03 Anexo I.',
        keyPoints: [
          {
            heading: 'La Constante de Carga legal (LC = 23 kg)',
            detail:
              'En condiciones ideales (caja pegada al cuerpo a H ≤ 25 cm, a la altura de los nudillos V = 75 cm, recorrido vertical corto D ≤ 25 cm y sin giro A = 0°), el peso máximo seguro es de 23 kg.',
          },
          {
            heading: 'Los seis factores multiplicadores (entre 0 y 1)',
            detail:
              'LPR = 23 × HM × VM × DM × AM × FM × CM. Cada multiplicador cuantifica la penalización por alejarse del estado óptimo: HM (distancia horizontal), VM (altura vertical), DM (recorrido), AM (asimetría o giro), FM (frecuencia) y CM (calidad de agarre).',
          },
          {
            heading: 'El Índice de Levantamiento: IL = Peso Real / LPR',
            detail:
              'Si IL ≤ 1,0 la tarea es segura para el 90% de los trabajadores sanos. Si 1,0 < IL ≤ 3,0 existe riesgo moderado. Si IL > 3,0 el puesto es de alto riesgo crítico inaceptable y exige intervención de ingeniería urgente.',
          },
        ],
        formulaOrTable: {
          title: 'Fórmulas Matemáticas de los Multiplicadores NIOSH',
          formula: 'LPR = 23 × (25/H) × (1 − 0,003|V−75|) × (0,82 + 4,5/D) × (1 − 0,0032·A) × FM × CM',
          rows: [
            { label: 'HM (Distancia Horizontal)', value: 'HM = 25 / H', riskNote: 'A H=50 cm se pierde el 50% de la capacidad' },
            { label: 'VM (Altura Vertical)', value: 'VM = 1 − 0,003 · |V − 75|', riskNote: 'Penaliza levantar desde el suelo o sobre hombros' },
            { label: 'AM (Giro o Asimetría)', value: 'AM = 1 − 0,0032 · A', riskNote: 'Cada 10° de torsión restan un 3,2% de peso seguro' },
            { label: 'FM (Frecuencia de ciclos)', value: 'Tabulado según lev/min y duración', riskNote: 'Afecta por acumulación de fatiga' },
          ],
        },
        photoAsset: {
          src: 'diagram:u06_caso_5kg_niosh',
          alt: 'Demostración biomecánica de por qué 5 kg a 75 cm superan los 3.400 N y variables NIOSH',
          caption: 'Una caja de solo 5 kg levantada lejos del cuerpo (H = 75 cm) produce más de 3.800 N de compresión en L5–S1.',
        },
        narrationScript:
          'Cuando la tarea en planta es continua o tiene variables complejas, aplicamos la ecuación de levantamiento de cargas. La fórmula parte de una constante de veintitrés kilos y la multiplica por seis factores entre cero y uno: distancia horizontal H, altura vertical V, recorrido D, ángulo de giro A, frecuencia de ciclos por minuto y calidad del agarre. Al multiplicar los seis factores obtenemos el Límite de Peso Recomendado. Luego dividimos el peso real que levanta el trabajador por este límite para calcular el Índice de Levantamiento. Si el índice supera uno, hay riesgo; si supera tres, el puesto es crítico e inaceptable.',
      },
      {
        id: 'u06_s4',
        stepTag: '4. Caso Resuelto Libro',
        title: 'Caso resuelto del libro: LPR = 4,03 kg e Índice IL = 4,47',
        subtitle: 'Cómo detectar con exactitud porcentual qué factor está destruyendo la capacidad del trabajador',
        argentinaNormNote:
          'En la evaluación pericial se calcula el LPR tanto en el ORIGEN como en el DESTINO, y se adopta el valor más desfavorable.',
        keyPoints: [
          {
            heading: 'La anatomía del diagnóstico NIOSH',
            detail:
              'Una caja de 18 kg parece "liviana" frente al máximo legal de 25 kg, pero tomada lejos (H = 45 cm → HM = 0,56), baja (V = 20 cm), con recorrido largo (D = 75 cm), giro 30° y frecuencia de 3 lev/min por 2 h, derrumba el LPR a apenas 4,03 kg.',
          },
          {
            heading: 'Leer la pérdida porcentual para guiar el rediseño',
            detail:
              'HM = 0,56 quita un 44 % de capacidad y FM = 0,65 quita otro 35 %. Esto le indica al profesional exactamente qué debe rediseñar primero: acercar la carga a los pies y reducir la cadencia.',
          },
        ],
        workedExample: {
          title: 'Caso Completo del Libro · Depósito de Cajas de 18 kg',
          scenario: 'Levantamiento desde tarima baja (V = 20 cm) hacia estante (D = 75 cm), con H = 45 cm, giro A = 30°, 3 levantes/min por 2 h (FM = 0,65) y agarre malo (CM = 0,90).',
          steps: [
            {
              stepTitle: '1. Multiplicadores Geométricos y Frecuencia',
              calculation: 'HM = 25/45 = 0,56 (−44 %) · VM = 1 − 0,003·|20−75| = 0,835 · DM = 0,82 + 4,5/75 = 0,88 · AM = 1 − 0,0032·30 = 0,904',
              cells: [
                { label: 'HM (H=45 cm)', score: '0,56', active: true },
                { label: 'VM (V=20 cm)', score: '0,84', active: true },
                { label: 'FM (3/min)', score: '0,65', active: true },
                { label: 'CM (Malo)', score: '0,90', active: true },
              ],
            },
            {
              stepTitle: '2. Cálculo de LPR y Nivel de Riesgo (IL)',
              calculation: 'LPR = 23 × 0,56 × 0,835 × 0,88 × 0,904 × 0,65 × 0,90 = 4,03 kg  →  IL = 18 kg / 4,03 kg = 4,47',
              cells: [
                { label: 'LPR Resultante', score: '4,03 kg', active: true },
                { label: 'Peso Real', score: '18,0 kg', active: true },
                { label: 'Índice IL', score: '4,47', active: true },
                { label: 'Criterio', score: 'Crítico (> 3)', active: true },
              ],
            },
          ],
          conclusion: 'IL = 4,47 (> 3,0): tarea inaceptable por sobrecarga biomecánica severa aunque la caja pese menos de 25 kg.',
          redesignImpact: 'Acercar caja a H=25 cm (HM=1,0), elevar origen a V=70 cm, eliminar giro a 0° y usar mesa elevadora → LPR sube a 16,4 kg y el peso fraccionado a 12 kg logra IL = 0,73.',
        },
        avatarDefaultView: 'left',
        showProlongationHighlight: false,
        avatar3DPresets: [
          {
            id: 'n_origen_critico',
            label: 'Origen crítico (H=45 cm, V baja)',
            caption: 'Postura con caja alejada y baja: el brazo de palanca destruye el 44 % del peso límite recomendado.',
            cameraView: 'left',
            sceneProp: 'box_far',
            boxDistM: 0.45,
            highlightKeys: ['trunk', 'forearmL', 'kneeL'],
            squatKneeDeg: 38,
            paramsPatch: { neckFlexDeg: 14, trunkFlexDeg: 34 },
          },
          {
            id: 'n_redisenado',
            label: 'Rediseño en cintura (H=25 cm, V=75 cm)',
            caption: 'Tarima elevada con acceso frontal libre: tronco recto y caja pegada al cuerpo con HM=1,0.',
            cameraView: 'left',
            sceneProp: 'box_close',
            boxDistM: 0.25,
            highlightKeys: ['trunk', 'forearmL'],
            squatKneeDeg: 8,
            paramsPatch: { neckFlexDeg: 8, trunkFlexDeg: 6 },
          },
        ],
        narrationScript:
          'Analicemos este caso real del libro. Una caja de dieciocho kilos está por debajo del tope legal de veinticinco kilos, pero al levantarla a cuarenta y cinco centímetros de distancia horizontal, cerca del piso, con giro de treinta grados y alta frecuencia, los multiplicadores reducen el peso seguro a apenas cuatro kilos. Como el operario levanta dieciocho kilos, el Índice de Levantamiento llega a cuatro coma cuarenta y siete, un riesgo crítico inaceptable. Al analizar los números sabemos de inmediato qué modificar: acercar la distancia horizontal y elevar la altura de origen devuelve el puesto a la zona segura.',
      },
      {
        id: 'u06_s5',
        stepTag: '5. Calculadora NIOSH',
        title: 'Taller de Simulación en Vivo: Variación Dinámica de Parámetros',
        subtitle: 'Comprobá en tiempo real cómo cambia el LPR y el IL al variar H, V, D y asimetría',
        argentinaNormNote:
          'Al completar la Planilla 3 de la Res. SRT 886/15, se debe adjuntar la memoria de cálculo con cada multiplicador justificado.',
        keyPoints: [
          {
            heading: 'Laboratorio de cálculo interactivo',
            detail:
              'Modificá la distancia horizontal H desde 25 cm hasta 65 cm para verificar cómo se derrumba el HM y cómo sube el riesgo IL.',
          },
          {
            heading: 'Sensibilidad a la altura vertical V',
            detail:
              'Ajustá la altura de agarre V entre 0 cm y 150 cm para comprobar la campana de tolerancia óptima en la zona de nudillos (75 cm).',
          },
        ],
        interactiveLab: 'niosh_calc',
        narrationScript:
          'Practiquemos ahora con la calculadora de levantamiento. Modificá la distancia H, la altura de agarre V, el recorrido vertical y el ángulo de giro para ver en tiempo real cómo cada variable modifica el Límite de Peso Recomendado y cómo lograr que el Índice de Levantamiento se mantenga siempre igual o menor a uno.',
      },
      {
        id: 'u06_s6',
        stepTag: '6. Rediseño Preventivo',
        title: 'Medidas de Rediseño de Ingeniería en la Fuente (Planilla 4 SRT 886/15)',
        subtitle: 'Cómo pasar de un puesto de alto riesgo a un puesto ergonómicamente seguro y sustentable',
        argentinaNormNote:
          'La Res. SRT 886/15 exige que las medidas de ingeniería tengan prioridad absoluta sobre la capacitación o los descansos.',
        keyPoints: [
          {
            heading: 'Eliminar el levantamiento a nivel del piso',
            detail:
              'Instalación de mesas pantográficas hidráulicas autorregulables que mantienen la parte superior del pallet a 75 cm de altura constante.',
          },
          {
            heading: 'Eliminar el alcance lejano (H > 30 cm)',
            detail:
              'Retiro de obstáculos en la base de las mesas para que el operario pueda acercar los pies a la vertical de la carga sin arquear el torso.',
          },
          {
            heading: 'Eliminar giros de cintura mediante platos giratorios',
            detail:
              'Incorporar bases giratorias en los puestos de paletizado para que la estiba se realice siempre de frente al trabajador (A = 0°).',
          },
        ],
        redesignComparison: {
          title: 'Impacto Cuantitativo del Rediseño Ergonómico (Antes vs. Después)',
          beforeLabel: 'Puesto Original en Piso',
          afterLabel: 'Puesto con Mesa Pantográfica',
          metrics: [
            { factor: 'Distancia Horizontal H', beforeVal: '45 cm (HM=0,56)', afterVal: '25 cm (HM=1,00)', improvement: '+78 % de capacidad' },
            { factor: 'Altura Vertical V', beforeVal: '20 cm (VM=0,84)', afterVal: '75 cm (VM=1,00)', improvement: '+19 % de capacidad' },
            { factor: 'Ángulo de Asimetría A', beforeVal: '30° (AM=0,90)', afterVal: '0° (AM=1,00)', improvement: 'Elimina torsión discal' },
            { factor: 'Índice de Levantamiento IL', beforeVal: '4,47 (Riesgo Crítico)', afterVal: '0,73 (Puesto Seguro)', improvement: 'Reducción del 84 %' },
          ],
        },
        narrationScript:
          'Para cerrar la unidad, vemos el impacto concreto del rediseño en la Planilla cuatro de la Resolución 886. Al instalar una mesa pantográfica hidráulica que mantiene la carga a la altura de los nudillos y acerca el bulto a veinticinco centímetros del cuerpo sin giros, el Límite de Peso Recomendado se cuadruplica y el Índice de Levantamiento baja de cuatro coma cuarenta y siete a cero coma setenta y tres, transformando un puesto peligroso en un puesto totalmente seguro y productivo.',
      },
    ],
    quiz: [
      {
        id: 'q_u06_1',
        question: 'En la Ecuación NIOSH Revisada, ¿cuál es el valor de la Constante de Carga (LC) bajo condiciones ideales de levantamiento?',
        options: ['15 kg', '23 kg', '32 kg', '25 kg'],
        correctIndex: 1,
        explanationEs:
          'La constante de carga (LC) de NIOSH es 23 kg, valor que luego se reduce mediante los seis multiplicadores de tarea.',
      },
      {
        id: 'q_u06_2',
        question: 'Si una evaluación NIOSH da LPR = 6,0 kg para cajas que realmente pesan 15 kg, ¿cuánto vale el Índice de Levantamiento (IL) y cómo se interpreta?',
        options: [
          'IL = 0,40 (Riesgo tolerable)',
          'IL = 2,50 (Zona de riesgo moderado que requiere rediseño del puesto)',
          'IL = 9,00 (Sin riesgo)',
          'IL = 1,00 (Límite exacto)',
        ],
        correctIndex: 1,
        explanationEs:
          'IL = Peso Real / LPR = 15 / 6 = 2,50. Al superar 1,0 (y encontrarse entre 1 y 3), expone a parte de la población trabajadora y exige cambios ergonómicos.',
      },
      {
        id: 'q_u06_3',
        question: '¿Cómo se mide correctamente la distancia horizontal H en el método NIOSH?',
        options: [
          'Desde la pared trasera hasta la espalda del operario.',
          'Desde el punto medio entre ambos tobillos (maléolos internos) hasta la proyección vertical en el suelo del punto medio entre las manos.',
          'Desde la punta de la nariz hasta el hombro.',
          'Sumando el largo de la caja más su altura.',
        ],
        correctIndex: 1,
        explanationEs:
          'H representa el brazo de palanca horizontal real entre el centro de apoyo en pies/columna y la carga agarrada.',
      },
      {
        id: 'q_u06_4',
        question:
          'Desde el punto de vista biomecánico, ¿por qué un levantamiento de apenas 5 kg puede provocar una hernia discal aguda en un único intento?',
        options: [
          'Porque al levantar 5 kg con el tronco flexionado hacia adelante y los brazos estirados a 75 cm con giro, la palanca corporal genera más de 3.800 N de compresión sobre el disco L5–S1 (superando el límite de 3.400 N).',
          'Porque los brazos humanos no están diseñados para tolerar más de 3 kg de peso continuo.',
          'Porque la normativa argentina considera automáticamente accidente grave cualquier levantamiento menor a 10 kg.',
          'Es un mito; una carga de 5 kg nunca puede provocar una lesión discal bajo ninguna circunstancia.',
        ],
        correctIndex: 0,
        explanationEs:
          '¡Correcto! El momento flexor generado por la masa del propio torso más la carga a 75 cm exige una fuerza muscular de tracción de casi 400 kgf, superando ampliamente los 3.400 N de compresión discal y pudiendo fisurar el anillo fibroso en un solo segundo.',
      },
      {
        id: 'q_u06_5',
        question:
          'En la Tabla de Levantamiento Manual de Cargas de la Res. MTESS 295/03 (Anexo I), ¿qué variable determina la caída de los pesos admisibles y qué fija la norma para tareas de más de 2 horas con manos alejadas (> 60 cm)?',
        options: [
          'El tiempo de exposición diaria (< 2 h vs. 2 a 8 h); para tareas de más de 2 h con manos alejadas en alturas críticas la norma estipula expresamente "NO SE PERMITE" (0 kg).',
          'La cantidad de operarios presentes en el turno, duplicando el peso en turnos nocturnos.',
          'La edad del trabajador dividida por la antigüedad en la empresa.',
          'Permite levantar 25 kg en cualquier condición sin importar el tiempo ni la distancia.',
        ],
        correctIndex: 0,
        explanationEs:
          '¡Exacto! La Res. MTESS 295/03 manda por duración diaria acumulada (< 2 h vs 2 a 8 h) y frecuencia. Si el trabajo dura más de 2 horas con manos lejos, la norma prohíbe el levantamiento ("NO SE PERMITE").',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 7: EMPUJE, TRACCIÓN Y TRANSPORTE: SNOOK & CIRIELLO (SRT 3345/15)
  // =========================================================================
  {
    id: 'u07_empuje_arrastre_snook',
    number: 7,
    shortTitle: 'Empuje y Arrastre',
    title: 'Empuje, Tracción y Transporte: Snook & Ciriello (Res. SRT 3345/15)',
    subtitle: 'Medición real con dinamómetro, fuerza inicial vs. sostenida y límite diario de transporte en Argentina.',
    durationLabel: '40 min',
    normativeTag: 'Res. SRT 3345/15 · Tablas Snook & Ciriello (1991) · ISO 11228-2',
    slides: [
      {
        id: 'u07_s1',
        stepTag: '1. Uso del Dinamómetro',
        title: 'Cómo medir fuerzas reales de empuje y tracción con dinamómetro',
        subtitle: 'Nunca calcules empuje multiplicando kilos del carro: la fricción de ruedas y el piso mandan',
        argentinaNormNote:
          'La Res. SRT 3345/15 prohíbe empujar, traccionar o transportar cargas que excedan las tablas psicofísicas de Snook & Ciriello y fija el tope de transporte manual diario.',
        keyPoints: [
          {
            heading: '1. Fuerza Inicial (Pico de Arranque)',
            detail:
              'Es la fuerza máxima medida en modo PEAK en el instante en que el carro rompe la inercia y comienza a rodar. Suele ser el valor más alto y crítico.',
          },
          {
            heading: '2. Fuerza Sostenida (Traslado Continuo)',
            detail:
              'Es la fuerza promedio necesaria para mantener el carro en movimiento constante a velocidad normal a lo largo de la distancia de traslado.',
          },
          {
            heading: 'Técnica correcta en campo (3 mediciones)',
            detail:
              'Colocá el dinamómetro alineado a la altura real de las asas (sin empujar hacia abajo ni levantar), simulando el piso real con baches o pendientes, y repetí 3 lecturas válidas.',
          },
        ],
        photoAsset: {
          src: dinamometroImg,
          alt: 'Dinamómetro digital de empuje y arrastre acoplado a manillar industrial',
          caption: 'Medición directa en Newton (N) o kgf: registrá tanto el pico inicial como el valor sostenido.',
          annotationKind: 'dinamometro_empuje',
        },
        narrationScript:
          'Cuando un trabajador mueve carros o zorras manuales no usamos NIOSH, sino medición directa con dinamómetro y tablas de Snook y Ciriello adoptadas por la Resolución SRT 3345 barra 15. Un carro de cuatrocientos kilos sobre piso liso y ruedas grandes puede requerir menos fuerza que uno de cien kilos con ruedas trabadas por hilos o virutas. Por eso el dinamómetro siempre registra dos magnitudes distintas: la Fuerza Inicial pico para vencer el reposo y la Fuerza Sostenida para mantener el avance.',
      },
      {
        id: 'u07_s2',
        stepTag: '2. Criterio Res. 3345/15',
        title: 'Tablas protectoras de Snook & Ciriello y transporte máximo diario',
        subtitle: 'Criterio del 75 % población femenina (plantas mixtas) y caso real de mantenimiento de ruedas',
        argentinaNormNote:
          'Res. SRT 3345/15: límite máximo de transporte manual acumulado en la jornada laboral = 10.000 kg/día (aún menor según distancia).',
        keyPoints: [
          {
            heading: '¿Qué población usar como criterio?',
            detail:
              'Para proteger adecuadamente a planteles mixtos o evitar excluir trabajadoras, en ergonomía laboral argentina se adopta como referencia estándar la tabla del 75 % de la población femenina (o al menos 90 % masculina si el puesto es exclusivamente masculino).',
          },
          {
            heading: 'Altura óptima de agarre del manillar',
            detail:
              'Empujar a la altura de la cintura/codos (≈ 95–110 cm) alinea la fuerza horizontal con el centro de masa corporal, como muestra Katy 3D agarrando el carro.',
          },
          {
            heading: 'Mantenimiento vs. Rediseño',
            detail:
              'Lubricar ejes, aumentar diámetro de ruedas de poliuretano de 100 a 160 mm y reparar juntas de dilatación reduce la fuerza inicial entre 40 % y 60 %.',
          },
        ],
        avatarDefaultView: 'left',
        showProlongationHighlight: false,
        avatar3DPresets: [
          {
            id: 's_empuje_carro',
            label: 'Empuje de carro en manillar ergonómico',
            caption: 'Katy toma el manillar horizontal entre cintura y pecho usando el paso anteroposterior del peso corporal.',
            cameraView: 'left',
            sceneProp: 'cart',
            strideDeg: 14,
            highlightKeys: ['trunk', 'armL', 'forearmL', 'kneeL'],
            paramsPatch: { neckFlexDeg: 6, trunkFlexDeg: 16, shoulderLFlexDeg: 42, elbowLFlexDeg: 45, shoulderRFlexDeg: 42, elbowRFlexDeg: 45 },
          },
        ],
        redesignComparison: {
          title: 'Caso real de planta (Depósito con carros de 250 kg)',
          beforeLabel: 'Ruedas chicas (75 mm) + suelo fisurado',
          afterLabel: 'Ruedas 160 mm poliuretano + suelo nivelado',
          metrics: [
            { factor: 'Fuerza Inicial (Pico)', beforeVal: '285 N (29 kgf)', afterVal: '145 N (14,8 kgf)', improvement: '−49 % (Cumple ≤ 200 N)' },
            { factor: 'Fuerza Sostenida', beforeVal: '155 N (15,8 kgf)', afterVal: '78 N (8,0 kgf)', improvement: '−50 % (Cumple ≤ 100 N)' },
          ],
        },
        narrationScript:
          'Observá a Katy con ambas manos firmes en el manillar del carro industrial y piernas en paso anteroposterior para aprovechar el impulso del cuerpo sin forzar la columna. En las tablas de Snook y Ciriello contrastamos las lecturas del dinamómetro contra la frecuencia de traslados y distancia recorrida. Recordá también que la Resolución 3345 barra 15 fija en diez mil kilogramos por jornada el tope máximo absoluto de transporte manual de cargas caminando.',
      },
      {
        id: 'u07_s3',
        stepTag: '3. Verificador Campo',
        title: 'Verificador interactivo de dinamometría y límites Snook & Ciriello',
        subtitle: 'Ingresá fuerzas iniciales y sostenidas medidas en terreno para evaluar tolerabilidad',
        argentinaNormNote:
          'Regla de seguridad operativa: empujar hacia adelante siempre genera menor compresión lumbar que traccionar de espaldas o tirando del cuerpo.',
        keyPoints: [
          {
            heading: 'Evaluá Fuerza Inicial y Fuerza Sostenida',
            detail:
              'Si cualquiera de las dos supera la tabla de referencia, la tarea resulta No Tolerable en la Planilla 2C/3 de SRT 886/15.',
          },
        ],
        interactiveLab: 'snook_push_pull',
        narrationScript:
          'Cargá valores simulados de dinamómetro en el verificador: compará cuándo una fuerza inicial alta rebota bajo criterio de población mixta femenina frente a masculina, y cómo ambas deben cumplir por separado para aprobar el puesto.',
      },
      {
        id: 'u07_s4',
        stepTag: '4. Física de Ruedas y Rampas',
        title: 'Mecánica de rodadura: Diámetro de ruedas, poliuretano y rampas',
        subtitle: 'Por qué el diseño mecánico del carro y el estado del pavimento determinan el riesgo lumbar',
        argentinaNormNote:
          'En Planilla 4 SRT 886/15, intervenir ruedas y pisos elimina el peligro en la fuente con costo de inversión mínimo frente a motorizar toda la flota.',
        keyPoints: [
          {
            heading: 'Diámetro de rueda (100 mm vs. 200 mm)',
            detail:
              'La resistencia a la rodadura es inversamente proporcional al radio de la rueda. Pasar de ruedas chicas de 100 mm a ruedas de 200 mm reduce hasta un 45 % la fuerza inicial necesaria para superar juntas o desniveles.',
          },
          {
            heading: 'Material de banda y rodamientos',
            detail:
              'Sobre hormigón liso, la goma blanda se deforma bajo carga pesada y multiplica la fricción; el poliuretano rígido sobre rodamientos a bolas blindados mantiene baja fuerza sostenida.',
          },
          {
            heading: 'Efecto multiplicador de rampas',
            detail:
              'Una pendiente del 5 % obliga a sumar un 5 % del peso bruto del carro al esfuerzo constante de empuje (ej. +20 kgf extra en un carro de 400 kg), disparando la fuerza sostenida fuera de tabla.',
          },
        ],
        photoAsset: {
          src: 'diagram:u07_snook_dinamometro',
          alt: 'Operario con dinamómetro en carro industrial, comparativa de ruedas y tabla Snook & Ciriello',
          caption: 'Límites psicofísicos de Fuerza Inicial y Fuerza Sostenida junto al impacto de duplicar el diámetro de rueda (100 a 200 mm).',
        },
        narrationScript:
          'Cuando un dinamómetro supera el límite de Snook y Ciriello, jamás se le pide al operario que empuje con más fuerza ni que tome envión corriendo. Se aplica física básica sobre el carro: duplicar el diámetro de las ruedas de cien a doscientos milímetros reduce casi a la mitad la resistencia al arranque, y cambiar goma blanda deformada por poliuretano rígido con rodamientos blindados evita que el trabajador se lesione la espalda baja. Además, vigilá siempre las rampas: cada cinco por ciento de pendiente agrega cinco por ciento del peso total del carro como fuerza continua en tus brazos.',
      },
      {
        id: 'u07_s5',
        stepTag: '5. Taller Zorra 420 kg',
        title: 'Taller resuelto: Zorra de autopartes de 420 kg en pasillo de 20 metros',
        subtitle: 'Análisis dinamométrico completo, contraste por percentil 90 % y verificación de campo',
        argentinaNormNote:
          'La Res. SRT 3345/15 exige que tanto la fuerza inicial como la sostenida cumplan las tablas psicofísicas en las condiciones reales más desfavorables del recorrido.',
        keyPoints: [
          {
            heading: 'Datos de terreno y lecturas de dinamómetro',
            detail:
              'Carro 420 kg · Distancia 20 m · Frecuencia 1 traslado cada 10 min · Manillar 95 cm. Medición inicial: F_inicial = 29,2 kgf (286 N) · F_sostenida = 18,5 kgf (181 N).',
          },
          {
            heading: 'Límites Snook & Ciriello (90 % población protegida)',
            detail:
              'Para esa distancia y frecuencia: Límite F_inicial = 18 kgf (H) / 14 kgf (M) · Límite F_sostenida = 10,2 kgf (H) / 8 kgf (M). Ambas lecturas duplican el tope admisible.',
          },
        ],
        workedExample: {
          title: 'Taller Pericial · Zorra Manual de 420 kg en Autopartes',
          scenario: 'Pasillo de hormigón con juntas abiertas de 20 m. Frecuencia 6 traslados/hora. Ruedas desgastadas de goma de 100 mm con viruta trabada.',
          steps: [
            {
              stepTitle: '1. Auditoría Dinamométrica Inicial',
              calculation: 'F_inicial = 29,2 kgf vs. Límite 14–18 kgf (RECHAZADO) · F_sostenida = 18,5 kgf vs. Límite 8–10,2 kgf (RECHAZADO).',
              cells: [
                { label: 'F_inicial medida', score: '29,2 kgf (Crítico)', active: true },
                { label: 'F_sostenida medida', score: '18,5 kgf (Crítico)', active: true },
                { label: 'Límite femenino 90%', score: '14 / 8 kgf', active: false },
              ],
            },
            {
              stepTitle: '2. Control Post-Rediseño Mecánico',
              calculation: 'Cambio a ruedas poliuretano 200 mm con rulemanes blindados + sellado de juntas → F_inicial = 13,8 kgf · F_sostenida = 6,9 kgf.',
              cells: [
                { label: 'Nueva F_inicial', score: '13,8 kgf (Apto)', active: true },
                { label: 'Nueva F_sostenida', score: '6,9 kgf (Apto)', active: true },
              ],
            },
          ],
          conclusion: 'El puesto pasa de riesgo lumbar severo a condición apta para más del 90 % de trabajadores y trabajadoras sin reducir la carga útil de 420 kg.',
          redesignImpact: 'Reducción del 53 % en pico de arranque y 63 % en esfuerzo sostenido mediante intervención mecánica en ruedas y pisos.',
        },
        interspersedQuestion: {
          id: 'iq_u07_s5',
          question:
            'Si un carro cargado pesa 420 kg pero al medir con dinamómetro sobre piso liso y ruedas de poliuretano de 200 mm arroja F_inicial = 13 kgf y F_sostenida = 6,5 kgf (por debajo de la tabla de Snook), ¿debe prohibirse el empuje por superar 25 kg de peso en el carro?',
          options: [
            'Sí, porque ningún carro puede pesar más de 25 kg.',
            'No: en empuje y arrastre no se limita el peso bruto en la balanza sino la fuerza horizontal requerida medida con dinamómetro contra Snook & Ciriello.',
            'Sí, salvo que lo empuje de espaldas.',
            'Solo si el turno dura 2 horas.',
          ],
          correctIndex: 1,
          explanationEs:
            'Exacto: Los límites de 25 kg rigen para levantamiento vertical suspendido en el aire. En desplazamiento sobre ruedas rige exclusivamente la fuerza de empuje/tracción en dinamómetro.',
        },
        narrationScript:
          'Cerramos la unidad de empuje y arrastre revisando el caso de la zorra de cuatrocientos veinte kilos. Aunque su masa bruta es enorme, al cambiar las ruedas trabadas de goma de cien milímetros por poliuretano de doscientos milímetros con rodamientos limpios, la fuerza inicial cayó de veintinueve coma dos a trece coma ocho kilogramos fuerza, aprobando para más del noventa por ciento de hombres y mujeres. Contestá la pregunta final para fijar la diferencia entre peso del carro y fuerza dinamométrica.',
      },
    ],
    quiz: [
      {
        id: 'q_u07_1',
        question: '¿Qué dos fuerzas críticas debe registrar obligatoriamente el evaluador al utilizar un dinamómetro en una tarea de empuje o tracción?',
        options: [
          'Fuerza lateral y fuerza de caída.',
          'Fuerza Inicial (pico necesario para romper la inercia) y Fuerza Sostenida (fuerza promedio durante el traslado continuo).',
          'Fuerza de compresión térmica y torsión cervical.',
          'Únicamente el peso bruto de la mercadería en balanza.',
        ],
        correctIndex: 1,
        explanationEs:
          'Snook & Ciriello y la Res. SRT 3345/15 establecen límites diferenciados para la Fuerza Inicial de arranque y la Fuerza Sostenida en desplazamiento.',
      },
      {
        id: 'q_u07_2',
        question: 'Según la Resolución SRT 3345/15, ¿cuál es el límite máximo de carga acumulada diaria permitida en tareas de transporte manual caminando?',
        options: ['1.000 kg/día', '5.000 kg/día', '10.000 kg/día (reducido aún más según distancia)', '25.000 kg/día'],
        correctIndex: 2,
        explanationEs:
          'La Res. SRT 3345/15 establece el tope de 10.000 kg/día como máximo de transporte manual acumulado, sujeto además a distancia de traslado.',
      },
      {
        id: 'q_u07_3',
        question: 'Para igual masa sobre un carro industrial, ¿cuál medida técnica reduce de inmediato la Fuerza Inicial medida con dinamómetro?',
        options: [
          'Colocar ruedas de mayor diámetro y menor resistencia a la rodadura (poliuretano), junto con pisos lisos sin baches.',
          'Hacer que el operario tire de espaldas.',
          'Instalar el manillar por debajo de las rodillas.',
          'Usar ruedas cuadradas o bloqueadas.',
        ],
        correctIndex: 0,
        explanationEs:
          'Ruedas grandes con buenos rodamientos y pisos en buen estado reducen drásticamente el coeficiente de fricción de arranque.',
      },
      {
        id: 'q_u07_4',
        question: 'Entre empujar un carro hacia adelante y arrastrarlo tirando hacia atrás, ¿qué opción recomienda la biomecánica laboral?',
        options: [
          'Arrastrar hacia atrás porque no se ve el camino.',
          'Empujar hacia adelante, con las manos aproximadamente entre cintura y pecho (95–110 cm).',
          'Tirar con una sola mano y el tronco girado.',
          'No existe diferencia alguna.',
        ],
        correctIndex: 1,
        explanationEs:
          'Empujar aprovecha el peso corporal con mejor visibilidad frontal y menor estrés torsional de hombros y columna lumbar.',
      },
      {
        id: 'q_u07_5',
        question: 'Si la Fuerza Inicial cumple la tabla pero la Fuerza Sostenida supera el límite por una rampa larga, ¿el puesto se considera tolerable?',
        options: [
          'Sí, porque lo único que importa es el arranque.',
          'No: tanto la Fuerza Inicial como la Fuerza Sostenida deben situarse dentro de los límites admisibles.',
          'Sí, siempre que no supere 500 N.',
          'Solo si se aplica Fanger.',
        ],
        correctIndex: 1,
        explanationEs:
          'Superar cualquiera de los dos parámetros implica riesgo musculoesquelético y requiere intervención sobre pendiente, carga o rodadura.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 8: MOVIMIENTOS REPETITIVOS: OCRA, JSI Y NAM (RES. 295/03)
  // =========================================================================
  {
    id: 'u08_repetitividad_ocra_jsi',
    number: 8,
    shortTitle: 'Repetitividad (OCRA/NAM)',
    title: 'Movimientos Repetitivos: OCRA, JSI y NAM (Res. MTESS 295/03)',
    subtitle: 'Evaluación integral de miembro superior repetitivo y el papel decisivo de las pausas de recuperación.',
    durationLabel: '45 min',
    normativeTag: 'OCRA (ISO 11228-3) · JSI (Moore & Garg) · NAM/HAL Res. 295/03',
    slides: [
      {
        id: 'u08_s1',
        stepTag: '1. Tres Métodos Clave',
        title: 'Cuándo usar OCRA, JSI y Nivel de Actividad Manual (NAM)',
        subtitle: 'Ciclos cortos, acciones técnicas por minuto, fuerza pico y tiempo real de recuperación horaria',
        argentinaNormNote:
          'La Res. MTESS 295/03 exige evaluar Nivel de Actividad Manual (NAM 0–10) frente a Fuerza Pico, mientras que Planilla 3 SRT 886/15 admite Checklist OCRA, Índice OCRA y JSI.',
        keyPoints: [
          {
            heading: 'Método OCRA (Checklist y Completo)',
            detail:
              'Relaciona Acciones Técnicas Reales (ATA) contra Acciones de Referencia (RTA). Penaliza drásticamente las horas trabajadas sin al menos 8 a 10 minutos de recuperación por hora.',
          },
          {
            heading: 'JSI (Job Strain Index)',
            detail:
              'Multiplica seis factores exclusivos de mano-muñeca: Intensidad de esfuerzo, Duración del esfuerzo, Esfuerzos/minuto, Postura mano-muñeca, Ritmo y Duración de jornada (riesgo claro si JSI > 7).',
          },
          {
            heading: 'NAM / HAL (Res. MTESS 295/03)',
            detail:
              'Cruza la frecuencia/ciclo de trabajo de las manos en escala 0–10 contra la fuerza normalizada (TLV límite y límite de acción AL).',
          },
        ],
        photoAsset: {
          src: repetitividadImg,
          alt: 'Operaria en línea de ensamblaje ejecutando acciones repetitivas de muñeca y pinza',
          caption: 'Identificá duración del ciclo en segundos, número de acciones técnicas por minuto, postura de muñeca y pausas cada hora.',
          annotationKind: 'repetitividad_muneca',
        },
        narrationScript:
          'Cuando un trabajador mueve repetidamente dedos, muñecas o antebrazos durante ciclos cortos en líneas de producción o empaque, aparecen tendinitis y síndrome del túnel carpiano. Aquí elegimos entre tres herramientas complementarias: OCRA, considerado el método más completo por medir acciones técnicas reales y falta de recuperación horaria; el Índice de Esfuerzo JSI para la muñeca y mano; y el Nivel de Actividad Manual NAM exigido directamente en el Anexo Uno de nuestra Resolución 295 barra 03.',
      },
      {
        id: 'u08_s2',
        stepTag: '2. Casos Resueltos Libro',
        title: 'Casos resueltos del libro: Inserción electrónica (OCRA = 21,1) y Corte textil (JSI)',
        subtitle: 'Por qué trabajar sin micropausas cada hora destruye la capacidad de recuperación tendinosa',
        argentinaNormNote:
          'En Checklist OCRA: ≤ 7,5 Optimo/Aceptable · 7,6–11 Incierto · 11,1–14 Leve · 14,1–22,5 Medio · > 22,5 Alto (Rojo).',
        keyPoints: [
          {
            heading: 'El costo oculto de "parar recién al almuerzo"',
            detail:
              'En una jornada de 8 horas continuas con una sola pausa central, 6 o 7 horas carecen de relación 5:1 de trabajo-recuperación, sumando penalizaciones masivas en OCRA.',
          },
          {
            heading: 'Sinergia postural + pinza en corte textil (JSI)',
            detail:
              'Combinar esfuerzo intenso de tijera con desviación cubital severa dispara multiplicadores altos y lleva JSI a niveles críticos (> 7).',
          },
        ],
        workedExample: {
          title: 'Caso Resuelto del Libro · Línea de Inserción Electrónica',
          scenario: 'Ciclo de 10 s con 8 acciones técnicas en mano derecha (48 acciones/min), fuerza moderada, pinza en muñeca e intervalo sin pausas cada hora.',
          steps: [
            {
              stepTitle: 'Checklist OCRA · Desglose de Factores',
              calculation: 'Frecuencia = 6 + Fuerza = 2 + Postura muñeca/codo = 4 + Adicionales = 2 + Falta recuperación (6 h sin pausa) = 7 → Total = 21,1',
              cells: [
                { label: 'Frecuencia (48/min)', score: '6,0', active: true },
                { label: 'Postura / Pinza', score: '4,0', active: true },
                { label: 'Recuperación (6h)', score: '7,0', active: true },
                { label: 'Checklist OCRA', score: '21,1 (Riesgo Medio-Alto)', active: true },
              ],
            },
            {
              stepTitle: 'Comparativa Caso Corte Textil · JSI',
              calculation: 'Intensidad (6) × Duración (2) × Frec. (2) × Postura muñeca (3) × Ritmo (2) × Turno 8h (1) = JSI 144 (o hasta 1.152 con esfuerzo máximo)',
              cells: [
                { label: 'Umbral Seguro JSI', score: '≤ 3,0', active: false },
                { label: 'Umbral Crítico JSI', score: '> 7,0', active: false },
                { label: 'Caso Corte Textil', score: '> 7 (Crítico)', active: true },
              ],
            },
          ],
          conclusion: 'OCRA = 21,1 exige rediseño técnico (automatizar inserción o herramienta balanceada) + esquema de micropausas activas cada hora.',
          redesignImpact: 'Agregar pausas de 8 min/h y pasar herramientas a mango recto reduce Recuperación de 7 a 1 y Postura de 4 a 1 → Checklist OCRA cae de 21,1 a 10.',
        },
        photoAsset: {
          src: 'diagram:u08_ocra_nam_muneca',
          alt: 'Comparación agarre en pinza vs palmar, gráfico NAM Res. 295/03 y semáforo Checklist OCRA',
          caption: 'Mapa visual de repetitividad: impacto del agarre en pinza, curva TLV/AL del NAM y escala de riesgo Checklist OCRA.',
        },
        narrationScript:
          'Mirá el caso resuelto de inserción electrónica en el libro: la operaria realiza cuarenta y ocho acciones técnicas por minuto, pero el mayor multiplicador escondido está en la falta de recuperación porque trabaja seis horas seguidas sin pausas cada hora. Eso lleva el Checklist OCRA a veintiuno coma uno, zona roja. Agregar pausas reales de ocho minutos por hora y eliminar la pinza con un soporte o herramienta neumática reduce drásticamente el índice.',
      },
      {
        id: 'u08_s3',
        stepTag: '3. Simulador NAM + OCRA',
        title: 'Verificador interactivo NAM / HAL (Res. 295/03) + Recuperación horaria',
        subtitle: 'Comprobá en tiempo real si la combinación de actividad manual y fuerza supera el TLV argentino',
        argentinaNormNote:
          'Importante: las micropausas reales significan descansar o cambiar a tareas sin uso repetitivo del miembro superior durante ≥ 8 minutos por cada hora.',
        keyPoints: [
          {
            heading: 'Interacción Nivel NAM vs. Fuerza Pico',
            detail:
              'A mayor nivel de actividad manual (movimientos rápidos sin pausa), menor es la fuerza pico que puede tolerar la mano antes de superar el TLV legal.',
          },
        ],
        interactiveLab: 'nam_ocra_sim',
        narrationScript:
          'Practicá en el simulador interactivo NAM y OCRA. Mové el nivel de actividad manual, la fuerza pico y los minutos de pausa horaria para ver cuándo superás el valor límite TLV de la Resolución 295 barra 03 y cómo penaliza no dar pausas cada hora.',
      },
      {
        id: 'u08_s4',
        stepTag: '4. Escala de Borg y Pinza',
        title: 'Fuerza en escala de Borg CR-10 y desglose de ciclo en cámara lenta',
        subtitle: 'Por qué la prensión en pinza de dedos multiplica la tensión tendinosa frente al agarre palmar',
        argentinaNormNote:
          'En la Res. MTESS 295/03 (Anexo I NAM), la fuerza pico se normaliza usando la escala subjetiva de Borg CR-10 contrastada por el evaluador.',
        keyPoints: [
          {
            heading: 'Escala de Borg CR-10 para fuerza manual',
            detail:
              '0 (reposo), 1 (muy leve), 2 (leve), 3 (moderada), 5 (fuerte), 7 (muy fuerte), 10 (máxima). Una fuerza percibida ≥ 3 sostenida durante > 30 % del ciclo penaliza severamente OCRA y JSI.',
          },
          {
            heading: 'Pinza de dedos (Pinch) vs. Agarre Palmar (Power Grip)',
            detail:
              'Sujetar una pieza con las puntas de pulgar e índice concentra la fuerza en los tendones flexores largos con solo el 20-25 % de la capacidad del agarre con toda la palma.',
          },
          {
            heading: 'Conteo cuadro a cuadro en Kinovea (0,25x)',
            detail:
              'En ciclos rápidos de 6 a 12 segundos es imposible contar acciones técnicas a simple vista. Reproducí el video a 0,25x separando mano derecha e izquierda.',
          },
        ],
        photoAsset: {
          src: repetitividadImg,
          alt: 'Operaria en línea de producción de ciclo corto evaluada con Kinovea y Checklist OCRA',
          caption: 'Conteo cuadro a cuadro de acciones técnicas por minuto y evaluación del desvío postural de muñeca.',
          annotationKind: 'repetitividad_muneca',
        },
        narrationScript:
          'Para auditar movimientos repetitivos con rigor pericial no alcanza con decir que la mano se mueve rápido. Necesitamos cuantificar el esfuerzo mediante la escala de Borg de cero a diez y distinguir si el trabajador toma las piezas en pinza con las puntas de los dedos o con agarre palmar completo. La pinza de dedos genera cuatro veces más fatiga en los tendones de la muñeca, disparando el síndrome del túnel carpiano. Con Kinovea en cámara lenta podemos contar exactamente cuántas acciones técnicas realiza cada mano por minuto.',
      },
      {
        id: 'u08_s5',
        stepTag: '5. Taller Empaque Conservas',
        title: 'Taller resuelto: Línea de conservas (OCRA = 24,0 → 8,0) y verificación',
        subtitle: 'Cómo las pausas horarias de recuperación y la modificación angular del plano eliminan el riesgo rojo',
        argentinaNormNote:
          'En Checklist OCRA, pasar de zona Roja Intensa (> 22,5) a zona Verde (≤ 11) valida la eficacia técnica en la Planilla 4 SRT 886/15.',
        keyPoints: [
          {
            heading: 'Lectura del caso de empaque',
            detail:
              'Ciclo de 10 s (30 acciones/min), agarre en pinza Borg 3, desvío ulnar > 20° durante 60 % del ciclo, ritmo de cinta y 6 h continuas sin pausas horarias.',
          },
          {
            heading: 'Ecuación Checklist OCRA paso a paso',
            detail:
              'Índice = [ (FF 6 + FFz 4 + FP 5 + FC 1) × MD 1,0 ] + FR 8 = 16 + 8 = 24,0 (Riesgo Rojo Intenso > 22,5).',
          },
        ],
        workedExample: {
          title: 'Taller Completo · Envasadora de Frascos de Conserva (Turno 8 h)',
          scenario: 'Operaria encajona frascos con pinza de dedos y muñeca quebrada en desvío ulnar de 25°. Solo posee 1 pausa de almuerzo en todo el turno.',
          steps: [
            {
              stepTitle: '1. Cálculo Checklist OCRA Inicial',
              calculation: '[ (Frecuencia 6 + Fuerza 4 + Postura 5 + Adicional 1) × Duración 1,0 ] + Recuperación 8 = 24,0 (Rojo Intenso).',
              cells: [
                { label: 'Frec + Fuerza', score: '6 + 4 = 10', active: true },
                { label: 'Postura + Ritmo', score: '5 + 1 = 6', active: true },
                { label: 'Falta Recuperación', score: '+8 pts', active: true },
                { label: 'OCRA Inicial', score: '24,0 (Rojo)', active: true },
              ],
            },
            {
              stepTitle: '2. Rediseño Ergonómico Integrado',
              calculation: 'Pausas 10 min/h (FR: 8→0) + plano inclinado 15° (FP: 5→1) + agarre vacío sin pinza (FFz: 4→0) → [(6+0+1+1)×1]+0 = 8,0.',
              cells: [
                { label: 'Nueva Recuperación', score: '0 pts', active: true },
                { label: 'Nueva Postura/Fuerza', score: '1 + 0', active: true },
                { label: 'OCRA Final', score: '8,0 (Verde)', active: true },
              ],
            },
          ],
          conclusion: 'La combinación de ingeniería sobre el plano de encajonado y recuperación horaria baja el riesgo de 24,0 a 8,0.',
          redesignImpact: 'Se previene el Síndrome del Túnel Carpiano y la tendinitis de De Quervain manteniendo la velocidad nominal de la línea.',
        },
        interspersedQuestion: {
          id: 'iq_u08_s5',
          question:
            'En una línea de montaje con 30 acciones técnicas por minuto, ¿qué ocurre si la empresa mantiene una única pausa de 30 minutos al mediodía y elimina las micropausas de 10 minutos cada hora?',
          options: [
            'No influye en OCRA porque el promedio diario da lo mismo.',
            'Dispara el Factor de Recuperación (FR) de 0 a 8–10 puntos, empujando el puesto a riesgo rojo por agotamiento tendinoso acumulativo.',
            'Mejora la puntuación JSI.',
            'Convierte la tarea en levantamiento manual.',
          ],
          correctIndex: 1,
          explanationEs:
            'Correcto: Los tendones requieren drenaje metabólico frecuente cada hora (relación 50 min trabajo / 10 min recuperación); acumular el descanso en un solo bloque no evita la microlesión.',
        },
        narrationScript:
          'En este taller completo de envasado de conservas comprobamos el peso decisivo de la recuperación fisiológica y de la ingeniería de puesto. Con treinta acciones por minuto, pinza de dedos, muñeca torcida y seis horas sin micropausas horarias, el índice Checklist OCRA alcanza veinticuatro puntos en zona roja crítica. Introduciendo pausas activas de diez minutos cada hora, inclinando el plano quince grados y eliminando la pinza manual, el índice cae a ocho puntos en zona verde aceptable.',
      },
    ],
    quiz: [
      {
        id: 'q_u08_1',
        question: 'En la evaluación del factor de recuperación del método OCRA, ¿cuántos minutos de pausa o trabajo no repetitivo por hora se consideran una recuperación adecuada?',
        options: [
          '1 minuto cada 4 horas.',
          'Al menos 8 a 10 minutos por cada hora de trabajo repetitivo (relación aproximada 5:1).',
          'No hacen falta pausas si la carga es menor a 1 kg.',
          'Únicamente 15 minutos al final del turno.',
        ],
        correctIndex: 1,
        explanationEs:
          'OCRA establece una relación de 50 minutos de trabajo repetitivo por cada 10 (mínimo 8) minutos de recuperación cada hora.',
      },
      {
        id: 'q_u08_2',
        question: '¿Qué dos variables principales cruza el gráfico del Nivel de Actividad Manual (NAM / HAL) de la Resolución MTESS 295/03?',
        options: [
          'Temperatura del aire y peso del carro.',
          'El Nivel de Actividad Manual (escala 0 a 10) frente a la Fuerza Pico normalizada de mano.',
          'Altura del monitor y ángulo de rodillas.',
          'Frecuencia cardíaca y distancia horizontal H.',
        ],
        correctIndex: 1,
        explanationEs:
          'El método NAM/HAL determina la zona segura, de acción (AL) y límite umbral (TLV) cruzando actividad manual con fuerza pico.',
      },
      {
        id: 'q_u08_3',
        question: '¿A partir de qué puntaje en el Job Strain Index (JSI) se clasifica la tarea de mano-muñeca como probablemente peligrosa / de alto riesgo?',
        options: ['JSI ≤ 1', 'JSI > 7', 'JSI > 100 únicamente', 'JSI = 0'],
        correctIndex: 1,
        explanationEs:
          'En Moore & Garg (JSI), puntuaciones ≤ 3 son seguras, entre 3 y 7 son dudosas y superiores a 7 indican tarea riesgosa.',
      },
      {
        id: 'q_u08_4',
        question: '¿Qué se cuenta como "acción técnica" al evaluar la frecuencia en OCRA?',
        options: [
          'Solo el número de piezas terminadas aunque requieran 12 movimientos cada una.',
          'Cada movimiento elemental ejecutado por el miembro superior para manipular piezas o herramientas (tomar, colocar, girar, apretar).',
          'El tiempo de viaje hasta la planta.',
          'La cantidad de pasos caminados.',
        ],
        correctIndex: 1,
        explanationEs:
          'Un error típico es contar piezas en lugar de acciones técnicas: una sola pieza puede exigir 6 o 10 acciones técnicas distintas por ciclo.',
      },
      {
        id: 'q_u08_5',
        question: 'En Checklist OCRA, ¿en qué nivel de riesgo se sitúa una puntuación de 21,1 puntos?',
        options: [
          'Óptimo / Aceptable (Verde).',
          'Riesgo Medio-Alto (Rojo · 14,1 a 22,5): requiere mejoras ergonómicas urgentes y rotación o pausas.',
          'Insignificante.',
          'No evaluable.',
        ],
        correctIndex: 1,
        explanationEs:
          'Entre 14,1 y 22,5 en Checklist OCRA el riesgo ya es medio-alto (rojo) y obliga a intervenir diseño del puesto y organización temporal.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 9: AMBIENTE TÉRMICO Y CONFORT: TGBH Y FANGER
  // =========================================================================
  {
    id: 'u09_ambiente_termico',
    number: 9,
    shortTitle: 'TGBH y Fanger Industrial',
    title: 'Ambiente Térmico: Estrés por Calor (Res. 295/03) y Confort Térmico Industrial (Fanger / ISO 7730)',
    subtitle: 'Marco legal obligatorio de TGBH, derribo de la ceguera institucional y caso real de hilandería de telas de jean.',
    durationLabel: '40 min',
    normativeTag: 'Res. MTESS 295/03 Anexo II · ISO 7243 (WBGT) · ISO 7730 (Fanger PMV/PPD)',
    slides: [
      {
        id: 'u09_s1',
        stepTag: '1. Res. 295/03 Anexo II',
        title: 'Estrés Térmico por Calor: Tabla Oficial de TGBH y Gasto Metabólico',
        subtitle: 'Límites legales obligatorios para regímenes de trabajo y descanso continuo, 75/25, 50/50 y 25/75',
        argentinaNormNote:
          'Res. MTESS 295/03 Anexo II establece la tabla de Valores Límite Umbral (VLU / TLV en °C TGBH) según la tasa metabólica (W o kcal/h) y el porcentaje de tiempo de trabajo y descanso en cada hora.',
        keyPoints: [
          {
            heading: 'Categorías de Gasto Metabólico (Res. 295/03)',
            detail:
              'Liviano (< 230 W / < 200 kcal/h), Moderado (230 a 400 W / 200 a 350 kcal/h), Pesado (400 a 580 W / 350 a 500 kcal/h) y Muy Pesado (> 580 W / > 500 kcal/h).',
          },
          {
            heading: 'Límites TGBH para Trabajadores Aclimatados',
            detail:
              'Trabajo continuo (100 %): Liviano ≤ 29,5 °C · Moderado ≤ 27,5 °C · Pesado ≤ 26,0 °C. Régimen 50 % trabajo / 50 % descanso: Liviano ≤ 31,5 °C · Moderado ≤ 30,0 °C · Pesado ≤ 29,0 °C · Muy Pesado ≤ 28,0 °C.',
          },
          {
            heading: 'Fórmulas oficiales TGBH',
            detail:
              'Interior o sombra: TGBH = 0,7 · t_bh + 0,3 · t_g. Exterior con sol directo: TGBH = 0,7 · t_bh + 0,2 · t_g + 0,1 · t_a. El 70 % refleja la evaporación de sudor.',
          },
        ],
        photoAsset: {
          src: tgbhImg,
          alt: 'Medidor real de estrés térmico TGBH con globo negro, bulbo húmedo con mecha y bulbo seco',
          caption: 'Reconocé los tres sensores reales: esfera negra de cobre (t_g), bulbo húmedo con mecha y agua destilada (t_bh, 70 % del índice) y bulbo seco protegido (t_a). Requiere 20-30 min de estabilización.',
          annotationKind: 'medidor_tgbh',
        },
        narrationScript:
          'En Argentina la Resolución MTESS doscientos noventa y cinco del año dos mil tres, en su Anexo dos, fija la obligatoriedad del índice T-G-B-H para evaluar estrés térmico por calor. La norma clasifica el gasto metabólico en cuatro rangos exactos: liviano hasta doscientos treinta vatios, moderado de doscientos treinta a cuatrocientos vatios, pesado de cuatrocientos a quinientos ochenta, y muy pesado por encima de quinientos ochenta vatios. Para una tarea moderada en interiores, el límite para trabajo continuo es de veintisiete coma cinco grados. Si se supera ese valor, la ley exige obligatoriamente regímenes horarios de trabajo y descanso, como setenta y cinco veinticinco o cincuenta cincuenta.',
      },
      {
        id: 'u09_s2',
        stepTag: '2. Aclimatación y Fisiología',
        title: 'Aclimatación, Adición por Ropa y Criterios Médicos de Suspensión',
        subtitle: 'Por qué un trabajador nuevo tolera 3 °C menos y cuándo la frecuencia cardíaca obliga a frenar',
        argentinaNormNote:
          'La Res. 295/03 exige reducir los umbrales de TGBH en 2 a 3 °C para personal no aclimatado y sumar correcciones térmicas a la vestimenta impermeable.',
        keyPoints: [
          {
            heading: 'Proceso de aclimatación fisiológica (7 a 14 días)',
            detail:
              'El cuerpo incrementa el volumen plasmático y anticipa la sudoración diluida. Para personal ingresante o reincorporado tras licencias, los límites de la tabla se reducen 2,5 °C.',
          },
          {
            heading: 'Correcciones obligatorias por tipo de ropa',
            detail:
              'Sumar al TGBH medido: +0 °C (ropa de verano liviana), +1,5 °C (mameluco de algodón doble tela), +3 °C (overol ignífugo pesado) y +11 °C (trajes químicos impermeables que bloquean la transpiración).',
          },
          {
            heading: 'Monitoreo fisiológico y freno médico',
            detail:
              'Suspender la tarea si: 1) Frecuencia cardíaca > [180 − edad] lpm. 2) FC de recuperación al minuto de pausa > 110 lpm. 3) Temperatura interna > 38,0 °C.',
          },
        ],
        interspersedQuestion: {
          id: 'iq_u09_s2',
          question:
            'Si un trabajador no aclimatado realiza tareas de carga moderada en un depósito cerrado, ¿cuál es el límite admisible de TGBH para trabajo continuo según la Res. 295/03?',
          options: [
            '27,5 °C (el mismo valor que para aclimatados).',
            '25,0 °C (reducción obligatoria de 2,5 °C por falta de aclimatación).',
            '31,0 °C.',
            'No hay límite legal.',
          ],
          correctIndex: 1,
          explanationEs:
            'Exacto: La Res. 295/03 establece que un trabajador no aclimatado no cuenta con la reserva cardiovascular ni la tasa de sudoración eficiente, por lo que su umbral desciende entre 2 y 3 °C respecto a los 27,5 °C de tabla.',
        },
        photoAsset: {
          src: 'diagram:u09_tabla_295_tgbh',
          alt: 'Tabla oficial VLU de estrés térmico TGBH de la Res. MTESS 295/03 Anexo II',
          caption: 'Tabla de Valores Límite Umbral (°C TGBH) por régimen trabajo/descanso, gasto metabólico, aclimatación y vestimenta.',
        },
        narrationScript:
          'Atención a dos factores que suelen omitirse en las pericias: la aclimatación y la vestimenta. Un operario nuevo o que regresa de vacaciones de invierno requiere entre siete y catorce días de adaptación al calor; durante ese lapso su límite de T-G-B-H desciende dos coma cinco grados. Además, si usa un mameluco cerrado o telas ignífugas pesadas, la norma exige sumar correcciones de uno coma cinco a tres grados sobre la lectura del instrumento. Y como criterio médico estricto, si la frecuencia cardíaca al minuto de descanso no baja de ciento diez latidos por minuto, la exposición debe suspenderse inmediatamente.',
      },
      {
        id: 'u09_s3',
        stepTag: '3. Fanger en Planta Industrial',
        title: 'Ceguera Institucional: Por qué Fanger NO es Exclusivo de Oficinas',
        subtitle: 'El principio de igualdad de condiciones laborales y el confort como determinante del rendimiento humano',
        argentinaNormNote:
          'La ergonomía contemporánea y la Ley 19.587 exigen condiciones de confort en todos los puestos: cumplir el TGBH solo evita la muerte por golpe de calor, pero no garantiza la viabilidad productiva ni el bienestar biofísico.',
        keyPoints: [
          {
            heading: 'El sesgo tradicional del mainstream higienista',
            detail:
              'La doctrina clásica enseña falsamente que TGBH es para obreros fabriles y Fanger para oficinas gerenciales. Esta dicotomía asume que en planta solo importa que el trabajador "no se muera", ignorando su disconfort crónico.',
          },
          {
            heading: 'Impacto del disconfort térmico en planta fabril',
            detail:
              'Un ambiente con PMV > +1,8 provoca vasodilatación sostenida, fatiga del sistema nervioso central, letargo, disminución del 20-30 % en la velocidad de reflejos y cuadruplica los errores operativos en máquinas.',
          },
          {
            heading: 'Principio de Igualdad de Condiciones Laborales',
            detail:
              'El operario de producción tiene el mismo derecho psicofísico a una atmósfera térmicamente tolerable que un oficinista. Medir Fanger en la línea de montaje es la única vía para vincular el clima laboral con la calidad y la productividad.',
          },
        ],
        photoAsset: {
          src: 'diagram:u09_fanger_hilanderia_jean',
          alt: 'Comparativa industrial hilandería de jean: TGBH legal vs Fanger PMV +2,24 y ventilación por desplazamiento',
          caption: 'Caso Hilandería de Denim: cómo un puesto legal en TGBH presenta 86% de disconfort en Fanger y cómo se resuelve sin arruinar el hilado.',
        },
        narrationScript:
          'Es momento de derribar un dogma institucional obsoleto: la creencia de que el método Fanger de confort térmico solo sirve para oficinas con aire acondicionado. Cumplir con la tabla de T-G-B-H de la resolución doscientos noventa y cinco únicamente demuestra que el operario no sufrirá un colapso letal por golpe de calor. Pero si en esa misma planta el voto medio estimado de Fanger arroja más dos coma cero, los trabajadores sufren vasodilatación periférica continua, somnolencia y pérdida de atención, multiplicando por cuatro los errores y accidentes. El confort térmico es un derecho ergonómico en cualquier nave de producción.',
      },
      {
        id: 'u09_s4',
        stepTag: '4. Caso Hilandería de Denim',
        title: 'Caso Pericial Real: Hilandería y Tejeduría de Telas de Jean',
        subtitle: 'El choque entre el TGBH legal (23,3 °C = APROBADO) y el PMV de Fanger (+2,24 = 86 % INSATISFECHOS)',
        argentinaNormNote:
          'Estudio de campo en nave de tejeduría de denim: restricción de proceso de alta humedad (70 %) y baja ventilación (0,12 m/s) combinada con carga física moderada (M = 195 W/m²).',
        keyPoints: [
          {
            heading: 'Condiciones de la nave textil',
            detail:
              't_bs = 25,5 °C · t_bh = 22,1 °C · t_g = 26,0 °C · HR = 70 % · v = 0,12 m/s (para no dispersar polvillo ni quebrar hilos de algodón). Operario: M = 195 W/m² (caminata continua entre telares), I_cl = 1,05 clo (gabardina pesada).',
          },
          {
            heading: 'La paradoja del TGBH vs. Fanger',
            detail:
              'TGBH = 0,7 × 22,1 + 0,3 × 26,0 = 23,27 °C. Comparado con el límite legal de 27,5 °C: CUMPLE 100 % (sin estrés térmico). Pero Fanger arroja PMV = +2,24 y PPD = 86,4 % de insatisfacción crítica.',
          },
          {
            heading: 'Correlación directa con la productividad',
            detail:
              'El sudor en palmas triplica el tiempo de enhebrado de lizos (+18 % de paradas de telar) y la fatiga mental genera defectos de urdimbre que rebajan rollos de primera calidad a rezago.',
          },
        ],
        workedExample: {
          title: 'Peritaje Comparativo · Nave de Tejeduría de Jeans (Denim)',
          scenario: 'Auditoría ambiental en nave de 40 telares de proyectil. Humedad requerida por proceso: 70 %. Operador en pie activo durante 8 horas.',
          steps: [
            {
              stepTitle: '1. Cálculo Legal TGBH (Res. MTESS 295/03 Anexo II)',
              calculation: 'TGBH = 0,7 × 22,1 °C + 0,3 × 26,0 °C = 15,47 + 7,80 = 23,27 °C → Límite continuo moderado: 27,5 °C.',
              cells: [
                { label: 'TGBH Medido', score: '23,27 °C', active: true },
                { label: 'Límite Res. 295/03', score: '27,50 °C', active: false },
                { label: 'Dictamen Higiénico', score: 'APROBADO (Sin estrés letal)', active: true },
              ],
            },
            {
              stepTitle: '2. Evaluación Ergonómica Fanger (ISO 7730 / Balance Térmico)',
              calculation: 'Con M = 3,3 met, I_cl = 1,05 clo, HR = 70 % y v = 0,12 m/s → PMV = +2,24 ("Caluroso sofocante") y PPD = 86,4 %.',
              cells: [
                { label: 'Voto Medio (PMV)', score: '+2,24', active: true },
                { label: 'Insatisfechos (PPD)', score: '86,4 %', active: true },
                { label: 'Estado Productivo', score: 'CRÍTICO (Pérdida de calidad)', active: true },
              ],
            },
          ],
          conclusion: 'La auditoría tradicional valida el puesto legalmente, pero la evaluación ergonómica demuestra una pérdida del 18 % de tiempo operativo por disconfort agudo.',
          redesignImpact: 'Climatización localizada por desplazamiento a nivel de pies (0,4 m/s) e indumentaria técnica transpirable (0,65 clo) bajan el PMV a +0,68 (PPD cae al 15 %) y recuperan 1.200 metros semanales de tela de primera.',
        },
        narrationScript:
          'Analicemos el caso pericial real de una tejeduría de telas de jean. La tecnología textil exige setenta por ciento de humedad relativa y aire quieto para que las fibras de algodón índigo no se rompan en los telares. El instrumento registra veinticinco coma cinco grados de bulbo seco, veintidós coma uno de bulbo húmedo y veintiséis de globo negro. Al aplicar la fórmula de la resolución doscientos noventa y cinco obtenemos un T-G-B-H de veintitrés coma veintisiete grados: legalmente está holgadamente por debajo de los veintisiete coma cinco grados de límite, por lo que un auditor apresurado lo aprobaría sin observaciones. Sin embargo, al calcular el método Fanger considerando que el tejedor camina activamente con ropa pesada de gabardina, el voto medio estimado se dispara a más dos coma veinticuatro, con más del ochenta y seis por ciento de trabajadores en disconfort crítico. Las manos sudadas aumentan los tiempos de parada de telar y la fatiga cerebral produce metros de tela con defectos de urdimbre.',
      },
      {
        id: 'u09_s5',
        stepTag: '5. Calculadora y Taller',
        title: 'Taller Interactivo: Cálculo Térmico y Diagnóstico de Regímenes',
        subtitle: 'Ensayá lecturas con y sin sol directo, simulá el régimen horario y contrastá contra Fanger',
        argentinaNormNote:
          'Res. MTESS 295/03 Anexo II: El cálculo ponderado en el tiempo permite auditar puestos donde el trabajador rota entre naves calientes y salas de descanso.',
        keyPoints: [
          {
            heading: 'Cálculo de TGBH Ponderado',
            detail:
              'TGBH_promedio = Σ(TGBH_i × t_i) / Σ(t_i). Aplica para operarios que alternan entre línea de inyección o estampado y depósitos.',
          },
          {
            heading: 'Intervención combinada de ingeniería',
            detail:
              'Actuar sobre la fuente (pantallas térmicas sobre t_g), sobre el medio (ventilación por desplazamiento) y sobre el individuo (hidratación y ropa técnica).',
          },
        ],
        interactiveLab: 'tgbh_regime',
        narrationScript:
          'En el laboratorio interactivo podés ensayar mediciones de bulbo húmedo y globo negro para calcular automáticamente si el puesto requiere un régimen de trabajo-descanso legal, y comprobar el impacto inmediato de instalar pantallas reflectivas para reducir el calor radiante.',
      },
      {
        id: 'u09_s6',
        stepTag: '6. Rediseño e Ingeniería',
        title: 'Soluciones de Ingeniería: Ventilación por Desplazamiento y Microclimas',
        subtitle: 'Cómo climatizar puestos fabriles sin alterar la humedad ni temperatura del proceso productivo',
        argentinaNormNote:
          'Planilla 4 de la Res. SRT 886/15: Prioridad absoluta de las medidas de ingeniería en la fuente y el medio antes de recurrir a la reducción de horas de trabajo.',
        keyPoints: [
          {
            heading: 'Climatización por desplazamiento (Displacement Ventilation)',
            detail:
              'Inyectar aire fresco a muy baja velocidad (0,3 a 0,5 m/s) a nivel del piso en la zona de permanencia del operario. El aire asciende por convección natural envolviendo al trabajador sin desestabilizar la nube de humedad de las máquinas superiores.',
          },
          {
            heading: 'Pantallas reflectivas y aislamiento de fuentes',
            detail:
              'Láminas de aluminio pulido o paneles dobles ventilados entre la fuente radiante (hornos, cilindros de secado) y el operario reducen el sensor t_g entre 8 °C y 12 °C de forma instantánea.',
          },
          {
            heading: 'Sustitución de indumentaria y cabinas de refresco',
            detail:
              'Transición de gabardinas rígidas a textiles ignífugos de alta permeabilidad al vapor de agua (reducción de I_cl de 1,1 clo a 0,65 clo) y cabinas de descanso a 22-24 °C para recuperación cardíaca.',
          },
        ],
        photoAsset: {
          src: tgbhImg,
          alt: 'Medidor de estrés térmico TGBH en planta industrial',
          caption: 'Sensores calibrados de bulbo húmedo natural (t_bh), globo negro (t_g) y bulbo seco (t_a) en auditoría de planta.',
          annotationKind: 'medidor_tgbh',
        },
        narrationScript:
          'Finalmente, ¿cómo resolvemos el disconfort en plantas industriales complejas como la textil? Si aumentamos la ventilación general con ventiladores convencionales, dispersamos las pelusas y secamos el hilado, arruinando la producción. La solución de ingeniería ergonómica es la ventilación por desplazamiento: toberas de baja velocidad a nivel de los pies que generan un microclima fresco alrededor del cuerpo del operario sin perturbar el proceso superior, combinada con prendas de trabajo de baja resistencia al vapor. Estas medidas se plasman directamente en la Planilla cuatro de la resolución SRT ochocientos ochenta y seis.',
      },
    ],
    quiz: [
      {
        id: 'q_u09_1',
        question: 'En la Res. MTESS 295/03 Anexo II, ¿cuál es el límite admisible de TGBH para una tarea de gasto metabólico moderado (230-400 W) en régimen continuo (100 % de la hora)?',
        options: [
          '27,5 °C',
          '31,0 °C',
          '25,0 °C',
          '34,0 °C',
        ],
        correctIndex: 0,
        explanationEs:
          'La tabla oficial de la Res. MTESS 295/03 fija 27,5 °C de TGBH como el límite umbral máximo para trabajo continuo con gasto metabólico moderado en trabajadores aclimatados.',
      },
      {
        id: 'q_u09_2',
        question: '¿Por qué es un error grave de auditoría ergonómica limitar la aplicación del método Fanger (PMV/PPD) exclusivamente a oficinas administrativas?',
        options: [
          'Porque Fanger solo puede medirse en el exterior con sol directo.',
          'Porque en la planta fabril puede no existir riesgo de golpe de calor (TGBH dentro de norma), pero el disconfort térmico severo causa fatiga mental, caída de productividad y aumento de accidentes.',
          'Porque la Res. 295/03 prohíbe el uso de termómetros de globo negro en industrias.',
          'Porque los operarios de planta no transpiran.',
        ],
        correctIndex: 1,
        explanationEs:
          'Bajo el principio de igualdad de condiciones laborales, Fanger evalúa el bienestar psicofísico. En industrias con TGBH legalmente apto pero con PMV > +2,0, la fatiga térmica cuadruplica los errores y arruina la productividad.',
      },
      {
        id: 'q_u09_3',
        question: 'En el caso pericial de la hilandería de telas de jean, con TGBH = 23,3 °C (CUMPLE Res. 295/03) y PMV = +2,24 (86 % de insatisfechos), ¿cuál fue el impacto productivo detectado?',
        options: [
          'La planta duplicó la producción de denim sin necesidad de agua.',
          'Las manos sudadas triplicaron el tiempo de enhebrado (+18 % de paradas de telar) y la fatiga mental generó rollos con defectos de urdimbre que bajaron a rezago.',
          'Ninguno, porque el TGBH era legal.',
          'Se enfriaron los telares de forma espontánea.',
        ],
        correctIndex: 1,
        explanationEs:
          'El disconfort térmico severo bloqueó la evaporación del sudor, dificultando el enhebrado fino y provocando una caída drástica en la calidad y eficiencia del telar.',
      },
      {
        id: 'q_u09_4',
        question: 'En un puesto al aire libre expuesto a radiación solar directa, ¿cuál es la fórmula legal exacta del índice TGBH según la Res. MTESS 295/03?',
        options: [
          'TGBH = 0,7 · t_bh + 0,2 · t_g + 0,1 · t_a',
          'TGBH = 0,7 · t_bh + 0,3 · t_g',
          'TGBH = 0,5 · t_a + 0,5 · t_g',
          'TGBH = t_a + t_g − t_bh',
        ],
        correctIndex: 0,
        explanationEs:
          'Con carga solar directa interviene el bulbo seco (0,1 · t_a), la ponderación del globo negro es 0,2 y el bulbo húmedo natural mantiene el 70 % (0,7).',
      },
      {
        id: 'q_u09_5',
        question: '¿Qué solución de ingeniería ergonómica permite mejorar el confort térmico de los tejedores en una hilandería de jean sin alterar la alta humedad (70 %) requerida por la fibra de algodón?',
        options: [
          'Ventilación localizada por desplazamiento a nivel de pies (0,4 m/s) combinada con ropa técnica de baja resistencia al vapor.',
          'Instalar ventiladores de techo a máxima velocidad apuntando a los telares.',
          'Apagar la humidificación del algodón aunque se corte la urdimbre.',
          'Darles pastillas de sal.',
        ],
        correctIndex: 0,
        explanationEs:
          'La ventilación por desplazamiento impulsa aire fresco a baja velocidad a la altura de los pies, creando un microclima en el cuerpo del tejedor sin perturbar la nube de humedad superior del proceso.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 10: OFICINAS (ROSA), PROTOCOLO SRT 886/15 E INFORME FINAL
  // =========================================================================
  {
    id: 'u10_rosa_protocolo_informe',
    number: 10,
    shortTitle: 'ROSA y Protocolo 886',
    title: 'Oficinas (Método ROSA), Protocolo SRT 886/15 e Informe Final',
    subtitle: 'Evaluación integral de puestos con PVD, armado legal completo y jerarquía de prioridades de control.',
    durationLabel: '45 min',
    normativeTag: 'ROSA (Sonne et al., 2012) · IRAM 3753 · Res. SRT 886/15 Planillas 1–4',
    slides: [
      {
        id: 'u10_s1',
        stepTag: '1. Método ROSA (PVD)',
        title: 'Evaluación específica de oficinas y teletrabajo: Método ROSA',
        subtitle: 'Silla, Monitor/Teléfono y Mouse/Teclado con escala de 1 a 10 puntos y umbral de acción ≥ 5',
        argentinaNormNote:
          'Para oficinas administrativas y teletrabajo en Argentina se combina el método cuantitativo ROSA (Planilla 3 SRT 886/15) con recomendaciones de la norma IRAM 3753.',
        keyPoints: [
          {
            heading: 'Sección A: La Silla Ergonómica',
            detail:
              'Evalúa 4 ejes: Altura (rodillas a ~90° y pies apoyados), Profundidad (dejar ~7,5 cm o 3 dedos libres detrás de las rodillas), Apoyabrazos (hombros relajados) y Respaldo (apoyo lumbar firme e inclinado 95°–110°).',
          },
          {
            heading: 'Sección B: Monitor y Teléfono',
            detail:
              'El borde superior del monitor debe quedar a la altura de los ojos y a 45–75 cm de distancia (sin deslumbramiento ni giro de cuello). El teléfono no debe sujetarse entre hombro y oreja.',
          },
          {
            heading: 'Sección C: Mouse y Teclado + Exposición (> 4 h)',
            detail:
              'Codos a ~90° y muñecas neutras sin extensión ni desviación cubital. Usar cualquier grupo más de 4 h/día o > 1 h continua suma +1 punto; un ROSA Final ≥ 5 exige intervención.',
          },
        ],
        photoAsset: {
          src: rosaOficinaImg,
          alt: 'Puesto administrativo con silla ergonómica, escritorio y monitor PVD',
          caption: 'Puntos clave ROSA: alineación ojo–borde superior del monitor, codos a 90° con muñecas neutras y espacio libre tras la rodilla.',
          annotationKind: 'oficina_rosa',
        },
        narrationScript:
          'Cerramos los métodos específicos con las oficinas y el teletrabajo. Usar RULA en un escritorio suele dejar afuera defectos críticos del mobiliario. Para eso evaluamos con el método ROSA, diseñado por Sonne y colaboradores en dos mil doce y muy complementario con la norma IRAM 3753. ROSA audita tres grandes bloques: Silla, Monitor con Teléfono, y Mouse con Teclado, sumando un punto extra cuando la persona trabaja más de cuatro horas diarias. El umbral de alarma es claro: a partir de cinco puntos finales corresponde intervención.',
      },
      {
        id: 'u10_s2',
        stepTag: '2. Protocolo e Informe',
        title: 'Integración SRT 886/15, Caso ROSA y Jerarquía de Prioridades',
        subtitle: 'Cómo conectar tus mediciones internacionales con las Planillas 1, 2, 3 y 4 y redactar el informe final',
        argentinaNormNote:
          'La Regla de Oro de Priorización del Cap. 10 del libro: 1° Seguridad inmediata → 2° Rojo inminente → 3° Mejora estructural rápida → 4° Intervención media → 5° Seguimiento.',
        keyPoints: [
          {
            heading: 'Trazabilidad completa de Planillas SRT 886/15',
            detail:
              'Planilla 1 (Identificación por puesto/tarea) → Planilla 2 (Evaluación Inicial 2A..2I) → Planilla 3 (Evaluación de Riesgo con RULA, REBA, NIOSH, Snook, OCRA, TGBH o ROSA) → Planilla 4 (Medidas y Plazos).',
          },
          {
            heading: 'Jerarquía real de medidas en Planilla 4',
            detail:
              'Nunca propongas "capacitar al trabajador" como solución única cuando un puesto tiene riesgo alto o muy alto. Primero va el control de ingeniería en la fuente; luego el organizativo (pausas/rotación) y capacitación de apoyo.',
          },
        ],
        workedExample: {
          title: 'Caso Resuelto Oficina · Analista con Notebook sin Periféricos',
          scenario: 'Trabaja 7 horas al día sobre notebook apoyada directo en mesa fija, silla sin apoyo lumbar y sin apoyapiés.',
          steps: [
            {
              stepTitle: 'Evaluación ROSA Inicial',
              calculation: 'Silla (desajustada = 5) · Monitor bajo (−20° cuello) + > 4h = 5 · Teclado/Mouse integrado + > 4h = 4 → Cruce ROSA = 6',
              cells: [
                { label: 'Sección A (Silla)', score: '5 pts', active: true },
                { label: 'Sección B (Monitor)', score: '5 pts', active: true },
                { label: 'Sección C (Teclado)', score: '4 pts', active: true },
                { label: 'ROSA Final', score: '6 / 10 (≥ 5)', active: true },
              ],
            },
          ],
          conclusion: 'ROSA = 6 supera el umbral de 5: riesgo cervical y de muñeca alto que exige corrección en Planilla 4 SRT 886/15.',
          redesignImpact: 'Soporte elevador para notebook + teclado/mouse USB externos + ajuste lumbar y apoyapiés → ROSA baja de 6 a 2 (Aceptable).',
        },
        redesignComparison: {
          title: 'Transformación del puesto de oficina con bajo presupuesto',
          beforeLabel: 'Notebook directa sobre escritorio (ROSA 6)',
          afterLabel: 'Elevador + periféricos externos + ajuste silla (ROSA 2)',
          metrics: [
            { factor: 'Altura visual de pantalla', beforeVal: 'Mirada −28° hacia abajo', afterVal: 'Borde superior a nivel ojo', improvement: 'Elimina sobrecarga cervical' },
            { factor: 'Sección C · Teclado/Mouse', beforeVal: 'Muñecas en extensión', afterVal: 'Codos 90° neutros', improvement: 'Previene tenosinovitis' },
            { factor: 'Puntaje Final ROSA', beforeVal: '6 (Intervenir ≥ 5)', afterVal: '2 (Aceptable)', improvement: 'Cumple SRT 886/15' },
          ],
        },
        photoAsset: {
          src: 'diagram:u10_rosa_pvd_informe',
          alt: 'Comparativa puesto PVD correcto bajo ROSA e IRAM 3753 vs teletrabajo en notebook sin atril',
          caption: 'Diferencia postural y de puntuación ROSA entre operar notebook sin soporte (ROSA = 7) y estación ergonómica IRAM 3753 (ROSA = 2).',
        },
        narrationScript:
          'Para terminar el recorrido de formación profesional, integramos todo lo aprendido en el circuito legal de la Resolución SRT 886 barra 15. Cada método que estudiaste —RULA, REBA, NIOSH, Snook, OCRA, TGBH o ROSA— alimenta la Planilla 3 cuando la Planilla 2 marcó riesgo No Tolerable. Y al redactar tu Planilla 4 o informe de auditoría, aplicá la jerarquía del libro: priorizá el peligro crítico inminente y atacá siempre la causa física en la fuente antes de limitarte a dar charlas capacitadoras.',
      },
      {
        id: 'u10_s3',
        stepTag: '3. Práctica ROSA + Cierre',
        title: 'Laboratorio ROSA con Katy 3D y Evaluación Final del Curso',
        subtitle: 'Ajustá Silla, Monitor, Periféricos y horas de exposición para llevar el puesto por debajo de 5 puntos',
        argentinaNormNote:
          'Al aprobar los 10 exámenes con ≥ 80 % habilitás tu Certificado Académico verificable del curso.',
        keyPoints: [
          {
            heading: 'Inspeccioná la postura sentada en Katy 3D',
            detail:
              'Verificá ángulo recto de codos sobre escritorio, rodillas equilibradas a 90° y pies apoyados antes de rendir el último examen.',
          },
        ],
        avatarDefaultView: 'left',
        showProlongationHighlight: false,
        avatar3DPresets: [
          {
            id: 'rosa_lab',
            label: 'Puesto Oficina con PVD',
            caption: 'Katy sentada con pies firmes, rodillas a 90° y codos alineados frente al teclado y monitor.',
            cameraView: 'left',
            sceneProp: 'office_rosa',
            seated: true,
            highlightKeys: ['neck', 'trunk', 'forearmL'],
            paramsPatch: { neckFlexDeg: 10, trunkFlexDeg: 4, shoulderLFlexDeg: 12, elbowLFlexDeg: 85 },
          },
        ],
        interactiveLab: 'rosa_office_sim',
        narrationScript:
          'Completá este último laboratorio ajustando las tres secciones de ROSA y comprobando cómo bajar el riesgo por debajo de cinco puntos. Cuando te sientas listo, rendí el examen final de la unidad diez para emitir tu certificado de aprobación del curso.',
      },
      {
        id: 'u10_s4',
        stepTag: '4. IRAM 3753 y Doble Pantalla',
        title: 'Norma IRAM 3753, estaciones de doble monitor y trabajo alterno pie-sentado',
        subtitle: 'Requisitos legales del mobiliario de oficina en Argentina y prevención de torsión cervical',
        argentinaNormNote:
          'La norma IRAM 3753 especifica las exigencias mecánicas, dimensiones antropométricas y estabilidad mínima (base 5 patas) de sillas de oficina.',
        keyPoints: [
          {
            heading: 'Especificaciones clave de la norma IRAM 3753',
            detail:
              'Base de 5 apoyos con ruedas adecuadas al piso, cilindro neumático regulable (aprox. 40–52 cm), apoyo lumbar regulable en altura/profundidad y borde delantero curvo tipo cascada para no comprimir el hueco poplíteo.',
          },
          {
            heading: 'Configuración correcta de doble monitor',
            detail:
              'Si ambos monitores se usan 50 % y 50 %, colocalos centrados en ángulo suave en V frente al eje nasal; si uno es principal (80 %) y el otro auxiliar (20 %), centrá el principal derecho frente a vos.',
          },
          {
            heading: 'Alternancia postural sentado-de pie (Sit-Stand)',
            detail:
              'En puestos de monitoreo continuo, alternar bloques de 45 min sentado con 15 min de pie reduce la presión intradiscal lumbar y el estancamiento venoso.',
          },
        ],
        photoAsset: {
          src: rosaOficinaImg,
          alt: 'Estación de trabajo administrativa con silla ergonómica IRAM 3753 y pantalla alineada',
          caption: 'Auditoría de sección A (silla) y sección B (pantalla y periféricos) en puesto administrativo con PVD.',
          annotationKind: 'oficina_rosa',
        },
        narrationScript:
          'En Argentina, además de puntuar el puesto con el método ROSA, verificamos que la silla cumpla con los requisitos constructivos de la norma IRAM tres mil setecientos cincuenta y tres: base de cinco radios estable, regulación neumática de altura, borde delantero redondeado y soporte lumbar efectivo. Además, si el usuario opera con dos pantallas en igual proporción, deben formar un ángulo suave centrado frente a la mirada para evitar micro-torsiones cervicales durante ocho horas.',
      },
      {
        id: 'u10_s5',
        stepTag: '5. Expediente Final SRT 886/15',
        title: 'Ensamble integral de las Planillas 1 a 4 y cierre de auditoría profesional',
        subtitle: 'Trazabilidad completa ante ART, Medicina del Trabajo y Superintendencia de Riesgos del Trabajo',
        argentinaNormNote:
          'El expediente ergonómico anual bajo Res. SRT 886/15 carece de validez jurídica si se omiten firmas, fechas ciertas o seguimiento de eficacia en Planilla 4.',
        keyPoints: [
          {
            heading: 'Los 4 documentos encadenados del expediente',
            detail:
              'Planilla 1 (Censo de puestos/tareas) → Planilla 2 (Screening inicial SÍ/NO) → Planilla 3 (Evaluación cuantitativa específica: RULA/REBA/NIOSH/Snook/OCRA/TGBH/ROSA + anexos Kinovea) → Planilla 4 (Cronograma de mejoras y verificación).',
          },
          {
            heading: 'Criterio de cierre de la cátedra',
            detail:
              'Toda medida correctiva propuesta en Planilla 4 debe indicar el puntaje inicial, la intervención física concreta y el puntaje esperado post-rediseño.',
          },
        ],
        interspersedQuestion: {
          id: 'iq_u10_s5',
          question:
            'Durante una inspección en una oficina administrativa, detectás que un puesto obtiene ROSA = 7 por uso de notebook sin soporte y silla rígida sin lumbar. ¿En qué documento oficial de la Res. SRT 886/15 asentás el puntaje ROSA y en cuál los plazos de compra del elevador y silla IRAM 3753?',
          options: [
            'Todo en la Planilla 1.',
            'El puntaje ROSA y capturas se documentan en la Planilla 3 (Evaluación de Riesgo), mientras que la compra del elevador, periféricos y silla IRAM 3753 con fecha límite se asientan en la Planilla 4.',
            'En la Planilla 2 únicamente.',
            'En el anexo del TGBH.',
          ],
          correctIndex: 1,
          explanationEs:
            '¡Excelente cierre! La Planilla 3 contiene el cálculo del método internacional y la Planilla 4 compromete legalmente las medidas de ingeniería, responsables y plazos de ejecución.',
        },
        photoAsset: {
          src: 'diagram:u01_srt886_flujo',
          alt: 'Cierre pericial integrado con Planillas 1 a 4 de la Res. SRT 886/15',
          caption: 'Resumen integral del protocolo legal SRT 886/15 para cerrar tu informe técnico profesional.',
        },
        narrationScript:
          'Llegamos al cierre del curso universitario. Ya dominás la identificación de peligros frente a la evaluación del riesgo, la fotogrametría correcta con Kinovea por prolongación, la biomecánica lumbar de los cinco kilos, RULA, REBA, NIOSH y la tabla doscientos noventa y cinco, Snook y Ciriello, OCRA, estrés y confort térmico industrial en plantas textiles, y ROSA. Con esta última pregunta integrás las planillas tres y cuatro antes de rendir tu examen final y emitir tu certificado profesional.',
      },
    ],
    quiz: [
      {
        id: 'q_u10_1',
        question: 'En el método ROSA (Oficinas y PVD), ¿a partir de qué puntaje final (escala 1–10) se considera necesaria una intervención ergonómica inmediata?',
        options: ['A partir de 2 puntos', 'A partir de 5 puntos (ROSA ≥ 5)', 'Únicamente en 10 puntos', 'No existe puntaje umbral'],
        correctIndex: 1,
        explanationEs:
          'Sonne et al. (2012) establecieron que ROSA ≥ 5 presenta correlación significativa con síntomas musculoesqueléticos y exige corrección.',
      },
      {
        id: 'q_u10_2',
        question: '¿Cómo debe ubicarse la pantalla principal respecto a los ojos en un puesto evaluado con ROSA?',
        options: [
          'Por encima de la cabeza a 15° arriba.',
          'Con el borde superior del área visible a la altura ocular (o levemente por debajo) y a distancia de brazo (~45–75 cm).',
          'Siempre apoyada plana sobre la mesa en una notebook.',
          'Girada 45° hacia un lateral del escritorio.',
        ],
        correctIndex: 1,
        explanationEs:
          'El borde superior a nivel de los ojos produce un ángulo visual cómodo ligeramente descendente sin exigir flexión ni extensión cervical.',
      },
      {
        id: 'q_u10_3',
        question: 'En ROSA, ¿qué espacio libre debe quedar entre el borde delantero del asiento y el hueco poplíteo (parte posterior de la rodilla)?',
        options: [
          '0 cm presionando contra la pantorrilla.',
          'Aproximadamente 7,5 cm (~3 dedos) para evitar compresión circulatoria.',
          'Más de 25 cm dejando el muslo sin apoyo.',
          'No se evalúa.',
        ],
        correctIndex: 1,
        explanationEs:
          'Un asiento demasiado profundo comprime los vasos sanguíneos posteriores de la rodilla u obliga a perder el respaldo lumbar.',
      },
      {
        id: 'q_u10_4',
        question: 'Si una trabajadora opera una notebook 7 horas diarias apoyada directo en la mesa sin accesorios, ¿qué solución corrige simultáneamente Monitor y Teclado/Mouse en ROSA?',
        options: [
          'Elevar la notebook sobre un soporte hasta nivel ocular y conectar teclado y mouse externos independientes.',
          'Bajar la silla hasta el suelo.',
          'Quitar el respaldo.',
          'Sostener el teléfono con el hombro.',
        ],
        correctIndex: 0,
        explanationEs:
          'Separar la pantalla del teclado es indispensable en uso prolongado de laptop (> 1 h) para alinear cuello y muñecas a la vez.',
      },
      {
        id: 'q_u10_5',
        question: 'Dentro del circuito legal de la Res. SRT 886/15, ¿cuál es el orden correcto de las cuatro planillas oficiales y qué prioridad domina la Planilla 4?',
        options: [
          'Planilla 4 primero y Planilla 1 al final; la prioridad es capacitar sin modificar nada.',
          'Planilla 1 (Identificación) → Planilla 2 (Evaluación Inicial) → Planilla 3 (Evaluación de Riesgo por método internacional) → Planilla 4 (Medidas Correctivas priorizando ingeniería en la fuente).',
          'Planilla 3 reemplaza a todas las anteriores.',
          'Solo se entrega la Planilla 2 firmada.',
        ],
        correctIndex: 1,
        explanationEs:
          'El Programa de Ergonomía Integrado sigue la secuencia trazable 1 → 2 → 3 → 4, priorizando controles técnicos de ingeniería sobre medidas meramente administrativas.',
      },
    ],
  },
];

export const ARGENTINA_PROVINCES = [
  'Buenos Aires',
  'Ciudad Autónoma de Buenos Aires (CABA)',
  'Catamarca',
  'Chaco',
  'Chubut',
  'Córdoba',
  'Corrientes',
  'Entre Ríos',
  'Formosa',
  'Jujuy',
  'La Pampa',
  'La Rioja',
  'Mendoza',
  'Misiones',
  'Neuquén',
  'Río Negro',
  'Salta',
  'San Juan',
  'San Luis',
  'Santa Cruz',
  'Santa Fe',
  'Santiago del Estero',
  'Tierra del Fuego',
  'Tucumán',
];
