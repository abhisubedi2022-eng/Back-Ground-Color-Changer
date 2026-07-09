const btn1 = document.getElementById("btn-1");
const btn2 = document.getElementById("btn-2");
const btn3 = document.getElementById("btn-3");
const btn4 = document.getElementById("btn-4");
const btn5 = document.getElementById("btn-5");

let isGreen = false;
let isSalmon = false;
let isGrey = false;
let isRed = false;
let isSkyBlue = false;

btn1.addEventListener("click", () => {
    if(!isGreen){
        document.body.style.backgroundColor = "#83d1b1"
        isGreen = true
    }else{
        document.body.style.backgroundColor = "floralwhite"
        isGreen = false
    }
});
btn2.addEventListener("click", () => {
    if(!isSalmon){
        document.body.style.backgroundColor = "salmon"
        isSalmon = true
    }else{
        document.body.style.backgroundColor = "floralwhite"
        isSalmon = false
    }
});
btn3.addEventListener("click", () => {
     if(!isGrey){
        document.body.style.backgroundColor = "grey"
        isGrey = true
    }else{
        document.body.style.backgroundColor = "floralwhite"
        isGrey = false
    }   

});
btn4.addEventListener("click", () => {
    if(!isRed){
        document.body.style.backgroundColor = "red"
        isRed = true
    }else{
        document.body.style.backgroundColor = "floralwhite"
        isRed = false
    }

});
btn5.addEventListener("click", () => {
    if(!isSkyBlue){
        document.body.style.backgroundColor = "skyblue"
        isSkyBlue = true
    }else{
        document.body.style.backgroundColor = "floralwhite"
        isSkyBlue = false
    }

});
