export const EXPERIENCIAS_INICIALES = [
  {
    id: 1,
    codigo: "GLAMP-01",
    nombre: "Experiencia Natural",
    categoria: "Estadía Base",
    subtitulo: "Estadía glamping + Piscina + Áreas verdes",
    descripcion:
      "Disfruta de un espacio de descanso rodeado de naturaleza en el Cajón del Maipo, con acceso a piscina, terraza, fogón, reposeras y asadera. Tarifa diseñada para 2 personas.",
    precio: 35000,
    capacidadPersonas: 2,
    stock: 3,
    incluyeTinaja: false,
    incluyeDesayuno: false,
    imagen: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    codigo: "GLAMP-02",
    nombre: "Experiencia Relajo",
    categoria: "Estadía + Tinaja",
    subtitulo: "Estadía glamping + Piscina + Áreas verdes + Tinaja",
    descripcion:
      "Una experiencia de desconexión que incorpora el uso privado de tinaja de agua caliente al aire libre, ideal para relajarse en pareja bajo las estrellas. Tarifa para 2 personas.",
    precio: 65000,
    capacidadPersonas: 2,
    stock: 3,
    incluyeTinaja: true,
    incluyeDesayuno: false,
    imagen: "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    codigo: "GLAMP-03",
    nombre: "Experiencia Completa",
    categoria: "Todo Incluido",
    subtitulo: "Estadía glamping + Piscina + Áreas verdes + Tinaja + Desayuno continental",
    descripcion:
      "La alternativa más completa para disfrutar de la montaña, refrescarse en la piscina, relajarse en la tinaja caliente y comenzar el día con un desayuno continental para 2 personas.",
    precio: 80000,
    capacidadPersonas: 2,
    stock: 3,
    incluyeTinaja: true,
    incluyeDesayuno: true,
    imagen: "https://images.unsplash.com/photo-1537905569824-f89f14cceb68?auto=format&fit=crop&w=800&q=80"
  }
];

export const REGIONES = [
  { id: 1000, nombre: "Región Metropolitana de Santiago" },
  { id: 6000, nombre: "Valparaíso" },
  { id: 7000, nombre: "Región del Libertador Gral. Bernardo O’Higgins" },
  { id: 8000, nombre: "Región del Maule" },
  { id: 9000, nombre: "Región del Biobío" }
];

export const COMUNAS = [
  { id: 1001, nombre: "San José de Maipo", id_region: 1000 },
  { id: 1002, nombre: "La Florida", id_region: 1000 },
  { id: 1003, nombre: "Puente Alto", id_region: 1000 },
  { id: 1004, nombre: "Ñuñoa", id_region: 1000 },
  { id: 1005, nombre: "Providencia", id_region: 1000 },
  { id: 1006, nombre: "Las Condes", id_region: 1000 },
  { id: 1007, nombre: "Santiago", id_region: 1000 },
  { id: 6001, nombre: "Viña del Mar", id_region: 6000 },
  { id: 6002, nombre: "Valparaíso", id_region: 6000 },
  { id: 7001, nombre: "Rancagua", id_region: 7000 },
  { id: 8001, nombre: "Talca", id_region: 8000 },
  { id: 9001, nombre: "Concepción", id_region: 9000 }
];
