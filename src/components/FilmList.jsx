import FilmCard from './FilmCard'

function FilmList({ films }){
    return(
        <div className='row g-4'>
            {films.map((film) =>(
            <div className='col-12 col-sm-6 col-md-4 col-lg-3' key= {film.id}>
                <FilmCard film= {film}/>
            </div>

        ))}
        </div>
    )
}
export default FilmList