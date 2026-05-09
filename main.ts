interface Movie {
    id: number;
    title: string;
    poster_path: string;
    vote_average: number;
    overview: string; 
}

interface ApiReponse {
    results: Movie[];
}

const API_URL = "https://api.themoviedb.org/3/movie/popular?api_key=77c4e2b070a2e1396500d0b42ebf7cec&language=pt-BR";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

async function fetchMovies(): Promise<Movie[]>{
    const response = await fetch(API_URL)

    if(!response.ok){
        throw new Error(`Erro na requisição: ${response.json()}`)
    }
    
    const data: ApiReponse = await response.json();
    return data.results;
}

function createCard(movie: Movie): HTMLElement {
    const card = document.createElement('div')
    card.classList.add("card")

    card.innerHTML = `
        <img src="${IMAGE_BASE}${movie.poster_path}" alt="${movie.title}" />
        <div class='card-info'>
            <h3>${movie.title}</h3>
            <span>${movie.vote_average.toFixed(1)}</span>
        </div>
    `;

    return card;
}

async function init(): Promise<void>{
    const container = document.getElementById('movies') as HTMLDivElement;

    try{
        const movies = await fetchMovies();

        movies.forEach((movie: Movie)=>{
            const card = createCard(movie)
            container.appendChild(card)
        });

    }
    catch(error){
        console.error("Erro ao carregar os filmes", error);
        container.innerHTML = "<p>Erro ao carregar filmes. Tente novamente. </p>"

    }
}

init()