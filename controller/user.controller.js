import UserModel from "../model/user.model.js"
import bcrypt from 'bcrypt'

export const signup = async(req,res)=>{
    
    try{
       const newUser = new UserModel(req.body)
       await newUser.save()
       res.status(200).json({
        message: 'Signup Success'
       }) 
    }
    catch(err){
        res.status(500).json({
            message: err.message
        })
    }
}

export const login = async (req,res)=>{
    try{
        const {email, password} = req.body
        const user = await UserModel.findOne({email})
        
        if(!user)
            return res.status(404).json({
            message: 'User does not exist !'
        })

        const isLogin = await bcrypt.compare(password, user.password)
        
        if(!isLogin)
            return res.status(401).json({
            messsage: 'Incorrect Password'
        })

        res.status(200).json({
            message: 'Login Success'
        })
        
    }
    catch(err){
        res.status(401).json({
            message: 'Login Failed Please Try After Sometimes !'
        })
    }
}