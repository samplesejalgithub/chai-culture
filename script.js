document.querySelector(".email-box").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Thank you for signing up! We’ll notify you soon ☕");
  this.reset();
});