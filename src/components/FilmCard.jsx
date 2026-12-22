function FilmCard({ film }) {
  return (
    <div className="card h-100 shadow-sm">
      <img
        src={film.image}
        alt={film.titre}
        className="card-img-top"
        style={{ height: '260px', objectFit: 'cover' }}
      />

      <div className="card-body d-flex flex-column">
        <h5 className="card-title fw-bold mb-1">{film.titre}</h5>
        <p className="text-muted small mb-1">{film.realisateur}</p>
        <p className="text-muted small mb-2">
          {film.annee} · {film.genre}
        </p>
        <p className="mb-3">
          <i className="bi bi-star-fill text-warning me-1"></i>
          <strong>{film.note}/10</strong>
        </p>

        <div className="mt-auto d-flex justify-content-between gap-2">
          <button className="btn btn-sm btn-outline-secondary" type="button">
            <i className="bi bi-star me-1"></i>Favori
          </button>
          <button className="btn btn-sm btn-danger" type="button">
            <i className="bi bi-trash me-1"></i>Supprimer
          </button>
        </div>
      </div>
    </div>
  )
}

export default FilmCard