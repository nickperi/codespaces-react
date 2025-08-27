import { Link } from "react-router-dom";
import { BsCheckCircle } from "react-icons/bs";
import { BsCheckCircleFill } from "react-icons/bs";

const MovieList = ({movies, addToWatched, addToNotWatched}) => {

    function getMovies(movies) {
        return movies.map(movie => {
      
        if(movie.watched === "yes") {
            return (<li>
            <Link to={`/movies/${movie.id}`}>{movie.title} {movie.year}</Link>
            <button className='added' onClick={() => addToNotWatched(movie.id)}><BsCheckCircleFill/></button>
            </li>);
        }

        else {
            return (<li>
            <Link to={`/movies/${movie.id}`}>{movie.title} {movie.year}</Link>
            <button className='removed' onClick={() => addToWatched(movie.id)}><BsCheckCircle/></button>
         </li>);
        }

    });
  }

  function getMoviesWatched(movies) {
    return movies.map(movie => {

    if(movie.watched === "yes") {
      return (<li>   
        {movie.title} {movie.year}
        </li>);
      }
    });
  }

  function getMoviesNotWatched(movies) {
    return movies.map(movie => {
    if(movie.watched === "no") {
      return (<li>
        {movie.title} {movie.year}
        </li>);
      }
    });
  } 

  return (
    <div>
        <Link to="/add-movie" className="add-movie-link">Add Movie</Link>
        <div>
            <h2>Movies</h2>
            <ul>
                {getMovies(movies)}
            </ul>
        </div>

        <div>
            <h2>Movies Watched</h2>
            <ul>
                {getMoviesWatched(movies)}
            </ul>
        </div>

        <div>
            <h2>Movies to be Watched</h2>
            <ul>
                {getMoviesNotWatched(movies)}
            </ul>
        </div>
    </div>

    
  );
}

export default MovieList;