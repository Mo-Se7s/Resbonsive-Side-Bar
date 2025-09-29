const sidebar = document.getElementById("side-bar");
const toggleButton = document.getElementById("toggle-btn");
function toggleSidebar() {
  sidebar.classList.toggle("close");
  toggleButton.classList.toggle("rotate");
  closeSubMenus();
}

function toggleSubMenu(btn) {
  if (window.innerWidth <= 768) {
    if (!btn.nextElementSibling.classList.contains("show")) {
      closeSubMenus();
    }
  }
  btn.nextElementSibling.classList.toggle("show");
  btn.classList.toggle("rotate");
  if (sidebar.classList.contains("close")) {
    sidebar.classList.toggle("close");
    toggleButton.classList.toggle("rotate");
  }
}
function closeSubMenus() {
  Array.from(sidebar.getElementsByClassName("show")).forEach((element) => {
    element.classList.remove("show");
    element.previousElementSibling.classList.remove("rotate");
  });
}
