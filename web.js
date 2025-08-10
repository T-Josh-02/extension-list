document.addEventListener("DOMContentLoaded", function (){
    document.querySelectorAll(".toggle-icon i").forEach((icon) => {
      icon.addEventListener("click", () => {
        icon.classList.toggle("fa-toggle-on");
        icon.classList.toggle("fa-toggle-off");
        icon.style.color = icon.classList.contains("fa-toggle-on") ? "#d10000" : "#555";
      });
    });
})

