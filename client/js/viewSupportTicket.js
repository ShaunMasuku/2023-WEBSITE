// CODE FOR ADDING MORE ATTACHMENTS AS REQUIRED
var addMoreButton = document.querySelector(".addMoreButton");
var attachmentsSection = document.querySelector(".attachmentsSection");
var i = 1;

addMoreButton.addEventListener("click", () => {
    i++;
    attachmentsSection.innerHTML += `
    <input type="file" id="ticketAttachment${i}">
    `;
});

// REPLY SECTION THAT EXPANDS ON CLICK
var replyOpener = document.querySelector(".replyOpener");
var replyRow = document.querySelector(".replyRow");

replyOpener.addEventListener("click", () => {
    toggleReply();
})

function toggleReply() {
    replyRow.classList.toggle("active");
}

// CHANGING THE COLOR OF THE STATUS BASED ON THE TEXT
var ticketStatus = document.querySelector("#ticketStatus");

if (ticketStatus.innerHTML == "open") {
    ticketStatus.classList.add("open");
} else if (ticketStatus.innerHTML == "closed") {
    ticketStatus.classList.add("closed");
} else {
    ticketStatus.innerHTML == "error";
}

// CHANGING THE COLOR OF THE MESSAGER TAG BASED ON WHO IS SENDING THE MESSAGE
var tags = document.querySelectorAll(".tag");
var message = document.querySelector(".message");
var messageDetails = document.querySelector(".messageDetails");

tags.forEach(tag => {
    if (tag.innerHTML == "user") {
        // ADDS CLASS TO TAG
        tag.classList.add("user");
        // ADDS CLASS TO MESSAGE
        tag.parentElement.parentElement.parentElement.parentElement.classList.add("user");
        // ADDS CLASS TO MESSAGE-DETAILS
        tag.parentElement.parentElement.parentElement.classList.add("user");
        // message.classList.add("user");
        // messageDetails.classList.add("user");
    } else if (tag.innerHTML == "operator") {
        tag.classList.add("operator");
        tag.parentElement.parentElement.parentElement.parentElement.classList.add("operator");
        tag.parentElement.parentElement.parentElement.classList.add("operator");
        // message.classList.add("operator");
        // messageDetails.classList.add("operator");
    } else {
        tag.innerHTML == "error";
    }
});