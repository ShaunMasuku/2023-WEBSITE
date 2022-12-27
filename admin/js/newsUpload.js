var editOptions = document.querySelectorAll(".postedNewsletterOption.edit");
var editNewsletterSection = document.querySelector(".editNewsletterSection");
var newNewsletterSection = document.querySelector(".newNewsletterSection");

editOptions.forEach(editOption => {
    editOption.addEventListener("click", () => {
        newNewsletterSection.classList.toggle("inactive");
        editNewsletterSection.classList.toggle("active");
    })
})