import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const AddMovie = ({addMovie}) => {
  const [movieId, setId] = useState(() => {
    const savedId = localStorage.getItem('movieId');
    return parseInt(savedId);
  });
  const [movieTitle, setTitle] = useState('');
  const [wasWatched, setWatched] = useState("no");
  const [movieDuration, setDuration] = useState(null);
  const [yearReleased, setYear] = useState(null);

    const handleTitleChange = (e) => {
    setTitle(e.target.value);
  };

  const handleWatchedChange = (e) => {
    setWatched(e.target.value);
  };

  const handleDurationChange = (e) => {
    setDuration(e.target.value);
  };

  const handleYearChange = (e) => {
    setYear(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newMovie = {id: movieId, title: movieTitle, watched: wasWatched, duration: parseFloat(movieDuration), year: parseInt(yearReleased)};
    addMovie(newMovie);
    setId(movieId + 1);
    setTitle('');
    setWatched('no');
    setDuration('');
    setYear('');
  };

    useEffect(() => {
    localStorage.setItem('movieId', movieId);
  }, [movieId]);
    return (
        <div>
            <h2>Add a New Movie</h2>
            <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        
            <input
                type="text"
                value={movieTitle}
                onChange={handleTitleChange}
                placeholder="Enter movie title"
                style={{ padding: "8px", width: "70%" }}
            />

            <select id="select-watched" value={wasWatched} onChange={handleWatchedChange}>
            <option value="yes">Yes</option>
            <option value="no">No</option>
            </select>
        

            <input
                type="number"
                value={yearReleased}
                onChange={handleYearChange}
                placeholder="Enter year released"
                style={{ padding: "8px", width: "70%" }}
            />

            <input
                type="number"
                inputmode="decimal"
                step="any"
                value={movieDuration}
                onChange={handleDurationChange}
                placeholder="Enter duration"
                style={{ padding: "8px", width: "70%" }}
            />
        
            <button type="submit" style={{ padding: "8px 12px", marginLeft: "10px" }}>
                Add Movie
            </button>

        </form> 

          <Link to="/">
                Back to Movie List
          </Link>
        </div>
    );
}

export default AddMovie;