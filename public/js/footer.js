var footer = document.getElementById("footer");

//SHOWING THE FOOTER
showFooter();

//THIS FUNCTION WILL SHOW THE FOOTER THROUGHOUT THE WHOLE SITE
function showFooter() {
  footer.innerHTML += `

    <div class="container">
      <div class="row">
        <div class="col-sm-12 col-md-7">
          <h6>About</h6>
          <p class="text-justify"><span class="footerBrand">LTI Tech Group</span> is a young and vibrant tech Innovation
            company founded in 2020, after
            identifying the need for
            advanced, high-quality IT solutions. We aim to be the face of technology in South Africa, whether it would
            be
            through providing or inventing IT systems, digital solutions, distributing physical devices, or inventing
            them
            from scratch. LTI Tech Group is very well positioned to provide practical and flexible IT solutions to
            enable
            companies, individual users or larger corporate companies, to operate more efficiently. We provide
            cost-effective
            quality solutions to customers throughout South Africa. From websites, software, apps, to newly
            invented solutions, we do it all.</p>
        </div>

        <div class="col-xs-6 col-md-3">
          <h6>Quick Links</h6>
          <ul class="footer-links">
            <li><a href="#">Client Portal</a></li>
            <li><a href="websites.html">Website Development Services</a></li>
            <li><a href="hosting.html">Hosting Services</a></li>
            <li><a href="businessRegistration.html">Business Registration Services</a></li>
            <li><a href="contactUs.html">Contact Us</a></li>
            <li><a href="magazine.html">Young & Capable Magazine</a></li>
            <li><a href="privacy.html">Privacy Policy</a></li>
            <li><a href="disclaimer.html">Disclaimer/T&Cs</a></li>
          </ul>
        </div>

        <div class="col-xs-6 col-md-2">
          <h6>Quick Links</h6>
          <ul class="footer-links">
            <li><a href="index.html">Homepage</a></li>
            <li><a href="aboutUs.html">About Us</a></li>
            <li><a href="gallery.html">Gallery</a></li>
            <li><a href="news.html">News and Events</a></li>
            <li><a href="disclaimer.html">Disclaimer</a></li>
            <li><a href="blogs.html">Tech Blogs</a></li>
            <li><a href="refund.html">Refund Policy</a></li>
          </ul>
        </div>
      </div>
      <hr>
    </div>
    <div class="container">
      <div class="row">
        <div class="col-md-8 col-sm-6 col-xs-12">
          <p class="copyright-text">Copyright &copy; 2023 All Rights Reserved by
            <a href="disclaimer.html">LTI Tech Group (Pty) Ltd</a>.
          </p>
        </div>

        <div class="col-md-4 col-sm-6 col-xs-12">
          <ul class="social-icons">
            <li><a href="https://m.facebook.com/go2ltitech/?ref=page_internal&mt_nav=0"><i class="fa fa-facebook"></i></a></li>
            <li><a href="https://twitter.com/LtiGroup?t=ppDeehvJEvJVEEPrIwYMmw&s=03"><i class="fa fa-twitter"></i></a></li>
            <li><a href="https://instagram.com/lti_tech_group?utm_medium=copy_link"><i class="fa fa-instagram"></i></a></li>
          </ul>
        </div>
      </div>
    </div>

    `;
}