import { UsersModel } from "../models/users.model.js";
import { AppError } from "../middlewares/error.middleware.js"

export async function getAllUsers(){
    const users=await UsersModel.find()
    if(!users || users.length===0)
        throw new Error('Nothing users')
    return users
}
export async function getUserById(id) {
    const user= await UsersModel.findById(id)
    if(!user)
        throw new AppError(401,'user not found')
    return user
}
export async function getUserByIdAndDelete(id) {
    const user= await UsersModel.findByIdAndDelete(id)
    if(!user)
        throw new AppError(401,'user not found')
    return user
}
export async function create(id) {
    return await UsersModel.create(id)
}


