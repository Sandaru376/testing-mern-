const User=require("../models/User");

       const createUser=async (req,res)=>{
        const {name,email,password}=req.body;

        const userExist=await User.findOne({email});
        if(userExist){
            return res.status(400).json({message:"User already exists"});
        }

        const user= await User.create({
            name,
            email,
            password
        })
        ;
        res.status(201).json(user);
       }


       const getUser=async (req,res)=>{
        try {
            const users=await User.find({});
            res.status(200).json(users);
        } catch (error) {
            res.status(500).json({message:"Server Error"});
        }
       }
    
       const getUserByID =async (req,res)=>{
        const user = await User.findById(req.params.id).select("-password"); 

        res.status(200).json(user);

        if(!user){
            return res.status(404).json({message:"User not found"});
        }
       }


      const updateUser = async (req,res)=>{
        try {
            const updatedUser = await User.findByIdAndUpdate(req.params.id,req.body,{new:true});

            if(!updatedUser){
                return res.status(404).json({message:"User not found"});
            }
            res.status(200).json(updatedUser);
        } catch (error) {
            res.status(500).json({message:"Server Error"});
        }
            
        
       }

       

       module.exports={createUser,getUser,getUserByID,updateUser};