import { Tag } from '../models/index.js';

export const tagController = {
  // Lister tous les labels
  getAll: async (req, res) => {
    const tags = await Tag.findAll();
    res.json(tags);
  },

  // Créer un label
  create: async (req, res) => {
    const { name, color } = req.body;
    const tag = await Tag.create({ name, color });
    res.status(201).json(tag);
  },

  // Mettre à jour un label
  updateById: async (req, res) => {
    const { id } = req.params;
    await Tag.update(req.body, { where: { id } });
    const updatedTag = await Tag.findByPk(id);
    res.json(updatedTag);
  },

  // Supprimer un label
  deleteById: async (req, res) => {
    const { id } = req.params;
    await Tag.destroy({ where: { id } });
    res.status(204).end();
  },
};

