  // PRELOADER 
  window.addEventListener("load", () => {
    // Hide preloader
    const preloader = document.getElementById("preloader");
    preloader.classList.add("fade-out");

    // Show hero animation after slight delay
    setTimeout(() => {
      preloader.style.display = "none";
      document.querySelector(".hero-content").classList.add("visible");
    }, 600);
  });
  
  // Navbar & contact card begining
dropdowns.forEach(dropdown => {
    const toggle = dropdown.querySelector('.dropdown-toggle');

    toggle.addEventListener('click', (e) => {
      if (window.innerWidth <= 991) { // only on mobile
        e.preventDefault();
        const menu = dropdown.querySelector('.dropdown-menu');
        menu.classList.toggle('show');
        dropdown.classList.toggle('show');
      }
    });
  });

// Mobile submenu toggle
document.querySelectorAll('.mobile-dropdown-toggle').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    const submenu = btn.nextElementSibling; // assumes <ul> comes after button
    if (submenu) submenu.classList.toggle('show');

    // toggle + / - icon
    btn.textContent = submenu.classList.contains('show') ? '-' : '+';
  });
});
// Navbar & contact card ends

// =================== HERO JS START ===================
const trackBtn = document.getElementById('trackBtn');
const trackingInput = document.getElementById('trackingInput');

if(trackBtn && trackingInput) {
  trackBtn.addEventListener('click', () => {
    const id = trackingInput.value.trim();
    if(!id) {
      alert('Please enter a Tracking ID.');
      return;
    }
    // Scroll to tracking section or handle tracking logic
    const trackingSection = document.querySelector('#track-order');
    if(trackingSection) {
      trackingSection.scrollIntoView({ behavior: 'smooth' });
      trackingInput.value = '';
    }
  });
}
// =================== HERO JS END ===================

// ===== WHO WE ARE ====
document.addEventListener('DOMContentLoaded', () => {
  const whoImg = document.querySelector('.who-img');
  const whoText = document.querySelector('.who-text');

  const observerOptions = { root: null, rootMargin: '0px', threshold: 0.2 };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting) {
        whoImg.classList.add('slide-in-left');
        whoText.classList.add('slide-in-right');
      }
    });
  }, observerOptions);

  if (whoImg) observer.observe(whoImg);
  if (whoText) observer.observe(whoText);
});

// ===== WHO WE ARE END ===

// ==== NEWSLETTER ==

document.getElementById('newsletterForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const emailInput = document.getElementById('emailInput');
  const popup = document.getElementById('thankYouPopup');

  if (emailInput.value.trim() !== "") {
    popup.style.display = 'block';
    setTimeout(() => {
      popup.style.display = 'none';
    }, 3000);
    emailInput.value = ""; // Clear the field
  }
});

//==== NEWSLETTER END ===

//======= TRACK SHIPMENT

