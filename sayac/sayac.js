let number = 0;
let theme = document.getElementById("theme");

const themeIcon = document.getElementById("theme-icon");
let body = document.body;

function arttir() {
  number++;
  print();
}

function azalt() {
  if (number > 0) {
    number--;
    print();
  }
}
function reset() {
  number = 0;
  print();
}

function print() {
  document.getElementById("contant").innerHTML = number;
}
theme.addEventListener("click", () => {
  if (body.classList.contains("light")) {
    body.classList.remove("light");
    body.classList.add("dark");
    themeIcon.classList.replace("fa-moon", "fa-sun");
  } else {
    body.classList.remove("dark");
    body.classList.add("light");
    themeIcon.classList.replace("fa-sun", "fa-moon");
  }
});
body.classList.add("light");
