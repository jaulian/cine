const peliculaHTML = document.getElementById("peliculaHTML");
const filtrosHTML = document.getElementById("filtrosHTML");
const API_KEY = "22387119";
const body = document.querySelector("body");

const generos = []
console.log(generos)
obtenerPelis()


async function obtenerDatos(API_KEY, idPeli) {
  let respuesta = await fetch(`https://www.omdbapi.com/?i=${idPeli}&apikey=${API_KEY}`);
  let datos = await respuesta.json();
  console.log(datos.Title)
  console.log(datos.Genre)
  
  let btn = document.createElement('button');
  btn.innerText = datos.Genre
  filtrosHTML.append(btn)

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

// El JSON que devuelve todas las pelis
async function obtenerPelis() {
  let respuesta = await fetch('./assets/idPelis.json');
  let idPelis = await respuesta.json();

  for (const key in idPelis) {
    if (!Object.hasOwn(idPelis, key)) continue;
    
    const element = idPelis[key];

    
    obtenerDatos(API_KEY, element)
  }

  return idPelis;
}

async function filtrar() {
  
} 