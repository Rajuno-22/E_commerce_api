import userModel from "../model/userModel.js";
import bcrypt from "bcrypt";

//create a new user
export const signUp = async (req, res) => {
    try{
        const {name, email, password} = req.body
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await userModel.create({ name, email, password });
        return res.status(201).json({ message: "User created successfully" });   
    }catch(error) {
        return res.status(500).json({ message: "Error creating user", error });
    }
};

export const login = async (req, res) => {
    try{
        const { email, password } = req.body;
        const user = await userModel.findOne({ email });

        if(!user) {
            return res.status(404).json({ message: "User not found"});
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid password" }); 
        }
        return res.status(200).json({ message: "Login successful", user})
        }
    }catch(error) {
        return res.status(500).json({ message: "Error logging in", eror})
    }
}

//get all users 
export const getAllUsers = async (req, res) => {
    try{
        const users = await userModel.find();
        return res.status(200).json({message: "Users fetched successfully", users });
    }catch(error){
        return res.status(500).json({ message: "Error fetching users", error });
    }
};

//get one userby id
export const getUserById = async (req, res) => {
    try{
        const { id } = req.params;
        const user = await userModel.findById(id);
        if(!user) {
            return res.status(404).json({ message: "User not found" });
        }
        return res.status(200).json({ message: "User fetched successfully", user });
    }catch(error) {
        return res.status(500).json({ message: "Error fetching user", error});
    }
};
