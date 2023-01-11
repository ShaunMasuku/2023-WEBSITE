var addPageButton = document.querySelector(".addPage");
var buttonsContainer = document.querySelector(".magazinePages");
var pageNumber = 1;

addPageButton.addEventListener("click", () => {
    buttonsContainer.innerHTML += `
    <!-- PAGE ${pageNumber} -->
        <div class="labelAndInput">
            <label>Page ${pageNumber}</label>
            <input type="file" />
        </div>  
    `;
    pageNumber++;
});