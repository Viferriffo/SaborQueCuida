/*
 * Recetas — parte 5: más desayunos, meriendas / once y bebidas.
 * Mismo formato que recetas-1.js. 'lema' es la línea corta que aparece en la portada.
 * Ninguna masa lleva polvo de hornear (contiene fosfatos): se usa levadura o claras batidas.
 */
window.RECETAS = window.RECETAS || [];
window.RECETAS.push(
// ===================== DESAYUNOS =====================
{
  id: 'huevos-revueltos-ciboulette', nombre: 'Huevos revueltos cremosos con ciboulette', lema: 'huevo · ciboulette · pan',
  comidas: ['cena', 'desayuno'], tiempo: 10, dificultad: 'Muy fácil', porciones: 1, recipiente: 'plato',
  desc: 'Una cena liviana y rápida: huevos revueltos a fuego bajo, cremosos y suaves, con ciboulette fresca y pimienta, sobre una tostada de pan sin sal con mantequilla.',
  ing: [['huevo', 50, '1 huevo', 'p'], ['clara', 33, '1 clara'], ['leche_almendra', 15, '1 cucharada'], ['mantequilla', 5, '1 cucharadita'], ['ciboulette', 3, '1 cucharada picada'], ['pan_sin_sal', 30, '1 rebanada delgada'], ['pimienta', 0.3, 'a gusto']],
  pasos: [
    'Bate el huevo, la clara y la leche de almendras con un tenedor, solo hasta mezclar.',
    'Derrite la mantequilla en un sartén chico a fuego BAJO.',
    'Vierte los huevos y revuelve lentamente con una espátula, formando pliegues grandes, 2–3 minutos.',
    'Retíralos del fuego cuando todavía se vean un poco húmedos (se terminan de cocinar solos).',
    'Sirve sobre el pan tostado con ciboulette y pimienta.'
  ],
  consejos: ['El fuego bajo es el secreto de unos huevos cremosos: con fuego alto quedan secos y gomosos.', 'Para el desayuno en etapas 3–5, la mitad de esta porción con una tostada es suficiente proteína.'],
  tags: ['Rápido', 'Vegetariano']
},
{
  id: 'avena-remojada-frutillas', nombre: 'Avena remojada con frutillas', lema: 'avena · frutillas · miel',
  comidas: ['desayuno'], tiempo: 5, dificultad: 'Muy fácil', porciones: 1, recipiente: 'bowl',
  desc: 'Avena que se deja remojando toda la noche en bebida de almendras y yogur, y en la mañana se sirve fría con frutillas frescas, miel y canela. Sin cocinar y lista al despertar.',
  ing: [['avena', 30, '⅓ taza'], ['leche_almendra', 120, '½ taza'], ['yogur', 40, '2 cucharadas'], ['frutilla', 70, '5 frutillas'], ['miel', 7, '1 cucharadita'], ['canela', 0.3, 'una pizca'], ['vainilla', 2, 'unas gotas']],
  pasos: [
    'En un frasco o pocillo, mezcla la avena, la leche de almendras, el yogur, la vainilla y la canela.',
    'Tapa y refrigera toda la noche (mínimo 4 horas).',
    'En la mañana, revuelve (si está muy espesa, agrega un chorrito de leche de almendras).',
    'Cubre con las frutillas en láminas y un hilo de miel.'
  ],
  consejos: ['La avena tiene bastante fósforo: mantén la porción en ⅓ de taza.'],
  tags: ['Para llevar', 'Vegetariano']
},
{
  id: 'tostadas-queso-crema-pepino', nombre: 'Tostadas con queso crema, pepino y ciboulette', lema: 'pan · queso crema · pepino',
  comidas: ['desayuno', 'merienda'], tiempo: 5, dificultad: 'Muy fácil', porciones: 1, recipiente: 'tabla',
  desc: 'Pan sin sal tostado con una capa fina de queso crema, láminas de pepino, ciboulette y pimienta. Fresco, crujiente y muy rápido.',
  ing: [['pan_sin_sal', 50, '1 ½ rebanada'], ['queso_crema', 15, '1 cucharada'], ['pepino', 50, '¼ pepino'], ['ciboulette', 2, '1 cucharadita'], ['limon', 3, 'unas gotas'], ['pimienta', 0.2, 'a gusto']],
  pasos: [
    'Tuesta el pan.',
    'Corta el pepino en láminas muy finas (con pelador de papas quedan perfectas).',
    'Unta el queso crema en una capa fina, cubre con el pepino, unas gotas de limón, ciboulette y pimienta.'
  ],
  consejos: ['El queso crema tiene algo de sodio: úsalo en capa fina. Es mejor opción que los quesos maduros, que tienen mucho más sodio y fósforo.'],
  tags: ['Rápido', 'Vegetariano', 'Fresco']
},
{
  id: 'panqueques-manzana-canela', nombre: 'Panqueques de manzana y canela', lema: 'panqueques · manzana · canela',
  comidas: ['desayuno', 'merienda'], tiempo: 25, dificultad: 'Fácil', porciones: 4, recipiente: 'plato',
  desc: 'Panqueques gruesos y esponjosos con trocitos de manzana y canela, levados con claras batidas en vez de polvo de hornear. Se sirven con un hilo de miel.',
  ing: [['harina', 130, '1 taza'], ['huevo', 50, '1 huevo'], ['clara', 33, '1 clara'], ['leche_almendra', 180, '¾ taza'], ['manzana', 150, '1 manzana'], ['azucar', 15, '1 cucharada'], ['mantequilla', 15, '1 cucharada derretida'], ['canela', 1, '½ cucharadita'], ['vainilla', 3, '½ cucharadita'], ['miel', 28, '4 cucharaditas (para servir)']],
  pasos: [
    'Pela la manzana y córtala en cubitos muy pequeños.',
    'Mezcla la harina, el azúcar y la canela. Agrega la yema, la leche de almendras, la mantequilla derretida y la vainilla, y bate hasta que no queden grumos.',
    'Bate las 2 claras a nieve firme y agrégalas a la mezcla con movimientos envolventes, sin batir. Suma la manzana.',
    'Calienta un sartén antiadherente a fuego medio-bajo con unas gotas de aceite. Vierte ¼ taza de mezcla por panqueque.',
    'Cocina 2–3 minutos hasta que salgan burbujas, da vuelta y cocina 1–2 minutos más.',
    'Sirve con un hilo de miel.'
  ],
  consejos: ['El polvo de hornear contiene fosfatos: las claras a nieve hacen el mismo trabajo de esponjar.'],
  tags: ['Fin de semana', 'Dulce', 'Vegetariano']
},
{
  id: 'crema-arroz-canela', nombre: 'Crema de arroz con canela y pera', lema: 'arroz · canela · pera',
  comidas: ['desayuno', 'merienda'], tiempo: 25, dificultad: 'Fácil', porciones: 2, recipiente: 'bowl',
  desc: 'Un desayuno calentito y suave: arroz cocido lentamente en bebida de arroz con canela y vainilla, hasta quedar cremoso, servido con pera en cubitos.',
  ing: [['arroz', 50, '¼ taza'], ['leche_arroz', 250, '1 taza'], ['agua', 200, '¾ taza'], ['pera', 100, '½ pera'], ['azucar', 12, '1 cucharada'], ['canela', 1, '1 rama'], ['vainilla', 2, 'unas gotas']],
  pasos: [
    'Muele el arroz crudo unos segundos en la licuadora, hasta que quede como granitos partidos.',
    'Ponlo en una olla con el agua y la rama de canela, y cocina 10 minutos a fuego bajo.',
    'Agrega la bebida de arroz y el azúcar, y cocina 8–10 minutos más revolviendo, hasta que esté cremoso.',
    'Apaga, agrega la vainilla y retira la canela.',
    'Sirve tibio con la pera en cubitos y canela molida.'
  ],
  tags: ['Calentito', 'Vegano', 'Sin gluten']
},
{
  id: 'huevo-pochado-pimenton', nombre: 'Huevo pochado sobre pan con pimentón asado', lema: 'huevo · pimentón · pan',
  comidas: ['cena', 'desayuno'], tiempo: 15, dificultad: 'Media', porciones: 1, recipiente: 'plato',
  desc: 'Una cena liviana y elegante: un huevo pochado de yema blanda sobre pan sin sal tostado, con abundantes tiras de pimentón asado y un toque de orégano.',
  ing: [['huevo', 50, '1 huevo', 'p'], ['pan_sin_sal', 60, '2 rebanadas'], ['pimenton_rojo', 80, '½ pimentón asado'], ['aceite_oliva', 5, '1 cucharadita'], ['vinagre', 10, '1 cucharada (para el agua)'], ['oregano', 0.2, 'una pizca'], ['pimienta', 0.2, 'a gusto']],
  pasos: [
    'Asa el pimentón, pélalo y córtalo en tiras (puedes tenerlo listo del día anterior).',
    'Hierve agua en una olla chica con el vinagre y baja el fuego para que apenas burbujee.',
    'Rompe el huevo en una taza. Revuelve el agua formando un remolino y deja caer el huevo al centro.',
    'Cocina 3 minutos (yema blanda) o 4 minutos (yema más firme). Sácalo con una espumadera.',
    'Tuesta el pan, rocíalo con aceite, pon el pimentón y el huevo encima. Termina con orégano y pimienta.'
  ],
  consejos: ['Si tienes indicación de evitar yemas blandas, cocina el huevo 5 minutos.'],
  tags: ['Vegetariano', 'Sin lactosa']
},
{
  id: 'muffins-arandanos', nombre: 'Muffins de arándanos sin polvo de hornear', lema: 'arándanos · vainilla',
  comidas: ['desayuno', 'merienda'], tiempo: 35, dificultad: 'Media', porciones: 8, recipiente: 'tabla',
  desc: 'Muffins tiernos y aromáticos con arándanos que revientan al hornearse. Suben gracias a los huevos batidos con azúcar, sin polvo de hornear ni bicarbonato.',
  ing: [['harina', 160, '1 ¼ taza'], ['huevo', 100, '2 huevos'], ['azucar', 90, '½ taza'], ['mantequilla', 60, '4 cucharadas derretida'], ['leche_almendra', 60, '¼ taza'], ['arandano', 100, '⅔ taza'], ['limon', 5, 'ralladura de ½ limón'], ['vainilla', 5, '1 cucharadita']],
  pasos: [
    'Precalienta el horno a 180 °C y pon 8 pirotines en un molde de muffins.',
    'Bate los huevos con el azúcar a velocidad alta 6–8 minutos, hasta que estén muy espumosos, pálidos y tripliquen su volumen.',
    'Agrega la vainilla, la ralladura y la mantequilla derretida tibia en un hilo, batiendo suave.',
    'Incorpora la harina tamizada en 3 veces, alternando con la leche de almendras, con movimientos envolventes para no bajar la mezcla.',
    'Agrega los arándanos (pásalos antes por un poco de harina para que no se hundan).',
    'Llena los pirotines hasta ¾ y hornea 20–22 minutos, hasta que un palito salga seco.'
  ],
  consejos: ['El batido largo de los huevos es lo que hace subir los muffins: no lo acortes.', 'Se congelan muy bien de a uno.'],
  tags: ['Para la once', 'Congelable', 'Dulce']
},
{
  id: 'yogur-pina-menta', nombre: 'Yogur con piña, menta y avena tostada', lema: 'yogur · piña · menta',
  comidas: ['desayuno', 'merienda'], tiempo: 8, dificultad: 'Muy fácil', porciones: 1, recipiente: 'bowl',
  desc: 'Yogur natural con cubitos de piña fresca, menta picada y una cucharada de avena tostada con miel. Fresco y tropical.',
  ing: [['yogur', 100, '½ pote'], ['pina', 80, '½ taza en cubos'], ['avena', 10, '1 cucharada'], ['miel', 5, '1 cucharadita'], ['menta', 1, '3 hojitas']],
  pasos: [
    'Tuesta la avena en un sartén seco 2–3 minutos, revolviendo, hasta que huela a galleta. Agrega la miel, mezcla y deja enfriar.',
    'Pon el yogur en un pocillo, la piña encima y la menta picada.',
    'Termina con la avena tostada.'
  ],
  tags: ['Fresco', 'Vegetariano', 'Rápido']
},
{
  id: 'mermelada-frutillas-casera', nombre: 'Mermelada casera de frutillas', lema: 'frutillas · limón',
  comidas: ['desayuno', 'merienda'], tiempo: 40, dificultad: 'Fácil', porciones: 12, recipiente: 'taza',
  desc: 'Mermelada hecha en casa con frutillas, azúcar y limón, sin conservantes. Rinde un frasco para varios desayunos. Cada porción es 1 cucharada colmada.',
  ing: [['frutilla', 300, '2 tazas'], ['azucar', 120, '⅔ taza'], ['limon', 15, 'jugo de ½ limón']],
  pasos: [
    'Lava las frutillas, quítales el tallo y córtalas en cuartos.',
    'Ponlas en una olla con el azúcar y el limón, y deja reposar 15 minutos hasta que suelten jugo.',
    'Cocina a fuego medio-bajo 20–25 minutos, revolviendo seguido y aplastando un poco la fruta.',
    'Para saber si está lista, pon una gota en un plato frío: si al empujarla con el dedo se arruga, está lista.',
    'Envasa en un frasco limpio, tapa y deja enfriar. Guarda en el refrigerador hasta 3 semanas.'
  ],
  consejos: ['Úsala sobre pan sin sal, panqueques o yogur. Las frutillas son de las frutas más bajas en potasio.'],
  tags: ['Receta base', 'Vegano', 'Sin gluten']
},
// ===================== MERIENDAS / ONCE =====================
{
  id: 'queque-manzana-canela', nombre: 'Queque de manzana y canela', lema: 'manzana · canela',
  comidas: ['merienda', 'desayuno'], tiempo: 60, dificultad: 'Media', porciones: 10, recipiente: 'tabla',
  desc: 'Un queque húmedo y fragante con manzana rallada y canela, que sube con huevos bien batidos en vez de polvo de hornear. El acompañante perfecto para la once.',
  ing: [['harina', 180, '1 ½ taza'], ['huevo', 150, '3 huevos'], ['azucar', 140, '¾ taza'], ['manzana', 200, '1 ½ manzana'], ['mantequilla', 70, '5 cucharadas derretida'], ['canela', 3, '1 ½ cucharadita'], ['vainilla', 5, '1 cucharadita'], ['limon', 5, 'ralladura de ½ limón']],
  pasos: [
    'Precalienta el horno a 175 °C. Enmantequilla y enharina un molde de queque.',
    'Bate los huevos con el azúcar 8 minutos a velocidad alta, hasta que estén muy espumosos y pálidos.',
    'Agrega la vainilla, la ralladura y la mantequilla derretida tibia en un hilo.',
    'Mezcla la harina con la canela y agrégala tamizada en 3 veces, con movimientos envolventes.',
    'Pela y ralla las manzanas, escúrrelas apretando con las manos y agrégalas a la mezcla.',
    'Vierte en el molde y hornea 40–45 minutos, hasta que un palito salga seco. Deja enfriar 10 minutos antes de desmoldar.'
  ],
  consejos: ['Una tajada (1/10 del queque) es una porción.'],
  tags: ['Para la once', 'Dulce', 'Vegetariano']
},
{
  id: 'galletas-avena-canela', nombre: 'Galletas de avena y canela', lema: 'avena · canela · miel',
  comidas: ['merienda'], tiempo: 30, dificultad: 'Fácil', porciones: 16, recipiente: 'tabla',
  desc: 'Galletas crujientes por fuera y blanditas por dentro, de avena, mantequilla, canela y un toque de miel. Sin bicarbonato ni polvo de hornear.',
  ing: [['avena', 100, '1 taza'], ['harina', 80, '⅔ taza'], ['mantequilla', 80, '⅓ taza'], ['azucar', 80, '⅓ taza + 1 cda'], ['huevo', 50, '1 huevo'], ['miel', 14, '2 cucharaditas'], ['canela', 2, '1 cucharadita'], ['vainilla', 5, '1 cucharadita']],
  pasos: [
    'Precalienta el horno a 180 °C y cubre una bandeja con papel.',
    'Bate la mantequilla blanda con el azúcar y la miel hasta que esté cremosa. Agrega el huevo y la vainilla.',
    'Agrega la harina, la avena y la canela, y mezcla hasta formar una masa.',
    'Forma 16 bolitas, ponlas separadas en la bandeja y aplástalas un poco con un tenedor.',
    'Hornea 12–14 minutos, hasta que los bordes estén dorados. Déjalas enfriar en la bandeja (se endurecen al enfriar).'
  ],
  consejos: ['2 galletas son una buena porción para la once.'],
  tags: ['Para la once', 'Dulce', 'Vegetariano']
},
{
  id: 'kuchen-manzana', nombre: 'Kuchen de manzana', lema: 'manzana · masa casera',
  comidas: ['merienda'], tiempo: 75, dificultad: 'Media', porciones: 10, recipiente: 'tabla',
  desc: 'El kuchen del sur de Chile: una masa quebrada de mantequilla cubierta con láminas de manzana y una crema suave de huevo, azúcar y canela. Sin polvo de hornear.',
  ing: [['harina', 200, '1 ⅔ taza'], ['mantequilla', 100, '½ taza fría'], ['azucar', 110, '½ taza + 1 cda'], ['huevo', 100, '2 huevos'], ['manzana', 400, '3 manzanas'], ['crema', 60, '¼ taza'], ['canela', 2, '1 cucharadita'], ['vainilla', 5, '1 cucharadita'], ['agua', 30, '2 cucharadas frías']],
  pasos: [
    'Masa: mezcla la harina con 2 cucharadas de azúcar y la mantequilla fría en cubos, frotando con los dedos hasta que parezca arena. Agrega 1 huevo y el agua fría, y une sin amasar. Refrigera 20 minutos.',
    'Precalienta el horno a 180 °C. Estira la masa y forra un molde de 24 cm, subiendo por los bordes. Pincha la base con un tenedor.',
    'Pela las manzanas, córtalas en láminas finas y acomódalas sobre la masa como abanico.',
    'Bate el otro huevo con la crema, el resto del azúcar, la canela y la vainilla. Viértelo sobre las manzanas.',
    'Hornea 40–45 minutos, hasta que la masa esté dorada y la crema cuajada.',
    'Deja enfriar antes de cortar.'
  ],
  consejos: ['Una porción es 1/10 del kuchen. La manzana es una de las frutas más bajas en potasio.'],
  tags: ['Chileno', 'Para la once', 'Para visitas']
},
{
  id: 'peras-te-canela', nombre: 'Peras pochadas en té y canela', lema: 'pera · té · canela',
  comidas: ['merienda'], tiempo: 35, dificultad: 'Fácil', porciones: 4, recipiente: 'plato',
  desc: 'Peras enteras cocidas lentamente en un almíbar de té negro, canela, limón y azúcar, que les da un color dorado y un aroma delicioso. Se sirven tibias o frías.',
  ing: [['pera', 480, '4 peras chicas'], ['te', 600, '2 ½ tazas de té preparado'], ['azucar', 60, '⅓ taza'], ['canela', 2, '1 rama'], ['limon', 10, 'cáscara y unas gotas'], ['vainilla', 3, '½ cucharadita']],
  pasos: [
    'Prepara el té y ponlo en una olla donde quepan las peras paradas, con el azúcar, la canela, la cáscara de limón y la vainilla.',
    'Pela las peras dejándoles el tallo y corta una lámina fina de la base para que se paren.',
    'Ponlas en el almíbar, tapa y cocina a fuego bajo 20–25 minutos, dándolas vuelta de vez en cuando, hasta que un cuchillo entre fácilmente.',
    'Retira las peras y reduce el almíbar a fuego alto 5 minutos, hasta que espese un poco.',
    'Sirve cada pera con 1 cucharada del almíbar.'
  ],
  consejos: ['El almíbar no se bebe: usa solo una cucharada para decorar.'],
  tags: ['Postre', 'Vegano', 'Sin gluten']
},
{
  id: 'mousse-frutillas', nombre: 'Mousse de frutillas', lema: 'frutillas · claras',
  comidas: ['merienda'], tiempo: 20, dificultad: 'Media', porciones: 4, recipiente: 'taza',
  desc: 'Un postre aireado y rosado de frutillas licuadas, claras batidas y gelatina sin sabor. Liviano como una nube y muy fresco.',
  ing: [['frutilla', 250, '1 ½ taza'], ['clara', 66, '2 claras'], ['azucar', 60, '⅓ taza'], ['gelatina', 7, '1 sobre sin sabor'], ['limon', 10, 'unas gotas'], ['agua', 60, '¼ taza']],
  pasos: [
    'Hidrata la gelatina en el agua fría 5 minutos y luego disuélvela calentando 20 segundos en el microondas (sin hervir).',
    'Licúa las frutillas con la mitad del azúcar y el limón. Agrega la gelatina disuelta y mezcla.',
    'Bate las claras a nieve, agrega el resto del azúcar de a poco y bate hasta tener un merengue firme y brillante.',
    'Incorpora el puré de frutillas al merengue con movimientos envolventes, sin batir.',
    'Reparte en 4 copas y refrigera al menos 3 horas.'
  ],
  consejos: ['Las claras del merengue quedan crudas: usa huevos frescos o claras pasteurizadas.'],
  tags: ['Postre', 'Sin gluten', 'Sin lactosa']
},
{
  id: 'leche-asada', nombre: 'Leche asada (versión renal)', lema: 'leche · vainilla · caramelo',
  comidas: ['merienda'], tiempo: 60, dificultad: 'Fácil', porciones: 8, recipiente: 'taza',
  desc: 'El postre chileno de las abuelas, con su capa dorada por encima y caramelo en el fondo. Usamos mitad leche y mitad bebida de almendras para bajar el fósforo, y porciones en pocillos chicos.',
  ing: [['leche', 200, '¾ taza + 1 cda'], ['leche_almendra', 300, '1 ¼ taza'], ['huevo', 100, '2 huevos'], ['azucar', 110, '½ taza + 1 cda (con el caramelo)'], ['vainilla', 5, '1 cucharadita'], ['limon', 3, 'ralladura']],
  pasos: [
    'Caramelo: derrite 4 cucharadas de azúcar en un sartén a fuego medio, sin revolver, hasta que tome color dorado. Repártelo rápido en el fondo de 8 pocillos chicos.',
    'Precalienta el horno a 170 °C.',
    'Calienta la leche y la bebida de almendras con la ralladura de limón hasta que estén tibias.',
    'Bate los huevos con el resto del azúcar y la vainilla, sin hacer mucha espuma. Agrega la leche tibia de a poco, revolviendo.',
    'Cuela y reparte en los pocillos. Ponlos en una fuente con 2 cm de agua caliente (baño maría).',
    'Hornea 35–40 minutos, hasta que estén cuajados y dorados por encima. Enfría y refrigera.'
  ],
  consejos: ['La leche tiene bastante fósforo y potasio: mezclarla con bebida de almendras mantiene el sabor y baja la carga.'],
  tags: ['Chileno', 'Postre', 'Sin gluten']
},
{
  id: 'sopaipillas-horno', nombre: 'Sopaipillas al horno sin sal', lema: 'zapallo · masa · horno',
  comidas: ['merienda'], tiempo: 70, dificultad: 'Media', porciones: 8, recipiente: 'tabla',
  desc: 'Las sopaipillas de los días de lluvia, hechas con zapallo desmineralizado, levadura y sin sal, horneadas en vez de fritas. Se comen solas o "pasadas" en un almíbar de azúcar y canela.',
  ing: [['harina', 250, '2 tazas'], ['zapallo', 150, '1 trozo', 'l'], ['mantequilla', 40, '3 cucharadas derretida'], ['levadura', 4, '1 cucharadita'], ['azucar', 10, '2 cucharaditas'], ['agua', 40, 'unas cucharadas tibias'], ['aceite', 13, 'para pintar']],
  pasos: [
    'Desmineralizar el zapallo: pélalo, córtalo en cubos y déjalo en remojo 2 horas, cambiando el agua.',
    'Doble cocción: hiérvelo 5 minutos, bota el agua y cuécelo en agua nueva hasta que esté blando. Escúrrelo muy bien y muélelo.',
    'Disuelve la levadura y el azúcar en el agua tibia y deja 5 minutos hasta que espume.',
    'Mezcla la harina, el zapallo tibio, la mantequilla y la levadura. Amasa 5 minutos hasta tener una masa suave. Tapa y deja reposar 30 minutos.',
    'Precalienta el horno a 200 °C. Estira la masa de ½ cm, corta círculos de 8 cm y pínchalos con un tenedor.',
    'Ponlos en una bandeja, píntalos con aceite y hornea 15–18 minutos, hasta que estén dorados.'
  ],
  consejos: ['Para "sopaipillas pasadas", hierve 1 taza de agua con 3 cucharadas de azúcar y canela 10 minutos y sumérgelas 1 minuto.'],
  tags: ['Chileno', 'Para la once', 'Vegetariano']
},
{
  id: 'merengues-suspiros', nombre: 'Merengues (suspiros)', lema: 'claras · azúcar · vainilla',
  comidas: ['merienda'], tiempo: 100, dificultad: 'Fácil', porciones: 10, recipiente: 'tabla',
  desc: 'Merengues blancos, crujientes por fuera y que se deshacen en la boca. Solo llevan claras, azúcar, unas gotas de limón y vainilla: casi sin potasio ni fósforo.',
  ing: [['clara', 99, '3 claras'], ['azucar', 180, '1 taza'], ['limon', 3, 'unas gotas'], ['vainilla', 3, '½ cucharadita']],
  pasos: [
    'Precalienta el horno a 100 °C y cubre 2 bandejas con papel.',
    'Bate las claras con las gotas de limón hasta que estén espumosas.',
    'Agrega el azúcar de a una cucharada, batiendo a velocidad alta, hasta que el merengue esté firme, brillante y no se sienta el azúcar al frotarlo entre los dedos (8–10 minutos). Agrega la vainilla.',
    'Forma montoncitos con dos cucharas o con una manga.',
    'Hornea 80–90 minutos, hasta que estén secos y se despeguen solos del papel. Apaga y déjalos enfriar dentro del horno.'
  ],
  consejos: ['Guárdalos en un frasco hermético: con la humedad se ponen pegajosos.', 'Es un dulce: en diabetes, consúltalo antes.'],
  tags: ['Postre', 'Sin gluten', 'Sin lactosa']
},
{
  id: 'helado-frutilla-yogur', nombre: 'Helado casero de frutilla y yogur', lema: 'frutillas · yogur · miel',
  comidas: ['merienda'], tiempo: 10, dificultad: 'Muy fácil', porciones: 4, recipiente: 'taza',
  desc: 'Un helado cremoso que se hace en 5 minutos con frutillas congeladas, yogur y miel en la licuadora. Ideal para el verano.',
  ing: [['frutilla', 250, '1 ½ taza congeladas'], ['yogur', 150, '¾ taza'], ['miel', 30, '2 cucharadas'], ['vainilla', 3, '½ cucharadita']],
  pasos: [
    'Congela las frutillas cortadas en mitades al menos 4 horas antes.',
    'Pon en la procesadora o licuadora potente las frutillas congeladas, el yogur, la miel y la vainilla.',
    'Procesa a pulsos, bajando con una espátula, hasta que quede cremoso.',
    'Sirve de inmediato como helado suave, o congela 1 hora para que quede más firme.'
  ],
  consejos: ['Los helados cuentan como líquido: si tienes restricción, anótalo en el registro (unos 125 ml por porción).'],
  tags: ['Postre', 'Refrescante', 'Sin gluten']
},
{
  id: 'macedonia-frutas', nombre: 'Macedonia de frutas con menta', lema: 'manzana · uvas · sandía',
  comidas: ['merienda', 'desayuno'], tiempo: 10, dificultad: 'Muy fácil', porciones: 4, recipiente: 'bowl',
  desc: 'Una ensalada de frutas bajas en potasio: manzana, pera, uvas, piña y sandía en cubitos, con jugo de limón, un poco de miel y menta fresca.',
  ing: [['manzana', 150, '1 manzana'], ['pera', 120, '1 pera chica'], ['uva', 80, '½ taza'], ['pina', 120, '1 taza en cubos'], ['sandia', 160, '1 taza en cubos'], ['limon', 15, 'jugo de ½ limón'], ['miel', 14, '2 cucharaditas'], ['menta', 2, '5 hojitas']],
  pasos: [
    'Corta todas las frutas en cubitos parejos (las uvas en mitades).',
    'Mezcla el limón con la miel y la menta picada.',
    'Junta las frutas con el aliño y refrigera 15 minutos antes de servir.'
  ],
  consejos: ['Evita agregar plátano, naranja, kiwi, melón o damascos: son frutas altas en potasio.'],
  tags: ['Fresco', 'Vegano', 'Sin gluten']
},
// ===================== BEBIDAS =====================
{
  id: 'jugo-sandia-menta', nombre: 'Jugo de sandía con menta', lema: 'sandía · menta · limón',
  comidas: ['bebida'], tiempo: 5, dificultad: 'Muy fácil', porciones: 4, recipiente: 'vaso', liquido: 200,
  desc: 'Un jugo natural rosado y muy refrescante de sandía licuada con menta y limón. Sin azúcar agregada.',
  ing: [['sandia', 500, '3 tazas en cubos'], ['limon', 15, 'jugo de ½ limón'], ['menta', 2, '5 hojitas'], ['agua', 300, '1 ¼ taza fría con hielo']],
  pasos: [
    'Quita las pepas a la sandía.',
    'Licúa la sandía con la menta, el limón y el agua fría.',
    'Cuela si prefieres un jugo más liviano y sirve de inmediato.'
  ],
  notas: { dialisis: 'Cada vaso aporta ~200 ml de líquido.' },
  tags: ['Refrescante', 'Vegano', 'Sin azúcar']
},
{
  id: 'limonada-frutillas', nombre: 'Limonada de frutillas', lema: 'limón · frutillas',
  comidas: ['bebida'], tiempo: 5, dificultad: 'Muy fácil', porciones: 4, recipiente: 'vaso', liquido: 220,
  desc: 'Limonada natural licuada con frutillas, de un rosado intenso y sabor dulce-ácido.',
  ing: [['limon', 60, 'jugo de 2 limones'], ['frutilla', 120, '8 frutillas'], ['azucar', 40, '3 cucharadas'], ['agua', 800, '3 ⅓ tazas frías']],
  pasos: [
    'Licúa las frutillas con el jugo de limón, el azúcar y 1 taza de agua.',
    'Cuela, agrega el resto del agua fría y revuelve.',
    'Sirve con hielo y una frutilla en el borde del vaso.'
  ],
  notas: { dialisis: 'Cada vaso aporta ~220 ml de líquido.' },
  tags: ['Refrescante', 'Vegano']
},
{
  id: 'horchata-arroz', nombre: 'Horchata de arroz y canela', lema: 'arroz · canela · vainilla',
  comidas: ['bebida', 'merienda'], tiempo: 15, dificultad: 'Fácil', porciones: 4, recipiente: 'vaso', liquido: 220,
  desc: 'Una bebida cremosa y dulce hecha con arroz remojado, canela y vainilla, sin leche. Muy suave y fresca.',
  ing: [['arroz', 60, '⅓ taza'], ['canela', 2, '1 rama'], ['azucar', 40, '3 cucharadas'], ['vainilla', 3, '½ cucharadita'], ['agua', 900, '3 ¾ tazas']],
  pasos: [
    'Remoja el arroz con la canela en 2 tazas de agua toda la noche (mínimo 6 horas).',
    'Licúa todo (con la canela) 2 minutos, hasta que el arroz esté muy molido.',
    'Cuela con un colador fino o un paño, apretando bien.',
    'Agrega el resto del agua, el azúcar y la vainilla. Sirve muy fría con hielo y canela molida.'
  ],
  notas: { dialisis: 'Cada vaso aporta ~220 ml de líquido.' },
  tags: ['Vegano', 'Sin gluten', 'Refrescante']
},
{
  id: 'agua-pina-jengibre', nombre: 'Agua de piña y jengibre', lema: 'piña · jengibre',
  comidas: ['bebida'], tiempo: 25, dificultad: 'Fácil', porciones: 4, recipiente: 'vaso', liquido: 250,
  desc: 'Un agua fresca hecha con la cáscara y el corazón de la piña hervidos con jengibre: aprovecha lo que normalmente se bota y queda aromática y dulce.',
  ing: [['pina', 150, 'cáscara y corazón de ½ piña + unos cubitos'], ['jengibre', 10, '1 trozo de 3 cm'], ['azucar', 30, '2 cucharadas'], ['agua', 1000, '4 tazas']],
  pasos: [
    'Lava muy bien la piña antes de pelarla. Reserva la cáscara y el corazón.',
    'Hierve el agua con la cáscara, el corazón y el jengibre en láminas 15 minutos.',
    'Apaga, agrega el azúcar y deja enfriar.',
    'Cuela y sirve fría con unos cubitos de piña.'
  ],
  notas: { dialisis: 'Cada vaso aporta ~250 ml de líquido.' },
  tags: ['Aprovechamiento', 'Vegano', 'Refrescante']
},
{
  id: 'refresco-uva-limon', nombre: 'Refresco de uva y limón', lema: 'uvas · limón · menta',
  comidas: ['bebida'], tiempo: 5, dificultad: 'Muy fácil', porciones: 4, recipiente: 'vaso', liquido: 220,
  desc: 'Uvas licuadas con limón y agua fría, coladas, para un refresco morado y natural sin azúcar agregada.',
  ing: [['uva', 200, '1 ¼ taza'], ['limon', 15, 'jugo de ½ limón'], ['menta', 1, 'unas hojitas'], ['agua', 700, '3 tazas frías']],
  pasos: [
    'Lava las uvas y licúalas con el limón y 1 taza de agua.',
    'Cuela con un colador fino.',
    'Agrega el resto del agua fría y sirve con hielo y menta.'
  ],
  notas: { dialisis: 'Cada vaso aporta ~220 ml de líquido.' },
  tags: ['Refrescante', 'Vegano', 'Sin azúcar']
}
);
