import { Link, useParams } from 'react-router-dom';

function getHours(duration) {
  return parseInt(duration);
}

function getMinutes(duration) {
  return parseInt(60*(duration - parseInt(duration)));
}

const MovieDetail = ({ movies }) => {
    const {id} = useParams();
    const movie = movies.find(m => m.id === parseInt(id));

    if (!movie) {
        return <div>Loading...</div>;
    }

    return (
        <div className="movie-detail">
            <h2>{movie.title}</h2>
            <p><strong>Year Released:</strong> {movie.year}</p>
            <p><strong>Length:</strong> {getHours(movie.duration)}h {getMinutes(movie.duration)}m</p>
            <Link to='/'>Back to Movies</Link>
        </div>
    );
};

export default MovieDetail;