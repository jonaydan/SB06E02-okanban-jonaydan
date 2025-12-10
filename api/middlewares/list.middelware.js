import Joi from "joi";

export function validateList(req, res, next) {
    // Schéma JOI pour la création de liste
    const creatListeSchema = Joi.object({
        title: Joi.string().required(),
        position: Joi.number().integer().required()
    });

    // Validation du schéma
    const validation = creatListeSchema.validate(req.body);

    if (validation.error) {
        return res.status(400).json({ error: validation.error.details[0].message });
    }

    next();
}

export function validateListeUpdate(req, res, next) {
    // Schéma JOI pour la mise à jour de liste
    const updateListeSchema = Joi.object({
        title: Joi.string(),
        position: Joi.number().integer()
    });

    // Validation du schéma
    const validation = updateListeSchema.validate(req.body);

    if (validation.error) {
        return res.status(400).json({ error: validation.error.details[0].message });
    }

    next();
}

