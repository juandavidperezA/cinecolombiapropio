const peliculas = document.getElementById("peliculas");
const estrenos = document.getElementById("list-estrenos");
const pronto  = document.getElementById("list-pronto");

fetch("https://devsapihub.com/api-movies")
.then(response => response.json())
.then(data => {

    console.log(data)

    data.forEach((movie)=> {

        const card= `
                        <li class="card">
                            <img src="${movie.image_url}" alt="${movie.title}">
                            <div class="nombre"><span>${movie.title}</span></div>
                            <div class="info">
                            <div class="recomendacion">clasificacion por confirmar</div>
                            <div class="recomendacion">${movie.year}</div>
                            </div>
                        </li>
                         `;

                         console.log(movie.title, movie.year)
                         
        if(movie.year >=2021){
            peliculas.innerHTML+=card
        }else if(movie.year >=2000){
            estrenos.innerHTML += card
        }else{
            pronto.innerHTML+= card
        }
    });
});
/*
peliculas.innerHTML += `
    <div class="card">
        <h3>Ponyo</h3>
    </div>
`;

const listaPeliculas = [
    {
        titulo: "Ponyo"
    },

    {
        titulo: "Spider-Man"
    },

    {
        titulo: "Mario"
    }
];

listaPeliculas.forEach(pelicula => {

    peliculas.innerHTML += `
        <div class="card">
            <h3>${pelicula.titulo}</h3>
        </div>
    `;

});*/

