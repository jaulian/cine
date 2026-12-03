const peliculaHTML = document.getElementById("peliculaHTML");
const API_KEY = "22387119";
const body = document.querySelector("body");

const idPelis = [
    "tt0345950", "tt15012798", "tt14614892", "tt8433216", "tt29485149", "tt43587135"
]

for (let index = 0; index < idPelis.length; index++) {
  obtenerDatos(API_KEY, idPelis[index])
} 



async function obtenerDatos(API_KEY, idPeli) {
  let respuesta = await fetch(`https://www.omdbapi.com/?i=${idPeli}&apikey=${API_KEY}`);
  let datos = await respuesta.json();
  console.log(datos.Title)

  let img = document.createElement('img');
  img.src = datos.Poster


  let a = document.createElement('a');
  a.href = "media.html";
  a.append(img)

  peliculaHTML.append(a)

  img.addEventListener('click', function name(params) {
    localStorage.setItem("pelicula", JSON.stringify(datos))
  })

  return datos;
}