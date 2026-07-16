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