/* =========================================================
   💌 AQUÍ VA TODO LO QUE USTEDES EDITAN
   Cada martes: 1) suben las fotos a fotos/AAAA-MM-DD/
                2) copian un bloque { ... } y lo pegan ARRIBA de la lista
   ========================================================= */

const CONFIG = {
  ella: "Angie",
  el: "Ángel",
  elCompleto: "Ángel Andrés Martínez Rapalino",
  inicio: "2026-12-01",          // primer martes del álbum
  reencuentro: "2026-12-30",     // 💞 el día que por fin se abrazan
  diaEncuentro: 2                // 0=dom, 1=lun, 2=martes...
};

const SEMANAS = [
  {
    fecha: "2026-12-01",
    titulo: "Corazones a la distancia",
    nota: "Hoy cada uno hizo la mitad de un corazón desde su pantalla, y Dios, que todo lo une, lo completó. Mientras más lejos estás, más cerca te siento en mis oraciones. Eres la respuesta bonita que Él le dio a mi corazón. 💛",
    versiculo: "Y cordón de tres dobleces no se rompe pronto. — Eclesiastés 4:12",
    fotos: [
      "fotos/2026-12-01/1.jpg",
      "fotos/2026-12-01/2.jpg",
      "fotos/2026-12-01/3.jpg",
      "fotos/2026-12-01/4.jpg"
    ]
  }
  ,{
    fecha: "2026-12-08",
    titulo: "Un martes lleno de corazones",
    nota: "Otra videollamada, otra vez tu sonrisa iluminando mi pantalla. Nos pasamos la noche haciendo corazones con las manos, y cada uno era una promesa: que la distancia es solo por un tiempo. Ya faltan muy poquitos martes para dejar de mirarte por una pantalla y por fin abrazarte. Gracias, Dios, por este amor. 💛",
    versiculo: "Las muchas aguas no podrán apagar el amor, ni lo ahogarán los ríos. — Cantares 8:7",
    fotos: [
      "fotos/2026-12-01/2026-12-08/2026-12-08/1.jpg",
      "fotos/2026-12-01/2026-12-08/2026-12-08/2.jpg",
      "fotos/2026-12-01/2026-12-08/2026-12-08/3.jpg",
      "fotos/2026-12-01/2026-12-08/2026-12-08/4.jpg",
      "fotos/2026-12-01/2026-12-08/2026-12-08/5.jpg",
      "fotos/2026-12-01/2026-12-08/2026-12-08/6.jpg",
      "fotos/2026-12-01/2026-12-08/2026-12-08/7.jpg",
      "fotos/2026-12-01/2026-12-08/2026-12-08/8.jpg",
      "fotos/2026-12-01/2026-12-08/2026-12-08/9.jpg"
    ]
  }
  ,{
    fecha: "2026-12-15",
    titulo: "A mitad del camino",
    nota: "Tú de rosado, yo de rosado, como si nos hubiéramos puesto de acuerdo sin decirnos nada. Entre corazones, besos al aire y caras chistosas, me volví a dar cuenta de que contigo hasta una pantalla se siente como casa. Ya pasamos la mitad del camino: quedan muy poquitos martes para tenerte de verdad. 💗",
    versiculo: "Todo lo sufre, todo lo cree, todo lo espera, todo lo soporta. — 1 Corintios 13:7",
    fotos: [
      "fotos/2026-12-01/2026-12-15/1.jpg",
      "fotos/2026-12-01/2026-12-15/2.jpg",
      "fotos/2026-12-01/2026-12-15/3.jpg",
      "fotos/2026-12-01/2026-12-15/4.jpg",
      "fotos/2026-12-01/2026-12-15/5.jpg",
      "fotos/2026-12-01/2026-12-15/6.jpg",
      "fotos/2026-12-01/2026-12-15/7.jpg",
      "fotos/2026-12-01/2026-12-15/8.jpg"
    ],
    video: "fotos/2026-12-01/2026-12-15/video.mp4"
  }

  /* 👇 PLANTILLA para la próxima semana (borra la línea de arriba y la de abajo y llénala):
  ,{
    fecha: "2026-12-22",
    titulo: "Título bonito",
    nota: "Lo que sentimos hoy…",
    versiculo: "Un versículo para esta semana (opcional)",
    fotos: ["fotos/2026-12-22/1.jpg", "fotos/2026-12-22/2.jpg"],
    video: "fotos/2026-12-22/video.mp4"   // opcional: borra esta línea si no hay video
  }
  */
];
