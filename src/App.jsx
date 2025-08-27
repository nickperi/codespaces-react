import { useEffect } from 'react';
import './App.css';
import { useState } from 'react';
import { Routes, Route, Link } from "react-router-dom";
import MovieDetail from './MovieDetail';
import MovieList from './MovieList';
import AddMovie from './AddMovie';



function App() {
    const [movies, updateMovies] = useState(() => {
    const savedMovies = localStorage.getItem('movies');
    return savedMovies ? JSON.parse(savedMovies) : [];
  });
  
    const addMovie = (movie) => {
    updateMovies([...movies, movie]);
  };

  function addToNotWatched(movieId) {
    const myMovies = [...movies];
    const movie = myMovies.find(
      m => m.id === movieId
    );
    movie.watched = "no";
    updateMovies(myMovies);
  }

  function addToWatched(movieId) {
    const myMovies = [...movies];
    const movie = myMovies.find(
      m => m.id === movieId
    );
    movie.watched = "yes";
    updateMovies(myMovies);
  }

  useEffect(() => {
    localStorage.setItem('movies', JSON.stringify(movies))
  }, [movies]);

  return (
    <div className="App">
      <header className="App-header">

      <Routes>
        <Route path="/" element={<MovieList movies={movies} addToWatched={addToWatched} addToNotWatched={addToNotWatched} />} />
        <Route path="/movies/:id" element={<MovieDetail movies={movies} />} />
        <Route path="/add-movie" element={<AddMovie addMovie={addMovie}/>} />
      </Routes>

      </header>
    </div>
  );
}

export default App;
