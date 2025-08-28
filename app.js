const notesContainer = document.querySelector(".notes-container");
const createBtn = document.querySelector(".btn");
const welcomePopup = document.getElementById("welcome-popup");
const confirmPopup = document.getElementById("confirm-popup");
const confirmMessage = document.getElementById("confirm-message");
const confirmActionBtn = document.getElementById("confirm-action");

// Show welcome popup every time the app is loaded
function showWelcomePopup() {
    welcomePopup.style.display = "flex";
}

function closeWelcomePopup() {
    welcomePopup.style.display = "none";
}

function showConfirmPopup(message, actionCallback) {
    confirmMessage.innerText = message;
    confirmPopup.style.display = "flex";
    confirmActionBtn.onclick = actionCallback;
}

function closeConfirmPopup() {
    confirmPopup.style.display = "none";
}

// Show notes from local storage
function showNotes() {
    notesContainer.innerHTML = localStorage.getItem("notes") || '';
}

function updateStorage() {
    localStorage.setItem("notes", notesContainer.innerHTML);
}

createBtn.addEventListener("click", () => {
    let inputBox = document.createElement("p");
    let img = document.createElement("img");
    inputBox.className = "input-box";
    inputBox.setAttribute("contenteditable", "true");
    img.src = "delete-icon.png";
    inputBox.appendChild(img);
    notesContainer.appendChild(inputBox);
    inputBox.addEventListener("keyup", updateStorage);
});

notesContainer.addEventListener("click", function (e) {
    if (e.target.tagName === "IMG") {
        showConfirmPopup("Are you sure you want to delete this note?", () => {
            e.target.parentElement.remove();
            updateStorage();
            closeConfirmPopup();
        });
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        document.execCommand("insertLineBreak");
        event.preventDefault();
    }
});

showWelcomePopup();
showNotes();
