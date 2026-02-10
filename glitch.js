const glitchElements = document.querySelectorAll(".glitch");

glitchElements.forEach(el => {
  setInterval(() => {
    el.classList.add("active");
    setTimeout(() => el.classList.remove("active"), 200);
  }, 3000 + Math.random() * 4000);
});
