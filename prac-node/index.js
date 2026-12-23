import { ifError } from "node:assert";
import { add,substract } from "./calculator.js"

console.log(add(3,4));


var num = 12
console.log("this is backendnode", 12);


// file system

import fs from "node:fs"
import { log } from "node:console";


// fs.readFile("message.txt", "utf8", (error, data) => {
//     if(error){
//         console.log(error);
//         return
//     }

//     console.log(data);
    
// })
// import fs from "node:fs/promises"

// async function readMessage(){
    
//     try {
//         const data = await fs.readFile("message.txt","utf8");
//         console.log(data);
        
//     } catch (error) {
//         console.log(error);
        
//     }

// }

// readMessage();

const stream = fs.createReadStream("large.txt", {
    encoding: "utf8",
    highWaterMark: 1024   //1 kb
})


stream.on("data", (chunk)=>{
    console.log("Reading Stream");
    
    console.log(chunk);
    
})

stream.on("error", (error) =>{
    console.log("Stream Error");
    console.log(error.message);
})

stream.on("end", ()=>{
    console.log("Stream Ended");
    
})