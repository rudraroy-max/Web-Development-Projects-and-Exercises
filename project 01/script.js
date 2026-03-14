console.log("hello world");
let rud = document.getElementsByClassName("box")
console.log(rud)
rud[2].style.backgroundColor="red"
document.querySelectorAll(".box").forEach(e=>{
    e.style.backgroundColor="pink"
    console.log(e);
})