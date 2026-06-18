import { getAllCours, getUserById,create, getUserByIdAndDelete } from "../services/cours.services.js"

export async function getCourses(req, res) {
    const cours = await getAllCours()
    res.json(cours)
}

export function getCours(req, res) {
    const id = req.params.id
    const cours = getUserById(id)
    res.json(cours)
}

export function deleteCours(req, res) {
    const id = req.params.id
    getUserByIdAndDelete(id);
    res.send("cours deleted")
}

export function postCours(req, res) {
    const body = req.body
    create(body);
    res.status(204)
    res.send('cours added')
}
export function putCours(req, res) {
    const body = req.body

    res.send("Cours updated")
}