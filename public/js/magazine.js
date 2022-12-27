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


//FOR THE CAROUSEL BACKGROUND FOR EACH MAGAZINE RELEASE

let slideIndex = 0;
showSlides();

function showSlides() {
    let carousels = document.querySelectorAll(".backgroundCarousel");

    carousels.forEach(carousel => {
        let i;
        let slides = carousel.getElementsByClassName("slide");;
        for (i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }
        slideIndex++;
        if (slideIndex > slides.length) {
            slideIndex = 1
        }
        slides[slideIndex - 1].style.display = "block";
        setTimeout(showSlides, 5000); // Change image every 5 seconds
    })
}