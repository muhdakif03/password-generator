const btn = document.getElementById("btn");
const input = document.getElementById("input");
const alertContainer = document.getElementById("alert-container");
const copyIcon = document.getElementById("copyIcon");

btn.addEventListener("click", () => {
    createPassword();
});

copyIcon.addEventListener("click", () => {
    copyPassword()
    if(input.value) {
       alertContainer.classList.add("active");
       setTimeout(() => {
        alertContainer.classList.remove("active");
       }, 2000);
    }
});

const createPassword = () => {
    const chars = "0123456789abcdefghijklmnopqrstuvwxyz!@#$%^&*()_+?:{}[]ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    const passwordLength = 14;
    let password = "";

    for (let index = 0; index < passwordLength; index++) {
        const randomChars = Math.floor(Math.random() * chars.length);
        password += chars.substring(randomChars, randomChars + 1);   
    }

    input.value = password;
    alertContainer.innerText = password + " copied!";
};

const copyPassword = () => {
    navigator.clipboard.writeText(input.value);
}