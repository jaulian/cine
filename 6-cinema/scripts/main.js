const peliculaHTML = document.getElementById("peliculaHTML");
const API_KEY = "22387119";

const idPelis = [
    "tt0345950", "tt15012798"
]

for (let index = 0; index < idPelis.length; index++) {
  obtenerDatos(API_KEY, idPelis[index])
} 



async function obtenerDatos(API_KEY, idPeli) {
  let respuesta = await fetch(`https://www.omdbapi.com/?i=${idPeli}&apikey=${API_KEY}`);
  let datos = await respuesta.json();
  console.log(datos.Title)
  let image = document.createElement('img');
  image.src = datos.Poster
  peliculaHTML.append(image)
  return datos;
}