/**
 * Catálogo de productos de NOVA Fashion Store
 * Estructura: array de objetos
 */

const products = [
    // --- HOMBRE (General) ---
    {
        id: "camisa-basica",
        nombre: "Camisa Básica",
        precio: "$45.000",
        categoria: "hombre",
        imagen: "./img/productos destacados/sudadera jacquard.jpg" // Ajusta la ruta si es necesario
    },
    {
        id: "sudadera-hueso",
        nombre: "Sudadera Hueso",
        precio: "$120.000",
        categoria: "hombre",
        imagen: "./img/productos destacados/sudadera hueso.jpg" // Ajusta la ruta si es necesario
    },
    {
        id: "sudadera-gris",
        nombre: "Sudadera Gris",
        precio: "$150.000",
        categoria: "hombre",
        imagen: "./img/productos destacados/sudadera gris.jpg" // Ajusta la ruta si es necesario
    },

    {
        id: "h-pantalón-negro",
        nombre: "PANTALON NEGRO",
        precio: "$90.000",
        categoria: "hombre",
        subcategoria: "general",
        imagen: "./img/img hombre/jean negro.jpg"
    },
    {
        id: "h-pantalón-basico",
        nombre: "PANTALON BASICO",
        precio: "$75.000",
        categoria: "hombre",
        subcategoria: "general",
        imagen: "./img/img hombre/pantalon basico.jpg"
    },
    {
        id: "h-pantalón-blanco",
        nombre: "PANTALON BLANCO",
        precio: "$130.000",
        categoria: "hombre",
        subcategoria: "general",
        imagen: "./img/img hombre/jean blanco.jpg"
    },

    // --- HOMBRE (Oversize) ---
    {
        id: "h-over-buso-verde",
        nombre: "BUSO VERDE",
        precio: "$90.000",
        categoria: "hombre",
        subcategoria: "oversize",
        imagen: "./img/img oversize/buso verde.jpg"
    },
    {
        id: "h-over-buso-negro",
        nombre: "BUSO NEGRO",
        precio: "$75.000",
        categoria: "hombre",
        subcategoria: "oversize",
        imagen: "./img/img oversize/buso negro.jpg"
    },
    {
        id: "h-over-buso-rojo",
        nombre: "BUSO ROJO",
        precio: "$130.000",
        categoria: "hombre",
        subcategoria: "oversize",
        imagen: "./img/img oversize/buso rojo.jpg"
    },

    // --- HOMBRE (Baggy) ---
    {
        id: "h-baggy-shorts",
        nombre: "SHORTS BAGGY",
        precio: "$90.000",
        categoria: "hombre",
        subcategoria: "baggy",
        imagen: "./img/img baggy/SHORTS BAGGY.webp"
    },
    {
        id: "h-baggy-bermuda",
        nombre: "BERMUDA BAGGY",
        precio: "$75.000",
        categoria: "hombre",
        subcategoria: "baggy",
        imagen: "./img/img baggy/BERMUDA BAGGY.webp"
    },
    {
        id: "h-baggy-pantalon-azul",
        nombre: "PANTALON BAGGY AZUL",
        precio: "$130.000",
        categoria: "hombre",
        subcategoria: "baggy",
        imagen: "./img/img baggy/PANTALON BAGGY AZUL.webp"
    },

    // --- MUJER (General) ---
    {
        id: "m-vestido-mini-lazo",
        nombre: "VESTIDO MINI LAZO",
        precio: "$145.000",
        categoria: "mujer",
        subcategoria: "general",
        imagen: "./img/img mujer/VESTIDO MINI LAZO.jpg"
    },
    {
        id: "m-vestido-corto",
        nombre: "VESTIDO CORTO",
        precio: "$85.000",
        categoria: "mujer",
        subcategoria: "general",
        imagen: "./img/img mujer/VESTIDO CORTO.jpg"
    },
    {
        id: "m-vestido-halter",
        nombre: "VESTIDO HALTER",
        precio: "$95.000",
        categoria: "mujer",
        subcategoria: "general",
        imagen: "./img/img mujer/VESTIDO HALTER.jpg"
    },

    // --- MUJER (Vestidos) ---
    {
        id: "m-vestidos-casual",
        nombre: "VESTIDO CASUAL",
        precio: "$145.000",
        categoria: "mujer",
        subcategoria: "vestidos",
        imagen: "./img/img mujer vestidos/vestido casual.jpg"
    },
    {
        id: "m-vestidos-leopardo",
        nombre: "VESTIDO LEOPARDO",
        precio: "$85.000",
        categoria: "mujer",
        subcategoria: "vestidos",
        imagen: "./img/img mujer vestidos/vestido leopardo.jpg"
    },
    {
        id: "m-vestidos-negro",
        nombre: "VESTIDO NEGRO",
        precio: "$100.000",
        categoria: "mujer",
        subcategoria: "vestidos",
        imagen: "./img/img mujer vestidos/vestido negro.jpg"
    },

    // --- OFERTAS ---
    {
        id: "oferta-20",
        nombre: "Vestido",
        precio: "$151.900",
        categoria: "ofertas",
        descuento: "20% OFF",
        imagen: "./img/img ofertas/vestido1.jpg"
    },
    {
        id: "oferta-60",
        nombre: "Vestido",
        precio: "$151.900",
        categoria: "ofertas",
        descuento: "60% OFF",
        imagen: "./img/img ofertas/vestido2.jpg"
    },
    {
        id: "oferta-80",
        nombre: "Vestido",
        precio: "$151.900",
        categoria: "ofertas",
        descuento: "80% OFF",
        imagen: "./img/img ofertas/vestido3.jpg"
    }
];