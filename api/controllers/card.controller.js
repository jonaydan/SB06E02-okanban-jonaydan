// controllers/card.controller.js
import { Card } from '../models/index.js';

export const cardController = {
  /**
   * Liste toutes les cartes.
   */
  getAll: async (req, res) => {
    try {
      const cards = await Card.findAll();
      res.json(cards);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  /**
   * Crée une carte dans une liste.
   */
  create: async (req, res) => {
    try {
      const { listId } = req.params;
      const { content, position, color } = req.body;
      const card = await Card.create({
        content,
        position,
        color,
        list_id: listId, // Associe la carte à la liste
      });
      res.status(201).json(card);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  /**
   * Met à jour une carte.
   */
  updateById: async (req, res) => {
    try {
      const { id } = req.params;
      const [updated] = await Card.update(req.body, { where: { id } });
      if (!updated) {
        return res.status(404).json({ error: 'Carte non trouvée' });
      }
      const updatedCard = await Card.findByPk(id);
      res.json(updatedCard);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  /**
   * Supprime une carte.
   */
  deleteById: async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await Card.destroy({ where: { id } });
      if (!deleted) {
        return res.status(404).json({ error: 'Carte non trouvée' });
      }
      res.status(204).end();
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
};