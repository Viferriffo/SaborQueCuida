/*
 * Base de datos de ingredientes — valores por 100 g de porción comestible (crudo, salvo que se indique).
 * Fuente principal: USDA FoodData Central (SR Legacy) y BEDCA (España) para algunos pescados.
 * Son valores promedio: cada marca/variedad puede variar. Se usan para ESTIMAR los nutrientes.
 *
 * Campos: n=nombre, c=categoría de compra, kcal, pr=proteína g, hc=carbohidratos g, gr=grasas g,
 * fi=fibra g, na=sodio mg, k=potasio mg, p=fósforo mg, ca=calcio mg, fe=hierro mg,
 * va=vitamina A µg EAR, vc=vitamina C mg, col=color para la ilustración, f=forma para la ilustración,
 * d=1 si es "de despensa" (se asume que siempre hay en casa: aceite, especias, azúcar, agua...)
 */
(function () {
  function I(n, c, kcal, pr, hc, gr, fi, na, k, p, ca, fe, va, vc, col, f, d) {
    return { n, c, kcal, pr, hc, gr, fi, na, k, p, ca, fe, va, vc, col, f, d: d || 0 };
  }

  window.INGREDIENTES = {
    // ---------- Carnes, pescados y huevos ----------
    pollo:        I('Pechuga de pollo (fresca, sin piel)', 'carnes', 120, 22.5, 0, 2.6, 0, 45, 334, 213, 5, 0.4, 9, 0, '#f2d4b0', 'trozo'),
    vacuno:       I('Carne de vacuno magra (posta/lomo)', 'carnes', 140, 22, 0, 5, 0, 55, 330, 200, 5, 2.2, 0, 0, '#9c4a3c', 'trozo'),
    carne_molida: I('Carne molida magra (90% magra)', 'carnes', 176, 20, 0, 10, 0, 66, 321, 182, 12, 2.3, 0, 0, '#8a4538', 'grano'),
    cerdo:        I('Lomo de cerdo (magro, fresco)', 'carnes', 143, 21, 0, 5.7, 0, 50, 370, 220, 6, 0.9, 2, 0, '#e8b49a', 'trozo'),
    merluza:      I('Merluza (filete fresco)', 'carnes', 89, 17.6, 0, 2.2, 0, 100, 300, 180, 20, 0.6, 10, 0, '#f6efe4', 'trozo'),
    salmon:       I('Salmón (filete fresco)', 'carnes', 208, 20.4, 0, 13.4, 0, 59, 363, 240, 9, 0.3, 58, 3.9, '#f59a6e', 'trozo'),
    tilapia:      I('Tilapia (filete fresco, sin aditivos)', 'carnes', 96, 20.1, 0, 1.7, 0, 52, 302, 170, 10, 0.56, 0, 0, '#f3ede2', 'trozo'),
    huevo:        I('Huevo entero', 'carnes', 143, 12.6, 0.7, 9.5, 0, 142, 138, 198, 56, 1.75, 160, 0, '#f7c948', 'huevo'),
    clara:        I('Clara de huevo', 'carnes', 52, 10.9, 0.7, 0.2, 0, 166, 163, 15, 7, 0.08, 0, 0, '#fbfaf4', 'pure'),

    // ---------- Lácteos y bebidas vegetales ----------
    leche:        I('Leche entera', 'lacteos', 61, 3.2, 4.8, 3.3, 0, 43, 132, 84, 113, 0.03, 46, 0, '#fdfcf7', 'liquido'),
    leche_almendra: I('Bebida de almendras sin azúcar (sin fosfatos añadidos)', 'lacteos', 15, 0.6, 0.6, 1.1, 0.2, 72, 67, 8, 184, 0.3, 0, 0, '#f3ead8', 'liquido'),
    leche_arroz:  I('Bebida de arroz (sin fosfatos añadidos)', 'lacteos', 47, 0.3, 9.2, 1, 0.3, 39, 27, 56, 11, 0.2, 0, 0, '#f6f1e4', 'liquido'),
    yogur:        I('Yogur natural', 'lacteos', 61, 3.5, 4.7, 3.3, 0, 46, 155, 95, 121, 0.05, 27, 0.5, '#fbf9f3', 'pure'),
    ricota:       I('Ricota', 'lacteos', 174, 11.3, 3, 13, 0, 84, 105, 158, 207, 0.4, 120, 0, '#fffdf5', 'pure'),
    queso_crema:  I('Queso crema', 'lacteos', 342, 6, 4, 34, 0, 321, 138, 107, 98, 0.1, 308, 0, '#fffaf0', 'pure'),
    crema:        I('Crema de leche', 'lacteos', 340, 2.8, 2.8, 36, 0, 27, 95, 58, 66, 0.03, 411, 0.6, '#fffaf0', 'liquido'),
    mantequilla:  I('Mantequilla sin sal', 'lacteos', 717, 0.9, 0.1, 81, 0, 11, 24, 24, 24, 0, 684, 0, '#f8e08e', 'pure'),

    // ---------- Panadería, cereales y almidones ----------
    arroz:        I('Arroz blanco (crudo)', 'almacen', 365, 7.1, 80, 0.7, 1.3, 5, 115, 115, 28, 0.8, 0, 0, '#fbfaf5', 'grano'),
    fideos:       I('Fideos / pasta seca', 'almacen', 371, 13, 75, 1.5, 3.2, 6, 223, 189, 21, 1.3, 0, 0, '#f3d38a', 'fideo'),
    harina:       I('Harina de trigo blanca', 'almacen', 364, 10.3, 76, 1, 2.7, 2, 107, 108, 15, 1.2, 0, 0, '#f7f1e3', 'pan'),
    pan_sin_sal:  I('Pan blanco sin sal', 'panaderia', 266, 8.5, 51, 3.3, 2.7, 25, 115, 98, 35, 1, 0, 0, '#e8b86a', 'pan'),
    avena:        I('Avena en hojuelas', 'almacen', 379, 13.2, 67.7, 6.5, 10, 6, 362, 410, 52, 4.3, 0, 0, '#d9c08f', 'grano'),
    maicena:      I('Maicena (almidón de maíz)', 'almacen', 381, 0.3, 91, 0.1, 0.9, 9, 3, 13, 2, 0.5, 0, 0, '#ffffff', 'polvo'),
    harina_maiz:  I('Harina de maíz / polenta', 'almacen', 370, 7.1, 79, 1.8, 3.9, 7, 142, 99, 3, 1.1, 11, 0, '#f4c84a', 'pure'),
    cuscus:       I('Cuscús (seco)', 'almacen', 376, 12.8, 77, 0.6, 5, 10, 166, 170, 24, 1.1, 0, 0, '#ecd29a', 'grano'),
    maiz_cabritas: I('Maíz para cabritas / palomitas', 'almacen', 387, 13, 78, 4.5, 14.5, 8, 329, 358, 7, 3.2, 10, 0, '#fff4d6', 'grano'),
    levadura:     I('Levadura seca', 'almacen', 325, 40.4, 41.2, 7.6, 26.9, 51, 955, 637, 30, 2.2, 0, 0, '#c9a86b', 'polvo'),
    gelatina:     I('Gelatina sin sabor (en polvo)', 'almacen', 335, 85.6, 0, 0.1, 0, 196, 16, 39, 55, 1.2, 0, 0, '#ffffff', 'polvo'),
    azucar:       I('Azúcar', 'almacen', 387, 0, 100, 0, 0, 1, 2, 0, 1, 0.05, 0, 0, '#ffffff', 'polvo', 1),
    miel:         I('Miel', 'almacen', 304, 0.3, 82, 0, 0.2, 4, 52, 4, 6, 0.4, 0, 0.5, '#e9a93a', 'liquido'),
    mermelada:    I('Mermelada', 'almacen', 278, 0.4, 69, 0.1, 1.1, 32, 77, 20, 20, 0.5, 0, 9, '#c0392b', 'pure'),

    // ---------- Verduras ----------
    papa:         I('Papa', 'verduras', 77, 2, 17.5, 0.1, 2.2, 6, 425, 57, 12, 0.8, 0, 19.7, '#f1dc9b', 'trozo'),
    zapallo_italiano: I('Zapallo italiano / zucchini', 'verduras', 17, 1.2, 3.1, 0.3, 1, 8, 261, 38, 16, 0.4, 10, 17.9, '#7fb069', 'rodaja'),
    zanahoria:    I('Zanahoria', 'verduras', 41, 0.9, 9.6, 0.2, 2.8, 69, 320, 35, 33, 0.3, 835, 5.9, '#f08a24', 'rodaja'),
    cebolla:      I('Cebolla', 'verduras', 40, 1.1, 9.3, 0.1, 1.7, 4, 146, 29, 23, 0.2, 0, 7.4, '#f4e1d2', 'aro'),
    cebolla_morada: I('Cebolla morada', 'verduras', 40, 1.1, 9.3, 0.1, 1.7, 4, 146, 29, 23, 0.2, 0, 7.4, '#9b4f8f', 'aro'),
    ajo:          I('Ajo', 'verduras', 149, 6.4, 33, 0.5, 2.1, 17, 401, 153, 181, 1.7, 0, 31, '#f5efe0', 'grano'),
    pimenton_rojo: I('Pimentón / morrón rojo', 'verduras', 31, 1, 6, 0.3, 2.1, 4, 211, 26, 7, 0.4, 157, 128, '#d62d20', 'tira'),
    pimenton_verde: I('Pimentón / morrón verde', 'verduras', 20, 0.9, 4.6, 0.2, 1.7, 3, 175, 20, 10, 0.3, 18, 80, '#3f9b3a', 'tira'),
    repollo:      I('Repollo', 'verduras', 25, 1.3, 5.8, 0.1, 2.5, 18, 170, 26, 40, 0.5, 5, 36.6, '#c8e3a2', 'tira'),
    repollo_morado: I('Repollo morado', 'verduras', 31, 1.4, 7.4, 0.2, 2.1, 27, 243, 30, 45, 0.8, 56, 57, '#7b3f8c', 'tira'),
    coliflor:     I('Coliflor', 'verduras', 25, 1.9, 5, 0.3, 2, 30, 299, 44, 22, 0.4, 0, 48, '#f5f0dc', 'flor'),
    brocoli:      I('Brócoli', 'verduras', 34, 2.8, 6.6, 0.4, 2.6, 33, 316, 66, 47, 0.7, 31, 89, '#2f8f3a', 'flor'),
    lechuga:      I('Lechuga', 'verduras', 14, 0.9, 3, 0.1, 1.2, 10, 141, 20, 18, 0.4, 25, 2.8, '#9ccc65', 'hoja'),
    pepino:       I('Pepino', 'verduras', 15, 0.7, 3.6, 0.1, 0.5, 2, 147, 24, 16, 0.3, 5, 2.8, '#8bc34a', 'rodaja'),
    poroto_verde: I('Porotos verdes / chauchas', 'verduras', 31, 1.8, 7, 0.2, 2.7, 6, 211, 38, 37, 1, 35, 12.2, '#4caf50', 'tira'),
    arvejas:      I('Arvejas (frescas o congeladas)', 'verduras', 81, 5.4, 14.5, 0.4, 5.1, 5, 244, 108, 25, 1.5, 38, 40, '#6ab04c', 'grano'),
    choclo:       I('Choclo / maíz en grano', 'verduras', 86, 3.3, 19, 1.4, 2, 15, 270, 89, 2, 0.5, 9, 6.8, '#f9d71c', 'grano'),
    tomate:       I('Tomate', 'verduras', 18, 0.9, 3.9, 0.2, 1.2, 5, 237, 24, 10, 0.3, 42, 13.7, '#e53935', 'rodaja'),
    berenjena:    I('Berenjena', 'verduras', 25, 1, 5.9, 0.2, 3, 2, 229, 24, 9, 0.2, 1, 2.2, '#5e3a6e', 'rodaja'),
    champinon:    I('Champiñones', 'verduras', 22, 3.1, 3.3, 0.3, 1, 5, 318, 86, 3, 0.5, 0, 2.1, '#d7c4a8', 'rodaja'),
    apio:         I('Apio', 'verduras', 14, 0.7, 3, 0.2, 1.6, 80, 260, 24, 40, 0.2, 22, 3.1, '#a5d46a', 'tira'),
    zapallo:      I('Zapallo / calabaza', 'verduras', 45, 1, 11.7, 0.1, 2, 4, 352, 33, 48, 0.7, 532, 21, '#f39c12', 'trozo'),
    perejil:      I('Perejil fresco', 'verduras', 36, 3, 6.3, 0.8, 3.3, 56, 554, 58, 138, 6.2, 421, 133, '#2e7d32', 'hojita'),
    cilantro:     I('Cilantro fresco', 'verduras', 23, 2.1, 3.7, 0.5, 2.8, 46, 521, 48, 67, 1.8, 337, 27, '#43a047', 'hojita'),
    albahaca:     I('Albahaca fresca', 'verduras', 23, 3.2, 2.7, 0.6, 1.6, 4, 295, 56, 177, 3.2, 264, 18, '#388e3c', 'hojita'),
    menta:        I('Menta / hierbabuena fresca', 'verduras', 70, 3.8, 15, 0.9, 8, 31, 569, 73, 243, 11.9, 212, 31.8, '#2e9e5b', 'hojita'),
    ciboulette:   I('Ciboulette / cebollín', 'verduras', 30, 3.3, 4.4, 0.7, 2.5, 3, 296, 58, 92, 1.6, 218, 58, '#5aa832', 'hojita'),
    romero:       I('Romero fresco', 'verduras', 131, 3.3, 20.7, 5.9, 14, 26, 668, 66, 317, 6.7, 146, 21.8, '#4a7a4c', 'hojita'),
    jengibre:     I('Jengibre fresco', 'verduras', 80, 1.8, 17.8, 0.8, 2, 13, 415, 34, 16, 0.6, 0, 5, '#e0c27a', 'grano'),
    limon:        I('Limón (jugo)', 'frutas', 22, 0.4, 6.9, 0.2, 0.3, 1, 103, 8, 6, 0.1, 1, 38.7, '#f7e463', 'rodaja'),

    // ---------- Frutas ----------
    manzana:      I('Manzana', 'frutas', 52, 0.3, 13.8, 0.2, 2.4, 1, 107, 11, 6, 0.1, 3, 4.6, '#d64541', 'trozo'),
    pera:         I('Pera', 'frutas', 57, 0.4, 15.2, 0.1, 3.1, 1, 116, 12, 9, 0.2, 1, 4.3, '#c9d46c', 'trozo'),
    frutilla:     I('Frutillas / fresas', 'frutas', 32, 0.7, 7.7, 0.3, 2, 1, 153, 24, 16, 0.4, 1, 58.8, '#e8384f', 'baya'),
    arandano:     I('Arándanos', 'frutas', 57, 0.7, 14.5, 0.3, 2.4, 1, 77, 12, 6, 0.3, 3, 9.7, '#3b4cca', 'baya'),
    frambuesa:    I('Frambuesas', 'frutas', 52, 1.2, 11.9, 0.7, 6.5, 1, 151, 29, 25, 0.7, 2, 26.2, '#d81b60', 'baya'),
    pina:         I('Piña / ananá fresca', 'frutas', 50, 0.5, 13.1, 0.1, 1.4, 1, 109, 8, 13, 0.3, 3, 47.8, '#fbc02d', 'trozo'),
    sandia:       I('Sandía', 'frutas', 30, 0.6, 7.6, 0.2, 0.4, 1, 112, 11, 7, 0.2, 28, 8.1, '#ef5350', 'trozo'),
    uva:          I('Uvas', 'frutas', 69, 0.7, 18, 0.2, 0.9, 2, 191, 20, 10, 0.4, 3, 3.2, '#8e44ad', 'baya'),
    durazno_conserva: I('Duraznos en conserva (escurridos)', 'frutas', 74, 0.5, 20, 0, 1.3, 6, 92, 11, 3, 0.3, 13, 2.8, '#f7a44a', 'trozo'),

    // ---------- Aceites, condimentos y especias (despensa) ----------
    aceite_oliva: I('Aceite de oliva', 'almacen', 884, 0, 0, 100, 0, 2, 1, 0, 1, 0.6, 0, 0, '#c9b037', 'liquido', 1),
    aceite:       I('Aceite vegetal', 'almacen', 884, 0, 0, 100, 0, 0, 0, 0, 0, 0, 0, 0, '#e6c34a', 'liquido', 1),
    vinagre:      I('Vinagre (de manzana o vino)', 'almacen', 21, 0, 0.9, 0, 0, 5, 73, 8, 7, 0.2, 0, 0, '#d9a441', 'liquido', 1),
    agua:         I('Agua', 'otros', 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, '#cfe8f7', 'liquido', 1),
    te:           I('Té negro o verde (preparado)', 'almacen', 1, 0, 0.3, 0, 0, 3, 37, 1, 0, 0, 0, 0, '#a0522d', 'liquido', 1),
    oregano:      I('Orégano seco', 'especias', 265, 9, 69, 4.3, 42.5, 25, 1260, 148, 1597, 36.8, 85, 2.3, '#6b8e23', 'polvo', 1),
    hierbas:      I('Hierbas secas (tomillo, laurel, mezcla)', 'especias', 276, 9.1, 64, 7.4, 37, 55, 814, 201, 1890, 124, 190, 50, '#6b8e23', 'polvo', 1),
    comino:       I('Comino molido', 'especias', 375, 17.8, 44, 22, 10.5, 168, 1788, 499, 931, 66, 64, 7.7, '#a0702a', 'polvo', 1),
    pimenton_dulce: I('Pimentón dulce / paprika en polvo', 'especias', 282, 14, 54, 13, 35, 68, 2280, 314, 229, 21, 2463, 0.9, '#c0392b', 'polvo', 1),
    pimienta:     I('Pimienta negra molida', 'especias', 251, 10.4, 64, 3.3, 25, 20, 1329, 158, 443, 9.7, 27, 0, '#333333', 'polvo', 1),
    canela:       I('Canela molida', 'especias', 247, 4, 81, 1.2, 53, 10, 431, 64, 1002, 8.3, 15, 3.8, '#a0522d', 'polvo', 1),
    curcuma:      I('Cúrcuma molida', 'especias', 312, 9.7, 67, 3.3, 22.7, 27, 2080, 299, 168, 55, 0, 0.7, '#e1a100', 'polvo', 1),
    curry:        I('Curry en polvo (sin sal)', 'especias', 325, 14.3, 56, 14, 53, 52, 1170, 367, 525, 19, 1, 0.7, '#d4a017', 'polvo', 1),
    nuez_moscada: I('Nuez moscada', 'especias', 525, 5.8, 49, 36, 21, 16, 350, 213, 184, 3, 5, 3, '#8b5a2b', 'polvo', 1),
    vainilla:     I('Esencia de vainilla', 'especias', 288, 0.1, 12.7, 0.1, 0, 9, 148, 6, 11, 0.1, 0, 0, '#6f4e37', 'liquido', 1)
  };

  // Categorías para la lista de compras
  window.CATEGORIAS_COMPRA = {
    verduras: { nombre: 'Verdulería', icono: '🥕' },
    frutas: { nombre: 'Frutas', icono: '🍎' },
    carnes: { nombre: 'Carnes, pescados y huevos', icono: '🍗' },
    lacteos: { nombre: 'Lácteos y bebidas vegetales', icono: '🥛' },
    panaderia: { nombre: 'Panadería', icono: '🍞' },
    almacen: { nombre: 'Almacén', icono: '🛒' },
    especias: { nombre: 'Especias y hierbas secas', icono: '🌿' },
    otros: { nombre: 'Otros', icono: '📦' }
  };
})();
