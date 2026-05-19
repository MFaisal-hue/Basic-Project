alert("JS connected!");

const shopButtons = document.querySelectorAll(".shop-btn");
shopButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    alert("Thanks for shopping! Redirecting to products...");
    window.scrollTo({
      top: document.querySelector(".card-container").offsetTop,
      behavior: "smooth",
    });
  });
});

const emailForm = document.querySelector(".email-form");
if (emailForm) {
  emailForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    if (email) {
      alert(`Thanks! ${email} has been subscribed.`);
      e.target.reset();
    } else {
      alert("Please enter a valid email.");
    }
  });
}

const cards = document.querySelectorAll(".card");
let cartCount = 0;
cards.forEach((card) => {
  card.style.cursor = "pointer";
  card.addEventListener("click", () => {
    const itemName = card.querySelector("h4").innerText;
    cartCount++;
    alert(`${itemName} added to cart! Total items: ${cartCount}`);
  });
});

const navLinks = document.querySelectorAll("nav a");
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const target = link.innerText.toLowerCase();
    if (target.includes("our story")) {
      document
        .querySelector(".story-section")
        .scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
});
