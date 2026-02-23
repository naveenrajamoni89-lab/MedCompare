let addUserFormE1 = document.getElementById("loginForm");
let nameE1 = document.getElementById("loginNameInput");
let emailE1 = document.getElementById("loginPasswordInput");
let nameErrMsgE1 = document.getElementById("loginNameErrMsg");
let emailErrMsgE1 = document.getElementById("loginPasswordErrMsg");
let loginBtnE1 = document.getElementById("loginBtn");
addUserFormE1.style.fontFamily = "Roboto";
const imageUrl = '/bgimages/bgimageForlogin.avif';

document.body.style.backgroundImage = `url('${imageUrl}')`;
document.body.style.backgroundRepeat = 'no-repeat';
document.body.style.backgroundSize = 'cover';
document.body.style.backgroundAttachment = 'fixed';
addUserFormE1.addEventListener("submit", function(event) {
    event.preventDefault();
});
nameE1.addEventListener("blur", function(event) {
    if (event.target.value === "") {
        nameErrMsgE1.textContent = "Required*";
        nameErrMsgE1.style.color = "red";
    } else {
        nameErrMsgE1.textContent = "";
    }
})
emailE1.addEventListener("blur", function(event) {
    if (event.target.value === "") {
        emailErrMsgE1.textContent = "Required*";
        emailErrMsgE1.style.color = "red";
    } else {
        emailErrMsgE1.textContent = "";
    }
})
loginBtnE1.addEventListener("click", function() {
    if (nameE1.value === "") {
        nameErrMsgE1.textContent = "Please enter your userName*";
        nameErrMsgE1.style.color = "red";
    } else {
        nameErrMsgE1.textContent = "";
    }  
    if (emailE1.value === "") {
        emailErrMsgE1.textContent = "Please enter your password*";
        emailErrMsgE1.style.color = "red";
    } else {        
        emailErrMsgE1.textContent = "";
    }
    if (nameE1.value !== "" && emailE1.value !== "") {
        window.location.href = "/index.html";
    }
});