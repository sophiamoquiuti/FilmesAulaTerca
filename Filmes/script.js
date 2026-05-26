const movies = [

  {
    title: "Interestelar",
    genre: "Ficção Científica",
    year: 2014,
    description: "Uma equipe viaja pelo espaço em busca de um novo lar para a humanidade."
  },

  {
    title: "Coringa",
    genre: "Drama",
    year: 2019,
    description: "A transformação psicológica de Arthur Fleck no icônico vilão Joker."
  },

  {
    title: "Titanic",
    genre: "Romance",
    year: 1997,
    description: "Um romance nasce durante a trágica viagem do Titanic."
  },

  {
    title: "Vingadores: Ultimato",
    genre: "Ação",
    year: 2019,
    description: "Os heróis restantes enfrentam Thanos em uma batalha épica."
  },

  {
    title: "Shrek",
    genre: "Comédia",
    year: 2001,
    description: "Um ogro parte em uma aventura inesperada para salvar uma princesa."
  },

  {
    title: "Invocação do Mal",
    genre: "Terror",
    year: 2013,
    description: "Investigadores paranormais enfrentam uma entidade demoníaca."
  },

  {
    title: "Toy Story",
    genre: "Animação",
    year: 1995,
    description: "Brinquedos ganham vida quando os humanos não estão olhando."
  },

  {
    title: "Avatar",
    genre: "Ficção Científica",
    year: 2009,
    description: "Humanos exploram Pandora em busca de recursos naturais."
  },

  {
    title: "Deadpool",
    genre: "Comédia",
    year: 2016,
    description: "Um anti-herói sarcástico busca vingança."
  },

  {
    title: "Gladiador",
    genre: "Ação",
    year: 2000,
    description: "Um general romano busca justiça após perder tudo."
  },

  {
    title: "Frozen",
    genre: "Animação",
    year: 2013,
    description: "Duas irmãs enfrentam poderes mágicos e desafios emocionais."
  },

  {
    title: "John Wick",
    genre: "Ação",
    year: 2014,
    description: "Um ex-assassino retorna ao submundo da criminalidade."
  },

  {
    title: "It: A Coisa",
    genre: "Terror",
    year: 2017,
    description: "Um grupo de crianças enfrenta uma entidade assustadora."
  },

  {
    title: "A Culpa é das Estrelas",
    genre: "Romance",
    year: 2014,
    description: "Dois jovens vivem uma emocionante história de amor."
  },

  {
    title: "Matrix",
    genre: "Ficção Científica",
    year: 1999,
    description: "Um hacker descobre a verdade sobre sua realidade."
  },

  {
    title: "Clube da Luta",
    genre: "Drama",
    year: 1999,
    description: "Um homem cria um clube secreto que muda sua vida."
  },

  {
    title: "Up: Altas Aventuras",
    genre: "Animação",
    year: 2009,
    description: "Um idoso viaja em uma casa presa a balões."
  },

  {
    title: "A Freira",
    genre: "Terror",
    year: 2018,
    description: "Uma entidade demoníaca aterroriza um convento."
  },

  {
    title: "Homem-Aranha: Sem Volta Para Casa",
    genre: "Ação",
    year: 2021,
    description: "Peter Parker enfrenta ameaças de diferentes universos."
  },

  {
    title: "O Poderoso Chefão",
    genre: "Drama",
    year: 1972,
    description: "A história da poderosa família mafiosa Corleone."
  }

];

const moviesContainer = document.getElementById("movies-container");
const filterBtn = document.getElementById("filterBtn");
const errorMessage = document.getElementById("error-message");

function renderMovies(movieList){

  moviesContainer.innerHTML = "";

  if(movieList.length === 0){

    moviesContainer.innerHTML = `
      <div class="no-results">
        Nenhum filme encontrado.
      </div>
    `;

    return;
  }

  movieList.forEach(movie => {

    moviesContainer.innerHTML += `

      <div class="movie-card">

        <div class="movie-banner">
          🎬
        </div>

        <div class="movie-content">

          <h2>${movie.title}</h2>

          <div class="movie-info">
            <strong>Ano:</strong> ${movie.year}
          </div>

          <div class="movie-description">
            ${movie.description}
          </div>

          <span class="genre-badge">
            ${movie.genre}
          </span>

        </div>

      </div>

    `;
  });
}

function validateYear(yearValue){

  const currentYear = new Date().getFullYear();

  // Remove espaços
  const value = yearValue.trim();

  // Campo vazio é permitido
  if(value === ""){
    return {
      valid: true
    };
  }

  // Aceita apenas números
  const regex = /^[0-9]+$/;

  if(!regex.test(value)){
    return {
      valid: false,
      message: "Digite apenas números válidos no campo de ano."
    };
  }

  const year = Number(value);

  if(year < 1900){
    return {
      valid: false,
      message: "Não são permitidos anos negativos ou inferiores a 1900."
    };
  }

  if(year > currentYear){
    return {
      valid: false,
      message: `O ano não pode ser maior que ${currentYear}.`
    };
  }

  return {
    valid: true
  };
}

function filterMovies(){

  errorMessage.textContent = "";

  const selectedGenre =
    document.getElementById("genre").value;

  const yearInput =
    document.getElementById("year").value;

  // VALIDAÇÃO

  const validation = validateYear(yearInput);

  if(!validation.valid){

    errorMessage.textContent = validation.message;
    moviesContainer.innerHTML = "";

    return;
  }

  const minimumYear = Number(yearInput);

  const filteredMovies = movies.filter(movie => {

    const genreMatch =
      selectedGenre === "" ||
      movie.genre === selectedGenre;

    const yearMatch =
      yearInput === "" ||
      movie.year >= minimumYear;

    return genreMatch && yearMatch;
  });

  renderMovies(filteredMovies);
}

filterBtn.addEventListener("click", filterMovies);

// Render inicial

renderMovies(movies);