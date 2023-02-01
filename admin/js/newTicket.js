var addMoreButton = document.querySelector(".addMoreButton");
var attachmentsSection = document.querySelector(".attachmentsSection");
var i = 1;

addMoreButton.addEventListener("click", () => {
    i++;
    attachmentsSection.innerHTML += `
    <input type="file" id="ticketAttachment${i}">
    `;
});

// ADDING THE POPUP ONCE THE SUBMIT BUTTON HAS BEEN CLICKED
var submitButton = document.querySelector("#submitButton");
var popup = document.querySelector(".submissionPopup");

submitButton.addEventListener("click", () => {
    popup.classList.add("active");
});