//SHOWING THE NAVBAR
var navbar = document.querySelector(".navbar");

function showNavBar(activePage) {
  //THE ACTUAL HTML CODE TO ADD
  navbar.innerHTML += `
    
    <div class="navbarLogoScroll">
      <h1>LTI TECH GROUP</h1>
    </div>

    <!-- HAMBURGER FOR MOBILE -->
    <div class="hamburger not-active">
      <span class="burgerLine"></span>
      <span class="burgerLine"></span>
      <span class="burgerLine"></span>
    </div>

    <!-- ***** Navbar Menu ***** -->
    <ul>
      <li><a href="index.html">Home</a></li>
      <li><a href="websites.html">Websites</a></li>
      <li><a href="magazine.html">Magazine</a></li>
      <li><a href="contactUs.html">Contact Us</a></li>
    </ul>

    `;

  // JQUERY CODE BELOW

  (function ($) {

    "use strict";

    //HAMBURGER ANIMATION AND MENU DROPDOWN TOGGLE
    var btn = $('.hamburger');
    var navbar = $('.navbar');
    btn.on('click', function () {
      $(this).toggleClass('active not-active');
      navbar.toggleClass('active');
    });


  })(window.jQuery);

  //CHECKING WHICH PAGE IS ACTIVE IN ORDER TO ADD THE RIGHT CLASS TO IT
  adjustForActivePage(activePage);

}

function adjustForActivePage(active) {
  //SELECTING ALL ANCHOR TAGS THAT EXIST ONLY IN THE NAVBAR 
  var allTabs = document.querySelectorAll(".navbar li a");
  //ITERATING THROUGH EACH ANCHOR TAG
  allTabs.forEach(tab => {
    if (tab.innerHTML.includes(`${active}`)) {
      tab.classList.add("active");
    }
  })
}