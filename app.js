
const address = document.getElementById("address");
const heroAddress = document.getElementById("heroAddress");
const tabs = document.getElementById("tabs");

function navigate(value) {
  const input = value.trim();
  if (!input) return;

  const url = /^https?:\/\//i.test(input)
    ? input
    : input.includes(".") && !input.includes(" ")
      ? "https://" + input
      : "https://www.google.com/search?q=" + encodeURIComponent(input);

  window.open(url, "_blank", "noopener");
}

document.getElementById("searchForm").addEventListener("submit", e => {
  e.preventDefault();
  navigate(address.value);
});

document.getElementById("heroForm").addEventListener("submit", e => {
  e.preventDefault();
  navigate(heroAddress.value);
});

document.querySelectorAll(".shortcut").forEach(button => {
  button.addEventListener("click", () => navigate(button.dataset.url));
});

document.getElementById("newTab").addEventListener("click", () => {
  const tab = document.createElement("button");
  tab.className = "tab active";
  tab.textContent = "✦ New Tab";

  tabs.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  tabs.appendChild(tab);

  tab.addEventListener("click", () => {
    tabs.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
  });
});

document.getElementById("sidebarToggle").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("hidden");
});

document.getElementById("bookmark").addEventListener("click", e => {
  e.currentTarget.textContent =
    e.currentTarget.textContent === "☆" ? "★" : "☆";
});

document.getElementById("reload").addEventListener("click", () => {
  window.location.reload();
});

document.getElementById("back").addEventListener("click", () => {
  window.history.back();
});

document.getElementById("forward").addEventListener("click", () => {
  window.history.forward();
});
