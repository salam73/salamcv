document.addEventListener("DOMContentLoaded", function () {
  var typed = new Typed("#typed-text", {
    strings: ["Flutter Developer", "Web Designer", "Mobile Developer"],
    typeSpeed: 100,
    backSpeed: 60,
    loop: true,
  });

  const menuButton = document.getElementById("menuButton");
  const navUl = document.querySelector("nav ul");

  menuButton.addEventListener("click", () => {
    navUl.classList.toggle("active");
  });

  const projectCards = document.querySelectorAll(".projects .card");

  projectCards.forEach((card) => {
    card.addEventListener("click", () => {
      card.classList.toggle("flipped");
    });
  });

  const skillsSection = document.getElementById("skills");
  const progressBars = document.querySelectorAll(".progress");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          progressBars.forEach((progressBar) => {
            const width = progressBar.style.width;
            progressBar.style.width = "0";
            setTimeout(() => {
              progressBar.style.width = width;
            }, 500);
          });
          observer.unobserve(skillsSection);
        }
      });
    },
    {
      threshold: 0.5,
    }
  );

  observer.observe(skillsSection);
});
