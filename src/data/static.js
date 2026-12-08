// Datos verificados a mano el 08/12/2026 (Google Maps, Instagram, Fudo)
// (fuentes: ficha de Google Maps, perfil de Instagram @somosbruma y carta oficial de Fudo).

export const google = {
  name: 'BRUMA- Bakery Gluten Free',
  rating: 4.8,
  count: 114,
  checkedAt: '08/12/2026',
  // Distribución publicada por Google ese día (5★ … 1★)
  distribution: [105, 4, 1, 1, 3],
  cid: '814833258207004069',
  mapsUrl: 'https://maps.google.com/?cid=814833258207004069',
  embedUrl: 'https://maps.google.com/maps?q=-34.3803188,-58.7469047&z=17&output=embed&hl=es',
  geo: { lat: -34.3803188, lng: -58.7469047 },
  plusCode: 'J793+V6 Ingeniero Maschwitz'
};

export const placeId = __PLACE_ID__;
export const writeReviewUrl = placeId
  ? `https://search.google.com/local/writereview?placeid=${placeId}`
  : google.mapsUrl;
export const directionsUrl = placeId
  ? `https://www.google.com/maps/dir/?api=1&destination=BRUMA&destination_place_id=${placeId}`
  : 'https://www.google.com/maps/dir/?api=1&destination=-34.3803188,-58.7469047';

export const fudoUrl = 'https://menu.fu.do/brumabakery/qr-menu';
export const instagramUrl = 'https://www.instagram.com/somosbruma/';

// Copia textual de las reseñas que Google muestra sin iniciar sesión (08/12/2026).
// Se reemplaza sola por reseñas en vivo cuando se configura la Places API (ver LEEME).
export const reviewsSnapshot = [
  {
    author: 'Mariana Polastri',
    rating: 5,
    when: 'hace 8 meses',
    text:
      'Hasta ahora el mejor lugar que probé sin gluten. Desde la atención, hasta la calidad, los precios, todo.\n\nInfaltable para probar: ROLL DE CANELA. Nunca pude probar un roll sin gluten que sea digno. Este es increíble.\n\nTodo es un 10. Esperamos que el próximo paso sea el local más grande ❤️',
    reply:
      'Hola Mariana! Muchas gracias! Seguro, estamos trabajando para darle a Bruma una casita con el mismo amor que ustedes nos traen. Que bueno que te haya gustado todo, te esperamos siempre!'
  },
  {
    author: 'Bea Villarreal',
    rating: 5,
    when: 'hace 5 meses',
    text: 'Exquisito todo! Los celíacos & Co felices de tener un lugar donde comer rico, sano y sin gluten!!! Gracias!'
  },
  {
    author: 'Lautaro Lopez',
    rating: 5,
    when: 'hace 2 meses',
    text:
      'Muy lindo el local, ideal para pasar a desayunar a la mañana o merendar a ala tarde. La señora y la chica un amor a la hora de atender, muy amables.\nMuy rico todo, tienen variedad en dulces sobre todo y opciones en salados. Me encanto las cookies de nuez. 10/10 la experiencia'
  }
];

// Publicaciones reales de @somosbruma (texto de sus propios posts; se enlaza al original).
export const instagramPosts = [
  { url: 'https://www.instagram.com/somosbruma/p/DdjrwHxIHCK/', date: '21 sep 2026', tag: 'Proceso', title: 'Torta Cappuccina', text: 'Por cada producto de mostrador hay un largo (y muy querido) proceso. Y hoy se los queremos compartir.' },
  { url: 'https://www.instagram.com/somosbruma/p/Dct-epWlCsM/', date: '31 ago 2026', tag: 'Brumis', title: 'Todo sabe tan bien como se ve', text: 'Para nosotros, la presentación es la forma visible del sabor.' },
  { url: 'https://www.instagram.com/somosbruma/p/Db3pt-XIJkH/', date: '10 ago 2026', tag: 'Brumanola', title: 'Nuestra propia granola', text: 'Frutos secos de los buenos, semillas, y el crunchiness que la granola sí o sí tiene que tener.' },
  { url: 'https://www.instagram.com/somosbruma/p/Da3TJQgCTmc/', date: '16 jul 2026', tag: 'Beyond TACC', title: 'No somos sin TACC. Estamos más allá', text: 'Quisimos crear una pastelería que se elija por lo rica que es.' },
  { url: 'https://www.instagram.com/somosbruma/p/DaSitNPlepr/', date: '2 jul 2026', tag: 'Clásicos', title: 'New York Caramel Nut', text: 'Chocolate, nueces, caramelo y una pizca de sal. Nos acompaña desde los primeros días.' },
  { url: 'https://www.instagram.com/somosbruma/p/DXFtDEGidpo/', date: '13 abr 2026', tag: 'Tortas', title: 'Key Lime Pie', text: 'No es lemon pie. Ácida, fresca y deliciosamente cremosa.' }
];
