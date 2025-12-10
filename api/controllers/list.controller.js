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
   * Crée une nouvelle liste.
   * @param {Object} req - Requête Express.
   * @param {Object} res - Réponse Express.
   * @returns {Object} - La liste créée.
   */
  create: async (req, res) => {
    try {
      const { title, position } = req.body; // Utilise "title" au lieu de "name"

      // Si la position n'est pas fournie, on la calcule automatiquement
      const finalPosition = position || (await List.max('position') || 0) + 1;

      const list = await List.create({
        title, // Utilise directement "title"
        position: finalPosition
      });

      res.status(201).json(list);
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

