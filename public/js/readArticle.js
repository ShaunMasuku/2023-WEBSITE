// FOR THE SHARE MAGAZINE BUTTON
var shareBtns = document.querySelectorAll('.shareBtn');

shareBtns.forEach(shareBtn => {
    shareBtn.addEventListener('click', () => {
        shareBtn.classList.add('active');

        //WILL HIDE THE SHARE BUTTONS IF USER DOESN'T CLICK IN 10 SECONDS
        setTimeout(() => {
            shareBtn.classList.remove('active');
        }, 5000);

    })
})