import { Tag } from '../models/index.js';

export const tagController = {
  // Lister tous les labels
  getAll: async (req, res) => {
    try {
      const tags = await Tag.findAll();
      res.json(tags);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Créer un label
  create: async (req, res) => {
    try {
      const { name, color } = req.body;
      const tag = await Tag.create({ name, color });
      res.status(201).json(tag);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  // Mettre à jour un label
  updateById: async (req, res) => {
    try {
      const { id } = req.params;
      const [updated] = await Tag.update(req.body, { where: { id } });
      if (!updated) {
        return res.status(404).json({ error: 'Label non trouvé' });
      }
      const updatedTag = await Tag.findByPk(id);
      res.json(updatedTag);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Supprimer un label
  deleteById: async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await Tag.destroy({ where: { id } });
      if (!deleted) {
        return res.status(404).json({ error: 'Label non trouvé' });
      }
      res.status(204).end();
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
};

