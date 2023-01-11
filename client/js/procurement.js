var editOptions = document.querySelectorAll(".postedProcurementOption.edit");
var editProcurementSection = document.querySelector(".editProcurementSection");
var newProcurementSection = document.querySelector(".newProcurementSection");

editOptions.forEach(editOption => {
    editOption.addEventListener("click", () => {
        newProcurementSection.classList.toggle("inactive");
        editProcurementSection.classList.toggle("active");
    })
})