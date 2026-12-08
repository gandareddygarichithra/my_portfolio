
console.log("Welcome to my portfolio!");


const navigationLinks = document.querySelectorAll("nav a");

navigationLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("You clicked: " + link.textContent);
    });
});

window.addEventListener("load", function() {
    console.log("Portfolio website loaded successfully!");
});