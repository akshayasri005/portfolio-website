const text = [

"AI & ML Student",

"Full Stack Developer",

"Data Science Enthusiast",

"Python Programmer"

];

let index=0;

function changeText(){

document.getElementById("typing").innerHTML=text[index];

index++;

if(index==text.length){

index=0;

}

}

changeText();

setInterval(changeText,2000);