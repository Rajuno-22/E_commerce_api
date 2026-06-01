import productModel from "../model/productModel.js";
import userModel from "../model/userModel.js";

//create a new product
export const createProduct = async (req, res) => {
    try{
        const { productName, description, price, quantity } = res.body

        const getUser = await userModel.findById(req.params.id);

        const  product = await productModel.create({ productName,
        description, 
        price,
        quantity,
        user:getUser._id
        });
        return res.status(201).json({ message: "Product created successfully", product });
    }catch(error) {
        return res.status(500).json({ messsage: "Error creating user", error })
    }
};

//get all products
export const getAllProducts = async (req, res) => {
    try{
        const products = await productModel.find()
        return res.status(200).json({ message: "Products fetched successfully", products})
    }catch(error) {
         return res.status(500).json({ message: "Error fetching products", error});
    };
};


//get one product by Id
export const getProductById = async (req, res) => {
    try{
        const { id } = req.params;
        const product = await productModel.findById(id);
        if(!product) {
            return res.status(404).json({ message: "Product not found"})
        }
        return res.status(200).json({ message: "Products fetched sucessfully", product});
    }catch(error) {
        return res.status(500).json({ message: "Error fetching product", error});
    };
}

