const btnEl = document.querySelector(".btn");
const inputEl = document.getElementById("password-input");
const copyIconEl = document.querySelector(".fa-copy");
const alertContainerEl = document.querySelector(".alert-container");


const createPassword = () => {
  const chars = "0123456789abcdefghijklmn0pqrstuvwxyz!@#$%^&*()_+?:{}[]ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  const passwordLength = 12;
  let password = "";
   for (let i = 0; i < passwordLength; i++) {
    const randomNum = Math.floor(Math.random() * chars.length);
    password += chars.substring(randomNum, randomNum + 1);
  }
    inputEl.value = password;
    alertContainerEl.innerText = `${password} Copied!`
}
   
const copyPassword = () => {
  inputEl.select();
  inputEl.setSelectionRange(0, 9999); // for mobile devices
  navigator.clipboard.writeText(inputEl.value);
}

btnEl.addEventListener("click", () => {
  createPassword();
});

copyIconEl.addEventListener("click", () => {
  copyPassword();
  if(inputEl.value) {
    alertContainerEl.classList.remove("active");
      setTimeout(() => {
        alertContainerEl.classList.add("active");
      }, 2000);
  }
});