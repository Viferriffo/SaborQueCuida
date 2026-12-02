/* Recetas — parte 3: desayunos, meriendas/once, postres y bebidas. Ver formato en recetas-1.js */
window.RECETAS = window.RECETAS || [];
window.RECETAS.push(
{
  id: 'panqueques-claras-frutillas', nombre: 'Panqueques esponjosos con frutillas y miel',
  comidas: ['desayuno', 'merienda'], tiempo: 25, dificultad: 'Fácil', porciones: 2, recipiente: 'plato',
  desc: 'Panqueques altos y livianos gracias a las claras batidas a nieve (sin polvo de hornear, que trae fosfatos), con frutillas frescas y un hilo de miel. Un desayuno de fin de semana que parece de cafetería.',
  ing: [['harina', 60, '½ taza'], ['clara', 66, '2 claras', 'p'], ['leche_almendra', 120, '½ taza'], ['azucar', 10, '1 cucharada'], ['aceite', 8, '2 cucharaditas'], ['vainilla', 2, '½ cucharadita'], ['frutilla', 150, '1 taza'], ['miel', 14, '2 cucharaditas']],
  pasos: [
    'En un bowl mezcla la harina, la bebida de almendras, la mitad del azúcar, la vainilla y 1 cucharadita de aceite hasta que no haya grumos.',
    'Bate las claras a nieve con el resto del azúcar hasta que formen picos firmes.',
    'Incorpora las claras a la mezcla en 2 veces, con movimientos envolventes y suaves para no bajarlas.',
    'Calienta un sartén antiadherente a fuego medio-bajo y píntalo con un poquito de aceite. Pon 2 cucharadas de masa por panqueque.',
    'Cocina 2 minutos hasta que se vean burbujas y los bordes estén firmes, da vuelta con cuidado y cocina 1 minuto más.',
    'Sirve con las frutillas en láminas y un hilo de miel.'
  ],
  consejos: ['El polvo de hornear contiene fosfatos de sodio que se absorben casi por completo. Batir las claras a nieve hace subir las masas de forma natural.'],
  tags: ['Dulce', 'Sin lactosa', 'Fin de semana']
},
{
  id: 'tostadas-ricota-mermelada', nombre: 'Tostadas de pan sin sal con ricota y mermelada',
  comidas: ['desayuno', 'merienda'], tiempo: 5, dificultad: 'Muy fácil', porciones: 1, recipiente: 'tabla',
  desc: 'El desayuno más simple y rico: pan sin sal bien tostado, una capa suave de ricota y mermelada encima. La ricota aporta cremosidad con menos sodio que la mantequilla con sal o los quesos.',
  ing: [['pan_sin_sal', 60, '2 rebanadas'], ['ricota', 30, '2 cucharadas'], ['mermelada', 20, '1 cucharada'], ['canela', 0.3, 'una pizca', 'o']],
  pasos: [
    'Tuesta el pan en tostadora o en un sartén seco hasta que esté dorado y crujiente.',
    'Unta la ricota mientras el pan está tibio.',
    'Pon la mermelada encima y, si quieres, espolvorea una pizca de canela.'
  ],
  consejos: ['Prefiere mermeladas de frutilla, frambuesa, manzana o damasco en poca cantidad. Evita la mantequilla de maní (alta en fósforo y potasio).'],
  tags: ['Rápido', 'Vegetariano']
},
{
  id: 'avena-manzana-canela', nombre: 'Avena cremosa con manzana y canela',
  comidas: ['desayuno'], tiempo: 15, dificultad: 'Muy fácil', porciones: 1, recipiente: 'bowl',
  desc: 'Un bowl tibio de avena cocida con bebida de almendras, manzana rallada y canela, endulzado con un poco de miel. Reconfortante en las mañanas frías y con una porción de avena controlada por su fósforo.',
  ing: [['avena', 30, '⅓ taza'], ['leche_almendra', 200, '¾ taza'], ['agua', 100, '⅓ taza'], ['manzana', 90, '½ manzana'], ['canela', 1, '½ cucharadita'], ['miel', 7, '1 cucharadita']],
  pasos: [
    'En una olla pequeña pon la avena, el agua y la bebida de almendras.',
    'Ralla la mitad de la manzana directamente en la olla (con cáscara si te gusta) y agrega la canela.',
    'Cocina a fuego bajo 5–7 minutos, revolviendo, hasta que quede cremosa.',
    'Sirve y decora con láminas finas del resto de la manzana y un hilo de miel.'
  ],
  consejos: ['La avena tiene fósforo, aunque en forma de fitato (se absorbe menos que el de los aditivos). Mantén la porción en unas 3 cucharadas colmadas.'],
  tags: ['Vegetariano', 'Sin lactosa', 'Calentito']
},
{
  id: 'crepes-manzana', nombre: 'Crepes de manzana caramelizada',
  comidas: ['desayuno', 'merienda'], tiempo: 35, dificultad: 'Media', porciones: 3, recipiente: 'plato',
  desc: 'Crepes delgados y suaves rellenos de manzana caramelizada con mantequilla, azúcar y canela. Huelen a pastelería y son ideales para un desayuno especial o una once con visitas.',
  ing: [['harina', 90, '¾ taza'], ['huevo', 50, '1 huevo'], ['leche_almendra', 200, '¾ taza'], ['mantequilla', 15, '1 cucharada (sin sal)'], ['manzana', 360, '2 manzanas'], ['azucar', 25, '2 cucharadas'], ['canela', 1, '½ cucharadita'], ['aceite', 5, '1 cucharadita']],
  pasos: [
    'Licúa la harina, el huevo, la bebida de almendras y 1 cucharadita de azúcar hasta tener una mezcla líquida y lisa. Deja reposar 15 minutos.',
    'Pela las manzanas y córtalas en cubitos o láminas. En un sartén, derrite la mantequilla, agrega las manzanas, el resto del azúcar y la canela. Cocina 8–10 minutos hasta que estén tiernas y doradas.',
    'Calienta un sartén antiadherente de 20 cm y píntalo con aceite. Vierte un cucharón pequeño de masa y gira el sartén para cubrir todo el fondo.',
    'Cocina 1 minuto hasta que los bordes se despeguen, da vuelta y cocina 30 segundos más. Repite (salen 6 crepes).',
    'Rellena cada crepe con manzana, dobla en cuatro o enrolla, y sirve tibio.'
  ],
  tags: ['Dulce', 'Vegetariano', 'Para visitas']
},
{
  id: 'pan-casero-sin-sal', nombre: 'Pan casero sin sal con hierbas',
  comidas: ['desayuno', 'merienda'], tiempo: 150, dificultad: 'Media', porciones: 12, recipiente: 'tabla',
  desc: 'Receta base para tener siempre pan sin sal en casa. Para que no quede insípido, lleva aceite de oliva, un toque de azúcar y hierbas o ajo opcionales. Una porción es una rebanada de unos 70 g. Se congela muy bien rebanado.',
  ing: [['harina', 500, '4 tazas'], ['agua', 300, '1 ¼ taza (tibia)'], ['levadura', 7, '1 sobre'], ['aceite_oliva', 20, '1 ½ cucharada'], ['azucar', 5, '1 cucharadita'], ['romero', 2, '1 cucharadita picado', 'o'], ['ajo', 4, '1 diente rallado', 'o']],
  pasos: [
    'Disuelve la levadura y el azúcar en el agua tibia (no caliente: debe sentirse agradable en la muñeca). Espera 10 minutos hasta que haga espuma.',
    'En un bowl grande pon la harina, haz un hueco al centro y vierte el agua con levadura y el aceite. Si usas romero o ajo, agrégalos ahora.',
    'Une con una cuchara y luego amasa sobre la mesa 10 minutos, hasta que la masa esté lisa y elástica.',
    'Pon la masa en un bowl aceitado, tápala con un paño y deja que duplique su tamaño en un lugar tibio (1 hora aprox.).',
    'Desgasifica apretando con los puños, forma un pan alargado o bollitos y ponlo en un molde o bandeja aceitada. Deja levar 30 minutos más.',
    'Hornea a 200 °C por 30–35 minutos (bollitos: 18–20 minutos), hasta que esté dorado y suene hueco al golpear la base.',
    'Deja enfriar sobre una rejilla antes de cortar.'
  ],
  consejos: ['El pan sin sal se pone duro más rápido: rebánalo y congélalo en bolsas; tuéstalo directo del congelador.', 'Una marraqueta o hallulla común tiene 400–600 mg de sodio por 100 g; este pan casi no tiene.'],
  tags: ['Receta base', 'Vegetariano', 'Sin lactosa', 'Congelable']
},
{
  id: 'torrejas-canela', nombre: 'Torrejas (pan francés) de canela con arándanos',
  comidas: ['desayuno', 'merienda'], tiempo: 15, dificultad: 'Fácil', porciones: 2, recipiente: 'plato',
  desc: 'Rebanadas de pan sin sal remojadas en una mezcla de claras, bebida de almendras, canela y vainilla, doradas en mantequilla y servidas con arándanos. Perfectas para aprovechar el pan del día anterior.',
  ing: [['pan_sin_sal', 100, '3 rebanadas'], ['clara', 66, '2 claras', 'p'], ['leche_almendra', 100, '⅓ taza'], ['canela', 1, '½ cucharadita'], ['vainilla', 2, '½ cucharadita'], ['azucar', 6, '½ cucharada'], ['mantequilla', 10, '2 cucharaditas'], ['arandano', 60, '⅓ taza']],
  pasos: [
    'Bate las claras con la bebida de almendras, la canela, la vainilla y el azúcar en un plato hondo.',
    'Remoja cada rebanada de pan 20 segundos por lado (el pan algo duro funciona mejor).',
    'Derrite la mantequilla en un sartén a fuego medio y dora las torrejas 2–3 minutos por lado.',
    'Sirve tibias con los arándanos encima (puedes calentarlos 2 minutos en una ollita para que suelten su jugo).'
  ],
  tags: ['Dulce', 'Aprovechamiento']
},
{
  id: 'copa-yogur-arandanos', nombre: 'Copa de yogur con arándanos y avena tostada',
  comidas: ['desayuno', 'merienda'], tiempo: 10, dificultad: 'Muy fácil', porciones: 1, recipiente: 'vaso',
  desc: 'Capas de yogur natural, arándanos frescos y avena tostada con miel, en un vaso bonito. Un desayuno fresco, crocante y listo en minutos. La porción de yogur está pensada para no pasarse de fósforo.',
  ing: [['yogur', 100, '½ pote / ⅓ taza'], ['arandano', 60, '⅓ taza'], ['avena', 10, '1 cucharada colmada'], ['miel', 7, '1 cucharadita']],
  pasos: [
    'Tuesta la avena en un sartén seco 2–3 minutos, moviéndola, hasta que huela a galleta. Agrega la miel, mezcla y deja enfriar (quedará crocante).',
    'En un vaso, pon la mitad del yogur, la mitad de los arándanos y la mitad de la avena.',
    'Repite las capas y sirve de inmediato para que la avena siga crujiente.'
  ],
  consejos: ['Los lácteos tienen bastante fósforo y potasio. Media taza de yogur al día es una porción razonable en etapas 3–5; consulta con tu nutricionista.'],
  tags: ['Rápido', 'Vegetariano', 'Fresco']
},
{
  id: 'revuelto-claras-pimenton', nombre: 'Revuelto de claras con pimentón sobre pan tostado',
  comidas: ['desayuno'], tiempo: 10, dificultad: 'Muy fácil', porciones: 1, recipiente: 'plato',
  desc: 'Claras revueltas jugosas con pimentón rojo y cebolla salteados, sobre pan sin sal tostado y con ciboulette fresca. Un desayuno salado, con proteína de calidad y muy poco fósforo.',
  ing: [['clara', 50, '1 ½ claras', 'p'], ['pimenton_rojo', 40, '¼ pimentón'], ['cebolla', 30, '2 cucharadas'], ['aceite_oliva', 5, '1 cucharadita'], ['pan_sin_sal', 30, '1 rebanada delgada'], ['ciboulette', 2, '1 cucharadita'], ['pimienta', 0.2, 'a gusto'], ['pimenton_dulce', 0.3, 'una pizca']],
  pasos: [
    'Corta el pimentón y la cebolla en cubitos muy pequeños. Saltéalos en el aceite 3–4 minutos hasta que estén blandos.',
    'Bate las claras con la pimienta y viértelas en el sartén a fuego bajo.',
    'Revuelve suavemente con una espátula hasta que cuajen en trozos cremosos (1–2 minutos). Retira antes de que se sequen.',
    'Sirve sobre el pan tostado con ciboulette y una pizca de pimentón dulce.'
  ],
  tags: ['Salado', 'Rápido', 'Sin lactosa']
},
{
  id: 'bizcochuelo-limon', nombre: 'Bizcochuelo de limón (sin polvo de hornear)',
  comidas: ['merienda'], tiempo: 60, dificultad: 'Media', porciones: 10, recipiente: 'tabla',
  desc: 'Un bizcochuelo aireado y húmedo con mucho sabor a limón, que sube solo gracias a los huevos batidos con azúcar (técnica genovesa), sin polvo de hornear. Ideal para la once, con un té o una infusión.',
  ing: [['huevo', 200, '4 huevos'], ['azucar', 150, '¾ taza'], ['harina', 120, '1 taza'], ['limon', 30, 'jugo y ralladura de 1 limón'], ['aceite', 30, '2 ½ cucharadas'], ['vainilla', 3, '½ cucharadita']],
  pasos: [
    'Precalienta el horno a 175 °C. Engrasa y enharina un molde redondo de 22 cm (o forra la base con papel).',
    'Bate los huevos a temperatura ambiente con el azúcar a velocidad alta durante 8–10 minutos, hasta que tripliquen su volumen y estén blancos y espesos ("punto letra": al levantar el batidor, la mezcla cae como una cinta que se mantiene unos segundos).',
    'Agrega la ralladura de limón y la vainilla.',
    'Tamiza la harina sobre la mezcla en 3 veces, incorporando con espátula y movimientos envolventes, sin batir.',
    'Mezcla el aceite con el jugo de limón e incorpóralo al final, con suavidad.',
    'Vierte en el molde y hornea 30–35 minutos sin abrir el horno los primeros 20. Está listo cuando al insertar un palito sale seco.',
    'Deja enfriar 10 minutos en el molde y desmolda. Corta en 10 porciones.'
  ],
  consejos: ['Evita los queques y bizcochos comprados: casi todos tienen polvo de hornear con fosfatos y sal.', 'Para servir, espolvorea azúcar flor en vez de cubiertas de chocolate (el chocolate tiene potasio y fósforo).'],
  tags: ['Dulce', 'Para la once', 'Sin lactosa']
},
{
  id: 'galletas-mantequilla', nombre: 'Galletas de mantequilla y vainilla',
  comidas: ['merienda'], tiempo: 40, dificultad: 'Fácil', porciones: 10, recipiente: 'tabla',
  desc: 'Galletas tipo shortbread, crocantes y que se deshacen en la boca, hechas solo con harina, mantequilla sin sal, azúcar y vainilla. No necesitan polvo de hornear. Una porción son 2 galletas.',
  ing: [['harina', 250, '2 tazas'], ['mantequilla', 150, '⅔ taza (sin sal, blanda)'], ['azucar', 80, '⅓ taza + 1 cda'], ['huevo', 25, '1 yema'], ['vainilla', 3, '½ cucharadita'], ['canela', 1, '½ cucharadita', 'o']],
  pasos: [
    'Bate la mantequilla blanda con el azúcar hasta que esté cremosa y clara (3 minutos).',
    'Agrega la yema y la vainilla y bate para integrar.',
    'Incorpora la harina (y la canela, si quieres) con una espátula hasta formar una masa. No la amases demasiado.',
    'Envuelve en film y refrigera 20 minutos.',
    'Estira la masa de ½ cm de grosor entre dos papeles de horno y corta con un cortador o un vaso (salen unas 20 galletas).',
    'Hornea en bandeja con papel a 170 °C por 12–15 minutos, hasta que los bordes estén apenas dorados.',
    'Deja enfriar en la bandeja: se endurecen al enfriarse. Guárdalas en un frasco hermético.'
  ],
  tags: ['Dulce', 'Para la once', 'Vegetariano']
},
{
  id: 'manzanas-asadas', nombre: 'Manzanas asadas con canela y miel',
  comidas: ['merienda'], tiempo: 40, dificultad: 'Muy fácil', porciones: 2, recipiente: 'plato',
  desc: 'Manzanas enteras horneadas hasta quedar tiernas y caramelizadas, rellenas con mantequilla, miel y canela. La casa entera queda oliendo a postre. Se pueden comer tibias o frías.',
  ing: [['manzana', 360, '2 manzanas'], ['miel', 20, '1 cucharada'], ['canela', 1, '½ cucharadita'], ['mantequilla', 10, '2 cucharaditas'], ['agua', 50, '3 cucharadas']],
  pasos: [
    'Precalienta el horno a 180 °C.',
    'Lava las manzanas y quítales el corazón con un descorazonador o cuchillo pequeño, sin atravesarlas hasta abajo.',
    'Pon las manzanas en una fuente pequeña. Rellena cada hueco con la mitad de la mantequilla, la miel y la canela.',
    'Agrega el agua al fondo de la fuente y hornea 30–35 minutos, bañándolas con su almíbar a mitad de cocción, hasta que estén blandas.',
    'Sirve tibias con el almíbar de la fuente.'
  ],
  tags: ['Postre', 'Vegetariano', 'Sin gluten']
},
{
  id: 'compota-pera', nombre: 'Compota de pera y canela',
  comidas: ['merienda'], tiempo: 25, dificultad: 'Muy fácil', porciones: 3, recipiente: 'bowl',
  desc: 'Peras cocidas lentamente con una rama de canela, cáscara de limón y un poco de azúcar. Suave, aromática y fácil de digerir; se puede comer sola, sobre un panqueque o junto a una galleta.',
  ing: [['pera', 450, '3 peras'], ['azucar', 20, '1 ½ cucharada'], ['canela', 1, '1 rama'], ['limon', 10, 'unas gotas + cáscara'], ['agua', 200, '¾ taza']],
  pasos: [
    'Pela las peras, quítales el corazón y córtalas en cuartos o cubos.',
    'En una olla pon el agua, el azúcar, la rama de canela y una tira de cáscara de limón. Lleva a hervor.',
    'Agrega las peras y cocina a fuego bajo 12–15 minutos, hasta que estén tiernas pero enteras.',
    'Retira la canela y la cáscara, agrega unas gotas de limón y deja enfriar.'
  ],
  consejos: ['Si estás en diálisis con restricción de líquido, sirve la fruta con poco almíbar.'],
  tags: ['Postre', 'Vegetariano', 'Sin gluten', 'Sin lactosa']
},
{
  id: 'gelatina-frutillas', nombre: 'Gelatina casera de frutillas',
  comidas: ['merienda'], tiempo: 20, dificultad: 'Fácil', porciones: 4, recipiente: 'vaso', liquido: 125,
  desc: 'Gelatina hecha en casa con frutillas naturales, limón y gelatina sin sabor: con color y sabor de verdad, sin colorantes ni aditivos. Muy refrescante en verano.',
  ing: [['gelatina', 14, '2 sobres (sin sabor)'], ['frutilla', 200, '1 ⅓ taza'], ['azucar', 50, '4 cucharadas'], ['limon', 15, 'jugo de ½ limón'], ['agua', 500, '2 tazas']],
  pasos: [
    'Hidrata la gelatina en ½ taza de agua fría por 5 minutos.',
    'Licúa las frutillas con el azúcar, el limón y 1 taza de agua. Cuela si no quieres semillas.',
    'Calienta la ½ taza de agua restante hasta que esté muy caliente (sin hervir) y disuelve en ella la gelatina hidratada.',
    'Mezcla con el jugo de frutillas y reparte en 4 vasitos o moldes.',
    'Refrigera al menos 3 horas hasta que cuaje. Decora con una frutilla en láminas.'
  ],
  consejos: ['La gelatina se derrite en el cuerpo y CUENTA COMO LÍQUIDO si tienes restricción hídrica.'],
  notas: { dialisis: 'Cada vasito equivale a ~125 ml de líquido.' },
  tags: ['Postre', 'Sin lactosa', 'Sin gluten', 'Fresco']
},
{
  id: 'crema-maicena-vainilla', nombre: 'Crema de vainilla con frambuesas',
  comidas: ['merienda'], tiempo: 15, dificultad: 'Fácil', porciones: 3, recipiente: 'bowl',
  desc: 'Una crema pastelera liviana espesada con maicena y hecha con bebida de almendras, perfumada con vainilla y canela, coronada con frambuesas. Suave y muy fácil de preparar.',
  ing: [['leche_almendra', 400, '1 ⅔ taza'], ['maicena', 32, '4 cucharadas'], ['azucar', 40, '3 cucharadas'], ['vainilla', 3, '½ cucharadita'], ['canela', 0.5, 'una pizca'], ['frambuesa', 90, '¾ taza']],
  pasos: [
    'Disuelve la maicena en ½ taza de la bebida de almendras fría.',
    'Calienta el resto de la bebida con el azúcar en una olla hasta que esté a punto de hervir.',
    'Agrega la maicena disuelta, batiendo sin parar, y cocina a fuego bajo 2–3 minutos hasta que espese.',
    'Apaga, agrega la vainilla y reparte en 3 pocillos. Cubre con film tocando la superficie para que no se forme costra.',
    'Refrigera 1 hora y sirve con frambuesas y una pizca de canela.'
  ],
  consejos: ['Elige bebidas vegetales cuya lista de ingredientes no diga "fosfato" (fosfato tricálcico, fosfato dipotásico, etc.).'],
  tags: ['Postre', 'Sin lactosa', 'Sin gluten']
},
{
  id: 'arroz-con-leche', nombre: 'Arroz con leche (versión renal)',
  comidas: ['merienda'], tiempo: 45, dificultad: 'Fácil', porciones: 5, recipiente: 'bowl',
  desc: 'El clásico arroz con leche, cremoso y con canela, preparado con un tercio de leche y dos tercios de bebida de almendras para reducir el fósforo y el potasio sin perder el sabor de siempre.',
  ing: [['arroz', 100, '½ taza (crudo)'], ['leche', 200, '¾ taza + 1 cda'], ['leche_almendra', 400, '1 ⅔ taza'], ['agua', 300, '1 ¼ taza'], ['azucar', 60, '⅓ taza'], ['canela', 1, '1 rama + canela molida'], ['vainilla', 2, '½ cucharadita']],
  pasos: [
    'Cocina el arroz con el agua y la rama de canela a fuego bajo 10 minutos, hasta que absorba casi todo el agua.',
    'Agrega la leche y la bebida de almendras y cocina a fuego bajo 25 minutos, revolviendo seguido para que no se pegue.',
    'Cuando esté cremoso, agrega el azúcar y la vainilla y cocina 5 minutos más.',
    'Retira la rama de canela, sirve en pocillos y espolvorea canela molida. Se puede comer tibio o frío.'
  ],
  tags: ['Postre', 'Clásico', 'Sin gluten']
},
{
  id: 'brochetas-fruta', nombre: 'Brochetas de fruta fresca con miel y menta',
  comidas: ['merienda'], tiempo: 15, dificultad: 'Muy fácil', porciones: 2, recipiente: 'tabla',
  desc: 'Palitos coloridos de piña, frutillas y uvas, pintados con miel y limón y con hojitas de menta. Una colación divertida que se ve muy bonita y usa frutas bajas en potasio.',
  ing: [['pina', 150, '1 rodaja gruesa'], ['frutilla', 120, '8 frutillas'], ['uva', 80, '12 uvas'], ['menta', 2, 'unas hojitas'], ['miel', 10, '½ cucharada'], ['limon', 5, 'unas gotas']],
  pasos: [
    'Corta la piña en cubos y las frutillas por la mitad.',
    'Ensarta la fruta en palitos de brocheta, alternando colores.',
    'Mezcla la miel con el limón y pinta las brochetas.',
    'Decora con hojitas de menta y sirve frías.'
  ],
  consejos: ['Frutas bajas en potasio: manzana, pera, piña, frutillas, arándanos, frambuesas, uvas y sandía. Altas: plátano, palta, kiwi, melón, naranja, damascos y frutas secas.'],
  tags: ['Fresco', 'Vegano', 'Sin gluten']
},
{
  id: 'cabritas-canela', nombre: 'Cabritas caseras sin sal con canela',
  comidas: ['merienda'], tiempo: 10, dificultad: 'Muy fácil', porciones: 2, recipiente: 'bowl',
  desc: 'Palomitas de maíz hechas en la olla, sin sal, con un toque dulce de azúcar y canela. Un snack para la tarde o para ver una película, muy distinto de las cabritas de microondas (que son saladísimas).',
  ing: [['maiz_cabritas', 40, '¼ taza'], ['aceite', 10, '2 cucharaditas'], ['azucar', 10, '1 cucharada'], ['canela', 1, '½ cucharadita']],
  pasos: [
    'Pon el aceite y 3 granos de maíz en una olla con tapa a fuego medio-alto.',
    'Cuando los 3 granos revienten, agrega el resto del maíz, tapa y mueve la olla de vez en cuando.',
    'Cuando el reventar se vuelva lento (2–3 segundos entre cada "pop"), apaga.',
    'Mezcla el azúcar con la canela y espolvorea sobre las cabritas calientes, revolviendo para repartir.'
  ],
  consejos: ['Las cabritas de microondas y las de cine tienen muchísima sal y grasa. Estas caseras casi no tienen sodio.'],
  tags: ['Snack', 'Vegano', 'Sin gluten']
},
// ---------------- BEBIDAS ----------------
{
  id: 'limonada-menta-jengibre', nombre: 'Limonada de menta y jengibre',
  comidas: ['bebida'], tiempo: 10, dificultad: 'Muy fácil', porciones: 4, recipiente: 'vaso', liquido: 250,
  desc: 'Una limonada muy refrescante con menta fresca y un toque picante de jengibre. El limón es de las frutas con menos potasio y su acidez ayuda a sentir menos sed.',
  ing: [['limon', 120, 'jugo de 4 limones'], ['agua', 1000, '4 tazas (fría)'], ['azucar', 50, '4 cucharadas'], ['menta', 6, '1 puñado'], ['jengibre', 10, '1 trozo de 3 cm']],
  pasos: [
    'Licúa el jugo de limón, el azúcar, la menta y el jengibre pelado con 1 taza de agua.',
    'Cuela sobre un jarro y agrega el resto del agua fría.',
    'Sirve con hojitas de menta y rodajas de limón.'
  ],
  consejos: ['Si tienes restricción de líquidos, sirve en vasos pequeños con mucho hielo picado y bebe a sorbos: calma la sed con menos volumen.', 'El hielo también cuenta como líquido.'],
  notas: { dialisis: 'Cada vaso aporta ~250 ml de líquido.' },
  tags: ['Refrescante', 'Vegano']
},
{
  id: 'agua-pepino-limon', nombre: 'Agua saborizada de pepino, limón y menta',
  comidas: ['bebida'], tiempo: 5, dificultad: 'Muy fácil', porciones: 4, recipiente: 'vaso', liquido: 250,
  desc: 'Agua fresca infusionada con rodajas de pepino, limón y menta. Sin azúcar, sin aditivos y muy refrescante: la mejor alternativa a las bebidas gaseosas (que suelen tener ácido fosfórico).',
  ing: [['pepino', 150, '½ pepino'], ['limon', 40, '1 limón en rodajas'], ['menta', 4, 'unas ramitas'], ['agua', 1000, '4 tazas']],
  pasos: [
    'Corta el pepino y el limón en rodajas finas.',
    'Ponlos en un jarro con la menta y el agua fría.',
    'Refrigera al menos 1 hora para que el agua tome sabor. Se mantiene bien hasta 24 horas.'
  ],
  consejos: ['Las bebidas cola y muchas gaseosas oscuras contienen ácido fosfórico (fósforo que se absorbe casi por completo). Evítalas.'],
  notas: { dialisis: 'Cada vaso aporta ~250 ml de líquido.' },
  tags: ['Sin azúcar', 'Vegano']
},
{
  id: 'te-helado-durazno', nombre: 'Té helado de durazno',
  comidas: ['bebida'], tiempo: 15, dificultad: 'Fácil', porciones: 4, recipiente: 'vaso', liquido: 220,
  desc: 'Té helado casero con duraznos en conserva licuados y limón: dulce, frutal y refrescante, sin los aditivos ni el exceso de azúcar de los tés envasados.',
  ing: [['te', 800, '4 bolsitas en 3 ¼ tazas de agua'], ['durazno_conserva', 150, '3 mitades escurridas'], ['limon', 20, 'jugo de ½ limón'], ['azucar', 30, '2 ½ cucharadas'], ['menta', 2, 'unas hojitas']],
  pasos: [
    'Prepara el té con agua caliente y deja reposar 4 minutos. Retira las bolsitas y disuelve el azúcar.',
    'Deja enfriar a temperatura ambiente y luego en el refrigerador.',
    'Licúa los duraznos escurridos (bota el almíbar) con un poco del té frío.',
    'Mezcla todo con el jugo de limón y sirve muy frío con menta.'
  ],
  consejos: ['Las frutas en conserva escurridas tienen bastante menos potasio que las frescas, porque parte del potasio queda en el almíbar.'],
  notas: { dialisis: 'Cada vaso aporta ~220 ml de líquido.' },
  tags: ['Refrescante', 'Vegano']
},
{
  id: 'batido-frutillas', nombre: 'Batido de frutillas y vainilla',
  comidas: ['merienda', 'desayuno', 'bebida'], tiempo: 5, dificultad: 'Muy fácil', porciones: 1, recipiente: 'vaso', liquido: 300,
  desc: 'Un batido cremoso y rosado de frutillas con bebida de almendras, miel y vainilla. Más liviano en fósforo y potasio que un batido con leche y plátano.',
  ing: [['frutilla', 100, '⅔ taza'], ['leche_almendra', 200, '¾ taza'], ['miel', 10, '½ cucharada'], ['vainilla', 1, 'unas gotas'], ['agua', 50, '2–3 cubos de hielo']],
  pasos: [
    'Lava las frutillas y quítales las hojas.',
    'Licúa todo junto con el hielo hasta que esté espumoso.',
    'Sirve de inmediato.'
  ],
  notas: { dialisis: 'Cuenta como ~300 ml de líquido.' },
  tags: ['Sin lactosa', 'Rápido']
},
{
  id: 'infusion-jengibre-limon', nombre: 'Infusión de jengibre, limón y miel',
  comidas: ['bebida'], tiempo: 10, dificultad: 'Muy fácil', porciones: 2, recipiente: 'taza', liquido: 220,
  desc: 'Una bebida caliente reconfortante para después de comer o en días fríos: jengibre fresco, limón, miel y un toque de canela. Ayuda a la digestión y calienta el cuerpo.',
  ing: [['jengibre', 15, '1 trozo de 4 cm'], ['limon', 20, 'jugo de ½ limón'], ['miel', 14, '2 cucharaditas'], ['agua', 500, '2 tazas'], ['canela', 0.5, '1 trocito de rama']],
  pasos: [
    'Pela el jengibre y córtalo en láminas finas.',
    'Hierve el agua con el jengibre y la canela 5 minutos.',
    'Apaga, cuela y agrega el limón y la miel.',
    'Sirve caliente.'
  ],
  consejos: ['Evita infusiones de hierbas "medicinales" o "depurativas" sin consultar a tu médico: algunas (como la de ortiga, cola de caballo o diente de león) pueden afectar los riñones o el potasio.'],
  notas: { dialisis: 'Cada taza aporta ~220 ml de líquido.' },
  tags: ['Calentito', 'Vegano']
},
{
  id: 'agua-manzana-canela', nombre: 'Agua de manzana con canela',
  comidas: ['bebida'], tiempo: 30, dificultad: 'Muy fácil', porciones: 4, recipiente: 'vaso', liquido: 250,
  desc: 'Una bebida casera de manzanas cocidas con canela, que se toma fría como refresco o tibia en invierno. Dulce y aromática, recuerda a la "agua de manzana" de las abuelas.',
  ing: [['manzana', 360, '2 manzanas'], ['canela', 1, '1 rama'], ['azucar', 20, '1 ½ cucharada'], ['agua', 1000, '4 tazas']],
  pasos: [
    'Lava las manzanas y córtalas en trozos (con cáscara, que da color y aroma).',
    'Hierve el agua con las manzanas y la canela 15–20 minutos a fuego bajo.',
    'Agrega el azúcar, apaga y deja enfriar.',
    'Cuela (puedes comer la manzana cocida como postre) y sirve frío o tibio.'
  ],
  notas: { dialisis: 'Cada vaso aporta ~250 ml de líquido.' },
  tags: ['Casero', 'Vegano']
},
{
  id: 'smoothie-pina-arandanos', nombre: 'Smoothie de piña y arándanos',
  comidas: ['merienda', 'bebida'], tiempo: 5, dificultad: 'Muy fácil', porciones: 1, recipiente: 'vaso', liquido: 250,
  desc: 'Un smoothie morado y tropical con piña, arándanos, bebida de almendras y un toque de menta. Lleno de vitamina C y antioxidantes, con frutas bajas en potasio.',
  ing: [['pina', 100, '¾ taza en cubos'], ['arandano', 50, '⅓ taza (pueden ser congelados)'], ['leche_almendra', 150, '⅔ taza'], ['menta', 1, '3 hojitas'], ['agua', 50, '2–3 cubos de hielo']],
  pasos: [
    'Pon todos los ingredientes en la licuadora.',
    'Licúa 1 minuto hasta que esté suave.',
    'Sirve de inmediato con una hojita de menta.'
  ],
  notas: { dialisis: 'Cuenta como ~250 ml de líquido.' },
  tags: ['Vegano', 'Antioxidante']
}
);
