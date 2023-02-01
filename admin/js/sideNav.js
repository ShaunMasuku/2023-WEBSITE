var cornerButton = document.querySelector(".cornerButton");
var portalSideNav = document.querySelector(".portalSideNav");
var navBarOptions = document.querySelectorAll(".navBarOption");


//FOR SHOWING THE NAVBAR ONCE YOU CLICK THE CORNER BUTTON
cornerButton.addEventListener("click", () => {
    portalSideNav.classList.add("active");
})

// FOR MAKING THE ICONS GROW ON HOVER
navBarOptions.forEach((option) => {
    option.addEventListener("mouseenter", () => {
        option.classList.add("active");

        option.addEventListener("mouseleave", () => {
            option.classList.remove("active");
        })
    })

});

//LOADING THE SIDENAV DYNAMICALLY ON EVERY PAGE
loadSideNav();

function loadSideNav() {
    portalSideNav.innerHTML += `
<ul>
            <div class="navBarXOption">
                <div class="navBarOptionIcon"><i class="fa-solid fa-xmark"></i></div>
            </div>
            <br>
            <br>
            <li>
                <a href="portal.html">
                    <div class="navBarOption">
                        <div class="navBarOptionIcon"><i class="fa-solid fa-house-user"></i></div>
                        <div class="navBarOptionText">Back to portal</div>
                    </div>
                </a>
            </li>
            <li>
                <a href="passwordChange.html">
                    <div class="navBarOption">
                        <div class="navBarOptionIcon"><i class="fa-solid fa-lock"></i></div>
                        <div class="navBarOptionText">View or change password</div>
                    </div>
                </a>
            </li>
            <li>
                <a href="index.html">
                    <div class="navBarOption">
                        <div class="navBarOptionIcon"><i class="fa-solid fa-right-from-bracket"></i></div>
                        <div class="navBarOptionText">Logout</div>
                    </div>
                </a>
            </li>
        </ul>
`;

    var navBarXOption = document.querySelector(".navBarXOption");
    navBarXOption.addEventListener("click", () => {
        portalSideNav.classList.remove("active");
    })

    portalSideNav.addEventListener("mouseleave", () => {
        portalSideNav.classList.remove("active");
    })
}

//DYNAMICALLY LOADING THE WAVES BACKGROUND
var background = document.querySelector(".wavesContainer");

loadBackground();

function loadBackground() {
    background.innerHTML += `
    <!--Content before waves-->
        <div class="inner-wavesContainer"></div>
        <!--Waves-->
        <svg class="waves" viewBox="0 24 150 28" preserveAspectRatio="none" shape-rendering="auto">
            <defs>
                <path id="gentle-wave" d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z" />
            </defs>
            <g class="parallax">
                <use xlink:href="#gentle-wave" x="48" y="0" fill="rgba(255,255,255,0.7)" />
                <use xlink:href="#gentle-wave" x="48" y="3" fill="rgba(255,255,255,0.5)" />
                <use xlink:href="#gentle-wave" x="48" y="5" fill="rgba(255,255,255,0.3)" />
                <use xlink:href="#gentle-wave" x="48" y="7" fill="#fff" />
            </g>
        </svg>
        <!--Waves end-->
        <div class="logoInCorner">
            <img src="assets/LOGO.png" alt="">
        </div>
    `;
}

// THE NOTIFICATION CIRCLES
var messageAlerts = document.querySelectorAll(".messageAlert");

messageAlerts.forEach(messageAlert => {
    if (messageAlert.innerHTML == 0) {
        messageAlert.classList.remove("active");
    } else if (messageAlert.innerHTML > 0) {
        messageAlert.classList.add("active");
    } else {
        messageAlert.classList.add("active");
        messageAlert.innerHTML = "E";
    }
})