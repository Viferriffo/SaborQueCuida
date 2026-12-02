/*
 * Recetas — parte 1: almuerzos y cenas.
 * Ingredientes: [id, gramos (total receta), medida casera, banderas]
 *   banderas: 'p' = proteína principal (la cantidad se ajusta según la etapa)
 *             'l' = se desmineraliza (remojo + doble cocción): se estima ~50% menos potasio
 *             'o' = opcional (no se suma a los nutrientes)
 * Ninguna receta lleva sal agregada: el sabor viene de hierbas, ajo, cítricos, vinagre y especias.
 */
window.RECETAS = window.RECETAS || [];
window.RECETAS.push(
{
  id: 'pollo-limon-hierbas', nombre: 'Pollo al limón con hierbas y arroz con zanahoria',
  comidas: ['almuerzo', 'cena'], tiempo: 40, dificultad: 'Fácil', porciones: 2, recipiente: 'plato',
  desc: 'Un clásico que nunca falla: pechuga de pollo dorada y bañada en una salsita de limón, ajo y romero, servida con un arroz suelto y perfumado con zanahoria y cebolla. El limón y las hierbas dan tanto sabor que no se extraña la sal.',
  ing: [['pollo', 80, '1 filete pequeño (para 2)', 'p'], ['arroz', 110, '½ taza + 1 cda (crudo)'], ['zanahoria', 70, '1 zanahoria mediana'], ['cebolla', 50, '⅓ de cebolla'], ['ajo', 8, '2 dientes'], ['limon', 30, 'jugo de 1 limón + ralladura'], ['aceite_oliva', 13, '1 cucharada'], ['romero', 2, '1 ramita'], ['oregano', 1, '½ cucharadita'], ['pimienta', 0.5, 'a gusto'], ['perejil', 5, '1 cucharada picada'], ['agua', 300, '1 ¼ taza']],
  pasos: [
    'Marina el pollo: córtalo en 2 filetes delgados (o pídele a la carnicería que los corte tipo escalopa). Ponlos en un plato con el jugo de medio limón, la ralladura, 1 diente de ajo picado, el orégano y pimienta. Deja reposar 15 minutos en el refrigerador.',
    'Mientras tanto, pica la cebolla en cubos pequeños y ralla la zanahoria en el lado grueso del rallador.',
    'En una olla, calienta la mitad del aceite y sofríe la cebolla 3 minutos a fuego medio hasta que esté transparente. Agrega la zanahoria y el arroz, y revuelve 1 minuto para que el arroz se nacare.',
    'Agrega el agua caliente, tapa y cocina a fuego bajo 15–18 minutos, hasta que el arroz absorba el líquido. Apaga y deja reposar tapado 5 minutos.',
    'En un sartén, calienta el resto del aceite con la ramita de romero y el otro diente de ajo laminado. Dora los filetes de pollo 4–5 minutos por lado, hasta que estén bien cocidos por dentro (sin partes rosadas).',
    'Al final, agrega al sartén el jugo de limón restante y 2 cucharadas de agua; raspa el fondo para despegar los jugos dorados y deja reducir 1 minuto.',
    'Sirve el arroz, encima el pollo, baña con la salsita de limón y espolvorea perejil fresco.'
  ],
  consejos: ['Compra pollo fresco sin marinar: los pollos "inyectados" o "con solución" contienen sal y fosfatos añadidos.', 'Rallar la cáscara del limón (solo la parte amarilla) aporta muchísimo aroma sin agregar minerales.'],
  tags: ['Clásico', 'Sin lactosa']
},
{
  id: 'fideos-pimenton-albahaca', nombre: 'Fideos con salsa de pimentón asado y albahaca',
  comidas: ['almuerzo', 'cena'], tiempo: 35, dificultad: 'Fácil', porciones: 2, recipiente: 'plato',
  desc: 'Una salsa roja cremosa y dulce hecha con pimentones asados en lugar de tomate (que tiene más potasio). Queda de un color intenso y un sabor ahumado que encanta, terminada con albahaca fresca y un toque de crema.',
  ing: [['fideos', 140, '1 ½ taza (pasta corta)'], ['pimenton_rojo', 240, '1 ½ pimentón rojo'], ['cebolla', 80, '½ cebolla'], ['ajo', 6, '2 dientes'], ['aceite_oliva', 20, '1 ½ cucharada'], ['albahaca', 6, '8–10 hojas'], ['crema', 30, '2 cucharadas'], ['pimienta', 0.5, 'a gusto'], ['agua', 60, '¼ taza']],
  pasos: [
    'Asa los pimentones: colócalos enteros sobre la llama de la cocina o en el horno a 220 °C, girándolos, hasta que la piel esté negra por todos lados (10–15 minutos en horno o 6–8 en llama).',
    'Ponlos en un bowl tapado con un plato 10 minutos (el vapor suelta la piel). Pélalos, quítales las semillas y córtalos en tiras.',
    'En un sartén, calienta el aceite y sofríe la cebolla picada 5 minutos a fuego medio-bajo. Agrega el ajo picado y cocina 1 minuto más sin que se queme.',
    'Pon en la licuadora el pimentón, el sofrito y ¼ taza de agua. Licúa hasta obtener una salsa lisa.',
    'Cuece los fideos en abundante agua SIN SAL según el paquete (8–10 minutos). Puedes poner una hoja de laurel en el agua para perfumarlos.',
    'Vuelve la salsa al sartén, agrega la crema y la pimienta, y calienta 2 minutos. Mezcla con los fideos escurridos.',
    'Sirve con hojas de albahaca fresca cortadas con las manos encima.'
  ],
  consejos: ['El pimentón rojo tiene la mitad de potasio que el tomate y muchísima vitamina C: es el mejor reemplazo para las salsas rojas.', 'Puedes asar varios pimentones juntos y guardarlos pelados en el refrigerador hasta 4 días.'],
  notas: { dialisis: 'En diálisis necesitas más proteína: agrega 80–100 g de pollo salteado en tiras por porción.' },
  tags: ['Vegetariano']
},
{
  id: 'merluza-costra-papas', nombre: 'Merluza al horno con costra de hierbas y papas doradas',
  comidas: ['almuerzo', 'cena'], tiempo: 50, dificultad: 'Media', porciones: 2, recipiente: 'plato',
  desc: 'Filetes de merluza cubiertos con una costra crujiente de pan sin sal, perejil, ajo y ralladura de limón, horneados junto a papas previamente desmineralizadas que quedan doradas por fuera y suaves por dentro.',
  ing: [['merluza', 100, '1 filete mediano (para 2)', 'p'], ['papa', 300, '2 papas medianas', 'l'], ['pan_sin_sal', 20, '1 rebanada (rallada)'], ['perejil', 6, '2 cucharadas picado'], ['ajo', 6, '2 dientes'], ['limon', 20, 'jugo de ½ limón + ralladura'], ['aceite_oliva', 20, '1 ½ cucharada'], ['pimenton_dulce', 1, '½ cucharadita'], ['pimienta', 0.5, 'a gusto']],
  pasos: [
    'Desmineralizar las papas (la noche anterior o 4 horas antes): pélalas, córtalas en cubos de 2 cm y déjalas en remojo en abundante agua (al menos 10 veces su volumen), cambiando el agua 2 o 3 veces.',
    'Doble cocción: pon las papas en una olla con agua fría abundante, lleva a hervor y cocina 5 minutos. Bota esa agua, cubre con agua nueva y cocina otros 5–7 minutos hasta que estén apenas tiernas. Escurre bien.',
    'Precalienta el horno a 200 °C. Mezcla las papas con 1 cucharada de aceite y el pimentón dulce, extiéndelas en una fuente y hornea 15 minutos.',
    'Prepara la costra: tritura el pan sin sal hasta hacerlo migas y mézclalo con el perejil, el ajo bien picado, la ralladura de limón, pimienta y el resto del aceite.',
    'Seca la merluza con papel absorbente, rocíala con el jugo de limón y colócala en la fuente junto a las papas. Cubre la parte superior con la costra presionando suavemente.',
    'Hornea 12–15 minutos más, hasta que el pescado se separe fácilmente en láminas con un tenedor y la costra esté dorada.',
    'Sirve de inmediato con un gajo de limón.'
  ],
  consejos: ['La doble cocción puede reducir el potasio de la papa en un 50% o más. Nunca uses el agua de cocción para salsas o sopas.', 'Revisa que la merluza no sea "congelada con fosfatos" o "glaseada con sal": compra filetes frescos o congelados sin aditivos.'],
  tags: ['Pescado', 'Sin lactosa']
},
{
  id: 'carne-jugo-pure', nombre: 'Carne al jugo con puré de papas desmineralizado',
  comidas: ['almuerzo', 'cena'], tiempo: 60, dificultad: 'Media', porciones: 2, recipiente: 'plato',
  desc: 'Comida de casa: trocitos de carne de vacuno cocinados lentamente con cebolla, zanahoria y hierbas hasta quedar tiernos y jugosos, acompañados de un puré cremoso hecho con papas a las que se les quitó buena parte del potasio.',
  ing: [['vacuno', 80, '1 bistec pequeño (para 2)', 'p'], ['papa', 300, '2 papas medianas', 'l'], ['cebolla', 100, '⅔ de cebolla'], ['zanahoria', 50, '½ zanahoria'], ['ajo', 4, '1 diente'], ['aceite', 13, '1 cucharada'], ['mantequilla', 14, '1 cucharada (sin sal)'], ['leche_almendra', 60, '¼ taza'], ['hierbas', 1, '1 hoja de laurel + pizca de tomillo'], ['nuez_moscada', 0.3, 'una pizca'], ['pimienta', 0.5, 'a gusto'], ['agua', 200, '¾ taza']],
  pasos: [
    'Desmineralizar las papas: pélalas, córtalas en cubos pequeños y déjalas en remojo al menos 4 horas (o toda la noche) en mucha agua, cambiándola 2–3 veces.',
    'Corta la carne en cubos pequeños o tiras finas (así rinde más visualmente en el plato). Pica la cebolla en pluma, la zanahoria en rodajas finas y el ajo.',
    'En una olla, calienta el aceite y sella la carne a fuego alto 2–3 minutos hasta dorar. Retírala.',
    'En la misma olla, baja el fuego y sofríe la cebolla 6–8 minutos hasta que esté dorada y blanda (aquí está el sabor del "jugo"). Agrega el ajo y la zanahoria.',
    'Vuelve la carne a la olla, agrega el laurel, el tomillo, pimienta y el agua. Tapa y cocina a fuego bajo 30–35 minutos, hasta que la carne esté tierna y quede una salsa espesita.',
    'Mientras, haz la doble cocción de las papas: hiérvelas 5 minutos, bota el agua, cubre con agua nueva y cocina 10–12 minutos hasta que estén muy tiernas. Escurre.',
    'Muele las papas calientes con la mantequilla, la bebida de almendras tibia y la nuez moscada hasta que el puré quede suave.',
    'Sirve el puré, haz un huequito al centro y pon la carne con su jugo.'
  ],
  consejos: ['Dorar bien la cebolla (sin quemarla) es el secreto para que el jugo tenga sabor sin necesidad de caldo en cubo, que tiene muchísima sal.', 'No uses "caldos en cubo" ni "sopas en sobre": un solo cubo puede tener más de 1.000 mg de sodio.'],
  tags: ['Clásico', 'Comida de casa']
},
{
  id: 'zapallitos-rellenos', nombre: 'Zapallitos italianos rellenos gratinados',
  comidas: ['almuerzo', 'cena'], tiempo: 50, dificultad: 'Media', porciones: 2, recipiente: 'fuente',
  desc: 'Zapallitos italianos ahuecados y rellenos con un sofrito de carne molida, arroz, pimentón y su propia pulpa, condimentados con orégano y comino, y gratinados con un poquito de ricota. Lucen muy bonitos en la mesa.',
  ing: [['zapallo_italiano', 360, '2 zapallitos medianos'], ['carne_molida', 80, '⅓ taza', 'p'], ['arroz', 30, '2 cucharadas (crudo)'], ['cebolla', 80, '½ cebolla'], ['ajo', 4, '1 diente'], ['pimenton_rojo', 40, '¼ pimentón'], ['aceite_oliva', 13, '1 cucharada'], ['oregano', 1, '½ cucharadita'], ['comino', 0.5, 'una pizca'], ['ricota', 20, '1 ½ cucharada'], ['perejil', 4, '1 cucharada'], ['agua', 100, '½ taza']],
  pasos: [
    'Cuece el arroz en agua sin sal 12 minutos (quedará al dente) y escúrrelo.',
    'Corta los zapallitos por la mitad a lo largo. Con una cucharita, retira la pulpa dejando un borde de ½ cm. Pica la pulpa en cubitos.',
    'Pon las "barquitas" de zapallito en agua hirviendo 3 minutos, retíralas y bota esa agua (así se ablandan y pierden algo de potasio).',
    'En un sartén, calienta el aceite y sofríe la cebolla, el pimentón y el ajo picados 5 minutos. Agrega la carne molida y cocina desgranándola hasta que pierda el color rosado.',
    'Suma la pulpa picada, el orégano, el comino y el arroz cocido. Cocina 3 minutos más y agrega el perejil.',
    'Rellena las barquitas, ponlas en una fuente con ½ taza de agua en el fondo y cubre cada una con un poquito de ricota.',
    'Hornea a 190 °C por 20 minutos, hasta que el zapallito esté tierno y la ricota dorada.'
  ],
  consejos: ['La ricota tiene mucho menos sodio que los quesos maduros (mantecoso, gauda, parmesano), que son muy salados y ricos en fósforo.'],
  tags: ['Para lucirse']
},
{
  id: 'arroz-salteado-pollo', nombre: 'Arroz salteado con pollo, huevo y jengibre',
  comidas: ['almuerzo', 'cena'], tiempo: 30, dificultad: 'Fácil', porciones: 2, recipiente: 'bowl',
  desc: 'Inspirado en el arroz chaufa, pero sin salsa de soya (que es pura sal). El sabor viene del jengibre fresco, el ajo, la cebollita y un toque agridulce de vinagre y azúcar. Rápido, colorido y muy aromático.',
  ing: [['arroz', 100, '½ taza (crudo)'], ['pollo', 60, '½ filete', 'p'], ['huevo', 50, '1 huevo'], ['pimenton_rojo', 60, '⅓ pimentón'], ['cebolla', 60, '⅓ cebolla'], ['ciboulette', 10, '3 cucharadas picado'], ['jengibre', 6, '1 trocito de 2 cm'], ['ajo', 6, '2 dientes'], ['aceite', 20, '1 ½ cucharada'], ['vinagre', 10, '2 cucharaditas'], ['azucar', 4, '1 cucharadita'], ['pimienta', 0.5, 'a gusto']],
  pasos: [
    'Cocina el arroz en agua sin sal y extiéndelo en una bandeja para que se enfríe (idealmente prepáralo el día anterior: el arroz frío queda más suelto al saltear).',
    'Corta el pollo en cubitos pequeños. Pica fino el ajo y ralla el jengibre. Corta el pimentón y la cebolla en cubitos y la ciboulette en rodajitas.',
    'Mezcla en una tacita el vinagre, el azúcar y 1 cucharada de agua: será tu "salsa" agridulce.',
    'Calienta un sartén grande o wok con la mitad del aceite a fuego alto. Saltea el pollo 4–5 minutos hasta dorar y cocinar por completo. Retíralo.',
    'Agrega el resto del aceite, el ajo y el jengibre (30 segundos), luego la cebolla y el pimentón (2 minutos).',
    'Corre las verduras a un lado, bate el huevo, viértelo en el espacio libre y revuelve hasta que cuaje en trocitos.',
    'Agrega el arroz frío y el pollo, saltea 3 minutos moviendo constantemente. Rocía la salsa agridulce, la pimienta y la ciboulette, mezcla y sirve.'
  ],
  consejos: ['Evita la salsa de soya, incluso la "light" o "reducida en sodio": sigue teniendo mucho sodio. El jengibre y el vinagre de arroz dan ese sabor "oriental".'],
  tags: ['Rápido', 'Sin lactosa']
},
{
  id: 'tortilla-papas', nombre: 'Tortilla de papas desmineralizadas',
  comidas: ['almuerzo', 'cena'], tiempo: 45, dificultad: 'Media', porciones: 3, recipiente: 'plato',
  desc: 'La tortilla de papas de toda la vida, adaptada: papas a las que se les quita potasio con remojo y doble cocción, cebolla dulce bien pochada y una mezcla de huevo y claras para controlar el fósforo. Jugosa por dentro y dorada por fuera.',
  ing: [['papa', 400, '3 papas medianas', 'l'], ['huevo', 100, '2 huevos'], ['clara', 99, '3 claras', 'p'], ['cebolla', 120, '1 cebolla pequeña'], ['aceite_oliva', 30, '2 cucharadas'], ['perejil', 4, '1 cucharada'], ['pimienta', 0.5, 'a gusto']],
  pasos: [
    'Desmineralizar: pela las papas, córtalas en láminas finas o cubos pequeños y déjalas en remojo en abundante agua 4 horas (o toda la noche), cambiando el agua 2–3 veces.',
    'Doble cocción: hierve las papas 5 minutos, bota el agua, cubre con agua nueva y cocina 5 minutos más (deben quedar firmes, no deshechas). Escurre y deja secar sobre un paño.',
    'En un sartén antiadherente de 20 cm, calienta 1 ½ cucharada de aceite y cocina la cebolla en pluma a fuego bajo 10 minutos, hasta que esté muy blanda y dulce.',
    'Agrega las papas y saltéalas con la cebolla 5 minutos para que tomen sabor y se doren un poco.',
    'Bate los huevos con las claras, la pimienta y el perejil picado. Agrega las papas con cebolla y deja reposar la mezcla 5 minutos.',
    'Calienta el resto del aceite en el sartén, vierte la mezcla y cocina a fuego medio-bajo 6–8 minutos, despegando los bordes con una espátula.',
    'Pon un plato grande encima, da vuelta la tortilla con decisión y deslízala de nuevo al sartén para cocinar el otro lado 4–5 minutos.',
    'Deja reposar 5 minutos antes de cortar en 3 porciones.'
  ],
  consejos: ['La clara de huevo es una proteína de excelente calidad y casi no tiene fósforo; la yema concentra el fósforo. Por eso combinamos huevos enteros con claras extra.', 'Puedes congelar las yemas sobrantes para hacer galletas o masas.'],
  tags: ['Vegetariano', 'Clásico', 'Sin lactosa']
},
{
  id: 'cerdo-romero-manzana', nombre: 'Lomo de cerdo al romero con manzanas asadas',
  comidas: ['almuerzo', 'cena'], tiempo: 45, dificultad: 'Media', porciones: 2, recipiente: 'plato',
  desc: 'Medallones de lomo de cerdo sellados con romero y ajo, glaseados con miel y vinagre, y acompañados de manzanas asadas que aportan dulzor y frescura. Se sirve con arroz blanco. Una combinación agridulce irresistible.',
  ing: [['cerdo', 80, '2 medallones pequeños', 'p'], ['manzana', 180, '1 manzana grande'], ['arroz', 100, '½ taza (crudo)'], ['cebolla', 60, '⅓ cebolla'], ['romero', 3, '2 ramitas'], ['ajo', 6, '2 dientes'], ['aceite_oliva', 15, '1 cucharada'], ['miel', 10, '½ cucharada'], ['vinagre', 10, '2 cucharaditas'], ['pimienta', 0.5, 'a gusto'], ['agua', 250, '1 taza']],
  pasos: [
    'Cocina el arroz en el agua sin sal, a fuego bajo y tapado, 15–18 minutos. Deja reposar.',
    'Corta la manzana en 8 gajos (con cáscara) y la cebolla en gajos gruesos. Ponlos en una fuente con la mitad del aceite y 1 ramita de romero. Hornea a 200 °C por 20 minutos.',
    'Seca los medallones de cerdo y frótalos con pimienta y ajo picado.',
    'En un sartén, calienta el resto del aceite con el otro romero y sella el cerdo 3–4 minutos por lado a fuego medio-alto, hasta que esté cocido por dentro (sin líquidos rosados).',
    'Mezcla la miel con el vinagre y 1 cucharada de agua. Viértelo en el sartén y deja que burbujee 1 minuto, girando la carne para que quede glaseada.',
    'Sirve el cerdo con las manzanas y cebollas asadas al lado, el arroz, y baña todo con el glaseado.'
  ],
  consejos: ['Elige lomo de cerdo fresco, nunca cerdo ahumado, chuletas "sazonadas", jamón, tocino ni salchichas: los embutidos tienen mucha sal y fosfatos añadidos.'],
  tags: ['Agridulce', 'Sin lactosa']
},
{
  id: 'pollo-curry-coliflor', nombre: 'Pollo al curry suave con coliflor y arroz',
  comidas: ['almuerzo', 'cena'], tiempo: 45, dificultad: 'Media', porciones: 2, recipiente: 'bowl',
  desc: 'Un guiso cremoso de pollo y coliflor perfumado con curry suave, cúrcuma y jengibre, que llena la cocina de aroma. Las especias hacen todo el trabajo de sabor. Se sirve sobre arroz blanco con cilantro fresco.',
  ing: [['pollo', 60, '½ filete', 'p'], ['coliflor', 250, '¼ de coliflor', 'l'], ['cebolla', 80, '½ cebolla'], ['ajo', 6, '2 dientes'], ['jengibre', 5, '1 trocito'], ['curry', 4, '2 cucharaditas'], ['curcuma', 1, '½ cucharadita'], ['crema', 40, '3 cucharadas'], ['aceite', 13, '1 cucharada'], ['arroz', 100, '½ taza (crudo)'], ['cilantro', 4, 'un puñadito'], ['agua', 400, '1 ½ taza (arroz + guiso)']],
  pasos: [
    'Corta la coliflor en ramitos pequeños, déjala en remojo 2 horas y hiérvela 5 minutos. Bota el agua (este paso reduce potasio).',
    'Cocina el arroz en agua sin sal, tapado, a fuego bajo 15–18 minutos.',
    'Corta el pollo en cubos. Pica la cebolla, el ajo y ralla el jengibre.',
    'En una olla, calienta el aceite y sofríe la cebolla 5 minutos. Agrega ajo, jengibre, curry y cúrcuma y revuelve 1 minuto: las especias "despiertan" con el calor y dan mucho más sabor.',
    'Agrega el pollo y cocina 4 minutos hasta sellar. Suma la coliflor y ½ taza de agua. Tapa y cocina 10 minutos a fuego bajo.',
    'Agrega la crema, mezcla y cocina 2 minutos más hasta que espese.',
    'Sirve sobre el arroz y termina con cilantro picado.'
  ],
  consejos: ['Revisa la etiqueta del curry: algunas mezclas comerciales traen sal. Busca "sin sal" o prepara tu mezcla con cúrcuma, comino, cilantro molido y jengibre.', 'Evita la leche de coco en lata en grandes cantidades: tiene bastante potasio.'],
  tags: ['Especiado']
},
{
  id: 'brochetas-pollo-cuscus', nombre: 'Brochetas de pollo y pimentones con cuscús al limón',
  comidas: ['almuerzo', 'cena'], tiempo: 40, dificultad: 'Fácil', porciones: 2, recipiente: 'plato',
  desc: 'Brochetas coloridas de pollo marinado en pimentón dulce, comino y limón, intercaladas con pimentones rojo y verde y cebolla morada, sobre un cuscús esponjoso con menta. Perfectas para la parrilla o el sartén.',
  ing: [['pollo', 60, '½ filete', 'p'], ['pimenton_rojo', 80, '½ pimentón rojo'], ['pimenton_verde', 80, '½ pimentón verde'], ['cebolla_morada', 80, '½ cebolla morada'], ['cuscus', 80, '⅓ taza + 1 cda'], ['limon', 20, 'jugo de ½ limón'], ['aceite_oliva', 20, '1 ½ cucharada'], ['pimenton_dulce', 2, '1 cucharadita'], ['comino', 1, '½ cucharadita'], ['ajo', 4, '1 diente'], ['menta', 4, '6–8 hojas'], ['agua', 150, '⅔ taza']],
  pasos: [
    'Si usas palitos de madera, remójalos en agua 30 minutos para que no se quemen.',
    'Corta el pollo en cubos de 2–3 cm. Mézclalo con la mitad del aceite, el pimentón dulce, el comino, el ajo rallado y la mitad del jugo de limón. Marina 20 minutos.',
    'Corta los pimentones y la cebolla en cuadrados del mismo tamaño que el pollo.',
    'Arma las brochetas alternando pollo, pimentón rojo, cebolla y pimentón verde.',
    'Cocina las brochetas en un sartén grill, parrilla o plancha a fuego medio-alto 10–12 minutos, girándolas, hasta que el pollo esté dorado y cocido por dentro.',
    'Para el cuscús: hierve el agua, viértela sobre el cuscús en un bowl, tapa y deja reposar 5 minutos. Suelta con un tenedor y mezcla con el resto del aceite, el jugo de limón y la menta picada.',
    'Sirve las brochetas sobre el cuscús.'
  ],
  consejos: ['El cuscús se prepara en 5 minutos y es una gran alternativa al arroz para variar.'],
  tags: ['Parrilla', 'Sin lactosa', 'Colorido']
},
{
  id: 'hamburguesas-caseras', nombre: 'Hamburguesas caseras sin sal con ensalada de repollo',
  comidas: ['almuerzo', 'cena'], tiempo: 30, dificultad: 'Fácil', porciones: 2, recipiente: 'plato',
  desc: 'Hamburguesas hechas en casa, jugosas y llenas de sabor gracias a la cebolla, el ajo, el perejil y el comino, servidas en pan sin sal con lechuga y una ensalada fresca de repollo y zanahoria al limón. Las hamburguesas compradas tienen mucha sal; estas no.',
  ing: [['carne_molida', 70, '⅓ taza escasa', 'p'], ['clara', 33, '1 clara'], ['cebolla', 40, '¼ cebolla'], ['ajo', 4, '1 diente'], ['perejil', 4, '1 cucharada'], ['comino', 0.5, 'una pizca'], ['pimienta', 0.5, 'a gusto'], ['pan_sin_sal', 100, '2 panes pequeños sin sal'], ['lechuga', 30, '2 hojas'], ['repollo', 100, '1 taza en juliana'], ['zanahoria', 50, '½ zanahoria'], ['limon', 15, 'jugo de ½ limón'], ['aceite_oliva', 13, '1 cucharada']],
  pasos: [
    'Prepara la ensalada primero: corta el repollo en tiras muy finas y ralla la zanahoria. Si tu potasio está alto, deja el repollo en remojo en agua fría 1 hora y escúrrelo.',
    'Aliña la ensalada con el limón, la mitad del aceite y pimienta. Deja reposar para que se ablande un poco.',
    'Ralla la cebolla y pica muy fino el ajo y el perejil. Mezcla con la carne, la clara, el comino y la pimienta, amasando con las manos hasta que se integre.',
    'Forma 2 hamburguesas delgadas (más anchas que el pan, porque se encogen) y haz una pequeña hendidura en el centro con el pulgar para que no se inflen.',
    'Cocina en un sartén con el resto del aceite a fuego medio 4–5 minutos por lado, hasta que estén bien cocidas por dentro.',
    'Tuesta los panes por dentro en el mismo sartén. Arma con lechuga y la hamburguesa, y sirve la ensalada al lado.'
  ],
  consejos: ['Evita kétchup, mostaza y mayonesa comerciales: tienen mucho sodio. Una cucharadita de mayonesa casera sin sal, o pimentón asado, son buenas alternativas.', 'El pan sin sal se consigue en muchas panaderías por encargo, o puedes hacerlo con la receta de "Pan casero sin sal".'],
  tags: ['Favorito de todos', 'Sin lactosa']
},
{
  id: 'sopa-pollo-fideos', nombre: 'Sopa casera de pollo con fideos y verduras',
  comidas: ['almuerzo', 'cena'], tiempo: 60, dificultad: 'Fácil', porciones: 4, recipiente: 'bowl', liquido: 300,
  desc: 'Una sopa reconfortante con caldo casero hecho desde cero (nada de cubitos), pollo desmenuzado, fideos finos y verduras previamente desmineralizadas. Ideal para días fríos o cuando hay poco apetito.',
  ing: [['pollo', 160, '1 pechuga pequeña', 'p'], ['fideos', 100, '1 taza de fideos cabello de ángel'], ['zanahoria', 100, '1 zanahoria grande', 'l'], ['zapallo', 150, '1 trozo mediano', 'l'], ['apio', 60, '1 rama'], ['cebolla', 100, '⅔ cebolla'], ['ajo', 6, '2 dientes'], ['perejil', 6, '2 cucharadas'], ['hierbas', 0.5, '1 hoja de laurel'], ['aceite', 10, '2 cucharaditas'], ['pimienta', 0.5, 'a gusto'], ['agua', 1200, '5 tazas']],
  pasos: [
    'Desmineralizar: pela y corta la zanahoria y el zapallo en cubitos. Déjalos en remojo 2 horas, luego hiérvelos 5 minutos en agua aparte y bota esa agua.',
    'En una olla grande, calienta el aceite y sofríe la cebolla, el apio y el ajo picados durante 5 minutos.',
    'Agrega la pechuga entera, el laurel, la pimienta y el agua. Lleva a hervor, baja el fuego y cocina 20 minutos, retirando la espuma de la superficie.',
    'Saca la pechuga, deja que se entibie y desmenúzala con dos tenedores.',
    'Agrega al caldo la zanahoria y el zapallo ya desmineralizados y cocina 10 minutos.',
    'Agrega los fideos y cocina 3–4 minutos. Vuelve el pollo desmenuzado a la olla.',
    'Apaga, retira el laurel y sirve con abundante perejil picado.'
  ],
  consejos: ['Si estás en diálisis con restricción de líquidos, recuerda que cada plato de sopa cuenta como líquido. Puedes servirla más espesa (con menos caldo).', 'El caldo casero se puede congelar en porciones y usar como base de arroces y guisos.'],
  notas: { dialisis: 'Cada plato aporta unos 300 ml de líquido: descuéntalo de tu límite diario o sirve la sopa con menos caldo.' },
  tags: ['Reconfortante', 'Sin lactosa']
},
{
  id: 'crema-coliflor', nombre: 'Crema de coliflor y zapallo italiano',
  comidas: ['almuerzo', 'cena'], tiempo: 40, dificultad: 'Fácil', porciones: 3, recipiente: 'bowl', liquido: 250,
  desc: 'Una crema suave, blanca y aterciopelada, con un toque de nuez moscada y ciboulette fresca. La coliflor desmineralizada aporta cuerpo sin necesidad de papa ni crema en exceso. Se puede acompañar con crutones de pan sin sal.',
  ing: [['coliflor', 400, '½ coliflor', 'l'], ['zapallo_italiano', 200, '1 zapallito', 'l'], ['cebolla', 100, '⅔ cebolla'], ['ajo', 4, '1 diente'], ['mantequilla', 10, '2 cucharaditas'], ['aceite_oliva', 10, '2 cucharaditas'], ['leche_almendra', 200, '¾ taza'], ['agua', 400, '1 ½ taza'], ['nuez_moscada', 0.5, 'una pizca'], ['ciboulette', 6, '2 cucharadas'], ['pimienta', 0.5, 'a gusto'], ['pan_sin_sal', 40, '1 rebanada en cubitos (crutones)', 'o']],
  pasos: [
    'Desmineralizar: corta la coliflor en ramitos y el zapallito en cubos. Remoja 2 horas, luego hierve 5 minutos y bota el agua.',
    'En una olla, derrite la mantequilla con el aceite y sofríe la cebolla y el ajo picados 5 minutos a fuego bajo, sin dorar.',
    'Agrega la coliflor, el zapallito y el agua nueva. Cocina tapado 15 minutos hasta que todo esté muy blando.',
    'Licúa con la bebida de almendras hasta obtener una crema muy lisa. Si queda espesa, agrega un poco de agua.',
    'Vuelve a la olla, condimenta con nuez moscada y pimienta, y calienta 2 minutos.',
    'Opcional: dora cubitos de pan sin sal en un sartén seco o en el horno para hacer crutones.',
    'Sirve con ciboulette picada y los crutones encima.'
  ],
  consejos: ['Las cremas espesas "rinden" más líquido del que parece: en diálisis, cuéntalas como líquido.'],
  notas: { dialisis: 'Es baja en proteína: acompáñala con un plato de proteína (pollo, pescado o huevo). Cuenta ~250 ml de líquido por plato.' },
  tags: ['Vegetariano', 'Suave']
},
{
  id: 'ensalada-pasta-pollo', nombre: 'Ensalada tibia de pasta con pollo, pepino y albahaca',
  comidas: ['almuerzo', 'cena'], tiempo: 25, dificultad: 'Fácil', porciones: 2, recipiente: 'bowl',
  desc: 'Fresca y completa: pasta corta con pollo a la plancha, pepino crujiente, pimentón rojo, cebolla morada y mucha albahaca, aliñada con una vinagreta de limón. Ideal para días de calor o para llevar.',
  ing: [['fideos', 100, '1 taza (pasta corta)'], ['pollo', 60, '½ filete', 'p'], ['pepino', 120, '½ pepino'], ['pimenton_rojo', 60, '⅓ pimentón'], ['cebolla_morada', 30, '¼ cebolla morada'], ['albahaca', 6, '8 hojas'], ['limon', 20, 'jugo de ½ limón'], ['aceite_oliva', 20, '1 ½ cucharada'], ['vinagre', 5, '1 cucharadita'], ['pimienta', 0.5, 'a gusto']],
  pasos: [
    'Cuece la pasta en abundante agua sin sal, escúrrela y pásala por agua fría para cortar la cocción.',
    'Cocina el pollo a la plancha con un poquito de aceite y pimienta, 4–5 minutos por lado. Déjalo reposar y córtalo en tiras.',
    'Corta el pepino en medias lunas, el pimentón en cubitos y la cebolla morada en pluma muy fina (si la remojas 10 minutos en agua fría, pierde el picor).',
    'Prepara la vinagreta: bate el limón, el vinagre, el aceite y la pimienta.',
    'Mezcla todo en un bowl grande con la albahaca rota con las manos. Sirve tibia o fría.'
  ],
  consejos: ['El pepino y la lechuga son de las verduras con menos potasio: úsalos libremente en ensaladas.'],
  tags: ['Fresco', 'Para llevar', 'Sin lactosa']
},
{
  id: 'risotto-champinones', nombre: 'Risotto cremoso de champiñones y zapallo italiano',
  comidas: ['almuerzo', 'cena'], tiempo: 45, dificultad: 'Media', porciones: 3, recipiente: 'plato',
  desc: 'Arroz cremoso cocinado lentamente con un caldo casero de verduras, champiñones salteados y zapallo italiano, terminado con mantequilla y un poquito de crema en vez de queso parmesano (que es muy salado). Elegante y sabroso.',
  ing: [['arroz', 180, '1 taza (crudo)'], ['champinon', 150, '1 ½ taza laminados'], ['zapallo_italiano', 150, '¾ zapallito'], ['cebolla', 100, '⅔ cebolla'], ['ajo', 6, '2 dientes'], ['mantequilla', 15, '1 cucharada'], ['aceite_oliva', 13, '1 cucharada'], ['crema', 30, '2 cucharadas'], ['agua', 800, '3 ½ tazas (caldo casero)'], ['perejil', 5, '1 cucharada'], ['hierbas', 0.5, '1 hoja de laurel + tomillo'], ['pimienta', 0.5, 'a gusto']],
  pasos: [
    'Prepara un caldo casero rápido: hierve el agua con la mitad de la cebolla en trozos, el laurel y el tomillo por 15 minutos. Cuela y mantén caliente.',
    'Lamina los champiñones y corta el zapallito en cubitos. Saltéalos en la mitad del aceite a fuego alto 5 minutos, hasta dorar. Reserva.',
    'En una olla de fondo grueso, calienta el resto del aceite y sofríe el resto de la cebolla bien picada y el ajo, 4 minutos.',
    'Agrega el arroz y revuelve 2 minutos hasta que los granos estén brillantes.',
    'Agrega 1 cucharón de caldo caliente y revuelve hasta que se absorba. Repite, un cucharón a la vez, durante 18–20 minutos, revolviendo con frecuencia.',
    'Cuando el arroz esté cremoso y al dente, agrega los champiñones y el zapallito, la mantequilla y la crema. Revuelve enérgicamente 1 minuto.',
    'Apaga, tapa 2 minutos y sirve con perejil y pimienta recién molida.'
  ],
  consejos: ['El arroz tipo arbóreo queda más cremoso, pero el arroz grado 2 común también funciona.'],
  notas: { dialisis: 'Agrega pollo salteado o un huevo pochado por porción para llegar a tu meta de proteína.' },
  tags: ['Vegetariano', 'Para lucirse']
}
);
