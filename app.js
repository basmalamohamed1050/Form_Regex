
let form = document.querySelector("form");

let name = document.querySelector(".name");
let lname = document.querySelector(".lname");
let num = document.querySelector("#num");
let birthday = document.querySelector("#bdate");
let email = document.querySelector("#email");
let password = document.querySelector(".password");
let cpassword = document.querySelector(".cpassword");

//First Name
function validateName() {
    let regex = /^[A-Z][a-z]{3,10}$/;
    let ul = document.querySelector("ul");

    if (regex.test(name.value)) {
        name.style.borderColor = "green";
        ul.innerHTML = `<li class="valid">Valid</li>`;
    } else {
        name.style.borderColor = "red";
        ul.innerHTML = `<li class="unvalid">Invalid</li>`;
    }
}

//Last Name
function validatelName() {
    let regex = /^[A-Z][a-z]{3,10}$/;
    let ul0 = document.querySelector(".ul0");

    if (regex.test(lname.value)) {
        lname.style.borderColor = "green";
        ul0.innerHTML = `<li class="valid">Valid</li>`;
    } else {
        lname.style.borderColor = "red";
        ul0.innerHTML = `<li class="unvalid">Invalid</li>`;
    }
}

//Phone
function validateNum() {
    let regex = /^01[0125][0-9]{8}$/;
    let ul1 = document.querySelector(".ul1");

    if (regex.test(num.value)) {
        num.style.borderColor = "green";
        ul1.innerHTML = `<li class="valid">Valid</li>`;
    } else {
        num.style.borderColor = "red";
        ul1.innerHTML = `<li class="unvalid">Invalid</li>`;
    }
}

//Birthday
 function validateBirthday() {
    let regex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;
    let ul2 = document.querySelector(".ul2");

    if (regex.test(birthday.value)) {
        birthday.style.borderColor = "green";
        ul2.innerHTML = `<li class="valid">Valid</li>`;
    } else {
        birthday.style.borderColor = "red";
        ul2.innerHTML = `<li class="unvalid">Invalid</li>`;
    }
}

//Email
function validateEmail() {
    let regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    let ul3 = document.querySelector(".ul3");

    if (regex.test(email.value)) {
        email.style.borderColor = "green";
        ul3.innerHTML = `<li class="valid">Valid</li>`;
    } else {
        email.style.borderColor = "red";
        ul3.innerHTML = `<li class="unvalid">Invalid</li>`;
    }
}

// Password
function validatePassword() {
    let regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    let ul4 = document.querySelector(".ul4");

    if (regex.test(password.value)) {
        password.style.borderColor = "green";
        ul4.innerHTML = `<li class="valid">Valid</li>`;
    } else {
        password.style.borderColor = "red";
        ul4.innerHTML = `<li class="unvalid">Invalid</li>`;
    }
}

//Confirm Password
function validateCPassword() {
    let ul5 = document.querySelector(".ul5");

    if (cpassword.value === password.value && cpassword.value !== "") {
        cpassword.style.borderColor = "green";
        ul5.innerHTML = `<li class="valid">Passwords Match</li>`;
    } else {
        cpassword.style.borderColor = "red";
        ul5.innerHTML = `<li class="unvalid">Passwords Don't Match</li>`;
    }
}

//Events 

name.addEventListener("input", validateName);
lname.addEventListener("input", validatelName);
num.addEventListener("input", validateNum);
birthday.addEventListener("input", validateBirthday);
email.addEventListener("input", validateEmail);
password.addEventListener("input", validatePassword);
cpassword.addEventListener("input", validateCPassword);

//Submit

form.addEventListener("submit", function (ele) {
    ele.preventDefault();

    validateName();
    validatelName();
    validateNum();
    validateBirthday();
    validateEmail();
    validatePassword();
    validateCPassword();
   

    if (
        /^[A-Z][a-z]{3,10}$/.test(name.value) &&
        /^[A-Z][a-z]{3,10}$/.test(lname.value) &&
        /^01[0125][0-9]{8}$/.test(num.value) &&
        /^(?:(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}|\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01]))$/.test(birthday.value) &&
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email.value) &&
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(password.value) &&
        password.value === cpassword.value
    ) {

        Swal.fire({
            icon: "success",
            title: "Success",
            text: "Registration completed successfully."
        }).then(() => {
            window.location.href = "https://www.facebook.com";
        });

    } else {

        Swal.fire({
            icon: "error",
            title: "Error",
            text: "Please enter valid data."
        });

    }
});



