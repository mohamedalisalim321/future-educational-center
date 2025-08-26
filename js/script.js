const primaryBtn = document.getElementById("primary-page");
const preparatoryBtn = document.getElementById("preparatory-page");
const highschoolBtn = document.getElementById("highschool-page");

document.addEventListener('DOMContentLoaded', function () {
  AOS.init({
    duration: 1000,
    once: true,
    easing: 'ease-in-out',
  });

  if (primaryBtn) {
    primaryBtn.addEventListener("click", function () {
      window.location.href = "pages/teachers.html?school=primary";
    });
  };

  if (preparatoryBtn) {
    preparatoryBtn.addEventListener("click", function () {
      window.location.href = "pages/teachers.html?school=preparatory";
    });
  };
  if (highschoolBtn) {
    highschoolBtn.addEventListener("click", function () {
      window.location.href = "pages/teachers.html?school=highschool";
    });
  };
});
