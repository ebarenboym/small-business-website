const headlineInput = document.querySelector("#headline-input");
const updateButton = document.querySelector("#update-button");
const ctaHeading = document.querySelector("#cta-heading");

updateButton.addEventListener("click", function() {
    const newHeadline = headlineInput.value;

    if (newHeadline.trim() !== "") {
        ctaHeading.textContent = newHeadline;
        headlineInput.value = "";
    } else {
        ctaHeading.textContent = "Please enter a headline first!";
    }
});