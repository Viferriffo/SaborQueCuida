/*
 * Recetas — parte 4: más almuerzos y cenas.
 * Mismo formato que recetas-1.js. 'lema' es la línea corta que aparece en la portada.
 */
window.RECETAS = window.RECETAS || [];
window.RECETAS.push(
// ===================== ALMUERZOS =====================
{
  id: 'cazuela-pollo', nombre: 'Cazuela de pollo renal', lema: 'pollo · zapallo · choclo',
  comidas: ['almuerzo', 'cena'], tiempo: 70, dificultad: 'Media', porciones: 4, recipiente: 'bowl', liquido: 300,
  desc: 'La cazuela de siempre, adaptada para el riñón: presa de pollo, trozo de zapallo, papa y choclo, todo en un caldo casero perfumado con orégano y cilantro. Las papas y el zapallo se desmineralizan antes, y el caldo se hace desde cero, sin cubitos.',
  ing: [['pollo', 160, '1 pechuga pequeña (en 4 trozos)', 'p'], ['papa', 240, '2 papas chicas', 'l'], ['zapallo', 200, '4 trozos chicos', 'l'], ['choclo', 120, '1 choclo en 4 rodajas'], ['zanahoria', 60, '½ zanahoria'], ['cebolla', 80, '½ cebolla'], ['pimenton_verde', 40, '¼ pimentón verde'], ['ajo', 6, '2 dientes'], ['arroz', 40, '3 cucharadas'], ['aceite', 13, '1 cucharada'], ['oregano', 1, '½ cucharadita'], ['comino', 0.3, 'una pizca'], ['cilantro', 6, '2 cucharadas picado'], ['agua', 1400, '6 tazas']],
  pasos: [
    'Desmineralizar (4 horas antes o la noche anterior): pela las papas y córtalas por la mitad; pela el zapallo y córtalo en 4 trozos. Déjalos en remojo en abundante agua, cambiándola 2 o 3 veces.',
    'Doble cocción: pon papas y zapallo en agua fría, lleva a hervor y cocina 5 minutos. Bota esa agua y reserva las verduras.',
    'En una olla grande, calienta el aceite y sofríe la cebolla en pluma, el pimentón en tiras, la zanahoria en rodajas y el ajo picado durante 5 minutos.',
    'Agrega los trozos de pollo, el orégano y el comino, y dóralos 3 minutos por lado.',
    'Cubre con el agua caliente, lleva a hervor y cocina 15 minutos a fuego medio, retirando la espuma.',
    'Agrega las papas, el zapallo y el choclo; a los 5 minutos suma el arroz. Cocina 15 minutos más, hasta que todo esté tierno.',
    'Sirve en plato hondo con una presa, una papa, un trozo de zapallo y uno de choclo por persona. Espolvorea cilantro fresco.'
  ],
  consejos: ['Cada plato de cazuela cuenta como líquido: si tienes restricción, sirve más presa y verduras y menos caldo.', 'No uses cubitos ni caldos en polvo: aunque digan "reducido en sodio", suelen traer mucha sal o cloruro de potasio.'],
  tags: ['Chileno', 'Reconfortante', 'Sin lactosa']
},
{
  id: 'pastel-choclo', nombre: 'Pastel de choclo renal', lema: 'choclo · carne · albahaca',
  comidas: ['almuerzo', 'cena'], tiempo: 80, dificultad: 'Media', porciones: 4, recipiente: 'fuente',
  desc: 'El clásico del verano chileno en versión cuidadosa: un pino de carne y cebolla sin sal, cubierto con una pastelera de choclo con albahaca y una lluvia de azúcar que se dora en el horno. Sin aceitunas (llevan mucha sal) y con porciones medidas.',
  ing: [['choclo', 400, '3 choclos desgranados (o 2 ½ tazas)'], ['carne_molida', 140, '140 g', 'p'], ['cebolla', 200, '1 cebolla grande'], ['huevo', 50, '1 huevo duro'], ['leche', 80, '⅓ taza'], ['albahaca', 8, '10 hojas'], ['mantequilla', 15, '1 cucharada'], ['aceite', 13, '1 cucharada'], ['comino', 0.5, '¼ cucharadita'], ['pimenton_dulce', 1, '½ cucharadita'], ['oregano', 0.5, '¼ cucharadita'], ['azucar', 12, '1 cucharada (para gratinar)'], ['agua', 60, '¼ taza']],
  pasos: [
    'Prepara el pino: en un sartén, calienta el aceite y cocina la cebolla picada en cubitos 10 minutos a fuego bajo, hasta que esté muy blanda.',
    'Agrega la carne molida, el comino, el pimentón y el orégano. Cocina 8 minutos, desarmando la carne con una cuchara, y agrega el agua para que quede jugoso. Reserva.',
    'Muele el choclo en la licuadora o procesadora con la leche y las hojas de albahaca hasta obtener una pasta gruesa.',
    'En una olla, derrite la mantequilla, agrega la pasta de choclo y cocina a fuego bajo 10–12 minutos revolviendo siempre (se pega fácil), hasta que espese.',
    'Precalienta el horno a 200 °C. En 4 pocillos de greda o una fuente, pon el pino abajo y unas rodajas de huevo duro encima.',
    'Cubre con la pastelera de choclo, alisa y espolvorea el azúcar.',
    'Hornea 25–30 minutos, hasta que la superficie esté dorada y caramelizada. Deja reposar 5 minutos antes de servir.'
  ],
  consejos: ['El pastel de choclo tradicional lleva aceitunas y pasas: ambas son altas en sodio o potasio, por eso las dejamos fuera.', 'Acompáñalo con ensalada de pepino o de lechuga en vez de ensalada de tomate.'],
  tags: ['Chileno', 'Para compartir', 'Domingo']
},
{
  id: 'lomo-saltado-renal', nombre: 'Lomo saltado renal', lema: 'carne · cebolla morada · papas',
  comidas: ['almuerzo', 'cena'], tiempo: 45, dificultad: 'Media', porciones: 2, recipiente: 'plato',
  desc: 'Tiras de carne salteadas a fuego alto con cebolla morada, pimentón y un poco de tomate, con un toque de vinagre y cilantro, servidas con papas desmineralizadas al horno y arroz blanco. Todo el sabor del original, sin salsa de soya (que tiene muchísima sal).',
  ing: [['vacuno', 70, '70 g de posta o lomo', 'p'], ['papa', 200, '1 papa grande', 'l'], ['arroz', 65, '⅓ taza (crudo)'], ['cebolla_morada', 120, '1 cebolla morada chica'], ['pimenton_rojo', 60, '½ pimentón'], ['tomate', 60, '½ tomate sin semillas'], ['ajo', 6, '2 dientes'], ['vinagre', 15, '1 cucharada'], ['comino', 0.5, '¼ cucharadita'], ['aceite', 26, '2 cucharadas'], ['cilantro', 6, '2 cucharadas picado'], ['pimienta', 0.5, 'a gusto'], ['agua', 220, '1 taza (para el arroz)']],
  pasos: [
    'Desmineralizar (4 horas antes): pela la papa, córtala en bastones y déjala en remojo en abundante agua, cambiándola 2 o 3 veces.',
    'Doble cocción: hierve los bastones 4 minutos en agua, bota el agua, cubre con agua nueva y hierve 3 minutos más. Escurre y sécalos muy bien con un paño.',
    'Precalienta el horno a 220 °C. Mezcla los bastones con 1 cucharada de aceite y hornéalos 20–25 minutos, dándolos vuelta a la mitad, hasta que estén dorados.',
    'Mientras, cocina el arroz: sofríelo 1 minuto en una olla con unas gotas de aceite, agrega el agua caliente, tapa y cocina a fuego bajo 15–18 minutos.',
    'Corta la carne en tiras delgadas, la cebolla en gajos gruesos, el pimentón en tiras y el tomate en gajos.',
    'Calienta un sartén grande o wok a fuego muy alto con el resto del aceite. Saltea la carne 2 minutos con el ajo y el comino, sin moverla mucho, para que se dore. Retírala.',
    'En el mismo sartén, saltea la cebolla y el pimentón 2 minutos (deben quedar crujientes). Vuelve la carne, agrega el tomate, el vinagre y la pimienta, y saltea 1 minuto más.',
    'Apaga, agrega el cilantro y mezcla con las papas horneadas. Sirve con el arroz.'
  ],
  consejos: ['El fuego alto es el secreto: dora la carne rápido y deja la cebolla crujiente, sin que suelte agua.', 'Usamos poco tomate y sin semillas; el vinagre aporta la acidez que normalmente da la salsa de soya.'],
  tags: ['Para lucirse', 'Sin lactosa']
},
{
  id: 'pimentones-rellenos', nombre: 'Pimentones rellenos de carne y arroz', lema: 'pimentón · carne · arroz',
  comidas: ['almuerzo', 'cena'], tiempo: 60, dificultad: 'Media', porciones: 4, recipiente: 'fuente',
  desc: 'Pimentones rojos asados al horno rellenos de una mezcla jugosa de carne molida, arroz, cebolla y hierbas. Se ven preciosos en la mesa y se pueden preparar el día antes.',
  ing: [['pimenton_rojo', 600, '4 pimentones medianos'], ['carne_molida', 150, '150 g', 'p'], ['arroz', 100, '½ taza (crudo)'], ['cebolla', 120, '1 cebolla chica'], ['ajo', 6, '2 dientes'], ['perejil', 6, '2 cucharadas picado'], ['oregano', 1, '½ cucharadita'], ['pimenton_dulce', 1, '½ cucharadita'], ['aceite_oliva', 20, '1 ½ cucharada'], ['pimienta', 0.5, 'a gusto'], ['agua', 300, '1 ¼ taza']],
  pasos: [
    'Cocina el arroz en 1 taza de agua hirviendo, tapado y a fuego bajo, 12 minutos (debe quedar un poco firme porque termina de cocinarse en el horno).',
    'Corta la tapa de cada pimentón, quítales las semillas y las venas blancas. Pica las tapas en cubitos.',
    'En un sartén con el aceite, sofríe la cebolla, el ajo y los cubitos de pimentón 5 minutos. Agrega la carne, el orégano, el pimentón dulce y la pimienta, y cocina 6 minutos.',
    'Mezcla la carne con el arroz y el perejil.',
    'Precalienta el horno a 190 °C. Rellena los pimentones, ponlos de pie en una fuente y vierte ¼ taza de agua en el fondo.',
    'Cubre con papel de aluminio y hornea 25 minutos. Destapa y hornea 10 minutos más, hasta que los pimentones estén blandos y un poco dorados.'
  ],
  consejos: ['El pimentón rojo es una de las verduras más ricas en vitamina C y tiene bastante menos potasio que el tomate.', 'Se pueden congelar ya horneados: se recalientan tapados en el horno.'],
  tags: ['Congelable', 'Sin lactosa', 'Colorido']
},
{
  id: 'tilapia-pure-coliflor', nombre: 'Tilapia a la plancha con puré de coliflor', lema: 'tilapia · coliflor · limón',
  comidas: ['almuerzo', 'cena'], tiempo: 35, dificultad: 'Fácil', porciones: 2, recipiente: 'plato',
  desc: 'Un filete de pescado blanco dorado a la plancha con ajo y limón, servido sobre un puré sedoso de coliflor y arroz. Liviano, rápido y lleno de sabor.',
  ing: [['tilapia', 85, '1 filete chico (para 2)', 'p'], ['coliflor', 250, '¼ de coliflor', 'l'], ['arroz', 60, '¼ taza (crudo)'], ['mantequilla', 10, '2 cucharaditas'], ['leche_almendra', 40, '3 cucharadas'], ['ajo', 6, '2 dientes'], ['limon', 20, 'jugo de ½ limón'], ['aceite_oliva', 13, '1 cucharada'], ['ciboulette', 4, '1 cucharada picada'], ['nuez_moscada', 0.2, 'una pizca'], ['pimienta', 0.5, 'a gusto'], ['agua', 180, '¾ taza (para el arroz)']],
  pasos: [
    'Doble cocción de la coliflor: córtala en ramitos, hiérvelos 5 minutos en abundante agua, bota el agua y cuécelos en agua nueva 8 minutos más, hasta que estén muy blandos.',
    'Mientras, cocina el arroz en el agua, tapado y a fuego bajo, 18 minutos (puede quedar bien cocido).',
    'Muele la coliflor escurrida con el arroz, la mantequilla, la leche de almendras, la nuez moscada y pimienta hasta obtener un puré liso.',
    'Seca el pescado con papel, frótalo con 1 diente de ajo y un poco de limón.',
    'Calienta el aceite en un sartén antiadherente con el otro diente de ajo laminado. Cocina el filete 3 minutos por lado, hasta que esté dorado y se separe en láminas.',
    'Sirve el puré, encima el pescado, unas gotas de limón y la ciboulette picada.'
  ],
  consejos: ['El arroz le da cuerpo al puré de coliflor y lo hace más saciador.', 'Si no encuentras tilapia, usa reineta o merluza fresca sin aditivos.'],
  tags: ['Pescado', 'Liviano']
},
{
  id: 'tallarines-pollo-champinones', nombre: 'Tallarines con pollo y champiñones a la crema', lema: 'tallarines · pollo · champiñones',
  comidas: ['almuerzo', 'cena'], tiempo: 30, dificultad: 'Fácil', porciones: 2, recipiente: 'plato',
  desc: 'Tallarines envueltos en una salsa suave de crema, champiñones salteados y tiras de pollo, con ajo y perejil. Cremoso y reconfortante, listo en media hora.',
  ing: [['fideos', 85, '85 g de tallarines'], ['pollo', 45, '45 g', 'p'], ['champinon', 60, '4 champiñones'], ['zapallo_italiano', 120, '½ zapallo italiano'], ['cebolla', 50, '¼ cebolla'], ['ajo', 6, '2 dientes'], ['crema', 50, '3 cucharadas'], ['leche_almendra', 60, '¼ taza'], ['aceite_oliva', 13, '1 cucharada'], ['perejil', 5, '1 cucharada picado'], ['nuez_moscada', 0.2, 'una pizca'], ['pimienta', 0.5, 'a gusto']],
  pasos: [
    'Cuece los tallarines en abundante agua SIN SAL según el paquete. Escurre y reserva ¼ taza del agua de cocción.',
    'Corta el pollo en tiras finas, los champiñones en láminas y el zapallo italiano en bastoncitos finos (como tallarines).',
    'En un sartén grande, calienta el aceite y dora el pollo 4 minutos. Retíralo.',
    'En el mismo sartén, saltea la cebolla picada 3 minutos, agrega el ajo, los champiñones y el zapallo italiano, y cocina 5 minutos, hasta que estén dorados.',
    'Vuelve el pollo, agrega la crema, la leche de almendras, la nuez moscada y la pimienta. Cocina 2 minutos a fuego bajo.',
    'Mezcla con los tallarines (si queda espeso, agrega un poco del agua reservada) y sirve con perejil.'
  ],
  consejos: ['Mezclar crema con bebida de almendras da una salsa cremosa con menos fósforo que usar solo crema o leche.', 'Los champiñones frescos dan un sabor profundo, parecido al de la carne, sin necesitar sal.'],
  tags: ['Rápido', 'Favorito de todos']
},
{
  id: 'cerdo-agridulce-pina', nombre: 'Cerdo agridulce con piña y pimentones', lema: 'cerdo · piña · pimentones',
  comidas: ['almuerzo', 'cena'], tiempo: 35, dificultad: 'Fácil', porciones: 2, recipiente: 'plato',
  desc: 'Cubos de cerdo salteados con piña, pimentón rojo y verde y cebolla, en una salsa agridulce casera de vinagre, azúcar y jengibre, sin salsa de soya ni ketchup. Se sirve con arroz blanco.',
  ing: [['cerdo', 80, '80 g de lomo', 'p'], ['pina', 120, '1 taza en cubos'], ['pimenton_rojo', 60, '½ pimentón'], ['pimenton_verde', 60, '½ pimentón'], ['cebolla', 60, '½ cebolla'], ['arroz', 100, '½ taza (crudo)'], ['vinagre', 30, '2 cucharadas'], ['azucar', 15, '1 cucharada'], ['maicena', 6, '1 cucharadita'], ['jengibre', 6, '1 trocito rallado'], ['ajo', 4, '1 diente'], ['aceite', 13, '1 cucharada'], ['agua', 280, '1 taza + ¼ taza']],
  pasos: [
    'Cocina el arroz en 1 taza de agua, tapado y a fuego bajo, 15–18 minutos.',
    'Prepara la salsa: mezcla el vinagre, el azúcar, la maicena, el jengibre rallado y ¼ taza de agua.',
    'Corta el cerdo en cubos de 2 cm, los pimentones y la cebolla en cuadrados y la piña en cubos.',
    'Calienta el aceite en un sartén o wok a fuego alto y dora el cerdo 5 minutos con el ajo, hasta que esté cocido. Retíralo.',
    'Saltea la cebolla y los pimentones 3 minutos. Agrega la piña y el cerdo.',
    'Vierte la salsa y cocina revolviendo 1–2 minutos, hasta que espese y brille. Sirve sobre el arroz.'
  ],
  consejos: ['La piña es una de las frutas más bajas en potasio y le da un dulzor natural a la salsa.', 'Revisa que el lomo de cerdo sea fresco: los cortes "marinados" o "adobados" vienen con sal y fosfatos.'],
  tags: ['Agridulce', 'Sin lactosa']
},
{
  id: 'pollo-ajillo-arroz', nombre: 'Pollo al ajillo con arroz y porotos verdes', lema: 'pollo · ajo · porotos verdes',
  comidas: ['almuerzo', 'cena'], tiempo: 35, dificultad: 'Fácil', porciones: 2, recipiente: 'plato',
  desc: 'Trozos de pollo dorados lentamente en aceite de oliva con mucho ajo, pimentón dulce y un chorrito de vinagre, servidos con arroz blanco y porotos verdes salteados.',
  ing: [['pollo', 75, '75 g', 'p'], ['arroz', 90, '⅓ taza + 2 cdas (crudo)'], ['poroto_verde', 120, '1 taza'], ['ajo', 15, '5 dientes'], ['aceite_oliva', 20, '1 ½ cucharada'], ['pimenton_dulce', 1, '½ cucharadita'], ['vinagre', 10, '2 cucharaditas'], ['perejil', 5, '1 cucharada picado'], ['hierbas', 0.3, '1 hoja de laurel'], ['pimienta', 0.5, 'a gusto'], ['agua', 290, '1 taza + 4 cucharadas']],
  pasos: [
    'Cocina el arroz en 1 taza de agua con la hoja de laurel, tapado y a fuego bajo, 15–18 minutos.',
    'Corta los porotos verdes en trozos y cuécelos en agua hirviendo 6 minutos. Escurre.',
    'Corta el pollo en cubos y lamina los dientes de ajo.',
    'En un sartén, calienta el aceite a fuego bajo con el ajo, hasta que empiece a dorarse (sin que se queme, porque amarga).',
    'Sube el fuego, agrega el pollo y el pimentón dulce, y dora 6–7 minutos. Agrega el vinagre y 4 cucharadas de agua; cocina 2 minutos más.',
    'Agrega los porotos verdes al sartén para que tomen el sabor, espolvorea perejil y sirve con el arroz.'
  ],
  consejos: ['Mientras más lento se dore el ajo, más dulce y aromático queda el aceite.'],
  tags: ['Clásico', 'Sin lactosa']
},
{
  id: 'fideos-pesto-pollo', nombre: 'Fideos al pesto de albahaca con pollo', lema: 'fideos · albahaca · pollo',
  comidas: ['almuerzo', 'cena'], tiempo: 25, dificultad: 'Fácil', porciones: 2, recipiente: 'plato',
  desc: 'Un pesto verde y fragante hecho solo con albahaca, ajo, limón y aceite de oliva (sin queso ni nueces, que suman sodio y fósforo), mezclado con fideos y trozos de pollo a la plancha.',
  ing: [['fideos', 95, '1 taza (pasta corta)'], ['pollo', 55, '55 g', 'p'], ['albahaca', 20, '1 taza de hojas'], ['ajo', 4, '1 diente'], ['limon', 10, 'unas gotas + ralladura'], ['aceite_oliva', 30, '2 cucharadas'], ['zapallo_italiano', 100, '½ zapallo italiano'], ['pimienta', 0.5, 'a gusto']],
  pasos: [
    'Muele en la licuadora o mortero la albahaca, el ajo, la ralladura de limón, unas gotas de jugo y 1 ½ cucharada de aceite, hasta obtener una pasta.',
    'Cuece los fideos en agua SIN SAL; en los últimos 2 minutos agrega el zapallo italiano en medias lunas. Escurre y reserva 3 cucharadas del agua.',
    'Corta el pollo en tiras, sazónalo con pimienta y dóralo en un sartén con el resto del aceite 5 minutos.',
    'Mezcla los fideos y el zapallo con el pesto y el agua reservada, hasta que queden brillantes.',
    'Sirve con el pollo encima.'
  ],
  consejos: ['El pesto se oscurece con el aire: prepáralo justo antes o cúbrelo con una capa fina de aceite.', 'Puedes congelar el pesto en cubeteras de hielo para tener porciones listas.'],
  tags: ['Rápido', 'Sin lactosa']
},
{
  id: 'merluza-estofada-pimenton', nombre: 'Merluza estofada en salsa de pimentón', lema: 'merluza · pimentón · arroz',
  comidas: ['almuerzo', 'cena'], tiempo: 35, dificultad: 'Fácil', porciones: 2, recipiente: 'plato',
  desc: 'Trozos de merluza cocinados suavemente en una salsa de cebolla, pimentón rojo y ajo, con pimentón dulce y laurel. El pescado queda jugoso y la salsa es perfecta para el arroz.',
  ing: [['merluza', 95, '2 trozos chicos', 'p'], ['pimenton_rojo', 150, '1 pimentón'], ['cebolla', 100, '½ cebolla grande'], ['ajo', 6, '2 dientes'], ['arroz', 90, '⅓ taza + 2 cdas (crudo)'], ['aceite_oliva', 20, '1 ½ cucharada'], ['pimenton_dulce', 1, '½ cucharadita'], ['hierbas', 0.3, '1 hoja de laurel'], ['perejil', 5, '1 cucharada picado'], ['agua', 320, '1 taza + ⅓ taza']],
  pasos: [
    'Cocina el arroz en 1 taza de agua, tapado y a fuego bajo, 15–18 minutos.',
    'En un sartén con tapa, calienta el aceite y cocina la cebolla y el pimentón en tiras finas 10 minutos a fuego bajo, hasta que estén muy blandos.',
    'Agrega el ajo, el pimentón dulce y el laurel; revuelve 1 minuto y suma ⅓ taza de agua.',
    'Acomoda los trozos de merluza sobre la salsa, tapa y cocina 8–10 minutos a fuego bajo, hasta que el pescado esté blanco y se separe en láminas.',
    'Espolvorea perejil y sirve con el arroz, bañando todo con la salsa.'
  ],
  consejos: ['Cocinar el pescado tapado y a fuego suave evita que se seque.'],
  tags: ['Pescado', 'Sin lactosa']
},
{
  id: 'noquis-pimenton', nombre: 'Ñoquis caseros con salsa de pimentón', lema: 'ñoquis · pimentón · albahaca',
  comidas: ['almuerzo', 'cena'], tiempo: 90, dificultad: 'Media', porciones: 4, recipiente: 'plato',
  desc: 'Ñoquis de papa desmineralizada hechos en casa, suaves y livianos, con una salsa roja de pimentón asado y albahaca. Ideal para el 29 de cada mes o para cocinar en familia.',
  ing: [['papa', 500, '4 papas medianas', 'l'], ['harina', 180, '1 ½ taza'], ['huevo', 50, '1 huevo'], ['pimenton_rojo', 300, '2 pimentones'], ['cebolla', 80, '½ cebolla'], ['ajo', 6, '2 dientes'], ['aceite_oliva', 26, '2 cucharadas'], ['albahaca', 6, '8 hojas'], ['nuez_moscada', 0.3, 'una pizca'], ['pimienta', 0.5, 'a gusto']],
  pasos: [
    'Desmineralizar (la noche anterior o 4 horas antes): pela las papas, córtalas en cubos de 2 cm y déjalas en remojo en abundante agua, cambiándola 2 o 3 veces.',
    'Doble cocción: hierve las papas 5 minutos, bota el agua y cuécelas en agua nueva 10–12 minutos, hasta que estén muy tiernas. Escúrrelas muy bien y déjalas secar al vapor 5 minutos.',
    'Muele las papas calientes y deja entibiar. Agrega el huevo, la nuez moscada y la harina de a poco, amasando apenas hasta tener una masa suave que no se pegue.',
    'Forma cilindros de 2 cm de grosor y córtalos en trocitos de 2 cm. Pásalos por un tenedor enharinado para marcar las rayitas.',
    'Para la salsa: asa los pimentones hasta que la piel se ennegrezca, pélalos y licúalos con la cebolla y el ajo sofritos en el aceite. Calienta la salsa en un sartén.',
    'Cuece los ñoquis en agua hirviendo SIN SAL, en tandas: están listos cuando suben a la superficie (1–2 minutos). Sácalos con espumadera.',
    'Mézclalos con la salsa caliente y sirve con albahaca fresca.'
  ],
  consejos: ['No amases de más: mientras menos se trabaje la masa, más suaves quedan.', 'Puedes congelar los ñoquis crudos, separados en una bandeja, y luego guardarlos en bolsa.'],
  notas: { dialisis: 'Es un plato bajo en proteína: acompáñalo con un trozo de pollo o pescado a la plancha.' },
  tags: ['Vegetariano', 'Para compartir', 'Congelable']
},
{
  id: 'tortilla-zapallo-italiano', nombre: 'Tortilla de zapallo italiano con arroz', lema: 'zapallo italiano · huevo',
  comidas: ['almuerzo', 'cena'], tiempo: 30, dificultad: 'Fácil', porciones: 2, recipiente: 'plato',
  desc: 'La clásica tortilla de verduras de la casa: zapallo italiano rallado y cebolla, unidos con huevo y dorados en el sartén. Se acompaña con arroz graneado.',
  ing: [['zapallo_italiano', 250, '1 zapallo italiano grande'], ['cebolla', 60, '½ cebolla'], ['huevo', 100, '2 huevos'], ['harina', 15, '1 ½ cucharada'], ['arroz', 80, '⅓ taza + 1 cda (crudo)'], ['ajo', 4, '1 diente'], ['perejil', 5, '1 cucharada picado'], ['oregano', 0.5, '¼ cucharadita'], ['aceite', 20, '1 ½ cucharada'], ['pimienta', 0.5, 'a gusto'], ['agua', 220, '1 taza']],
  pasos: [
    'Cocina el arroz en el agua, tapado y a fuego bajo, 15–18 minutos.',
    'Ralla el zapallo italiano en el lado grueso del rallador, ponlo en un colador y apriétalo con las manos para sacarle el agua.',
    'En un sartén con 1 cucharada de aceite, sofríe la cebolla picada y el ajo 4 minutos. Agrega el zapallo y cocina 4 minutos más.',
    'Bate los huevos con la harina, el orégano, el perejil y la pimienta. Agrega las verduras tibias y mezcla.',
    'Calienta el resto del aceite en un sartén chico, vierte la mezcla y cocina a fuego bajo, tapado, 6–7 minutos.',
    'Da vuelta la tortilla con ayuda de un plato y cocina 3 minutos más. Sirve en trozos con el arroz.'
  ],
  consejos: ['Exprimir bien el zapallo evita que la tortilla quede aguada.'],
  tags: ['Vegetariano', 'Comida de casa', 'Sin lactosa']
},
{
  id: 'arroz-primavera-huevo', nombre: 'Arroz primavera con huevo', lema: 'arroz · arvejas · zanahoria',
  comidas: ['almuerzo', 'cena'], tiempo: 30, dificultad: 'Muy fácil', porciones: 2, recipiente: 'plato',
  desc: 'Arroz graneado con arvejitas, zanahoria, pimentón y choclo, coronado con un huevo frito o pochado. Colorido, económico y listo en media hora.',
  ing: [['arroz', 120, '½ taza + 2 cdas (crudo)'], ['huevo', 100, '2 huevos'], ['arvejas', 50, '⅓ taza'], ['zanahoria', 50, '½ zanahoria'], ['pimenton_rojo', 40, '¼ pimentón'], ['choclo', 40, '¼ taza'], ['cebolla', 50, '⅓ cebolla'], ['ajo', 4, '1 diente'], ['aceite', 20, '1 ½ cucharada'], ['curcuma', 0.5, '¼ cucharadita (opcional, para el color)'], ['ciboulette', 4, '1 cucharada picada'], ['agua', 280, '1 ¼ taza']],
  pasos: [
    'Pica la cebolla, la zanahoria y el pimentón en cubos pequeños.',
    'En una olla, calienta 1 cucharada de aceite y sofríe la cebolla, la zanahoria y el ajo 4 minutos.',
    'Agrega el arroz y la cúrcuma, y revuelve 1 minuto. Suma el agua caliente, tapa y cocina a fuego bajo 10 minutos.',
    'Agrega las arvejas, el choclo y el pimentón sobre el arroz (sin revolver), tapa y cocina 8 minutos más.',
    'Mientras, fríe o pocha los huevos con el resto del aceite.',
    'Esponja el arroz con un tenedor, sirve con un huevo encima y ciboulette picada.'
  ],
  consejos: ['La cúrcuma da un color amarillo precioso sin aportar casi nada de minerales en esa cantidad.'],
  tags: ['Vegetariano', 'Económico', 'Sin lactosa']
},
{
  id: 'budin-zapallo-italiano', nombre: 'Budín de zapallo italiano', lema: 'zapallo italiano · gratinado',
  comidas: ['almuerzo', 'cena'], tiempo: 55, dificultad: 'Fácil', porciones: 4, recipiente: 'fuente',
  desc: 'Un budín suave al horno de zapallo italiano, cebolla y huevo, con miga de pan sin sal y un toque de nuez moscada, dorado por encima. Muy de la cocina chilena de casa.',
  ing: [['zapallo_italiano', 600, '3 zapallos italianos'], ['cebolla', 120, '1 cebolla'], ['huevo', 150, '3 huevos'], ['pan_sin_sal', 60, '2 rebanadas'], ['leche', 100, '½ taza'], ['mantequilla', 15, '1 cucharada'], ['aceite', 13, '1 cucharada'], ['nuez_moscada', 0.3, 'una pizca'], ['oregano', 0.5, '¼ cucharadita'], ['pimienta', 0.5, 'a gusto']],
  pasos: [
    'Remoja el pan en la leche.',
    'Corta los zapallos en cubos y la cebolla en pluma. Sofríe todo en el aceite 10 minutos, hasta que el zapallo esté blando. Escurre el líquido que suelte.',
    'Precalienta el horno a 180 °C y unta una fuente con la mantequilla.',
    'Bate los huevos con el pan remojado, la nuez moscada, el orégano y la pimienta. Agrega las verduras y mezcla.',
    'Vierte en la fuente y hornea 30–35 minutos, hasta que esté firme al centro y dorado por encima.',
    'Deja reposar 5 minutos antes de cortar.'
  ],
  consejos: ['El budín tradicional lleva queso rallado encima; lo dejamos fuera porque el queso aporta mucho sodio y fósforo.'],
  notas: { dialisis: 'Acompáñalo con un filete de pollo o pescado para completar tu proteína.' },
  tags: ['Vegetariano', 'Chileno', 'Comida de casa']
},
// ===================== CENAS =====================
{
  id: 'sopa-verduras-cabellos', nombre: 'Sopa de verduras con cabellos de ángel', lema: 'verduras · cabellos de ángel',
  comidas: ['cena', 'almuerzo'], tiempo: 35, dificultad: 'Muy fácil', porciones: 4, recipiente: 'bowl', liquido: 280,
  desc: 'Una sopa liviana para la noche: zanahoria, zapallo italiano, apio y repollo en un caldo casero, con fideos cabellos de ángel. Calentita y fácil de digerir.',
  ing: [['fideos', 80, '1 nido de cabellos de ángel'], ['zanahoria', 80, '1 zanahoria', 'l'], ['zapallo_italiano', 120, '½ zapallo italiano'], ['repollo', 80, '1 taza picado'], ['apio', 40, '1 rama'], ['cebolla', 80, '½ cebolla'], ['ajo', 4, '1 diente'], ['aceite', 13, '1 cucharada'], ['hierbas', 0.5, '1 hoja de laurel + tomillo'], ['perejil', 5, '1 cucharada picado'], ['pimienta', 0.5, 'a gusto'], ['agua', 1300, '5 ½ tazas']],
  pasos: [
    'Doble cocción de la zanahoria: córtala en cubitos, hiérvela 5 minutos y bota el agua.',
    'En una olla, calienta el aceite y sofríe la cebolla, el apio y el ajo picados 5 minutos.',
    'Agrega la zanahoria, el repollo y el agua caliente con el laurel. Cocina 10 minutos.',
    'Suma el zapallo italiano en cubitos y los fideos quebrados con las manos. Cocina 4 minutos más.',
    'Sazona con pimienta, retira el laurel y sirve con perejil fresco.'
  ],
  consejos: ['Cada plato aporta líquido: si tienes restricción, sirve más verduras y menos caldo.'],
  notas: { dialisis: 'Agrega 60–80 g de pollo desmenuzado por plato para sumar proteína. Cada plato aporta ~280 ml de líquido.' },
  tags: ['Liviano', 'Vegano', 'Calentito']
},
{
  id: 'crema-zanahoria-jengibre', nombre: 'Crema de zanahoria y jengibre', lema: 'zanahoria · jengibre · comino',
  comidas: ['cena', 'almuerzo'], tiempo: 40, dificultad: 'Fácil', porciones: 4, recipiente: 'bowl', liquido: 250,
  desc: 'Una crema anaranjada, aterciopelada y con un toque picante de jengibre fresco. Las zanahorias se desmineralizan con doble cocción y el arroz le da cremosidad sin necesitar papa.',
  ing: [['zanahoria', 400, '4 zanahorias', 'l'], ['cebolla', 100, '½ cebolla grande'], ['arroz', 40, '3 cucharadas'], ['jengibre', 10, '1 trozo de 3 cm'], ['ajo', 4, '1 diente'], ['aceite_oliva', 13, '1 cucharada'], ['crema', 40, '2 ½ cucharadas'], ['comino', 0.3, 'una pizca'], ['ciboulette', 4, 'para decorar'], ['agua', 900, '3 ¾ tazas']],
  pasos: [
    'Doble cocción: pela las zanahorias y córtalas en rodajas. Hiérvelas 5 minutos en abundante agua y bota esa agua.',
    'En una olla, calienta el aceite y sofríe la cebolla picada 5 minutos. Agrega el ajo, el jengibre rallado y el comino, y revuelve 1 minuto.',
    'Agrega las zanahorias, el arroz y el agua caliente. Cocina tapado 20 minutos, hasta que todo esté muy blando.',
    'Licúa hasta que quede muy liso. Vuelve a la olla, agrega la crema y calienta sin hervir.',
    'Sirve con ciboulette picada y unas gotas de crema.'
  ],
  consejos: ['Si queda muy espesa, agrega agua caliente de a poco; si tienes restricción de líquidos, déjala espesa como puré.'],
  notas: { dialisis: 'Cada plato aporta ~250 ml de líquido y es bajo en proteína: acompáñalo con un sándwich de pollo o huevo.' },
  tags: ['Vegetariano', 'Sin gluten', 'Calentito']
},
{
  id: 'crema-zapallo', nombre: 'Crema de zapallo desmineralizado', lema: 'zapallo · cebolla · nuez moscada',
  comidas: ['cena', 'almuerzo'], tiempo: 45, dificultad: 'Fácil', porciones: 4, recipiente: 'bowl', liquido: 250,
  desc: 'La crema de zapallo de toda la vida, suave y dulce, preparada con zapallo desmineralizado para bajar su potasio. Un toque de nuez moscada y crema la deja perfecta.',
  ing: [['zapallo', 400, '1 trozo grande', 'l'], ['cebolla', 100, '½ cebolla grande'], ['ajo', 4, '1 diente'], ['arroz', 30, '2 cucharadas'], ['aceite', 13, '1 cucharada'], ['crema', 40, '2 ½ cucharadas'], ['nuez_moscada', 0.3, 'una pizca'], ['pimienta', 0.5, 'a gusto'], ['perejil', 4, 'para decorar'], ['agua', 900, '3 ¾ tazas']],
  pasos: [
    'Desmineralizar (4 horas antes): pela el zapallo, córtalo en cubos de 2 cm y déjalo en remojo en abundante agua, cambiándola 2 o 3 veces.',
    'Doble cocción: hierve el zapallo 5 minutos en agua abundante y bota esa agua.',
    'En una olla, sofríe la cebolla y el ajo en el aceite 5 minutos.',
    'Agrega el zapallo, el arroz y el agua caliente. Cocina 20 minutos.',
    'Licúa hasta que quede muy liso, vuelve a la olla y agrega la crema, la nuez moscada y la pimienta. Calienta sin hervir.',
    'Sirve con perejil picado.'
  ],
  consejos: ['El zapallo tiene bastante potasio: no te saltes la doble cocción y nunca uses esa primera agua.'],
  notas: { dialisis: 'Cada plato aporta ~250 ml de líquido y es bajo en proteína: acompáñalo con pollo, pescado o huevo.' },
  tags: ['Vegetariano', 'Sin gluten', 'Clásico']
},
{
  id: 'omelette-champinones', nombre: 'Omelette de champiñones y ciboulette', lema: 'huevo · champiñones · ciboulette',
  comidas: ['cena', 'desayuno'], tiempo: 15, dificultad: 'Fácil', porciones: 1, recipiente: 'plato',
  desc: 'Un omelette esponjoso relleno de champiñones dorados con ajo y ciboulette, acompañado de una tostada de pan sin sal. Una cena rápida y nutritiva.',
  ing: [['huevo', 50, '1 huevo', 'p'], ['champinon', 50, '3 champiñones'], ['ciboulette', 3, '1 cucharada picada'], ['ajo', 2, '½ diente'], ['pan_sin_sal', 40, '1 rebanada'], ['mantequilla', 5, '1 cucharadita'], ['aceite', 5, '1 cucharadita'], ['pimienta', 0.3, 'a gusto']],
  pasos: [
    'Lamina los champiñones y saltéalos en el aceite con el ajo 4 minutos, hasta que estén dorados. Retíralos.',
    'Bate el huevo con 1 cucharada de agua, pimienta y la mitad de la ciboulette, hasta que estén espumosos.',
    'Derrite la mantequilla en un sartén chico a fuego medio-bajo y vierte los huevos. Mueve suavemente con una espátula los bordes hacia el centro.',
    'Cuando esté casi cuajado, pon los champiñones en una mitad y dobla el omelette.',
    'Sirve con la ciboulette restante y el pan tostado.'
  ],
  consejos: ['Batir el huevo con una cucharada de agua lo hace más esponjoso.'],
  notas: { dialisis: 'En diálisis puedes agregar 1–2 claras al batido para sumar proteína.' },
  tags: ['Rápido', 'Vegetariano']
},
{
  id: 'fideos-salteados-verduras', nombre: 'Fideos salteados con verduras y huevo', lema: 'fideos · repollo · pimentón',
  comidas: ['cena', 'almuerzo'], tiempo: 25, dificultad: 'Fácil', porciones: 2, recipiente: 'plato',
  desc: 'Fideos salteados al estilo wok con repollo, zanahoria, pimentón, cebollín y huevo revuelto, perfumados con jengibre, ajo y un toque de vinagre y azúcar en vez de salsa de soya.',
  ing: [['fideos', 120, '120 g de tallarines'], ['huevo', 50, '1 huevo'], ['repollo', 100, '1 ½ taza en tiras'], ['zanahoria', 50, '½ zanahoria en bastoncitos'], ['pimenton_rojo', 60, '½ pimentón'], ['ciboulette', 10, '3 tallos de cebollín'], ['jengibre', 6, '1 trocito'], ['ajo', 4, '1 diente'], ['vinagre', 10, '2 cucharaditas'], ['azucar', 4, '1 cucharadita'], ['aceite', 20, '1 ½ cucharada'], ['pimienta', 0.3, 'a gusto']],
  pasos: [
    'Cuece los tallarines en agua SIN SAL 1 minuto menos de lo que dice el paquete. Escurre y pásalos por agua fría.',
    'Bate el huevo y cocínalo revuelto en un sartén con unas gotas de aceite. Retíralo.',
    'Calienta el resto del aceite a fuego alto y saltea el jengibre y el ajo 30 segundos.',
    'Agrega la zanahoria, el pimentón y el repollo, y saltea 3 minutos (deben quedar crujientes).',
    'Agrega los fideos, el vinagre, el azúcar y la pimienta. Saltea 2 minutos más.',
    'Suma el huevo y el cebollín picado, mezcla y sirve de inmediato.'
  ],
  consejos: ['La salsa de soya es una de las mayores fuentes de sal escondida: con vinagre, azúcar, jengibre y ajo se logra un sabor oriental muy rico.'],
  notas: { dialisis: 'Agrega 60–80 g de pollo o cerdo en tiras por porción para completar tu proteína.' },
  tags: ['Rápido', 'Vegetariano', 'Sin lactosa']
},
{
  id: 'ensalada-arroz-pollo', nombre: 'Ensalada de arroz con pollo y pimentón', lema: 'arroz · pollo · pepino',
  comidas: ['cena', 'almuerzo'], tiempo: 30, dificultad: 'Muy fácil', porciones: 2, recipiente: 'bowl',
  desc: 'Una ensalada fresca y completa para las noches de calor: arroz, pollo desmenuzado, pimentón, pepino, choclo y cebollín con un aliño de limón y aceite de oliva.',
  ing: [['arroz', 100, '½ taza (crudo)'], ['pollo', 65, '65 g', 'p'], ['pimenton_rojo', 60, '½ pimentón'], ['pepino', 80, '½ pepino'], ['choclo', 40, '¼ taza'], ['ciboulette', 6, '2 cucharadas'], ['limon', 20, 'jugo de ½ limón'], ['aceite_oliva', 20, '1 ½ cucharada'], ['oregano', 0.5, '¼ cucharadita'], ['pimienta', 0.3, 'a gusto'], ['agua', 700, 'para cocer']],
  pasos: [
    'Cocina el pollo entero en agua con una hoja de laurel 15 minutos. Déjalo enfriar y desmenúzalo.',
    'Cuece el arroz en abundante agua 15 minutos, como si fuera pasta. Escúrrelo y pásalo por agua fría.',
    'Corta el pimentón y el pepino en cubitos y pica el cebollín.',
    'Mezcla el limón, el aceite, el orégano y la pimienta.',
    'Junta el arroz, el pollo, las verduras y el choclo; aliña y mezcla. Sirve fría.'
  ],
  consejos: ['Cocer el arroz en abundante agua y escurrirlo deja los granos sueltos, perfectos para ensaladas.'],
  tags: ['Fresco', 'Para llevar', 'Sin lactosa']
},
{
  id: 'croquetas-pollo-horno', nombre: 'Croquetas de pollo al horno', lema: 'pollo · papa · perejil',
  comidas: ['cena', 'almuerzo'], tiempo: 60, dificultad: 'Media', porciones: 4, recipiente: 'plato',
  desc: 'Croquetas doradas y crujientes por fuera, suaves por dentro, hechas con pollo desmenuzado y puré de papa desmineralizada, apanadas en pan sin sal y horneadas en vez de fritas.',
  ing: [['pollo', 135, '1 pechuga chica', 'p'], ['papa', 300, '2 papas medianas', 'l'], ['cebolla', 60, '½ cebolla'], ['huevo', 50, '1 huevo'], ['pan_sin_sal', 60, '2 rebanadas (rallado)'], ['perejil', 6, '2 cucharadas picado'], ['nuez_moscada', 0.2, 'una pizca'], ['aceite', 26, '2 cucharadas'], ['pimienta', 0.5, 'a gusto'], ['lechuga', 100, 'para acompañar']],
  pasos: [
    'Desmineralizar (4 horas antes): pela las papas, córtalas en cubos y déjalas en remojo en abundante agua, cambiándola 2 o 3 veces.',
    'Doble cocción: hiérvelas 5 minutos, bota el agua y cuécelas en agua nueva hasta que estén blandas. Muélelas en puré seco.',
    'Cocina el pollo en agua 15 minutos y desmenúzalo muy fino. Sofríe la cebolla picada en 1 cucharada de aceite.',
    'Mezcla el puré, el pollo, la cebolla, el perejil, la nuez moscada y la pimienta. Forma croquetas alargadas con las manos húmedas.',
    'Pásalas por el huevo batido y luego por el pan rallado. Refrigera 15 minutos para que se afirmen.',
    'Precalienta el horno a 210 °C. Ponlas en una bandeja con papel, píntalas con el aceite restante y hornea 20 minutos, dándolas vuelta a la mitad.',
    'Sirve con ensalada de lechuga con limón.'
  ],
  consejos: ['Se pueden congelar crudas ya apanadas y hornearlas directamente congeladas (unos 5 minutos más).'],
  tags: ['Congelable', 'Favorito de todos', 'Sin lactosa']
},
{
  id: 'zapallitos-choclo', nombre: 'Zapallitos salteados con choclo y huevo', lema: 'zapallo italiano · choclo',
  comidas: ['cena', 'almuerzo'], tiempo: 20, dificultad: 'Muy fácil', porciones: 2, recipiente: 'plato',
  desc: 'Un salteado muy chileno de zapallo italiano, choclo, cebolla y albahaca, cuajado con huevo. Se acompaña con pan sin sal tostado. Rápido, sabroso y económico.',
  ing: [['zapallo_italiano', 240, '1 ½ zapallo italiano'], ['choclo', 60, '⅓ taza'], ['cebolla', 60, '½ cebolla'], ['huevo', 100, '2 huevos'], ['albahaca', 4, '5 hojas'], ['ajo', 4, '1 diente'], ['pimenton_dulce', 0.5, 'una pizca'], ['aceite', 13, '1 cucharada'], ['pan_sin_sal', 60, '2 rebanadas'], ['pimienta', 0.3, 'a gusto']],
  pasos: [
    'Corta los zapallos en cubitos y la cebolla en pluma fina.',
    'En un sartén, calienta el aceite y sofríe la cebolla y el ajo 4 minutos.',
    'Agrega el zapallo, el choclo y el pimentón dulce. Cocina 6–7 minutos, hasta que el zapallo esté tierno.',
    'Bate los huevos con pimienta, viértelos sobre las verduras y revuelve suavemente hasta que cuajen.',
    'Apaga, agrega la albahaca picada y sirve con el pan tostado.'
  ],
  tags: ['Chileno', 'Rápido', 'Vegetariano']
},
{
  id: 'pollo-vapor-jengibre', nombre: 'Pollo al vapor con verduras y salsa de jengibre', lema: 'pollo · jengibre · brócoli',
  comidas: ['cena', 'almuerzo'], tiempo: 30, dificultad: 'Fácil', porciones: 2, recipiente: 'plato',
  desc: 'Pollo jugoso cocido al vapor junto a zanahoria, brócoli y zapallo italiano, bañado en una salsa tibia de jengibre, ciboulette y aceite. Muy liviano y digestivo, con arroz blanco.',
  ing: [['pollo', 65, '65 g', 'p'], ['zanahoria', 60, '½ zanahoria', 'l'], ['brocoli', 80, '4 ramitos'], ['zapallo_italiano', 80, '⅓ zapallo italiano'], ['arroz', 80, '⅓ taza + 1 cda (crudo)'], ['jengibre', 10, '1 trozo de 3 cm'], ['ciboulette', 6, '2 cucharadas'], ['ajo', 4, '1 diente'], ['aceite', 20, '1 ½ cucharada'], ['vinagre', 5, '1 cucharadita'], ['agua', 250, '1 taza']],
  pasos: [
    'Cocina el arroz en ¾ taza de agua, tapado y a fuego bajo, 15–18 minutos.',
    'Doble cocción de la zanahoria: córtala en rodajas finas, hiérvela 5 minutos y bota el agua.',
    'Corta el pollo en tiras gruesas. Pon el pollo, la zanahoria, el brócoli y el zapallo en una vaporera sobre agua hirviendo, tapa y cocina 10–12 minutos.',
    'Para la salsa: pica fino el jengibre, el ajo y la ciboulette. Calienta el aceite hasta que esté bien caliente y viértelo sobre ellos (chisporrotea). Agrega el vinagre.',
    'Sirve el pollo y las verduras sobre el arroz y baña con la salsa.'
  ],
  consejos: ['Si no tienes vaporera, usa un colador metálico sobre una olla con agua y tápalo.'],
  tags: ['Liviano', 'Sin lactosa', 'Sin gluten']
},
{
  id: 'pescado-vapor-cebollin', nombre: 'Pescado al vapor con cebollín y limón', lema: 'merluza · cebollín · limón',
  comidas: ['cena', 'almuerzo'], tiempo: 25, dificultad: 'Fácil', porciones: 2, recipiente: 'plato',
  desc: 'Filetes de merluza cocidos al vapor sobre rodajas de limón, terminados con cebollín, jengibre y aceite caliente. Se acompaña con arroz y porotos verdes.',
  ing: [['merluza', 95, '2 filetes chicos', 'p'], ['arroz', 80, '⅓ taza + 1 cda (crudo)'], ['poroto_verde', 100, '¾ taza'], ['limon', 30, '1 limón en rodajas'], ['ciboulette', 10, '3 tallos de cebollín'], ['jengibre', 8, '1 trocito'], ['aceite', 15, '1 cucharada'], ['pimienta', 0.3, 'a gusto'], ['agua', 250, '1 taza']],
  pasos: [
    'Cocina el arroz en ¾ taza de agua, tapado y a fuego bajo, 15–18 minutos.',
    'Pon rodajas de limón en un plato que quepa en la vaporera y acomoda encima los filetes. Cubre con jengibre en tiritas y pimienta.',
    'Cocina al vapor 8–10 minutos. Al mismo tiempo, cuece los porotos verdes al vapor o hervidos.',
    'Saca el pescado, cúbrelo con el cebollín picado y vierte encima el aceite muy caliente.',
    'Sirve con el arroz y los porotos verdes.'
  ],
  tags: ['Pescado', 'Liviano', 'Sin lactosa']
},
{
  id: 'sandwich-pollo-pimenton', nombre: 'Sándwich caliente de pollo y pimentones asados', lema: 'pollo · pimentón asado · pan',
  comidas: ['cena', 'almuerzo'], tiempo: 25, dificultad: 'Fácil', porciones: 2, recipiente: 'tabla',
  desc: 'Pan sin sal tostado con pollo a la plancha, pimentones asados, lechuga y una mayonesa casera de ajo y limón. Una once-comida contundente para el fin de semana.',
  ing: [['pan_sin_sal', 100, '4 rebanadas delgadas'], ['pollo', 50, '50 g', 'p'], ['pimenton_rojo', 100, '⅔ pimentón'], ['lechuga', 30, '2 hojas'], ['huevo', 25, '½ yema (mayonesa casera)'], ['aceite', 30, '2 cucharadas'], ['limon', 8, 'unas gotas'], ['ajo', 2, '½ diente'], ['oregano', 0.3, 'una pizca'], ['pimienta', 0.3, 'a gusto']],
  pasos: [
    'Asa el pimentón hasta que la piel se ennegrezca, déjalo tapado 10 minutos, pélalo y córtalo en tiras.',
    'Corta el pollo en filetes delgados, sazónalo con orégano y pimienta, y cocínalo en un sartén con unas gotas de aceite 3 minutos por lado.',
    'Mayonesa casera: bate la yema con el ajo rallado y unas gotas de limón, y agrega el aceite en un hilo muy fino batiendo sin parar hasta que espese.',
    'Tuesta el pan.',
    'Arma los sándwiches con mayonesa, lechuga, pollo y pimentones.'
  ],
  consejos: ['Las mayonesas y salsas envasadas son altas en sodio y a veces traen fosfatos; la casera se hace en 3 minutos.', 'Usa huevos frescos y refrigera la mayonesa casera, consumiéndola el mismo día.'],
  tags: ['Para la once', 'Sin lactosa']
}
);
