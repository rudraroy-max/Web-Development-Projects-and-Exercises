import fs from "fs/promises"

let a = await fs.readFile("rudra2.txt")

console.log(a.toString())