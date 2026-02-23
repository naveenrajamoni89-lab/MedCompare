let addUserFormE1 = document.getElementById("signupForm");
let nameE1 = document.getElementById("signupNameInput");
let createPasswordE1 = document.getElementById("SignupPasswordInput");
let nameErrMsgE1 = document.getElementById("signupNameErrMsg");
let createPasswordErrMsgE1 = document.getElementById("SignupPasswordErrMsg");
let confirmPasswordE1 = document.getElementById("ConfirmPasswordInput");
let confirmPasswordErrMsgE1 = document.getElementById("ConfirmPasswordErrMsg");
let loginBtnE1 = document.getElementById("signupBtn");
addUserFormE1.style.fontFamily = "Roboto";
addUserFormE1.addEventListener("submit", function(event) {
    event.preventDefault();
});
const imageUrl = '/bgimages/bgimageForlogin.avif';

document.body.style.backgroundImage = `url('${imageUrl}')`;
document.body.style.backgroundRepeat = 'no-repeat';
document.body.style.backgroundSize = 'cover';
document.body.style.backgroundAttachment = 'fixed';
nameE1.addEventListener("blur", function(event) {
    if (event.target.value === "") {
        nameErrMsgE1.textContent = "Required*";
        nameErrMsgE1.style.color = "red";
    } else {
        nameErrMsgE1.textContent = "";
    }
})
createPasswordE1.addEventListener("blur", function(event) {
    if (event.target.value === "") {
          createPasswordErrMsgE1.textContent = "Required*";
        createPasswordErrMsgE1.style.color = "red";
    } else {
        createPasswordErrMsgE1.textContent = "";
    }
})
confirmPasswordE1.addEventListener("blur", function(event) {
    if (event.target.value === "") {
          confirmPasswordErrMsgE1.textContent = "Required*";
        confirmPasswordErrMsgE1.style.color = "red";
    } else {
        confirmPasswordErrMsgE1.textContent = "";
    }
})
loginBtnE1.addEventListener("click", function() {
    if (nameE1.value === "") {
        nameErrMsgE1.textContent = "Please enter your userName*";
        nameErrMsgE1.style.color = "red";
    } else {
        nameErrMsgE1.textContent = "";
    }  
    if (createPasswordE1.value === "") {
        createPasswordErrMsgE1.textContent = "Please enter your password*";
        createPasswordErrMsgE1.style.color = "red";
    } else {        
        createPasswordErrMsgE1.textContent = "";
    }
    if (confirmPasswordE1.value === "") {
        confirmPasswordErrMsgE1.textContent = "Please confirm your password*";
        confirmPasswordErrMsgE1.style.color = "red";
    } else {        
        confirmPasswordErrMsgE1.textContent = "";
    }
    if (nameE1.value !== "" && createPasswordE1.value !== "" && confirmPasswordE1.value !== "") {
        window.location.href = "/index.html";
    }
});