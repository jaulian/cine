import data from '../assets/idPelis.json' assert { type: 'json'}
console.log(data);

const peliculaHTML = document.getElementById("peliculaHTML");
const API_KEY = "22387119";
const body = document.querySelector("body");



for (const key in idPelis) {
  if (!Object.hasOwn(idPelis, key)) continue;
  
  const element = idPelis[key];
  
  obtenerDatos(API_KEY, element)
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