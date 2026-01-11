const showbtn = document.querySelector(".showbtn")
const hidebtn = document.querySelector(".hidebtn")
const style = document.querySelector(".style")

const p1 = document.querySelector(".p1")

style.style.backgroundcolor = "red"


showbtn.addEventListener("click", () => {
    p1.style.display = "block"
})


hidebtn.addEventListener("click", () => {
    p1.style.display = "none"
})


style.addEventListener("click", () => {
    p1.style.color = "red"
})