import http from "node:http"

const server = http.createServer( (req, res) => {
      if(req.url ==="/"){
        res.writeHead(200,{
            "content-type": "text/plain"

        })
        res.end("this is my node app")
      }else{
        res.writeHead(404,{
            "content-type": "text/plain"
        })

        res.end("Page not found")
      }
})


server.listen(3000,()=>{
    console.log("server running on port 3000");  
})