import React, { useState } from 'react';

const ARTICULOS = [
  {
    id: 1,
    titulo: 'Tinajas calientes bajo las estrellas en el Cajón del Maipo',
    resumen: 'Descubre cómo el contraste térmico del aire cordillerano y el agua caliente ayuda a liberar el estrés.',
    contenido:
      'En La Tribu Glamping nuestras tinajas de madera se preparan con agua limpia y temperatura ideal para recibir el atardecer frente a la montaña. Combinar una sesión nocturna bajo el cielo despejado del Cajón del Maipo con descanso en carpa equipada permite desconectarse por completo de la rutina de Santiago a menos de una hora de viaje.',
    imagen: 'https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 2,
    titulo: 'Guía rápida para preparar tu escapada de Glamping',
    resumen: 'Qué llevar en tu mochila para disfrutar de la piscina, el fogón y las noches frescas de precordillera.',
    contenido:
      'Aunque nuestras carpas cuentan con camas equipadas y todas las comodidades de hospedaje, te recomendamos traer traje de baño para la piscina y tinaja, calzado cómodo para caminar por las áreas verdes, abrigo ligero para la noche junto al fogón y ganas de desconectarte. Recuerda que todas nuestras tarifas incluyen acceso a terraza, reposeras y asadera.',
    imagen: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=900&q=80'
  }
];

export default function Blog() {
  const [seleccionado, setSeleccionado] = useState(null);

  return (
    <main className="container my-4">
      <h2 className="text-center mb-4">Bitácora de Montaña · Noticias y Consejos</h2>

      {seleccionado ? (
        <article className="card card-producto p-4 mx-auto" style={{ maxWidth: '800px' }}>
          <img
            src={seleccionado.imagen}
            alt={seleccionado.titulo}
            className="rounded mb-3 w-100"
            style={{ height: '320px', objectFit: 'cover' }}
          />
          <h2>{seleccionado.titulo}</h2>
          <p className="lead">{seleccionado.contenido}</p>
          <button className="btn btn-outline-tribu mt-2" onClick={() => setSeleccionado(null)}>
            ← Volver a todos los artículos
          </button>
        </article>
      ) : (
        <div className="row g-4">
          {ARTICULOS.map((art) => (
            <div className="col-md-6" key={art.id}>
              <article className="card card-producto h-100">
                <img
                  src={art.imagen}
                  alt={art.titulo}
                  className="card-img-top"
                  style={{ height: '240px', objectFit: 'cover' }}
                />
                <div className="card-body d-flex flex-column">
                  <h3>{art.titulo}</h3>
                  <p className="text-muted flex-grow-1">{art.resumen}</p>
                  <button className="btn btn-tribu align-self-start" onClick={() => setSeleccionado(art)}>
                    Leer artículo completo
                  </button>
                </div>
              </article>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
