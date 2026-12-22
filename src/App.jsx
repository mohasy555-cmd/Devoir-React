import { useState  } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Accueil from './pages/Acceuil'
import Films from './pages/Films'
import Favoris from './pages/Favoris'
import AjouterFilm from './pages/Ajouter'

const filmsDepart = [
  {
    id: 1,
    titre: "Inception",
    realisateur: "Christopher Nolan",
    annee: 2010,
    genre: "Science-fiction",
    note: 9,
    image: "https://placehold.co/300x400?text=Inception"
  },
  {
    id: 2,
    titre: "Titanic",
    realisateur: "James Cameron",
    annee: 1997,
    genre: "Romance",
    note: 8,
    image: "https://placehold.co/300x400?text=Titanic"
  },
  {
    id: 3,
    titre: "Avatar",
    realisateur: "James Cameron",
    annee: 2009,
    genre: "Science-fiction",
    note: 9,
    image: "https://placehold.co/300x400?text=Avatar"
  },
  {
    id: 4,
    titre: "The Dark Knight",
    realisateur: "Christopher Nolan",
    annee: 2008,
    genre: "Action",
    note: 10,
    image: "https://placehold.co/300x400?text=Dark+Knight"
  },
  {
    id: 5,
    titre: "Gladiator",
    realisateur: "Ridley Scott",
    annee: 2000,
    genre: "Action",
    note: 8,
    image: "https://placehold.co/300x400?text=Gladiator"
  }
]
function App(){
  const [films, setFilms] = useState(filmsDepart)

  return(
    <div className='d-flex flex-column min-vh-100'>
      <Navbar nbFavoris={0} />
      <main className='container my-4 flex-grow-1'>
        <Routes>
          <Route path="/" element={<Accueil nbFilms={films.length}/>}/>
          <Route path="/films" element={<Films films={films}/>}/>
          <Route path="/ajouter" element={<AjouterFilm/>}/>
          <Route path="/favoris" element={<Favoris/>}/>
          
        </Routes>
      </main>

      <footer className='text-center text-muted small py-3 border-top'>
        CINÉ+ - Exercice de pratique React JS
      </footer>
    </div>
  )
}
export default App