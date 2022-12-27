// JQUERY CODE BELOW

(function ($) {

  "use strict";

  // CHANGING NAVBAR ON SCROLL
  $(window).scroll(function () {
    if ($(window).scrollTop() >= 50) {
      $('.navbar').addClass("navOnScroll");
    } else {
      $('.navbar').removeClass("navOnScroll");
    }
  });

})(window.jQuery);