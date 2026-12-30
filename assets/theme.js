// Dark by default. A visitor's choice of light or dark is remembered.
const root = document.documentElement;
try { root.dataset.theme = localStorage.getItem("mode") === "light" ? "light" : "dark"; } catch {}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("theme").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    try { localStorage.setItem("mode", root.dataset.theme); } catch {}
  });
});
