const toggleButton = document.querySelector("#toggle-button");
const mobileMenu = document.querySelector(".mobile-nav");
const overlay = document.querySelector(".bg-overlay");
const closeButton = document.querySelector(".close-mobile-menu");
const dropDownBtn = document.querySelectorAll(".dropdown-button");
const dropDownMenu = document.querySelectorAll(".DD-container");

const upDownArrow = document.querySelectorAll(".UpDown-arrow");
console.log(dropDownBtn);
toggleButton.addEventListener("click", openCloseMobileNav);
closeButton.addEventListener("click", openCloseMobileNav);

function openCloseMobileNav() {
  mobileMenu.classList.toggle("open");
  overlay.classList.toggle("open");
  const isOpen = mobileMenu.classList.contains("open");
  toggleButton.setAttribute("aria-expanded", String(isOpen));

  // close drop-down when mobile bar closed.
  for (let i = 0; i < dropDownBtn.length; i++) {
    if (!dropDownMenu[i].classList.contains("hidden")) {
      dropDownMenu[i].classList.toggle("hidden");
      upDownArrow[i].src = "images/icon-arrow-down.svg";
      dropDownBtn[i].setAttribute("aria-expanded", "false");
    }
  }
}

// DropDown buttons(Desktop + Mobile) ----------->
for (let i = 0; i < dropDownBtn.length; i++) {
  dropDownBtn[i].addEventListener("click", () => {
    dropDownMenu[i].classList.toggle("hidden");
    const expanded = dropDownMenu[i].classList.contains("hidden");
    upDownArrow[i].src = expanded
      ? "images/icon-arrow-down.svg"
      : "images/icon-arrow-up.svg";
    dropDownBtn[i].setAttribute("aria-expanded", String(!expanded));
  });
}
