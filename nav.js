// Shared navigation + footer injector
(function(){
  var page = window.location.pathname.split('/').pop() || 'index.html';
  function isActive(href){ return page===href?'class="active"':''; }

  var navHTML = `
<nav>
  <a href="index.html" class="nav-logo"><img src="img_logo.png" alt="Te Gek Wonen"></a>
  <ul class="nav-links">
    <li><a href="index.html" ${isActive('index.html')}>Home</a></li>
    <li><a href="diensten.html" ${isActive('diensten.html')}>Diensten</a></li>
    <li><a href="over-ons.html" ${isActive('over-ons.html')}>Over ons</a></li>
    <li><a href="pakketpunt.html" ${isActive('pakketpunt.html')}>Pakketpunt</a></li>
    <li><a href="contact.html" ${isActive('contact.html')}>Contact</a></li>
  </ul>
  <a href="contact.html" class="nav-cta">Maak afspraak</a>
  <button class="hamburger" onclick="toggleMobileMenu()" aria-label="Menu">
    <span></span><span></span><span></span>
  </button>
</nav>
<div class="mobile-menu" id="mobileMenu">
  <a href="index.html">Home</a>
  <a href="diensten.html">Diensten</a>
  <a href="over-ons.html">Over ons</a>
  <a href="pakketpunt.html">Pakketpunt</a>
  <a href="contact.html">Contact</a>
</div>`;

  var footerHTML = `
<footer>
  <div class="footer-grid">
    <div>
      <div class="footer-logo"><img src="img_logo.png" alt="Te Gek Wonen"></div>
      <p class="footer-desc">Jouw woonspecialist in Arnhem-Noord. Gordijnen, vloeren, meubels en persoonlijk advies — altijd met een glimlach en een bakje koffie.</p>
    </div>
    <div class="footer-col">
      <h4>Pagina's</h4>
      <ul>
        <li><a href="index.html">Home</a></li>
        <li><a href="diensten.html">Diensten</a></li>
        <li><a href="over-ons.html">Over ons</a></li>
        <li><a href="pakketpunt.html">Pakketpunt</a></li>
        <li><a href="contact.html">Contact</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Diensten</h4>
      <ul>
        <li><a href="diensten.html#gordijnen">Gordijnen op maat</a></li>
        <li><a href="diensten.html#vloeren">Vloeren leggen</a></li>
        <li><a href="diensten.html#meubels">Meubels & vloerkleden</a></li>
        <li><a href="pakketpunt.html">DHL & DPD punt</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Contact</h4>
      <ul>
        <li><a href="tel:0263824772">026 – 382 47 72</a></li>
        <li><a href="mailto:info@tegekwonen.nl">info@tegekwonen.nl</a></li>
        <li><a href="contact.html">Beethovenlaan 64–66<br>6815 BM Arnhem</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <p>© 2025 Te Gek Wonen · Woonwinkel Arnhem-Noord · KvK: [invullen]</p>
    <div class="footer-badges">
      <span class="footer-badge">DHL Pakketpunt</span>
      <span class="footer-badge">DPD Pakketpunt</span>
    </div>
  </div>
</footer>`;

  document.getElementById('nav-placeholder').innerHTML = navHTML;
  document.getElementById('footer-placeholder').innerHTML = footerHTML;

  window.toggleMobileMenu = function(){
    document.getElementById('mobileMenu').classList.toggle('open');
  };
  document.addEventListener('click', function(e){
    var m = document.getElementById('mobileMenu');
    if(m && !e.target.closest('nav') && !e.target.closest('.mobile-menu')){
      m.classList.remove('open');
    }
  });
})();
