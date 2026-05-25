const hamburger = document.getElementsByClassName("hamburger")[0];
const list = document.getElementsByClassName("list")[0];
const listitem = document.querySelectorAll(".list-item");

function toggle() {
  hamburger.classList.toggle("active");
  list.classList.toggle("show")
}
listitem.forEach(element => {
  element.addEventListener("click", () => {
    hamburger.classList.remove("active");
    list.classList.remove("show")
  })
})
function op() {
  document.getElementById("cart").style.display = "flex";
  document.getElementById("main").style.display = "none";
}
function cl() {
  document.getElementById("cart").style.display = "none";
  document.getElementById("main").style.display = "block";
}
function showToast(message) {
  const toast = document.getElementById("toast");
  const progress = document.getElementsByClassName("progress-bar")[0];
  const messageSpan = document.getElementById("toast-message");

  messageSpan.textContent = message;
  toast.classList.add("visible");
  progress.classList.remove("animate");
  void progress.offsetWidth;
  progress.classList.add("animate");
  setTimeout(() => {
    toast.classList.remove("visible");
  }, 3000);
}
document.getElementById("switch-to-signup").addEventListener("click", function (e) {
  e.preventDefault();
  document.getElementById("popup-signin").style.display = "none";
  document.getElementById("popup-signup").style.display = "flex";
});

document.getElementById("switch-to-signin").addEventListener("click", function (e) {
  e.preventDefault();
  document.getElementById("popup-signup").style.display = "none";
  document.getElementById("popup-signin").style.display = "flex";
});

function togglePass(element, evt) {
  const inp = document.getElementById(element);

  if (inp.type === "password") {
    inp.type = "text";
    evt.currentTarget.classList.remove("fa-eye");
    evt.currentTarget.classList.add("fa-eye-slash");
  }
  else {
    inp.type = "password";
    evt.currentTarget.classList.remove("fa-eye-slash");
    evt.currentTarget.classList.add("fa-eye");
  }
}
