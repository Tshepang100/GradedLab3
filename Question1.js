/* 
Student Number: 225215605
Author: Tshepang Malinga
Module: DSW02A1
Graded Lab: 3
Date: 11/03/2026

Question 1: String filtering and manipulation
*/

document.getElementById("Execute").addEventListener("click", function() {
    
    const textInput = document.getElementById("sentence").value;
    const wordContainer = document.getElementById("words");
    const countBox = document.getElementById("sent-count");
    const allItems = textInput.split(" ");
    const validWords = allItems.filter(word => /^[a-zA-Z0-9]+$/.test(word));
    countBox.value = validWords.length;
    wordContainer.innerHTML = "";
    validWords.forEach(word => {
        const span = document.createElement("span");
        span.style.textDecoration = "underline";
        span.textContent = word + " ";
        wordContainer.appendChild(span);
    });
});