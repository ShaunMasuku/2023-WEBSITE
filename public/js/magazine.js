var magazines = document.querySelectorAll('.magazine');

// WAIT FOR A MOUSEOVER FOR EACH MAGAZINE RELEASE
magazines.forEach(magazine => {
    magazine.addEventListener('mouseover', () => {
        //MAKE THE MAGAZINE ACTIVE ON MOUSEOVER
        magazine.classList.add('active');

        // WAIT FOR A MOUSELEAVE FOR THE ACTIVE MAGAZINE
        magazine.addEventListener('mouseleave', () => {
            magazine.classList.remove('active');
        })
    })
})

// FOR THE SHARE MAGAZINE BUTTON
var shareBtns = document.querySelectorAll('.shareBtn');

shareBtns.forEach(shareBtn => {
    shareBtn.addEventListener('click', () => {
        shareBtn.classList.add('active');

        //WILL HIDE THE SHARE BUTTONS IF USER DOESN'T CLICK IN 10 SECONDS
        setTimeout(() => {
            shareBtn.classList.remove('active');
        }, 10000);

    })
})

// HIDDING THE POPUP WHEN THE X IS CLICKED
var theXButton = document.querySelector(".xButton");
var subscriptionContainer = document.querySelector(".subscription.wrapper.active");

theXButton.addEventListener("click", () => {
    subscriptionContainer.classList.remove("active");
});