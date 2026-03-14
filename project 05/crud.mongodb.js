use("CrudDb")

// console.log(db)

db.createCollection("Courses")

db.Courses.insertOne({
    name:"Rudra",
    price:0,
    assignments:12,
    projects:45
})

console.log(db.Courses.find({price:0}))