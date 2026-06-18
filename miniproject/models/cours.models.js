import{model , Schema} from "mongoose"

const coursSchema = new Schema({
    name: {
        required: true,
        type: String
    },
    describe: String
})

export const CoursModel = model('cours', coursSchema)