//CODE IS FOR AUTO CALCULATING WHEN A USERS CHOOSES PACKAGES
// WEBDEV OPTION
$("document").ready(function () {
    $('#webDevPackage').change(function () {
        var webDevPackageOption = $(this).val();
        var businessRegPackageOption = $('#businessRegPackage').val();
        var hostingPackageOption = $('#hostingPackage').val();
        var domainPackageOption = $('#domainPackage').val();

        var tot = parseInt(webDevPackageOption) + parseInt(businessRegPackageOption) + parseInt(hostingPackageOption) + parseInt(domainPackageOption);
        $('.totalValue').html(tot);
    });
});

// BUSINESS REGISTRATION OPTION
$("document").ready(function () {
    $('#businessRegPackage').change(function () {
        var webDevPackageOption = $('#webDevPackage').val();
        var businessRegPackageOption = $(this).val();
        var hostingPackageOption = $('#hostingPackage').val();
        var domainPackageOption = $('#domainPackage').val();

        var tot = parseInt(webDevPackageOption) + parseInt(businessRegPackageOption) + parseInt(hostingPackageOption) + parseInt(domainPackageOption);
        $('.totalValue').html(tot);
    });
});

// HOSTING OPTION
$("document").ready(function () {
    $('#hostingPackage').change(function () {
        var webDevPackageOption = $('#webDevPackage').val();
        var businessRegPackageOption = $('#businessRegPackage').val();
        var hostingPackageOption = $(this).val();
        var domainPackageOption = $('#domainPackage').val();

        var tot = parseInt(webDevPackageOption) + parseInt(businessRegPackageOption) + parseInt(hostingPackageOption) + parseInt(domainPackageOption);
        $('.totalValue').html(tot);
    });
});

// WEBDEV OPTION
$("document").ready(function () {
    $('#domainPackage').change(function () {
        var webDevPackageOption = $('#webDevPackage').val();
        var businessRegPackageOption = $('#businessRegPackage').val();
        var hostingPackageOption = $('#hostingPackage').val();
        var domainPackageOption = $(this).val();

        var tot = parseInt(webDevPackageOption) + parseInt(businessRegPackageOption) + parseInt(hostingPackageOption) + parseInt(domainPackageOption);
        $('.totalValue').html(tot);
    });
});

// 
// 
// 
// 

//THE FIRST FORM (THE  BASIC FORM)
var firstNextButton = document.querySelector(".nextButton.first");

firstNextButton.addEventListener("click", () => {
    document.querySelector("#basicInfoForm").classList.toggle("inactive");
    document.querySelector("#purchaseForm").classList.toggle("inactive");
});

//THE CODE BELOW IS FOR THE MENUS THAT POPUP WHEN THE FIRST 'NEXT' BUTTON IS CLICKED
var nextButton = document.querySelector(".nextButton.second");
var submitButton = document.querySelector(".submitButton");
var cornerTotal = document.querySelector(".totalDisplay");
var firstFormButtons = document.querySelector("#basicInfoForm");
var secondFormButtons = document.querySelector("#purchaseForm");

let i = 1;

// WHEN THE NEXT BUTTON IS CLICKED
nextButton.addEventListener("click", () => {
    //STOP AT NUMBER 3 EVEN WITH MULTIPLE CLICKS
    if (i == 2) {
        nextButton.classList.add("inactive");
        submitButton.classList.add("active");
        cornerTotal.classList.add("inactive");
        i++;
        // SELECT THE CURRENT SECTION
        var currentSection = document.querySelector(`#menu${i}`);
        // REMOVE THE ACTIVE CLASS FROM ALL SECTIONS FIRST
        var allSections = document.querySelectorAll(".menuGroup");
        allSections.forEach(section => {
            section.classList.remove("active");
        })
        //THE ADD THE ACTIVE CLASS TO THE CURRENT SECTION
        currentSection.classList.add("active");
    } else if (i == 3) {
        i = 3;
    } else {
        nextButton.classList.remove("inactive");
        submitButton.classList.remove("active");
        i++;
        // SELECT THE CURRENT SECTION
        var currentSection = document.querySelector(`#menu${i}`);
        // REMOVE THE ACTIVE CLASS FROM ALL SECTIONS FIRST
        var allSections = document.querySelectorAll(".menuGroup");
        allSections.forEach(section => {
            section.classList.remove("active");
        })
        //THE ADD THE ACTIVE CLASS TO THE CURRENT SECTION
        currentSection.classList.add("active");
    }
});

//THE CODE BELOW IS FOR THE FORMS THAT POPUP WHEN THE 'PREVIOUS' BUTTON IS CLICKED
var previousButton = document.querySelector(".previousButton");

// WHEN THE PREVIOUS BUTTON IS CLICKED
previousButton.addEventListener("click", () => {
    //STOP AT NUMBER 1 EVEN WITH MULTIPLE CLICKS
    if (i == 1) {
        previousButton.classList.toggle("disable");
        i = 1;
    } else {
        nextButton.classList.remove("inactive");
        submitButton.classList.remove("active");
        cornerTotal.classList.remove("inactive");

        i--;
        // SELECT THE CURRENT SECTION
        var currentSection = document.querySelector(`#menu${i}`);
        // REMOVE THE ACTIVE CLASS FROM ALL SECTIONS FIRST
        var allSections = document.querySelectorAll(".menuGroup");
        allSections.forEach(section => {
            section.classList.remove("active");
        })
        //THE ADD THE ACTIVE CLASS TO THE CURRENT SECTION
        currentSection.classList.add("active");
    }
});

// CODE FOR CHANGING AND SWITCHING BETWEEN THE MULTIPLE PAYMENT TAB OPTIONS
// CODE FOR CHANGING AND SWITCHING BETWEEN THE MULTIPLE PAYMENT TAB OPTIONS
let tabs = document.querySelectorAll(".tabs h3");
let tabContents = document.querySelectorAll(".tab-content .tabChild");
tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
        tabContents.forEach((content) => {
            content.classList.remove("active");
        });
        tabs.forEach((tab) => {
            tab.classList.remove("active");
        });
        tabs[index].classList.add("active");
        tabContents[index].classList.add("active");
    });
});

// When the user clicks on div, open the THANK YOU popup
var donateButton = document.querySelector(".submitButton");
var popup = document.querySelector('.thankYouSection');
donateButton.addEventListener("click", () => {
    popup.classList.add("show");
    if (popup.classList.contains("show") == true) {
        popup.addEventListener("click", () => {
            popup.classList.remove("show");
        })
    }
})