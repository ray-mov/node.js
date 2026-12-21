import express from "express"

const app = express();
app.use(express.json());

app.get("/", (req, res)=>{
    res.send("this is express")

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

    const {name, price} = req.body

    if(typeof name !=="string" || name.trim() === ""){
        res.status(400).json({
            message: "Valid product name is required"
        })
    }
    
    
    if(typeof price !== "number" || price > 0){
        res.status(400).json({
            message: "Valid product price is required"
        })
    }
    
    const newProduct = {
        id: Date.now(),
        name : req.body.name,
        price : req.body.price
    }

    products.push(newProduct)

    res.status(201).json(newProduct)
})

app.get("/test-error", (req, res,next)=>{
    const error = new Error("something went wrong")
    next(error);

})

app.use((err, req, res,next) => {
    console.log(err);

    res.status(500).json({
        messsage: "Internal Server Error"
    })
    

})

app.listen(3000,()=>{
    console.log("Server ruuning on port 3000");
    
})