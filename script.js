const hamburger = document.querySelector(".hamburger");
const nav = document.querySelector("header nav");

hamburger.addEventListener("click", () => {
  nav.classList.toggle("show");
});

const links = document.querySelectorAll("header nav a");
const sections = document.querySelectorAll("section");

links.forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
    if (nav.classList.contains("show")) {
      nav.classList.remove("show");
    }
  });
});

window.addEventListener("scroll", () => {
  let scrollY = window.pageYOffset;
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");
    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      links.forEach(link => link.classList.remove("active"));
      const activeLink = document.querySelector(`header nav a[href="#${sectionId}"]`);
      if (activeLink) activeLink.classList.add("active");
    }
  });
});

const searchIcon = document.querySelector(".nav-icons .search");
const cartIcon = document.querySelector(".nav-icons .cart");

if (searchIcon) {
  searchIcon.addEventListener("click", () => {
    alert("Search clicked! You can implement a search box here.");
  });
}

if (cartIcon) {
  cartIcon.addEventListener("click", () => {
    alert("Cart clicked! You can implement a cart page here.");
  });
}
