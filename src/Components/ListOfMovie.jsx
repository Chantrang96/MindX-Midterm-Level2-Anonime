export default function ListOfMovie({ movies, current, onSelect }) {
  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <button
          key={movie.id}
          className={`movie-card${current.id === movie.id ? " active" : ""}`}
          onClick={() => onSelect(movie)}
          title={movie.movieName}
        >
          <img src={movie.image} alt={movie.movieName} className="poster" />
          <p className="episode">Episode {movie.episode}</p>
          <h4 className="name">{movie.movieName}</h4>
        </button>
      ))}
    </div>
  );
}
