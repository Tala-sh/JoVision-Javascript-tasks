const button = document.getElementById("click-me-btn")

function handleClick(){
    console.log("Hello Word")

}

// pass by reference without ()
button.addEventListener("click",handleClick)