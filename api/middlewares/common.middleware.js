import pkg from 'http-status-codes';
const { StatusCodes } = pkg;

export const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
};

export const cors = (req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  if (req.method === 'OPTIONS') {
    res.sendStatus(StatusCodes.OK);
  } else {
    next();
  }
};

export const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: 'Something went wrong!' });
};

export const validateList = (req, res, next) => {
  const { title } = req.body; // <-- Vérifie "title" et non "name"
  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    return res.status(StatusCodes.BAD_REQUEST).json({ error: 'Title is required and must be a non-empty string' }); // <-- Message corrigé
  }
  next();
};

