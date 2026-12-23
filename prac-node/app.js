import express from "express"
import helmet from "helmet";

import { productSchema } from "./zod.js";
import userRoutes from "./routes/userRoutes.js"
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();
app.use(express.json());
app.use(logger)
app.use(helmet());
app.use(errorHandler);

app.use("/users", userRoutes)
app.use("/api/v1/products", userRoutes)

function logger(req, res, next) {
    console.log(
        req.method,
        req.url,
        new Date().toISOString()
    );
    next()
}

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: {
      code: "ROUTE_NOT_FOUND",
      message: "Route not found"
    }
  });
})



function checkAccess(req, res, next) {
    const accesskey = req.headers['x-access-key']
    if(accesskey !== "my-secret-key"){
        res.status(401).json({
            message: "access denied"
        })
    }  

    next()
    
}

app.get("/admin", checkAccess, (req, res) =>{
    res.status(200).json({
        messsage: "Welcome to admin pannel"
    })
})

app.get("/", (req, res)=>{
    res.json({ message: "Secure API" });

})

app.get("/products", (req, res) =>{
    const products = [
        {"id": 0, "name" : "iphone"},
        {"id": 1, "name" : "car"},
    ]

    res.json(products)
})

const students =  [
    {"id": 1, "name": "Alex"},
    {"id": 2, "name": "Jone"}
]


app.get("/student/:id", (req, res) =>{
    const studentId = Number(req.params.id)

    const student = students.find( s => s.id === studentId)
    
    if(!student){
        return res.status(404).json({
            message: "student not found"
        })
    }

    res.json(student)

})

app.get("/search", (req, res) =>{
    const name = req.query.name

    const student = students.filter(
        s => s.name.toLowerCase().includes(name.toLowerCase())
    )

    res.json(student)
})

let products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mouse", price: 500 }
];

app.post("/product", (req, res) =>{



    // const {name, price} = req.body

    // if(typeof name !=="string" || name.trim() === ""){
    //     res.status(400).json({
    //         message: "Valid product name is required"
    //     })
    // }
    
    
    // if(typeof price !== "number" || price > 0){
    //     res.status(400).json({
    //         message: "Valid product price is required"
    //     })
    // }
    
    // const newProduct = {
    //     id: Date.now(),
    //     name : req.body.name,
    //     price : req.body.price
    // }

    // products.push(newProduct)

    // res.status(201).json(newProduct)

    const result = productSchema.safeParse(req.body)

    if (!result.data) {
        return res.send(400).json({
            message: "Invalid product detail",
            error: result.error.issues
        })
    }

    const product = result.data
    res.send(201).json(product)

})




app.get("/test-error", (req, res, next)=>{
    const error = new Error("something went wrong")
    next(error);
})

app.use((err, req, res, next) => {
    console.log(err);
    res.status(500).json({
        messsage: "Internal Server Error"
    })  
})

app.listen(3000,()=>{
    console.log("Server ruuning on port 3000");
})