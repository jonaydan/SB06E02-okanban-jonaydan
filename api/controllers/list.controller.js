// controllers/list.controller.js
import { List } from '../models/index.js';

export const listController = {
  /**
   * Récupère toutes les listes.
   */
  getAll: async (req, res) => {
    try {
      const lists = await List.findAll({ order: [['position', 'ASC']] });
      res.json(lists);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  /**
   * Récupère une liste par son ID.
   */
  getById: async (req, res) => {
    try {
      const { id } = req.params;
      const list = await List.findByPk(id);
      if (!list) {
        return res.status(404).json({ error: 'Liste non trouvée' });
      }
      res.json(list);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  /**
   * Supprime une liste par son ID.
   */
  deleteById: async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await List.destroy({ where: { id } });
      if (!deleted) {
        return res.status(404).json({ error: 'Liste non trouvée' });
      }
      res.status(204).end();
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  /**
   * Met à jour une liste par son ID.
   */
  updateById: async (req, res) => {
    try {
      const { id } = req.params;
      const [updated] = await List.update(req.body, { where: { id } });
      if (!updated) {
        return res.status(404).json({ error: 'Liste non trouvée' });
      }
      const updatedList = await List.findByPk(id);
      res.json(updatedList);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
};
