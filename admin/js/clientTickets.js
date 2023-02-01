// THE FILTER ROW
// THE FILTER ROW
var filterButton = document.querySelector(".filterButton");
var changingText = document.querySelector(".filterButton .changingText");
var filterOptions = document.querySelector(".filterOptions");
var options = document.querySelectorAll(".filterOptions .option");

filterButton.addEventListener("click", () => {
    // SHOWING THE OPTIONS AND HIDING THE OPTIONS
    if (filterOptions.classList.contains("active")) {
        filterOptions.classList.remove("active");
    } else {
        filterOptions.classList.add("active");
    }

    // CHANGING THE BUTTON TO THE SELECTED OPTION
    options.forEach(option => {
        option.addEventListener("click", () => {
            changingText.innerHTML = option.innerHTML;
            filterOptions.classList.remove("active");
        })
    })

})

// THE SORTING ROW
// THE SORTING ROW
var sortingCategories = document.querySelectorAll(".sortingCategory");

// THIS IS FOR ENABLING THE SORTING CATAGORY OF INTREST
sortingCategories.forEach(sortingCategory => {
    sortingCategory.addEventListener("click", () => {

        if (sortingCategory.classList.contains("active")) {
            sortingCategory.classList.remove("active")
            sortingCategory.classList.add("active2");
        } else if (sortingCategory.classList.contains("active2")) {
            sortingCategory.classList.remove("active");
            sortingCategory.classList.remove("active2");
        } else {
            // FIRST MAKE THEM ALL NOT ACTIVE
            sortingCategories.forEach(sortingCategory => {
                sortingCategory.classList.remove("active");
                sortingCategory.classList.remove("active2");
            });

            // THE MAKE THE ONE CLICKED ACATIVE
            sortingCategory.classList.add("active");
        }

    });
})

// LOAD THE DYNAMIC ICONS USING JAVASCRIPT TO AVOID REPEATED CODE
var dynamicIcons = document.querySelectorAll(".dynamicIcon");
loadDynamicIcon();

function loadDynamicIcon() {
    dynamicIcons.forEach(dynamicIcon => {
        dynamicIcon.innerHTML = `
            <i class="fa-solid fa-sort first"></i>
            <i class="fa-solid fa-sort-up second"></i>
            <i class="fa-solid fa-sort-down third"></i>  
        `;
    })
}

// CHANGING THE COLOR OF THE STATUS ACCORDING TO THE TEXT
// CHANGING THE COLOR OF THE STATUS ACCORDING TO THE TEXT
var ticketStatuses = document.querySelectorAll("#status");

ticketStatuses.forEach(status => {
    if (status.innerHTML == "Open") {
        status.classList.add("open");
    } else if (status.innerHTML == "Closed") {
        status.classList.add("closed");
    } else {
        status.innerHTML = `ERROR`;
    }
});

// CHANGING STATUS ON DOUBLE MOUSE CLICK
ticketStatuses.forEach(status => {
    status.addEventListener("contextmenu", () => {
        if (status.innerHTML == "Open") {
            status.innerHTML = "Closed";
        } else if (status.innerHTML == "Closed") {
            status.innerHTML = "Open";
        }
        status.classList.toggle("open");
        status.classList.toggle("closed");
    })
});