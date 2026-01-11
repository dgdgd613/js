const message = document.querySelector("p");
const message2 = document.querySelector("secondMsg");
const message1 = document.querySelector("rame");

message.textContent = "changed";



console.log(message);



const rame = document.querySelector(".rame");


rame.addEventListener("click", () =>{
    console.log("button was clicked")
    rame.textContent = "JS"
    rame.style.backgroundColor = "purple"
});








const text = document.querySelector(".text");
const input = document.querySelector(".input");
const submit = document.querySelector(".submit");

submit.addEventListener("click", () => {
    let username = input.value
    console.log(username)
    text.textcontent = `hello ${username}`
});




const helloP = document.getElementById("hello");

helloP.textcontent = "changed";
constant.log(helloP);



