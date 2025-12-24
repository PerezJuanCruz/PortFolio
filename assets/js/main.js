const navMenu = document.getElementById("nav-menu"),
  navToggle = document.getElementById("nav-toggle"),
  navClose = document.getElementById("nav-close");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    if (navMenu) {
      navMenu.classList.add("show-menu");
      document.body.classList.add("menu-open");
      navToggle.classList.add("open");
    }
  });
}
if (navClose) {
  navClose.addEventListener("click", () => {
    navMenu.classList.remove("show-menu");
    if (navMenu) {
      navMenu.classList.remove("show-menu");
      document.body.classList.remove("menu-open");
      navToggle.classList.remove("open");
    }
  });
}

const navLink = document.querySelectorAll(".nav__link");

const linkAction = () => {
  if (navMenu) {
    navMenu.classList.remove("show-menu");
  }
  document.body.classList.remove("menu-open");
  if (navToggle) navToggle.classList.remove("open");
};
navLink.forEach((n) => n.addEventListener("click", linkAction));

const typedHome = new Typed("#home-typed", {
  strings: ["Student", "Web Developer", "Freelancer"],
  typeSpeed: 80,
  backSpeed: 40,
  backDelay: 2000,
  loop: true,
  cursorChar: "_",
});

const shadowHeader = () => {
  const header = document.getElementById("header");
  if (!header) return;
  window.scrollY >= 50
    ? header.classList.add("shadow-header")
    : header.classList.remove("shadow-header");
};
window.addEventListener("scroll", shadowHeader);

const contactForm = document.getElementById("contact-form"),
  contactMessage = document.getElementById("contact-message");

const sendEmail = (e) => {
  e.preventDefault();

  emailjs
    .sendForm(
      "service_qpxtmhv",
      "template_ir8vbff",
      "#contact-form",
      "VynzXWi1SQiKQo4wL"
    )
    .then(
      () => {
        contactMessage.textContent = "Message sent successfully ✅";
        // Remove message after five seconds
        setTimeout(() => {
          contactMessage.textContent = "";
        }, 5000);

        contactForm.reset();
      },
      (error) => {
        contactMessage.textContent = "Message not sent, please try again ❌";
      }
    );
};
if (contactForm) contactForm.addEventListener("submit", sendEmail);

const scrollUp = () => {
  const scrollUpEl = document.getElementById("scroll-up");
  if (!scrollUpEl) return;
  // When the scroll is higher than 350 viewport height, add the show-scroll class to the a tag with the scrollup class
  window.scrollY >= 350
    ? scrollUpEl.classList.add("show-scroll")
    : scrollUpEl.classList.remove("show-scroll");
};
window.addEventListener("scroll", scrollUp);

const sections = document.querySelectorAll("section[id]");

const scrollActive = () => {
  const scrollDown = window.scrollY;
  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 58;
    const sectionId = current.getAttribute("id");
    const sectionsClass = document.querySelector(
      ".nav__menu a[href*='" + sectionId + "']"
    );
    if (!sectionsClass) return;
    if (scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight) {
      sectionsClass.classList.add("active-link");
    } else {
      sectionsClass.classList.remove("active-link");
    }
  });
};
window.addEventListener("scroll", scrollActive);

const sr = ScrollReveal({
  origin: "top",
  distance: "60px",
  duration: 2500,
  reset: true,
  delay: 400,
});

sr.reveal(".home__content");
sr.reveal(".home__data", { delay: 300, origin: "bottom" });
sr.reveal(".about__content", { origin: "bottom" });
sr.reveal(".contact__content", { origin: "bottom" });
sr.reveal(".about__image", { delay: 300 });
sr.reveal(".contact__form", { delay: 300 });
sr.reveal(".projects__card", { interval: 200 });
