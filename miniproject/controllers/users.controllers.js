import { create, getAllUsers, getUserById, getUserByIdAndDelete } from "../services/users.services.js"

export async function getUsers(req, res) {
    const users = await getAllUsers()
    res.json(users)
}

export function getUser(req, res) {
    const id = req.params.id
    const users = getUserById(id)
    res.json(users)
}

export function deleteUsers(req, res) {
    const id = req.params.id
    getUserByIdAndDelete(id)
    res.send("users deleted")
}

export function postUsers(req, res) {
    const body = req.body
    create(body)
    res.status(204)
    res.send('users added')
}
export function putUsers(req, res) {
    const body = req.body

    res.send("Users updated")
}