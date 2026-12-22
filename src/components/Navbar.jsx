import {Link} from 'react-router-dom'
function Navbar({nbFavoris}) {
  return (
       <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand text-warning fw-bold" to="/">
          CINÉ+
        </Link>

                <div className="navbar-nav ms-auto d-flex flex-row gap-3">
          <Link className="nav-link" to="/">Accueil</Link>
          <Link className="nav-link" to="/films">Films</Link>
          <Link className="nav-link" to="/ajouter">Ajouter</Link>
          <Link className="nav-link" to="/favoris">Favoris 
          <span className='badge bg-warning text-dark'> {nbFavoris} </span></Link>
          </div>
            </div>
              </nav>
  )
}
export default Navbar