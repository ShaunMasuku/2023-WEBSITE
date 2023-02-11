var moreButton = document.querySelector(".readMoreButton");
var paragraphContainer = document.querySelector(".paragraphContainer");
var closeContainerButton = document.querySelector(".closeContainerButton");

// MAKIN THE ABOUT CONTAINER BIGGER
moreButton.addEventListener("click", () => {
    paragraphContainer.classList.add("active");
    moreButton.classList.add("hide");
    closeContainerButton.classList.add("active");
});

// MAKING THE ABOUT CONTAINER SMALLER
closeContainerButton.addEventListener("click", () => {
    paragraphContainer.classList.remove("active");
    moreButton.classList.remove("hide");
    closeContainerButton.classList.remove("active");
});