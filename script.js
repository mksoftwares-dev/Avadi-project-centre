const exploreBtn = document.getElementById("exploreBtn");
const intro = document.getElementById("intro");
const main = document.getElementById("main");


exploreBtn.addEventListener("click", () => {
intro.style.display = "none";
main.classList.remove("hidden");
document.body.style.overflowY = "auto";
});


// Prevent scroll during intro
document.body.style.overflowY = "hidden";

document.querySelector('.hamburger').addEventListener('click',toggleMenu)
document.querySelector('.close-menu').addEventListener('click',toggleMenu)
document.querySelector('nav').addEventListener('click', (e) => {
  const link = e.target.closest('a');
  if (!link) return;
 
  if (link.classList.contains('dropdown-btn')) return;
  
  toggleMenu();
});



function toggleMenu(){
    document.querySelector('.navbar nav').classList.toggle('active')
}

// const sparkleContainer = document.getElementById("cursor-sparkles");

// document.addEventListener("mousemove", (e) => {
//   const sparkle = document.createElement("div");
//   sparkle.classList.add("sparkle");

//   sparkle.style.left = `${e.clientX}px`;
//   sparkle.style.top = `${e.clientY}px`;

//   sparkleContainer.appendChild(sparkle);

//   setTimeout(() => {
//     sparkle.remove();
//   }, 600);
//});




const sparkleContainer = document.getElementById("cursor-sparkles");

document.addEventListener("mousemove", (e) => {
  const sparkle = document.createElement("div");
  sparkle.className = "sparkle";

  // Random color glow
  const colors = [
    "#ffffff",
    "#00f0ff",
    "#ff4ecd",
    "#ffd700",
    "#00ff9c"
  ];

  const color = colors[Math.floor(Math.random() * colors.length)];

  sparkle.style.background = `radial-gradient(circle, ${color}, transparent)`;
  sparkle.style.boxShadow = `0 0 12px ${color}`;

  sparkle.style.left = e.clientX + "px";
  sparkle.style.top = e.clientY + "px";

  sparkleContainer.appendChild(sparkle);

  setTimeout(() => sparkle.remove(), 5000);
});



// ABOUT US RE-TRIGGER ANIMATION
const aboutBoxes = document.querySelectorAll('.about-box');

const aboutObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    } else {
      entry.target.classList.remove('show');
    }
  });
}, { threshold: 0.35 });

aboutBoxes.forEach(box => aboutObserver.observe(box));


// Auto update footer year
document.getElementById("year").textContent = new Date().getFullYear();




const headings = document.querySelectorAll(
  '.electronics-section h3, .electrical-section h3, .cs-section h3, .it-section h3'
);


const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active-line');
      } else {
        entry.target.classList.remove('active-line');
      }
    });
  },
  { threshold: 0.6 }
);

headings.forEach(h3 => observer.observe(h3));






