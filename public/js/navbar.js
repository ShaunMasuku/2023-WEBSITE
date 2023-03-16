//SHOWING THE NAVBAR
var navbar = document.querySelector(".navbar");

function showNavBar(activePage) {
  //THE ACTUAL HTML CODE TO ADD
  navbar.innerHTML += `
    
    <div class="navbarLogoScroll">
      <h1>MEETING YOUR NEEDS</h1>
    </div>

    <!-- HAMBURGER FOR MOBILE -->
    <div class="hamburger not-active">
      <span class="burgerLine"></span>
      <span class="burgerLine"></span>
      <span class="burgerLine"></span>
    </div>

    <!-- ***** Navbar Menu ***** -->
    <ul class="mainUL">
      <li><a href="index.html">Home</a></li>
      <li class="servicesNavOption"><a>Services</a></li>

    <!-- ***** Services sub menu that pops up ***** -->
    <ul class="navSubMenu servicesMenu">
      <li><a href="websites.html">Website Development</a></li>
      <li><a href="hosting.html">Hosting</a></li>
      <li><a href="businessRegistration.html">Business Registration</a></li>
    </ul>

      <li class="magazineNavOption"><a>Magazine</a></li>

      <!-- ***** Magazine sub menu that pops up***** -->
    <ul class="navSubMenu magazineMenu">
      <li><a href="aboutMagazine.html">About Young And Capable Magazine</a></li>
      <li><a href="magazine.html">Magzine Releases</a></li>
    </ul>

      <li><a href="contactUs.html">Contact Us</a></li>
      <li class="clientPortal"><a href="../client/index.html" target="_blank">Client Portal</a></li>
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

  // SHOWING THE SUB MENUS ON CLICK
  showSubMenu("servicesNavOption", "servicesMenu");
  showSubMenu("magazineNavOption", "magazineMenu");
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

// SHOWING THE SUB MENUS ON CLICK
function showSubMenu(menu, submenu) {
  var parent = document.querySelector(`.${menu}`);
  var popup = document.querySelector(`.${submenu}`);
  var popups = document.querySelectorAll(".navSubMenu");

  parent.addEventListener("click", () => {
    popups.forEach(pop => {
      pop.classList.remove("active");
    });
    popup.classList.add("active");
  });

}