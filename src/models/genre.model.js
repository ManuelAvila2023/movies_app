import { DataTypes } from 'sequelize';
import db from '../db/connect.js';

const Genre = db.define('Genre', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
});

export default Genre;