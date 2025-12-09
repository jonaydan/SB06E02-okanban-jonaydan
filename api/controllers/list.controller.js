import { List } from '../models/index.js'

export async function getAll(req, res) {
    try {
        const lists = await List.findAll()
        res.status(200).json(lists)
    } catch(error) {
        res.status(500).json({error})
    }
}

export async function create(req, res) {
    try {
        const list = await List.create(req.body)
        res.status(200).json(list)
    } catch (error) {
        res.status(500).json({error})
    }
}