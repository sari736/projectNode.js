import { CoursModel } from "../models/cours.models.js";
import { AppError } from "../middlewares/error.middleware.js"


export async function getAllCours(){
    const courses=await CoursModel.find()
    if(!courses || courses.length===0)
        throw new Error('Nothing courses')
    return courses
}
export async function getUserById(id) {
    const cours= await CoursModel.findById(id)
    if(!cours)
        throw new AppError(401,'cours not found')
    return cours
}
export async function getUserByIdAndDelete(id) {
    const cours= await CoursModel.findByIdAndDelete(id)
    if(!cours)
        throw new AppError(401,'cours not found')
    return cours
}
export async function create(id) {
    return await CoursModel.create(id)
}
