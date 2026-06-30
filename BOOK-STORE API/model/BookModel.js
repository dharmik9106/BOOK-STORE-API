
import mongoose from "mongoose"

const bookSchema = new mongoose.Schema({

    title:{
        type:String,
        required:true,
        unique:true,
    },
    authOr:{
        type:String,
        required:true,

    },
    price:{
        type:Number,
        required:true,
    },
    publisher: String,
    quantity:Number,
})

const Book = mongoose.model("Book", bookSchema)

export default Book;