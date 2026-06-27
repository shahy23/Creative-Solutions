document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("mobile-menu");
  const navList = document.getElementById("nav-list");

  if (menuToggle && navList) {
    menuToggle.addEventListener("click", () => {
      navList.classList.toggle("active");
    });
  }

  const swiperEl = document.querySelector(".mySwiper");
  if (swiperEl) {
    var swiper = new Swiper(".mySwiper", {
      slidesPerView: 1,
      centeredSlides: false,
      watchSlidesProgress: true,
      spaceBetween: 0,
      loop: true,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      breakpoints: {
        768: { 
          slidesPerView: 2,
          spaceBetween: 20
        },
        1024: { 
          slidesPerView: 3,
          spaceBetween: 30
        },
      },
    });
  }
});

const filterBtns = document.querySelectorAll(".filter-btn");
const pCards = document.querySelectorAll(".pcard");

if (filterBtns.length > 0) {
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      pCards.forEach((card) => {
        if (filter === "all" || card.dataset.cat === filter) {
          card.style.display = "block";
          card.style.animation = "fadeIn 0.4s ease";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
}

function toggleFAQ(btn) {
  const item = btn.closest(".faq-item");
  const isOpen = item.classList.contains("open");
  document
    .querySelectorAll(".faq-item")
    .forEach((i) => i.classList.remove("open"));
  if (!isOpen) item.classList.add("open");
}

function sendMessage() {
  const name = document.getElementById("contactName")?.value.trim();
  const email = document.getElementById("contactEmail")?.value.trim();
  const message = document.getElementById("contactMessage")?.value.trim();
  const status = document.getElementById("formStatus");

  if (!name || !email || !message) {
    status.textContent = "Please fill in all fields.";
    status.className = "form-status error";
    return;
  }

  status.textContent = "✓ Message sent successfully!";
  status.className = "form-status success";
}

function switchTab(tab) {
  document
    .getElementById("loginForm")
    ?.classList.toggle("hidden", tab !== "login");
  document
    .getElementById("signupForm")
    ?.classList.toggle("hidden", tab !== "signup");
  document
    .getElementById("loginTab")
    ?.classList.toggle("active", tab === "login");
  document
    .getElementById("signupTab")
    ?.classList.toggle("active", tab === "signup");
}

function togglePass(inputId, btn) {
  const input = document.getElementById(inputId);
  const isText = input.type === "text";
  input.type = isText ? "password" : "text";
  btn.querySelector("i").className = isText
    ? "fa-solid fa-eye"
    : "fa-solid fa-eye-slash";
}