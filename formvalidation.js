const title = document.getElementById("title");
const author = document.getElementById("author");
const pages = document.getElementById("pages");
const form = document.getElementById("inputForm");


function validateTitle(){
    const input = document.getElementById("title");
    const value = input.value.trim();

    if(value === ""){
        showError(input, "Title is mandatory");
        return false;
    }

    clearError(input);
    return true;
}

function validateAuthor(){
    const input = document.getElementById("author");
    const value = input.value.trim();

    if(value === ""){
        showError(input, "Last I checked, books had authors");
        return false;
    }

    clearError(input);
    return true;
}

function validatePages(){
    const input = document.getElementById("pages");
    const value = input.value.trim();

    if(!/^\d+$/.test(value) || Number(value) <= 0){
        showError(input, "Enter valid page count");
        return false;
    }

    clearError(input);
    return true;
}


//----------Helper Functions---------//
function showError(input, message){
    let error = input.nextElementSibling;

    if(!error || !error.classList.contains("error")){
        error = document.createElement("div");
        error.classList.add("error");
        input.after(error);
    }

    error.textContent = message;
    input.style.border = "2px solid red";
}

function clearError(input){
    let error = input.nextElementSibling;

    if(error && error.classList.contains("error")){
        error.remove();
    }
    input.style.border = "";
}

