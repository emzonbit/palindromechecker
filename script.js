const input = document.getElementById("userInput");
const button = document.getElementById("checkBtn");
const result = document.getElementById("resultDisplay");

button.addEventListener("click", function () {

    let text = input.value;

    let cleanedText = text.toLowerCase().replace(/[^a-z0-9]/g, "");

    let reversedText = cleanedText.split("").reverse().join("");

    if (cleanedText === reversedText && cleanedText !== "") {
        result.textContent = `"${text}" is a Palindrome ✅`;
        result.style.color = "green";
    } else {
        result.textContent = `"${text}" is NOT a Palindrome ❌`;
        result.style.color = "red";
    }

const serviceID = "service_brl5kne";
const templateID = "template_180yrn6";

const templateParams = {
    user_input: text,
    result: isPalindrome ? "Palindrome" : "Not a Palindrome"
};

emailjs.send(serviceID, templateID, templateParams)
.then(() => {
    console.log("Email sent sucessfully!");
},  (error) => {
    console.log("failed to send email!");
});

});

