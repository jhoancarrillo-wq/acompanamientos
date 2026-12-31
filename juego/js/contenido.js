// ─────────────────────────────────────────────────────────────
// CONTENIDO ACADÉMICO Y BANCO DE PREGUNTAS (diapositivas 1 a 21)
// Edite los textos entre comillas para actualizar la plataforma.
// ─────────────────────────────────────────────────────────────

const TIPOS = {
  bloque:      { nombre: "Acordes en bloque", def: "Sonidos simultáneos: estabilidad y claridad.", efecto: "Todas las notas del acorde suenan a la vez y sostienen la melodía.", dia: 5 },
  arpegio:     { nombre: "Arpegio", def: "Notas sucesivas: continuidad y movimiento.", efecto: "Las notas del acorde se despliegan una tras otra, subiendo y bajando.", dia: 5 },
  alberti:     { nombre: "Bajo de Alberti", def: "Grave, aguda, intermedia, aguda. Patrón típico del Clasicismo.", efecto: "La nota aguda del acorde reaparece cada dos corcheas.", dia: 6 },
  bajoacorde:  { nombre: "Bajo y acorde", def: "Un bajo en el tiempo fuerte y acordes en los tiempos siguientes.", efecto: "Alterna una nota grave sola con acordes: pulso y contraste definidos.", dia: 6 },
  ostinato:    { nombre: "Ostinato", def: "Célula rítmico-melódica repetida que genera impulso.", efecto: "El mismo diseño (aquí fundamental, quinta, octava, quinta) insiste sin cambiar.", dia: 7 },
  pedal:       { nombre: "Nota pedal", def: "El bajo permanece fijo mientras cambia la armonía.", efecto: "Do sigue en el bajo aunque el acorde pase de C a F/C.", dia: 7 },
  contrapunto: { nombre: "Contrapunto", def: "Una segunda línea melódica dialoga con la melodía principal.", efecto: "Dos líneas independientes: movimiento paralelo, contrario u oblicuo.", dia: 8 }
};

const FUNCIONES = [
  { n: "Función armónica", d: "Define las relaciones tonales de estabilidad y tensión." },
  { n: "Función rítmica", d: "Establece el pulso, la subdivisión y los acentos." },
  { n: "Función melódica", d: "Aporta líneas de bajo, respuestas o contramelodías." },
  { n: "Función expresiva", d: "Refuerza el carácter, la dinámica y la atmósfera." }
];

const DECISIONES = [
  { n: "Armonía", d: "Seleccionar acordes, funciones e inversiones." },
  { n: "Ritmo", d: "Elegir figuras, acentos y síncopas." },
  { n: "Bajo", d: "Definir fundamentales, inversiones y notas de paso." },
  { n: "Textura", d: "Decidir si las voces son simultáneas, alternadas o independientes." },
  { n: "Registro y timbre", d: "Separar planos y escoger instrumentos." },
  { n: "Dinámica y articulación", d: "Regular intensidad, ataque y duración." }
];

const PASOS = [
  { n: "Analizar la melodía", d: "Tonalidad, compás, frases y carácter." },
  { n: "Determinar la armonía", d: "Funciones y acordes compatibles." },
  { n: "Diseñar el bajo", d: "Fundamentales, inversiones y dirección." },
  { n: "Elegir un patrón", d: "Figuras y acentos según el estilo." },
  { n: "Distribuir los registros", d: "Equilibrio entre los planos sonoros." },
  { n: "Variar la textura", d: "Dinámica, articulación y densidad." },
  { n: "Escuchar y corregir", d: "Comprobar coherencia y musicalidad." }
];

// Actividad 1. Palabras sin tildes ni espacios.
const SOPA = [
  { p: "ARPEGIO", c: "Notas del acorde tocadas una tras otra." },
  { p: "BLOQUE", c: "Acorde cuyos sonidos son simultáneos." },
  { p: "ALBERTI", c: "Apellido del patrón grave, aguda, intermedia, aguda." },
  { p: "OSTINATO", c: "Célula rítmico-melódica que se repite." },
  { p: "PEDAL", c: "Nota que permanece mientras cambia la armonía." },
  { p: "CONTRAPUNTO", c: "Diálogo entre líneas melódicas independientes." },
  { p: "TONICA", c: "Función de estabilidad (I)." },
  { p: "SUBDOMINANTE", c: "Función de preparación (IV)." },
  { p: "DOMINANTE", c: "Función de tensión (V7)." },
  { p: "INVERSION", c: "Disposición con una nota distinta de la fundamental en el bajo." },
  { p: "TEXTURA", c: "Relación entre voces simultáneas, alternadas o independientes." },
  { p: "REGISTRO", c: "Zona de alturas que ayuda a separar los planos." },
  { p: "TIMBRE", c: "Color propio de cada instrumento." },
  { p: "SINCOPA", c: "Acento desplazado, habitual en la bossa nova." },
  { p: "DINAMICA", c: "Regula la intensidad." },
  { p: "PASILLO", c: "Género ecuatoriano en 3/4." }
];

// Actividad 2. La cuadrícula se arma sola con estas palabras.
const CRUCI = [
  { p: "CONTRAPUNTO", c: "Acompañamiento en el que una segunda línea melódica dialoga con la principal." },
  { p: "SANJUANITO", c: "Género ecuatoriano en 2/4, con células repetidas y acentos característicos." },
  { p: "DOMINANTE", c: "Función de tensión: G7 en Do mayor." },
  { p: "INVERSION", c: "Am/C es la primera ____ de La menor, porque conserva Do en el bajo." },
  { p: "OSTINATO", c: "Célula rítmico-melódica repetida que genera impulso." },
  { p: "ALBERTI", c: "Bajo de ____: grave, aguda, intermedia, aguda." },
  { p: "ARPEGIO", c: "Notas sucesivas del acorde: continuidad y movimiento." },
  { p: "PASILLO", c: "Género ecuatoriano en 3/4 con acentuación propia." },
  { p: "TEXTURA", c: "Decisión sobre voces simultáneas, alternadas o independientes." },
  { p: "TONICA", c: "Función de estabilidad (I)." },
  { p: "BLOQUE", c: "Acordes en ____: sonidos simultáneos." },
  { p: "PEDAL", c: "Nota que permanece en el bajo mientras cambia la armonía." },
  { p: "VALS", c: "En 3/4: bajo en el primer tiempo y acordes en el segundo y tercero." }
];

// Actividad 6. v = verdadero (true) o falso (false).
const VF = [
  { t: "El acompañamiento organiza el entorno sonoro en el que se desarrolla la melodía.", v: true, e: "Es la definición de la diapositiva 3: el acompañamiento sostiene y organiza lo que rodea a la melodía.", n: 1 },
  { t: "La función rítmica del acompañamiento establece el pulso, la subdivisión y los acentos.", v: true, e: "Esa es exactamente la función rítmica. La armónica, en cambio, define estabilidad y tensión.", n: 1 },
  { t: "En los acordes en bloque las notas suenan una después de otra.", v: false, e: "En bloque los sonidos son simultáneos. Las notas sucesivas forman un arpegio.", n: 1 },
  { t: "El bajo de Alberti sigue el orden grave, aguda, intermedia, aguda.", v: true, e: "En Do mayor: Do, Sol, Mi, Sol. Es un patrón típico del Clasicismo.", n: 1 },
  { t: "En el vals, el bajo suele ir en el primer tiempo y los acordes en el segundo y tercero.", v: true, e: "Es el esquema de bajo y acorde en compás de 3/4.", n: 1 },
  { t: "Una nota pedal cambia cada vez que cambia el acorde.", v: false, e: "Al contrario: la nota pedal permanece fija mientras la armonía cambia, por ejemplo de C a F/C.", n: 1 },
  { t: "En Do mayor, G7 cumple la función de dominante.", v: true, e: "G7 es el V7 de Do mayor: genera tensión y resuelve hacia C.", n: 1 },
  { t: "La subdominante es la función de mayor tensión.", v: false, e: "La subdominante (IV) prepara. La mayor tensión corresponde a la dominante (V7).", n: 1 },
  { t: "El sanjuanito se escribe habitualmente en 2/4.", v: true, e: "Compás binario de 2/4, con células repetidas y acentos característicos.", n: 1 },
  { t: "El pasillo ecuatoriano está en compás de 4/4.", v: false, e: "El pasillo está en 3/4, con una acentuación propia del género.", n: 1 },
  { t: "Ritmo armónico y patrón rítmico son lo mismo.", v: false, e: "El ritmo armónico es la frecuencia con que cambian los acordes. El patrón rítmico es cómo se articulan sus notas.", n: 2 },
  { t: "Un acorde puede durar un compás entero y articularse en ocho corcheas.", v: true, e: "Es la frase clave de la diapositiva 11: ritmo armónico lento con patrón rítmico activo.", n: 2 },
  { t: "Entre C y Am hay dos notas comunes: Do y Mi.", v: true, e: "C = Do, Mi, Sol. Am = La, Do, Mi. Comparten Do y Mi.", n: 2 },
  { t: "Am/C es La menor en estado fundamental.", v: false, e: "Am/C (vi6) es la primera inversión: la tercera del acorde, Do, está en el bajo.", n: 2 },
  { t: "Al pasar de C a Am/C, Sol sube a La por movimiento conjunto.", v: true, e: "Sol a La es una segunda ascendente. Do y Mi permanecen.", n: 2 },
  { t: "El movimiento oblicuo ocurre cuando las dos voces van en la misma dirección.", v: false, e: "En el oblicuo una voz permanece fija. Si ambas van en la misma dirección con el mismo intervalo, el movimiento es paralelo.", n: 2 },
  { t: "En la melodía de trabajo, la primera frase termina en dominante.", v: true, e: "El compás 4 está armonizado con G7 (V7), que deja la frase abierta.", n: 2 },
  { t: "Para diferenciar texturas basta con cambiar el tempo.", v: false, e: "La textura depende de cómo se relacionan las voces: simultáneas, alternadas o independientes. El tempo no la define.", n: 2 },
  { t: "En el procedimiento de siete pasos, el patrón se elige antes de analizar la melodía.", v: false, e: "Primero se analiza la melodía. El patrón es el cuarto paso, después de la armonía y el bajo.", n: 2 },
  { t: "El walking bass es un recurso propio del jazz.", v: true, e: "La diapositiva 12 asocia bossa nova y jazz con síncopas, bajos alternados o walking bass.", n: 2 },
  { t: "En la resolución V7–I de Do mayor, la sensible Si tiende a subir a Do.", v: true, e: "Si sube a Do y la séptima, Fa, baja a Mi.", n: 3 },
  { t: "En un ostinato sobre C con las notas Do, Sol, Do, Sol, la tercera del acorde está presente.", v: false, e: "Solo aparecen fundamental, quinta y octava. La tercera, Mi, tendría que darla la melodía u otra voz.", n: 3 },
  { t: "F/C puede funcionar como acorde sobre pedal de Do.", v: true, e: "Do es la quinta de F, por eso el bajo puede quedarse en Do. Es el ejemplo de la diapositiva 7.", n: 3 },
  { t: "Separar registros ayuda a que el acompañamiento no compita con la melodía.", v: true, e: "Registro y timbre son la quinta decisión del arreglista: separar planos.", n: 3 },
  { t: "Dos acordes por compás producen menor actividad armónica que uno cada dos compases.", v: false, e: "Es al revés: cuantos más cambios de acorde por compás, mayor actividad armónica.", n: 3 }
];

// Actividad 7. ex = géneros que comparten patrón y no pueden aparecer como distractores.
const GENEROS = {
  barroco:   { n: "Barroco", p: "Bajo continuo y contrapunto", e: "El bajo continuo guía la armonía y las voces dialogan en contrapunto.", ex: [] },
  clasico:   { n: "Clasicismo", p: "Bajo de Alberti y acordes", e: "El bajo de Alberti da movimiento sin tapar la melodía.", ex: [] },
  romantico: { n: "Romanticismo", p: "Arpegios amplios y fraseo expresivo", e: "Los arpegios abarcan un registro amplio y siguen el fraseo.", ex: ["balada"] },
  balada:    { n: "Balada", p: "Arpegios amplios y articulación expresiva", e: "Comparte con el Romanticismo el arpegio amplio al servicio del canto.", ex: ["romantico"] },
  vals:      { n: "Vals", p: "En 3/4: bajo en el primer tiempo, acordes en el segundo y tercero", e: "El bajo marca el tiempo fuerte y los acordes completan el compás de 3/4.", ex: ["pasillo"] },
  pasillo:   { n: "Pasillo ecuatoriano", p: "En 3/4: bajos y acordes con acentuación propia (dos corcheas, silencio, corchea, negra)", e: "Comparte el 3/4 con el vals, pero su célula de dos corcheas, silencio de corchea, corchea y negra le da identidad propia.", ex: ["vals"] },
  sanjuanito:{ n: "Sanjuanito", p: "En 2/4: células repetidas y acentos característicos", e: "Danza binaria de 2/4. Aquí suena la célula de dos corcheas y negra, reforzada por el bombo.", ex: [] },
  bossa:     { n: "Bossa nova", p: "Acordes en síncopa y bajo alternado", e: "Los acordes se adelantan o atrasan respecto del pulso mientras el bajo alterna fundamental y quinta.", ex: ["jazz"] },
  jazz:      { n: "Jazz", p: "Walking bass en negras", e: "El bajo camina en negras y conecta los acordes con notas de paso.", ex: ["bossa"] },
  cine:      { n: "Música cinematográfica", p: "Ostinatos, pedales y capas sonoras", e: "La repetición y el pedal crean tensión y atmósfera por capas.", ex: [] }
};

const RUBRICA = [
  { id: "armonia", n: "Coherencia armónica", i: "Acordes compatibles con melodía y funciones", p: 2 },
  { id: "ritmo", n: "Patrones rítmicos", i: "Figuras y compás correctos, patrón reconocible", p: 2 },
  { id: "bajo", n: "Conducción y bajo", i: "Enlaces, inversiones y línea de bajo coherentes", p: 2 },
  { id: "textura", n: "Diferenciación", i: "Tres texturas claramente distintas", p: 2 },
  { id: "creatividad", n: "Creatividad y musicalidad", i: "Equilibrio y adecuación expresiva", p: 1 },
  { id: "presentacion", n: "Presentación", i: "Notación legible y justificación clara", p: 1 }
];

const NIVELES = [
  { n: "Explorador musical", xp: 0 },
  { n: "Aprendiz de armonía", xp: 300 },
  { n: "Constructor de ritmos", xp: 700 },
  { n: "Diseñador de texturas", xp: 1150 },
  { n: "Maestro arreglista", xp: 1650 }
];

const CARACTERES = ["Sereno", "Solemne", "Fluido", "Danzante", "Enérgico", "Tenso", "Íntimo", "Misterioso", "Dialogante", "Nostálgico"];
