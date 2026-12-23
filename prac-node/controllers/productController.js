import { success } from "zod";

let products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Phone", price: 20000 }
];


export function getProducts(req, res) {
    
    res.set("Cache-Control", "public, max-age=60");

    res.status(200).json({
        success: true,
        data: products
    })
    
}

export function getProductById(req, res) {
    const id = Number(req.params.id)

    const product = products.find(item => item.id === id)

    if (!product) {
        res.status(404).json({
            success: false,
            error: {
                code: "PRODUCT_NOT_FOUND",
                message: "Product not found"
            }
        })
        
    }
    res.status(200).json({
    success: true,
    data: product
  });
    
}