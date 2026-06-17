const passwordInput = document.getElementById("password");
const copyBtn = document.getElementById("copyBtn");
const generateBtn = document.getElementById("generateBtn");
const lengthSlider = document.getElementById("length");
const lengthvalue = document.getElementById("lengthvalue");
const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");
const strengthText = document.getElementById("strengthText");
// Update length value
lengthSlider.addEventListener("input", () => {
    lengthvalue.textContent = lengthSlider.value;
});
// Generate password
generateBtn.addEventListener("click", () => {
    const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowerChars = "abcdefghijklmnopqrstuvwxyz";
    const numberChars = "0123456789";
    const symbolChars = "!@#$%^&*()_+-=[]{}|;:,.<>?";
    let allChars = "";
    if (uppercase.checked) allChars += upperChars;
    if (lowercase.checked) allChars += lowerChars;
    if (numbers.checked) allChars += numberChars;
    if (symbols.checked) allChars += symbolChars;
    if (allChars === "") {
        alert("Please select at least one option!");
        return;
    }
    let password = "";
    for (let i = 0; i < lengthSlider.value; i++) {
        const randomIndex = Math.floor(Math.random() * allChars.length);
        password += allChars[randomIndex];
    }
    passwordInput.value = password;
    updateStrength();
});
// Copy password
copyBtn.addEventListener("click", () => {
    if (passwordInput.value === "") {
        alert("Generate a password first!");
        return;
    }
    navigator.clipboard.writeText(passwordInput.value);
    copyBtn.textContent = "Copied!";
    setTimeout(() => {
        copyBtn.textContent = "Copy";
    }, 1500);
});
// Strength checker
function updateStrength() {
    let score = 0;
    if (uppercase.checked) score++;
    if (lowercase.checked) score++;
    if (numbers.checked) score++;
    if (symbols.checked) score++;
    const length = parseInt(lengthSlider.value);
    if (length < 8 || score <= 2) {
        strengthText.textContent = "Weak";
        strengthText.style.color = "red";
    } else if (length <= 12 || score === 3) {
        strengthText.textContent = "Medium";
        strengthText.style.color = "orange";
    } else {
        strengthText.textContent = "Strong";
        strengthText.style.color = "lime";
    }
}