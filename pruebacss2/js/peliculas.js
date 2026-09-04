const peliculas = document.getElementById("peliculas");
const estrenos = document.getElementById("list-estrenos");
const pronto  = document.getElementById("list-pronto");

fetch("https://devsapihub.com/api-movies")
.then(response => response.json())
.then(data => {
    data.forEach((movie)=> {
        const card= `
            <li class="card">
                <img src="${movie.image_url}" alt="${movie.title}">
                <div class="nombre"><span>${movie.title}</span></div>
                <div class="info">
                    <div class="recomendacion">clasificación por confirmar</div>
                    <div class="recomendacion">${movie.year}</div>
                </div>
            </li>
        `;

        if(movie.year >= 2021){
            peliculas.innerHTML += card;
        }else if(movie.year >= 2000){
            estrenos.innerHTML += card;
        }else{
            pronto.innerHTML += card;
        }
    });
});
