import { DataTypes } from 'sequelize';
import db from '../db/connect.js';
import Genre from './genre.model.js';
import Actor from './actor.model.js';
import Director from './director.model.js';

const Movie = db.define('movie', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    image: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    synopsis: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    releaseYear: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'release_year'
    }
});

Movie.belongsToMany(Genre, { through: 'movie_genres' });
Genre.belongsToMany(Movie, { through: 'movie_genres' });

Movie.belongsToMany(Actor, { through: 'movie_actors' });
Actor.belongsToMany(Movie, { through: 'movie_actors' });

Movie.belongsToMany(Director, { through: 'movie_directors' });
Director.belongsToMany(Movie, { through: 'movie_directors' });

export default Movie;
