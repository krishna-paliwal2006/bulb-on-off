const butt1= document.querySelector("#butt1")
const butt2= document.querySelector("#butt2")
const main= document.querySelector("#main")

butt1.addEventListener("click",()=>{
    main.style.backgroundColor ="yellow"
})

butt2.addEventListener("click",()=>{
    main.style.backgroundColor ="#fff"
})