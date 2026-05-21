const screens = [
  document.getElementById("screen-1"),
  document.getElementById("screen-2"),
  //document.getElementById("screen-3"),
];

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const stepIndicator = document.getElementById("stepIndicator");

let current = 0;

function updateNav() {
  prevBtn.disabled = current === 0;
  nextBtn.disabled = current === screens.length - 1;
  // stepIndicator.textContent = `${current + 1} / ${screens.length}`;
}

function goTo(index) {
  screens.forEach((screen, i) => {
    screen.classList.toggle("active", i === index);
  });
  current = index;
  updateNav();
}

function nextScreen() {
  if (current < screens.length - 1) {
    goTo(current + 1);
  }
}

function prevScreen() {
  if (current > 0) {
    goTo(current - 1);
  }
}

prevBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  prevScreen();
});

nextBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  nextScreen();
});

document.getElementById("screen-1").addEventListener("click", nextScreen);

document.getElementById("startExperience").addEventListener("click", (e) => {
  e.stopPropagation();
  nextScreen();
});

document.getElementById("screen-2").addEventListener("click", (e) => {
  if (
    e.target.id !== "startExperience" &&
    !e.target.closest("#startExperience") &&
    !e.target.closest(".app-nav")
  ) {
    nextScreen();
  }
});

goTo(0);
