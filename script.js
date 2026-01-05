const passwordInput = document.querySelector(".password-box input");
const lengthInput = document.querySelector('input[type="number"]');
const strengthText = document.querySelector(".strength")

const uppercaseCheckbox = document.getElementById('uppercase');
const lowerCheckbox = document.getElementById('lowercase');
const numberCheckbox = document.getElementById('numbers');
const symbolsCheckbox = document.getElementById('symbols');
const copyBtn = document.getElementById("copyBtn");

const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS   = "0123456789";
const SYMBOLS   = "!@#$%^&*()_+[]{}<>?";


function getCharacterPool(){
    let pool = "";

    if (uppercaseCheckbox.checked) pool += UPPERCASE;
    if (lowerCheckbox.checked) pool += LOWERCASE;
    if (numberCheckbox.checked) pool += NUMBERS;
    if (symbolsCheckbox.checked) pool += SYMBOLS;

    return pool;
}

function generatePassword(){
    const length = lengthInput.value;
    const pool = getCharacterPool();

    if (pool === ""){
        passwordInput.value = "Select options"
        return;
    }

    let password = "";

    for (let i = 0; i< length; i++){
        const randomIndex = Math.floor(Math.random() * pool.length)
        password += pool[randomIndex]
    }

    passwordInput.value = password;
    updateStrength(password);
}


generatePassword();


// pour button copy

copyBtn.addEventListener("click", () => {
    if (passwordInput.value === "") return;

    navigator.clipboard.writeText(passwordInput.value);

    copyBtn.textContent = "Copied!"
    copyBtn.style.backgroundColor = "#238b83"

    setTimeout(()=>{
        copyBtn.textContent = "Copy";
        copyBtn.style.backgroundColor = "";
    }, 1500);
});


function updateStrength(password){
    let score = 0;

    if (password.length >=8) score++;
    if (password.length >=12) score++;

    if (uppercaseCheckbox.checked) score++;
    if (lowerCheckbox.checked) score++;
    if (numberCheckbox.checked) score++;
    if (symbolsCheckbox.checked) score++;

    if (score <=3){
        strengthText.textContent = "Weak";
        strengthText.className ="strength weak"
    }else if(score <= 5){
        strengthText.textContent = "Medium";
        strengthText.className ="strength medium"
    }else{
        strengthText.textContent = "Strong";
        strengthText.className ="strength strong"
    }
}

// pour confirmer toutes les opitions sont selectionnees
function ensureAtLeastOneChecked(changedCheckbox){
    const checkboxes = [
        uppercaseCheckbox,
        lowerCheckbox,
        numberCheckbox,
        symbolsCheckbox
    ];

    const checkedCount = checkboxes.filter(cb => cb.checked).length;

    if (checkedCount === 0){
        changedCheckbox.checked = true
        alert("You must select at least one option")
    }
}

uppercaseCheckbox.addEventListener("change", () => {
  ensureAtLeastOneChecked(uppercaseCheckbox);
  generatePassword();
});

lowerCheckbox.addEventListener("change", () => {
  ensureAtLeastOneChecked(lowerCheckbox);
  generatePassword();
});

numberCheckbox.addEventListener("change", () => {
  ensureAtLeastOneChecked(numberCheckbox);
  generatePassword();
});

symbolsCheckbox.addEventListener("change", () => {
  ensureAtLeastOneChecked(symbolsCheckbox);
  generatePassword();
});
