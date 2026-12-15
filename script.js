// Wait until the HTML document is fully loaded before running code
document.addEventListener("DOMContentLoaded", () => {
    console.log("script.js is connected and ready!");

    // Example: Select an element and add a click event
    const button = document.querySelector("#myButton");
    if (button) {
        button.addEventListener("click", () => {
            alert("Button clicked!");
        });
    }
});
