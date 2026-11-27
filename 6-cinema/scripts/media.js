const mediaImg = document.getElementById("mediaImg");
const mediaInfo = document.getElementById("mediaInfo");
const mediaTrailer = document.getElementById("mediaTrailer");


const body = document.querySelector("body");
const html = document.querySelector("html");

const datosPelicula = JSON.parse(localStorage.getItem("pelicula"));

let br = document.createElement('br');

let img = document.createElement('img');
img.src = datosPelicula.Poster
mediaImg.append(img)

let h1 = document.createElement('h1');
h1.innerText = datosPelicula.Title
mediaInfo.append(h1)

let pRuntime = document.createElement('p');
pRuntime.innerText = `⏰ ${datosPelicula.Runtime}`
mediaInfo.append(pRuntime)

let pReleased = document.createElement('p');
pReleased.innerText = `🗓️ ${datosPelicula.Released}`
mediaInfo.append(pReleased)

let pCountry = document.createElement('p');
pCountry.innerText = `🌍 ${datosPelicula.Country}`
mediaInfo.append(pCountry)

let pRating = document.createElement('p');
pRating.innerText = `⭐ ${datosPelicula.Ratings[0].Value}`
mediaInfo.append(pRating)

let pActors = document.createElement('p');
pActors.innerText = `🎭 ${datosPelicula.Actors}`
mediaInfo.append(pActors)

mediaInfo.append(br)

let pSinopsis = document.createElement('p');
pSinopsis.innerText = `${datosPelicula.Plot}`
mediaInfo.append(pSinopsis)



body.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8)), url("${datosPelicula.Poster}")`

let iframe = document.querySelector("iframe")


if (datosPelicula.Title == "The SpongeBob SquarePants Movie") {
    iframe.src = "https://www.youtube.com/embed/6dPiHTsfvR8?si=tC0XSXaRjWTQN2I5"
}

if (datosPelicula.Title == "Dragon Ball Super: Super Hero") {
    iframe.src= "https://www.youtube.com/embed/t5CIs0jDqC8?si=Ak7m2qo_4dkY2cKp"
}

