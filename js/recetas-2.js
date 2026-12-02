/* Recetas — parte 2: más almuerzos, cenas y acompañamientos. Ver formato en recetas-1.js */
window.RECETAS = window.RECETAS || [];
window.RECETAS.push(
{
  id: 'pescado-papillote', nombre: 'Pescado en papillote con verduras y limón',
  comidas: ['almuerzo', 'cena'], tiempo: 35, dificultad: 'Fácil', porciones: 2, recipiente: 'plato',
  desc: 'El pescado se cocina al vapor dentro de un paquetito de papel de horno junto con verduras en tiras, limón y hierbas. Al abrirlo en la mesa sale un aroma increíble. Muy liviano, jugoso y casi sin ensuciar.',
  ing: [['merluza', 100, '1 filete mediano (para 2)', 'p'], ['zapallo_italiano', 120, '½ zapallito'], ['zanahoria', 60, '½ zanahoria'], ['cebolla', 60, '⅓ cebolla'], ['pimenton_rojo', 50, '¼ pimentón'], ['limon', 20, '½ limón en rodajas'], ['aceite_oliva', 13, '1 cucharada'], ['ajo', 4, '1 diente'], ['hierbas', 1, 'tomillo o eneldo seco'], ['perejil', 4, '1 cucharada'], ['arroz', 100, '½ taza (crudo)'], ['agua', 250, '1 taza']],
  pasos: [
    'Cocina el arroz en agua sin sal, tapado y a fuego bajo, 15–18 minutos.',
    'Precalienta el horno a 200 °C. Corta todas las verduras en bastones o tiras muy finas (tipo juliana) para que se cocinen al mismo tiempo que el pescado.',
    'Corta 2 rectángulos grandes de papel de horno (unos 35 × 40 cm). En el centro de cada uno pon una cama de verduras.',
    'Pon encima la mitad del pescado, rocía con aceite, ajo laminado, hierbas, pimienta y 2 rodajas de limón.',
    'Cierra el paquete juntando los bordes largos y doblándolos varias veces, luego enrolla los extremos como un caramelo. Debe quedar bien sellado.',
    'Hornea 15 minutos sobre una bandeja. El paquete se inflará con el vapor.',
    'Abre con cuidado (sale vapor muy caliente), espolvorea perejil y sirve con el arroz.'
  ],
  consejos: ['Puedes usar cualquier pescado blanco fresco: merluza, reineta, corvina o tilapia.'],
  tags: ['Pescado', 'Liviano', 'Sin lactosa']
},
{
  id: 'fajitas-pollo', nombre: 'Fajitas de pollo en tortillas caseras sin sal',
  comidas: ['almuerzo', 'cena'], tiempo: 45, dificultad: 'Media', porciones: 2, recipiente: 'tabla',
  desc: 'Tortillas de harina hechas en casa (las compradas tienen mucha sal y polvo de hornear con fosfatos) rellenas de pollo salteado con pimentones y cebolla, comino y pimentón ahumado. Divertidas de armar en la mesa.',
  ing: [['harina', 100, '¾ taza + 1 cda'], ['aceite', 25, '2 cucharadas'], ['agua', 60, '¼ taza (tibia)'], ['pollo', 60, '½ filete', 'p'], ['pimenton_rojo', 80, '½ pimentón rojo'], ['pimenton_verde', 60, '⅓ pimentón verde'], ['cebolla', 80, '½ cebolla'], ['comino', 1, '½ cucharadita'], ['pimenton_dulce', 2, '1 cucharadita'], ['oregano', 0.5, 'una pizca'], ['ajo', 4, '1 diente'], ['limon', 15, 'jugo de ½ limón'], ['lechuga', 30, '2 hojas en tiras'], ['cilantro', 4, 'un puñadito']],
  pasos: [
    'Tortillas: mezcla la harina con 1 cucharada de aceite y el agua tibia. Amasa 5 minutos hasta tener una masa suave. Tapa y deja reposar 15 minutos.',
    'Divide en 4 bolitas y estira cada una con uslero lo más delgada posible (unos 18 cm).',
    'Cocina cada tortilla en un sartén seco y caliente 30–40 segundos por lado, hasta que se formen burbujas y manchitas doradas. Guárdalas dentro de un paño para que se mantengan blandas.',
    'Corta el pollo y las verduras en tiras. Mezcla el pollo con el comino, el pimentón dulce, el orégano, el ajo rallado y el limón.',
    'En un sartén bien caliente con el resto del aceite, saltea el pollo 4–5 minutos. Agrega los pimentones y la cebolla y saltea 3–4 minutos más (deben quedar un poco crujientes).',
    'Sirve todo al centro de la mesa con la lechuga y el cilantro, para que cada uno arme sus fajitas.'
  ],
  consejos: ['Evita las tortillas, panes pita y masas compradas: casi todas llevan sal y "leudantes" con fosfato de sodio.'],
  tags: ['Para compartir', 'Sin lactosa']
},
{
  id: 'empanadas-pollo', nombre: 'Empanadas de pollo al horno con masa casera sin sal',
  comidas: ['almuerzo', 'cena'], tiempo: 90, dificultad: 'Media', porciones: 6, recipiente: 'tabla',
  desc: 'Empanadas doradas con una masa casera de mantequilla sin sal y un relleno jugoso de pollo con mucha cebolla, pimentón y comino, al estilo de un pino. Una porción es 1 empanada; se acompaña muy bien con ensalada de lechuga o pepino.',
  ing: [['harina', 300, '2 ½ tazas'], ['mantequilla', 60, '4 cucharadas (sin sal)'], ['agua', 120, '½ taza (tibia)'], ['huevo', 25, '½ huevo batido (para pintar)'], ['pollo', 150, '1 pechuga pequeña', 'p'], ['cebolla', 250, '1 ½ cebolla grande'], ['pimenton_rojo', 80, '½ pimentón'], ['comino', 1, '½ cucharadita'], ['pimenton_dulce', 2, '1 cucharadita'], ['oregano', 1, '½ cucharadita'], ['aceite', 15, '1 cucharada'], ['ajo', 4, '1 diente']],
  pasos: [
    'Relleno (puede hacerse el día anterior): cuece la pechuga en agua 15 minutos, déjala entibiar y desmenúzala o pícala muy fino.',
    'En un sartén, calienta el aceite y cocina la cebolla y el pimentón picados en cubitos a fuego bajo 15 minutos, hasta que estén muy blandos. Agrega el ajo, el comino, el pimentón dulce y el orégano.',
    'Mezcla con el pollo y deja enfriar completamente (el relleno caliente rompe la masa).',
    'Masa: derrite la mantequilla en el agua tibia. Ponla sobre la harina y une con la mano hasta formar una masa lisa (5 minutos de amasado). Deja reposar tapada 20 minutos.',
    'Divide la masa en 6 bolitas y estíralas en círculos de 16–18 cm.',
    'Pon 2–3 cucharadas de relleno en cada círculo, pinta el borde con agua, dobla y cierra haciendo un repulgue o presionando con un tenedor.',
    'Pinta con el huevo batido y pincha con un tenedor. Hornea a 200 °C por 20–25 minutos, hasta que estén doradas.'
  ],
  consejos: ['Para un pino tradicional se usan aceitunas, pasas y huevo duro, pero las aceitunas son muy saladas y las pasas tienen mucho potasio: mejor omitirlas.', 'Se pueden congelar crudas y hornear directamente del congelador (agrega 10 minutos).'],
  tags: ['Para compartir', 'Congelable']
},
{
  id: 'charquican-renal', nombre: 'Charquicán renal',
  comidas: ['almuerzo'], tiempo: 70, dificultad: 'Media', porciones: 4, recipiente: 'plato',
  desc: 'El guiso chileno de siempre adaptado: carne picada en cubitos, zapallo, papas y zanahorias desmineralizadas, choclo y porotos verdes, con un sofrito de cebolla, ajo, comino y pimentón. Se aplasta un poco al servir. Tradicionalmente lleva un huevo frito encima (opcional).',
  ing: [['vacuno', 160, '1 bistec mediano', 'p'], ['papa', 400, '3 papas medianas', 'l'], ['zapallo', 400, '1 trozo grande', 'l'], ['zanahoria', 100, '1 zanahoria grande', 'l'], ['cebolla', 150, '1 cebolla'], ['choclo', 100, '¾ taza (congelado)'], ['poroto_verde', 100, '1 taza'], ['ajo', 8, '2 dientes'], ['pimenton_dulce', 2, '1 cucharadita'], ['comino', 1, '½ cucharadita'], ['oregano', 1, '½ cucharadita'], ['aceite', 20, '1 ½ cucharada'], ['agua', 300, '1 ¼ taza'], ['huevo', 200, '1 huevo frito por persona', 'o']],
  pasos: [
    'Desmineralizar (la noche anterior): pela y corta en cubos pequeños las papas, el zapallo y la zanahoria. Déjalos en remojo en abundante agua, cambiándola 2–3 veces.',
    'Doble cocción: hierve las verduras 5 minutos, bota el agua, y vuelve a hervir con agua nueva 5 minutos más. Escurre (quedarán a medio cocer).',
    'Corta la carne en cubitos muy pequeños (o pide carne picada a cuchillo).',
    'En una olla grande, calienta el aceite y dora la carne a fuego alto. Agrega la cebolla picada en cubitos y el ajo, y cocina 6 minutos.',
    'Agrega el pimentón dulce, el comino y el orégano, revuelve 30 segundos y suma las verduras desmineralizadas, los porotos verdes cortados, el choclo y el agua.',
    'Tapa y cocina a fuego bajo 20 minutos, revolviendo de vez en cuando, hasta que todo esté muy blando.',
    'Aplasta suavemente con un pisapapas dejando trozos (no debe quedar puré). Sirve caliente; si lo deseas, con un huevo frito encima.'
  ],
  consejos: ['Si agregas el huevo frito, sube la proteína y el fósforo de la porción: en etapas 3–5 sin diálisis, mejor solo en ocasiones especiales.', 'El zapallo tiene potasio moderado-alto: la desmineralización es importante en esta receta.'],
  notas: { dialisis: 'El huevo frito encima es una excelente forma de sumar proteína en diálisis. Ojo: con más carne, el potasio de la porción sube; reduce el zapallo a la mitad y reemplázalo por porotos verdes desmineralizados.' },
  tags: ['Chileno', 'Comida de casa', 'Sin lactosa']
},
{
  id: 'porotos-verdes-huevo', nombre: 'Porotos verdes salteados con huevo y arroz',
  comidas: ['almuerzo', 'cena'], tiempo: 30, dificultad: 'Fácil', porciones: 2, recipiente: 'plato',
  desc: 'Un plato humilde y delicioso: porotos verdes tiernos salteados con cebolla y un toque de pimentón dulce, mezclados con huevo revuelto y servidos con arroz blanco. Económico, rápido y muy sabroso.',
  ing: [['poroto_verde', 250, '2 ½ tazas', 'l'], ['huevo', 100, '2 huevos', 'p'], ['cebolla', 80, '½ cebolla'], ['arroz', 100, '½ taza (crudo)'], ['aceite', 15, '1 cucharada'], ['ajo', 4, '1 diente'], ['pimenton_dulce', 1, '½ cucharadita'], ['pimienta', 0.5, 'a gusto'], ['agua', 250, '1 taza']],
  pasos: [
    'Cocina el arroz en agua sin sal, tapado, 15–18 minutos.',
    'Corta los porotos verdes en trozos de 2–3 cm (o en tiras finas a lo largo). Hiérvelos 5 minutos, bota el agua, y vuelve a hervir con agua nueva 3 minutos. Escurre.',
    'En un sartén, calienta el aceite y sofríe la cebolla en pluma y el ajo 5 minutos.',
    'Agrega los porotos verdes y el pimentón dulce, y saltea 3 minutos.',
    'Bate los huevos con pimienta, viértelos sobre los porotos y revuelve suavemente hasta que cuajen (no los cocines de más para que queden jugosos).',
    'Sirve con el arroz al lado.'
  ],
  tags: ['Económico', 'Vegetariano', 'Sin lactosa']
},
{
  id: 'polenta-pollo-pimenton', nombre: 'Polenta cremosa con pollo en salsa de pimentón',
  comidas: ['almuerzo', 'cena'], tiempo: 40, dificultad: 'Fácil', porciones: 2, recipiente: 'plato',
  desc: 'Polenta suave y cremosa (sin queso), coronada con trocitos de pollo cocidos en una salsa de pimentón rojo, orégano y albahaca. Un plato dorado y rojo que alegra la mesa y reconforta.',
  ing: [['harina_maiz', 100, '⅔ taza'], ['agua', 500, '2 tazas'], ['mantequilla', 10, '2 cucharaditas'], ['leche_almendra', 100, '⅓ taza'], ['pollo', 80, '1 filete pequeño', 'p'], ['pimenton_rojo', 150, '1 pimentón'], ['cebolla', 80, '½ cebolla'], ['ajo', 4, '1 diente'], ['aceite_oliva', 13, '1 cucharada'], ['oregano', 1, '½ cucharadita'], ['albahaca', 4, '5 hojas']],
  pasos: [
    'Salsa: corta el pollo en cubos. En un sartén, calienta el aceite y dora el pollo 4 minutos. Retíralo.',
    'En el mismo sartén, cocina la cebolla y el pimentón en cubitos con el ajo 8 minutos a fuego medio, hasta que estén muy blandos.',
    'Licúa las verduras con ⅓ taza de agua para formar una salsa. Vuelve al sartén con el pollo y el orégano, y cocina 8 minutos a fuego bajo.',
    'Polenta: hierve el agua, baja el fuego y agrega la harina de maíz en forma de lluvia, batiendo con un batidor para que no se formen grumos.',
    'Cocina revolviendo 5–8 minutos (según el tipo de polenta), hasta que espese. Agrega la mantequilla y la bebida de almendras y revuelve hasta que quede cremosa.',
    'Sirve la polenta en el plato, haz un hueco y pon encima el pollo con salsa y la albahaca.'
  ],
  consejos: ['La polenta instantánea está lista en 3 minutos; revisa que no tenga sal ni "caldo" añadido.'],
  tags: ['Reconfortante']
},
{
  id: 'lasana-zapallo-italiano', nombre: 'Lasaña de zapallo italiano, carne y ricota',
  comidas: ['almuerzo'], tiempo: 90, dificultad: 'Elaborada', porciones: 5, recipiente: 'fuente',
  desc: 'Capas de pasta, zapallo italiano en láminas, salsa de carne con pimentón asado, ricota con albahaca y una bechamel liviana hecha con bebida de almendras. Una lasaña de domingo pensada para el riñón: sin quesos maduros ni salsa de tomate en exceso.',
  ing: [['fideos', 160, '8 láminas de lasaña'], ['zapallo_italiano', 400, '2 zapallitos'], ['carne_molida', 100, '½ taza', 'p'], ['ricota', 80, '⅓ taza'], ['cebolla', 120, '1 cebolla pequeña'], ['pimenton_rojo', 200, '1 pimentón grande'], ['ajo', 6, '2 dientes'], ['aceite_oliva', 20, '1 ½ cucharada'], ['albahaca', 6, '8 hojas'], ['oregano', 1, '½ cucharadita'], ['mantequilla', 15, '1 cucharada'], ['harina', 15, '2 cucharadas'], ['leche_almendra', 250, '1 taza'], ['nuez_moscada', 0.3, 'una pizca'], ['agua', 100, '½ taza']],
  pasos: [
    'Salsa de carne: sofríe en la mitad del aceite la cebolla y el ajo picados 5 minutos. Agrega la carne y cocínala desgranándola. Licúa el pimentón asado y pelado (ver receta de fideos con pimentón) con ½ taza de agua y agrégalo con el orégano. Cocina 10 minutos.',
    'Corta los zapallitos en láminas finas a lo largo, hiérvelas 2 minutos, bota el agua y sécalas sobre un paño.',
    'Bechamel liviana: derrite la mantequilla, agrega la harina y revuelve 1 minuto. Añade la bebida de almendras de a poco, batiendo, hasta que espese (5 minutos). Termina con nuez moscada.',
    'Mezcla la ricota con la albahaca picada y pimienta.',
    'Cuece las láminas de pasta si tu marca lo requiere (algunas van directo al horno).',
    'Arma en una fuente: un poco de salsa, láminas de pasta, zapallitos, salsa de carne, cucharaditas de ricota. Repite y termina con pasta cubierta con bechamel.',
    'Tapa con papel aluminio y hornea a 180 °C por 30 minutos; destapa y hornea 10 minutos más para dorar.',
    'Deja reposar 10 minutos antes de cortar en 5 porciones.'
  ],
  consejos: ['El queso parmesano, el mantecoso y el queso laminado tienen muchísimo sodio y fósforo. La ricota y la bechamel casera dan la cremosidad sin ese problema.'],
  tags: ['Domingo', 'Para lucirse', 'Congelable']
},
{
  id: 'pollo-verduras-asadas', nombre: 'Pollo al horno con verduras asadas al romero',
  comidas: ['almuerzo', 'cena'], tiempo: 50, dificultad: 'Fácil', porciones: 2, recipiente: 'fuente',
  desc: 'Todo en una sola fuente: pollo y verduras de colores (zapallo italiano, berenjena, pimentón y cebolla morada) asados con romero, ajo y un chorrito de vinagre, hasta quedar caramelizados. Se acompaña con pan sin sal para mojar en los jugos.',
  ing: [['pollo', 80, '1 filete pequeño', 'p'], ['zapallo_italiano', 150, '¾ zapallito'], ['berenjena', 150, '½ berenjena'], ['pimenton_rojo', 80, '½ pimentón'], ['cebolla_morada', 80, '½ cebolla morada'], ['aceite_oliva', 25, '2 cucharadas'], ['ajo', 6, '2 dientes'], ['romero', 2, '1 ramita'], ['hierbas', 1, 'tomillo seco'], ['vinagre', 10, '2 cucharaditas'], ['pan_sin_sal', 60, '2 rebanadas']],
  pasos: [
    'Precalienta el horno a 210 °C.',
    'Corta la berenjena en cubos y déjala 20 minutos en agua (pierde amargor y algo de potasio). Escúrrela y sécala bien.',
    'Corta el zapallito, el pimentón y la cebolla en trozos medianos. Ponlos en una fuente grande con la berenjena, 1 ½ cucharada de aceite, el ajo machacado, el romero y el tomillo. Mezcla bien y extiende en una sola capa.',
    'Hornea 20 minutos.',
    'Mientras, corta el pollo en trozos, úntalos con el resto del aceite y pimienta. Agrégalos a la fuente, entre las verduras.',
    'Hornea 15–20 minutos más, hasta que el pollo esté dorado y cocido, y las verduras caramelizadas.',
    'Rocía con el vinagre al sacar del horno y sirve con el pan.'
  ],
  consejos: ['Asar a alta temperatura carameliza los azúcares naturales de las verduras: es una de las mejores formas de dar sabor sin sal.'],
  tags: ['Una sola fuente', 'Sin lactosa']
},
{
  id: 'albondigas-pimenton', nombre: 'Albóndigas en salsa de pimentón con arroz',
  comidas: ['almuerzo', 'cena'], tiempo: 50, dificultad: 'Media', porciones: 3, recipiente: 'bowl',
  desc: 'Albondiguitas tiernas de carne con perejil y ajo, cocinadas lentamente en una salsa sedosa de pimentón rojo y cebolla con un toque de comino. Se sirven sobre arroz blanco. Un plato de los que gustan a grandes y chicos.',
  ing: [['carne_molida', 120, '½ taza', 'p'], ['clara', 33, '1 clara'], ['pan_sin_sal', 20, '1 rebanada (migas)'], ['cebolla', 150, '1 cebolla'], ['ajo', 6, '2 dientes'], ['perejil', 5, '1 cucharada'], ['pimenton_rojo', 200, '1 pimentón grande'], ['aceite_oliva', 20, '1 ½ cucharada'], ['oregano', 1, '½ cucharadita'], ['comino', 0.5, 'una pizca'], ['arroz', 150, '¾ taza (crudo)'], ['agua', 500, '2 tazas']],
  pasos: [
    'Remoja las migas de pan en 2 cucharadas de agua. Mezcla la carne con la clara, el pan remojado, ¼ de la cebolla rallada, la mitad del ajo, el perejil y el comino.',
    'Forma albondiguitas del tamaño de una nuez (salen unas 15). Si te mojas las manos, no se pegan.',
    'Dóralas en un sartén con 1 cucharada de aceite, moviéndolas para que se doren parejo. Retíralas.',
    'En el mismo sartén, cocina el resto de la cebolla y el pimentón picados con el resto del ajo 8 minutos. Licúa con 1 taza de agua.',
    'Vuelve la salsa al sartén con el orégano, agrega las albóndigas, tapa y cocina a fuego bajo 15 minutos.',
    'Cocina el arroz en el agua restante, sin sal, tapado 15–18 minutos.',
    'Sirve las albóndigas con su salsa sobre el arroz.'
  ],
  consejos: ['Las albóndigas crudas se pueden congelar en una bandeja y luego guardarlas en bolsa.'],
  tags: ['Favorito de todos', 'Sin lactosa', 'Congelable']
},
{
  id: 'salmon-limon-pepino', nombre: 'Salmón al horno con limón y ensalada de pepino',
  comidas: ['almuerzo', 'cena'], tiempo: 30, dificultad: 'Fácil', porciones: 2, recipiente: 'plato',
  desc: 'Un trozo pequeño de salmón horneado con limón, ajo y hierbas, con arroz blanco y una ensalada refrescante de pepino al vinagre con ciboulette. El salmón aporta grasas omega-3 muy buenas para el corazón.',
  ing: [['salmon', 80, '1 trozo pequeño (para 2)', 'p'], ['arroz', 100, '½ taza (crudo)'], ['limon', 20, '½ limón'], ['ajo', 4, '1 diente'], ['hierbas', 1, 'eneldo o tomillo seco'], ['aceite_oliva', 5, '1 cucharadita'], ['pepino', 150, '¾ pepino'], ['vinagre', 10, '2 cucharaditas'], ['azucar', 3, '½ cucharadita'], ['ciboulette', 4, '1 cucharada'], ['agua', 250, '1 taza']],
  pasos: [
    'Cocina el arroz en agua sin sal, tapado y a fuego bajo, 15–18 minutos.',
    'Ensalada: corta el pepino en rodajas muy finas. Mezcla el vinagre con el azúcar y 1 cucharada de agua, y aliña el pepino con la ciboulette. Refrigera mientras cocinas.',
    'Precalienta el horno a 200 °C. Pon el salmón en una fuente con papel de horno, rocía el aceite, el ajo rallado, las hierbas y el jugo de limón.',
    'Hornea 10–12 minutos, hasta que el centro esté opaco y se desprenda en láminas.',
    'Divide en 2 porciones y sirve con el arroz y la ensalada de pepino.'
  ],
  consejos: ['El salmón ahumado y el atún en lata tienen mucho sodio: prefiere siempre pescado fresco o congelado natural.'],
  tags: ['Pescado', 'Omega-3', 'Sin lactosa']
},
{
  id: 'ensalada-repollo-zanahoria', nombre: 'Ensalada de repollo y zanahoria al limón',
  comidas: ['almuerzo', 'cena'], tiempo: 15, dificultad: 'Muy fácil', porciones: 3, recipiente: 'bowl',
  desc: 'Acompañamiento crujiente y fresco: repollo en tiras finas y zanahoria rallada con un aliño de limón, aceite de oliva, una pizca de azúcar y ciboulette. Combina con cualquier carne, pescado o huevo.',
  ing: [['repollo', 200, '2 tazas en juliana'], ['zanahoria', 70, '1 zanahoria'], ['limon', 20, 'jugo de ½ limón'], ['aceite_oliva', 13, '1 cucharada'], ['ciboulette', 4, '1 cucharada'], ['azucar', 2, 'una pizca'], ['pimienta', 0.3, 'a gusto']],
  pasos: [
    'Corta el repollo en tiras lo más finas posible (con cuchillo bien afilado o mandolina).',
    'Si tu potasio está alto, deja el repollo en remojo en agua fría 1–2 horas y escúrrelo muy bien (además queda más crujiente).',
    'Ralla la zanahoria en el lado fino del rallador.',
    'Mezcla el limón, el aceite, el azúcar y la pimienta. Aliña la ensalada, agrega la ciboulette y deja reposar 10 minutos antes de servir.'
  ],
  tags: ['Acompañamiento', 'Vegetariano', 'Sin lactosa', 'Rápido']
},
{
  id: 'pure-papas-desmineralizado', nombre: 'Puré de papas desmineralizado (técnica base)',
  comidas: ['almuerzo', 'cena'], tiempo: 40, dificultad: 'Fácil', porciones: 2, recipiente: 'bowl',
  desc: 'La técnica más importante de la cocina renal explicada paso a paso: cómo preparar papas con mucho menos potasio para hacer un puré suave y cremoso. Sirve como acompañamiento de carnes, pescados y huevos.',
  ing: [['papa', 300, '2 papas medianas', 'l'], ['mantequilla', 14, '1 cucharada (sin sal)'], ['leche_almendra', 80, '⅓ taza'], ['nuez_moscada', 0.3, 'una pizca'], ['pimienta', 0.3, 'a gusto'], ['ciboulette', 4, '1 cucharada']],
  pasos: [
    'Pela las papas y córtalas en cubos pequeños o láminas finas (mientras más pequeños los trozos, más potasio se elimina).',
    'Lávalas bajo el chorro de agua y déjalas en remojo en una olla con agua tibia (al menos 10 veces el volumen de papas) durante 4 horas o toda la noche, cambiando el agua 2–3 veces.',
    'Escurre, pon en una olla con agua fría nueva y lleva a hervor. Cocina 5 minutos y bota toda el agua.',
    'Cubre con agua nueva y cocina 10–12 minutos más hasta que estén muy tiernas. Escurre bien.',
    'Muele en caliente con la mantequilla, la bebida de almendras tibia, la nuez moscada y la pimienta.',
    'Termina con ciboulette picada.'
  ],
  consejos: ['Según estudios del USDA, hervir papas en cubos reduce su potasio a la mitad, y ralladas hasta en un 75%. Solo remojarlas (sin hervir) casi no sirve.', 'Las papas "prefritas" congeladas o el puré en caja no han pasado por este proceso y suelen tener sal añadida.'],
  tags: ['Acompañamiento', 'Técnica básica', 'Vegetariano']
},
{
  id: 'arepitas-pollo', nombre: 'Arepitas sin sal con pollo desmechado',
  comidas: ['cena', 'desayuno'], tiempo: 40, dificultad: 'Media', porciones: 3, recipiente: 'tabla',
  desc: 'Arepitas doradas de harina de maíz, crujientes por fuera y suaves por dentro, rellenas de pollo desmechado con pimentón, cebolla, cilantro y limón. Una cena entretenida que se arma en la mesa.',
  ing: [['harina_maiz', 150, '1 taza (harina precocida)'], ['agua', 200, '¾ taza + 1 cda (tibia)'], ['aceite', 10, '2 cucharaditas'], ['pollo', 90, '1 filete pequeño', 'p'], ['cebolla', 40, '¼ cebolla'], ['pimenton_rojo', 40, '¼ pimentón'], ['cilantro', 4, 'un puñadito'], ['limon', 10, 'unas gotas']],
  pasos: [
    'Cuece el pollo en agua 15 minutos, déjalo entibiar y desmenúzalo con dos tenedores.',
    'Saltea la cebolla y el pimentón picados en 1 cucharadita de aceite 5 minutos. Mezcla con el pollo, el cilantro y el limón.',
    'Masa: pon el agua tibia en un bowl y agrega la harina de maíz poco a poco, mezclando con la mano. Amasa 2 minutos y deja reposar 5 minutos (debe quedar suave y no pegarse).',
    'Forma 6 bolitas y aplánalas en discos de 1 cm de grosor.',
    'Cocina en un sartén o plancha con un poquito de aceite a fuego medio, 6–7 minutos por lado, hasta que suenen huecas al golpearlas.',
    'Ábrelas con un cuchillo por un costado y rellénalas con el pollo.'
  ],
  consejos: ['La harina de maíz precocida para arepas no lleva sal; revisa la etiqueta de todos modos.'],
  tags: ['Para compartir', 'Sin lactosa', 'Sin gluten']
},
{
  id: 'omelette-claras-zapallito', nombre: 'Omelette de claras con zapallo italiano y hierbas',
  comidas: ['cena', 'desayuno'], tiempo: 15, dificultad: 'Fácil', porciones: 1, recipiente: 'plato',
  desc: 'Una cena liviana y rápida: omelette esponjoso de claras relleno de zapallo italiano salteado con cebolla, ciboulette y perejil, acompañado de una rebanada de pan sin sal tostado. Alto en proteína de calidad y muy bajo en fósforo.',
  ing: [['clara', 66, '2 claras', 'p'], ['zapallo_italiano', 80, '⅓ zapallito'], ['cebolla', 30, '2 cucharadas picada'], ['ciboulette', 3, '1 cucharada'], ['perejil', 2, '1 cucharadita'], ['aceite_oliva', 7, '½ cucharada'], ['pan_sin_sal', 40, '1 rebanada'], ['pimienta', 0.3, 'a gusto']],
  pasos: [
    'Ralla o corta el zapallito en cubitos pequeños. Saltéalo con la cebolla en la mitad del aceite 4 minutos hasta que esté tierno. Reserva.',
    'Bate las claras con un tenedor hasta que estén espumosas (no hace falta punto de nieve). Agrega la pimienta y las hierbas picadas.',
    'Calienta el resto del aceite en un sartén antiadherente pequeño a fuego medio. Vierte las claras y deja que cuajen 2 minutos, levantando los bordes para que el líquido corra hacia abajo.',
    'Cuando la superficie esté casi firme, pon el zapallito en una mitad y dobla el omelette por la mitad.',
    'Cocina 1 minuto más y sirve con el pan tostado.'
  ],
  consejos: ['Las claras también se venden pasteurizadas en caja: revisa que no tengan sal ni aditivos.'],
  tags: ['Rápido', 'Liviano', 'Vegetariano', 'Sin lactosa']
}
);
