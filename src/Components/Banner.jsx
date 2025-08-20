export default function Banner({ movie }) {
  return (
    <div className="banner" style={{ backgroundImage: `url(${movie.image})` }}>
      <div className="banner-overlay" />
      <div className="banner-info">
        <h3 className="banner-title">{movie.movieName}</h3>
        <p className="banner-desc">{movie.description}</p>
      </div>
    </div>
  );
}
