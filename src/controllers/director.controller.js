import { catchError } from '../middlewares/catchError.js';
import Director from '../models/director.model.js';

export const getAll = catchError(async (req, res) => {
    const results = await Director.findAll();
    return res.json(results);
});

export const create = catchError(async (req, res) => {
    const result = await Director.create(req.body);
    return res.status(201).json(result);
});

export const getOne = catchError(async (req, res) => {
    const { id } = req.params;
    const result = await Director.findByPk(id);
    if (!result) return res.sendStatus(404);
    return res.json(result);
});

export const remove = catchError(async (req, res) => {
    const { id } = req.params;
    await Director.destroy({ where: { id } });
    return res.sendStatus(204);
});

export const update = catchError(async (req, res) => {
    const { id } = req.params;
    const result = await Director.update(
        req.body,
        { where: { id }, returning: true }
    );
    if (result[0] === 0) return res.sendStatus(404);
    return res.json(result[1][0]);
});
