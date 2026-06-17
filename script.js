const createPost = document.querySelector("#btn-create-post");

const form = document.querySelector(".modal-backdrop");

const closeForm = document.querySelector(".modal-close-btn");

const lightMode = document.querySelector("#theme-toggle-btn");

const body = document.querySelector("body");


createPost.addEventListener("click" , () => {
    form.style.display = "flex";
})

closeForm.addEventListener("click", () => {
    form.style.display = "none";
})


let isLight = false;

lightMode.addEventListener("click", () => {
    if (!isLight) {
        body.style.backgroundColor = "white";
        isLight = true;
    } else {
        body.style.backgroundColor = "#05070c"; 
        isLight = false;
    }
});


