let button = document.getElementById("btn")

button.addEventListener("click",()=>{
    //alert("wtf are you doing");
    document.querySelector(".box").innerHTML="<b>yaay you are clicked </b> enjoy your click"
})

button.addEventListener("dblclick",()=>{
    alert("wtf are you doing");
    document.querySelector(".box").innerHTML="<b> fuck you </b> be gentle"
})

button.addEventListener("contextmenu",()=>{
    alert("you bitch");
})

function getrandomColor(){
    let val1 = Math.ceil(0+Math.random()*255);
    let val2 = Math.ceil(0+Math.random()*255);
    let val3 = Math.ceil(0+Math.random()*255);
    return `rgb(${val1},${val2},${val3})`
}
// setInterval(() => {
//     document.querySelector("*").style.background = getrandomColor();
// }, 1000);