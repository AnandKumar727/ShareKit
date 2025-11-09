import { Schema, model } from "mongoose";
import bcrypt from 'bcrypt'

const UserSchema = new Schema({
    fullname:{
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },

    email:{
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        trim: true,
        required: true
    }
},{timestamps:true})

UserSchema.pre('save', async function(next){
   const count = await model('User').countDocuments({email:this.email})
   if(count)
   throw next(new Error('User Already Exist !'))

   next()
})

UserSchema.pre('save', async function(next){
    const encryptedData = await bcrypt.hash(this.password.toString(), 12)
    this.password = encryptedData

    next()
   
})
const UserModel = model('User',UserSchema)
export default  UserModel