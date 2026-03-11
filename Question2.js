/* 
Student Number: 225215605
Author: Tshepang Malinga
Module: DSW02A1
Graded Lab: 3
Date: 11/03/2026

Question 2: Todo List Application
*/
let removedCount = 0;
function applyAlternatingColors() {
    const listItems = document.querySelectorAll("#list li");
    for (let i = 0; i < listItems.length; i++) {
        if (i % 2 === 0) {
            listItems[i].style.backgroundColor = "white";
        }
        else {
            listItems[i].style.backgroundColor = "yellow";
        }
    }
}

const addButton = document.getElementById("add");
const itemInput = document.getElementById("item");
const todoList = document.getElementById("list");
addButton.addEventListener("click", function() {
    const taskText = itemInput.value.trim();
    if (taskText !== "") {
        const li = document.createElement("li");
        li.textContent = taskText;
        todoList.appendChild(li);
        applyAlternatingColors();
        itemInput.value = "";
    }

});

const removeButton = document.getElementById("remove");
const infoDiv = document.getElementById("removed-info");
removeButton.addEventListener("click", function() {
    const list = document.getElementById("list");
    const items = list.getElementsByTagName("li");
    const searchText = itemInput.value.toLowerCase().trim();
    let deletedItemText = "";
    let found = false;
    for (let i = 0; i < items.length; i++) {
        if (items[i].textContent.toLowerCase() === searchText) {
            deletedItemText = items[i].textContent;
            list.removeChild(items[i]);
            removedCount++;
            found = true;
            break;
        }
    }
    if (found) {
        updateRemovalDisplay(deletedItemText);
        applyAlternatingColors();
    }
    itemInput.value = "";
});

function updateRemovalDisplay(ItemText) {
    infoDiv.innerHTML = "";
    const redText = document.createElement("p");
    redText.style.color = "red";
    redText.style.fontWeight = "bold";
    redText.textContent = ItemText;
    const greenText = document.createElement("p");
    greenText.style.color = "green";
    greenText.textContent =`(${removedCount} item(s)removed)`;
    infoDiv.appendChild(redText);
    infoDiv.appendChild(greenText);
}
