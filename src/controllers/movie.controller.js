import { catchError } from '../middlewares/catchError.js';
import Movie from '../models/movie.model.js';
import Genre from '../models/genre.model.js';
import Actor from '../models/actor.model.js';
import Director from '../models/director.model.js';

export const getAll = catchError(async (req, res) => {
    const results = await Movie.findAll({ include: [Genre, Actor, Director] });
    return res.json(results);
});

export const create = catchError(async (req, res) => {
    const result = await Movie.create(req.body);
    return res.status(201).json(result);
});

export const getOne = catchError(async (req, res) => {
    const { id } = req.params;
    const result = await Movie.findByPk(id, { include: [Genre, Actor, Director] });
    if (!result) return res.sendStatus(404);
    return res.json(result);
});

export const remove = catchError(async (req, res) => {
    const { id } = req.params;
    await Movie.destroy({ where: { id } });
    return res.sendStatus(204);
});

export const update = catchError(async (req, res) => {
    const { id } = req.params;
    const result = await Movie.update(
        req.body,
        { where: { id }, returning: true }
    );
    if (result[0] === 0) return res.sendStatus(404);
    return res.json(result[1][0]);
});

export const setGenres = catchError(async (req, res) => {
    const { id } = req.params;
    const movie = await Movie.findByPk(id);
    if (!movie) return res.sendStatus(404);
    await movie.setGenres(req.body);
    const genres = await movie.getGenres();
    return res.json(genres);
});

export const setActors = catchError(async (req, res) => {
    const { id } = req.params;
    const movie = await Movie.findByPk(id);
    if (!movie) return res.sendStatus(404);
    await movie.setActors(req.body);
    const actors = await movie.getActors();
    return res.json(actors);
});

export const setDirectors = catchError(async (req, res) => {
    const { id } = req.params;
    const movie = await Movie.findByPk(id);
    if (!movie) return res.sendStatus(404);
    await movie.setDirectors(req.body);
    const directors = await movie.getDirectors();
    return res.json(directors);
});
