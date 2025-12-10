import { StatusCodes } from "http-status-codes";
import Joi from "joi";

export function validateLogin(req, res, next) {
    // Schéma de validation Joi
    const loginSchema = Joi.object({
        Identifiant: Joi.string().required(),
        Password: Joi.string().min(8).max(30).required()
    });

    // Validation du schéma
    const validation = loginSchema.validate(req.body);

    if (validation.error) {
        return res.status(StatusCodes.BAD_REQUEST).json({
            error: validation.error.details[0].message
        });
    }

    next();
}