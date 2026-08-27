const buttons = document.querySelectorAll(".complete-btn");

buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        button.textContent = "✓ Completed";
        button.style.backgroundColor = "green";
    });
});