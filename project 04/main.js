const fs = require("fs");

// console.log(fs)

console.log("starting")

// fs.writeFileSync("rudra.txt","hey bro")

fs.writeFile("rudra2.txt","I am Rudra Roy",()=>{
    console.log("done");
    fs.readFile("rudra2.txt",(error,data)=>{
        console.log(error,data.toString())
    })
})
console.log("ending")