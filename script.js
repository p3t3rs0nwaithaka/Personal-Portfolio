// Display a message when the website loads
console.log("Peter Waithaka's portfolio is running!");

// Highlight navigation link when clicked
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        console.log("Navigating to: " + link.textContent);
    });
});