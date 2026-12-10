const themeButton = document.getElementById("themeButton");
const reminderButton = document.getElementById("reminderButton");
const reminder = document.getElementById("reminder");

// Toggle dark mode
themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
});

// Display a safety reminder
reminderButton.addEventListener("click", function () {
    reminder.textContent = "Think before you click! Never share passwords or personal information with unknown sources.";
});