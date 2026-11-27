const mediaImg = document.getElementById("mediaImg");
const mediaInfo = document.getElementById("mediaInfo");

const datosPelicula = JSON.parse(localStorage.getItem("pelicula"));

let img = document.createElement('img');
img.src = datosPelicula.Poster
mediaImg.append(img)



console.log(Object.keys(datosPelicula))