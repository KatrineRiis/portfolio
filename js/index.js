const startImg = document.querySelector(".start");
const temaImg = document.querySelector(".semester_overskrift");

// Add click event to scroll to the second image
startImg.addEventListener("click", () => {
  temaImg.scrollIntoView({ behavior: "smooth" });
});
