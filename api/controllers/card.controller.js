// controllers/card.controller.js
import { Card, Tag } from '../models/index.js';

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

  // Associer un label à une carte
  associateTag: async (req, res) => {
    try {
      const { cardId, tagId } = req.params;
      const card = await Card.findByPk(cardId);
      const tag = await Tag.findByPk(tagId);
      if (!card || !tag) {
        return res.status(404).json({ error: 'Carte ou label non trouvé' });
      }
      await card.addTag(tag);
      res.json({ message: 'Label associé avec succès' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Retirer un label d'une carte
  removeTag: async (req, res) => {
    try {
      const { cardId, tagId } = req.params;
      const card = await Card.findByPk(cardId);
      const tag = await Tag.findByPk(tagId);
      if (!card || !tag) {
        return res.status(404).json({ error: 'Carte ou label non trouvé' });
      }
      await card.removeTag(tag);
      res.json({ message: 'Label retiré avec succès' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
};