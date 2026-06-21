const movies =[
    {title:"Inception", image:"https://image.tmdb.org/t/p/w500/qmDpIHrmpJINaRKAfWQfftjCdyi.jpg"},
    {title:"Interstellar", image:"https://image.tmdb.org/t/p/w500/gEU2QniE6E776lCU6MxlNBvIx.jpg"},
    {title:"TheDark Knight", image:"https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"},
    {title:"Avatar", image:"https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg"},
];
const moviecontainer =document.getElementById("moviecontainer");
movies.forEach(movie=>{
    const movieCard=document.createElement("div");
    movieCard.classList.add("movie-card");
    movieCard.innerHTML=`
    <div class="card-inner">
    <div class="card-front" style="background-image:url('${movie.image}')">
    <p>${movie.title}</p>
    </div>
    </div>
    `;
    moviecontainer.appendChild(movieCard);
});