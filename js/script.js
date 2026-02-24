//script.js
const profileBtn = document.getElementById("profile-btn");
const dropdown = document.getElementById("profile-dropdown");

if (profileBtn && dropdown) {
  profileBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    dropdown.style.display =
      dropdown.style.display === "flex" ? "none" : "flex";
  });

  document.addEventListener("click", function () {
    dropdown.style.display = "none";
  });
}