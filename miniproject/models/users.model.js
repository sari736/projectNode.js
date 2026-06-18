import{model , Schema} from "mongoose"

const usersSchema = new Schema({
    namep: {
        required: true,
        type: String
    },
    email: {
        required: true,
        type: String,
        
    },
    namecours: {
        required: true,
        type: String
    }

})

export const UsersModel = model('users', usersSchema)