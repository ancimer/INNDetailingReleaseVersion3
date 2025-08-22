// Smooth scroll za navigacijo
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetID = this.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetID);
    if (targetSection) {
      window.scrollTo({
        top: targetSection.offsetTop - 70, // odšteje višino headerja
        behavior: 'smooth'
      });
    }
  });
});

// Fade-in animacija ob scrollu
function fadeInOnScroll() {
  const elements = document.querySelectorAll('.section-padding, .service-item, .pricing-item, .faq-item');
  const windowBottom = window.innerHeight + window.scrollY;
  elements.forEach(el => {
    if (el.offsetTop < windowBottom - 100) {
      el.style.opacity = 1;
      el.style.transform = 'translateY(0)';
      el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
    }
  });
}
window.addEventListener('scroll', fadeInOnScroll);
window.addEventListener('load', () => {
  // Najprej vse elemente skrijemo za animacijo
  document.querySelectorAll('.section-padding, .service-item, .pricing-item, .faq-item').forEach(el => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(30px)';
  });
  fadeInOnScroll();
});


document.addEventListener("DOMContentLoaded", function () {
    const toggleButton = document.getElementById("menu-toggle");
    const nav = document.getElementById("nav");
    const links = document.querySelectorAll(".nav-links a");

    // Odpiranje / zapiranje menija
    toggleButton.addEventListener("click", function () {
      nav.classList.toggle("open");
    });

    // Zapri meni ob kliku na povezavo
    links.forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
      });
    });
  });

// Funkcija za shranjevanje cookieja
function setCookie(name, value, days) {
  let d = new Date();
  d.setTime(d.getTime() + (days*24*60*60*1000));
  let expires = "expires=" + d.toUTCString();
  document.cookie = name + "=" + value + ";" + expires + ";path=/";
}

// Funkcija za branje cookieja
function getCookie(name) {
  let cname = name + "=";
  let decodedCookie = decodeURIComponent(document.cookie);
  let ca = decodedCookie.split(';');
  for (let i = 0; i < ca.length; i++) {
    let c = ca[i].trim();
    if (c.indexOf(cname) == 0) {
      return c.substring(cname.length, c.length);
    }
  }
  return "";
}

// Cookie banner logika
document.addEventListener("DOMContentLoaded", function() {
  const banner = document.getElementById("cookie-banner");
  const acceptBtn = document.getElementById("accept-cookies");
  const rejectBtn = document.getElementById("reject-cookies");

  if (!getCookie("cookieConsent")) {
    banner.style.display = "block";
  }

  acceptBtn.addEventListener("click", function() {
    setCookie("cookieConsent", "accepted", 365);
    banner.style.display = "none";
  });

  rejectBtn.addEventListener("click", function() {
    setCookie("cookieConsent", "rejected", 365);
    banner.style.display = "none";
  });
});

function initPricingPopup() {
  const popup = document.getElementById("image-popup");
  const img = document.getElementById("cenik-img");
  const popupImg = document.getElementById("popup-img");
  const closeBtn = document.querySelector("#image-popup .close");

  if (!popup || !img || !popupImg || !closeBtn) return;

  // Klik na sliko -> odpri popup
  img.onclick = function() {
    popup.style.display = "block";   // vedno znova omogoči prikaz
    setTimeout(() => popup.classList.add("show"), 10); // dodamo animacijo
    popupImg.src = this.src;
  }

  // Funkcija za zapiranje
  function closePopup() {
    popup.classList.remove("show");
    setTimeout(() => {
      popup.style.display = "none";
    }, 300); // počakamo, da se zaključi animacija
  }

  // Klik na X -> zapri
  closeBtn.onclick = closePopup;

  // Klik izven slike -> zapri
  popup.onclick = function(e) {
    if (e.target === popup) {
      closePopup();
    }
  }
}
document.addEventListener("DOMContentLoaded", initPricingPopup);
