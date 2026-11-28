import { initI18n, t } from "./i18n.js";

initI18n();

const navMenu = document.getElementById("nav-menu");
const navToggle = document.querySelector(".nav-toggle");
const navClose = document.querySelector(".nav-close");
const navLinks = document.querySelectorAll(".nav-link");
const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = themeToggle?.querySelector("i");
const currentYear = document.querySelector(".current-year");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

function updateThemeToggle(theme) {
  if (!themeToggle || !themeIcon) return;

  const isDark = theme === "dark";
  themeIcon.className = isDark ? "ri-sun-line" : "ri-moon-line";
  themeToggle.setAttribute(
    "aria-label",
    isDark ? t("theme.toLight") : t("theme.toDark"),
  );
  themeToggle.setAttribute("aria-pressed", String(isDark));
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;

  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch {}

  updateThemeToggle(theme);
}

const currentTheme = document.documentElement.dataset.theme || "dark";
updateThemeToggle(currentTheme);
document.addEventListener("portfolio:languagechange", () => {
  updateThemeToggle(document.documentElement.dataset.theme || "dark");
});

themeToggle?.addEventListener("click", () => {
  setTheme(
    document.documentElement.dataset.theme === "dark" ? "light" : "dark",
  );
});

const mobileDrawerQuery = window.matchMedia("(max-width: 1100px)");
const inertTargets = [
  document.querySelector(".skip-link"),
  document.querySelector(".nav-logo"),
  document.querySelector(".nav-actions"),
  document.querySelector("main"),
  document.querySelector("footer"),
].filter(Boolean);

function setMenuState(isOpen, returnFocus = false) {
  if (!navMenu || !navToggle) return;

  const shouldOpen = isOpen && mobileDrawerQuery.matches;
  navMenu.classList.toggle("show-menu", shouldOpen);
  navToggle.setAttribute("aria-expanded", String(shouldOpen));

  if (shouldOpen) {
    navMenu.setAttribute("role", "dialog");
    navMenu.setAttribute("aria-modal", "true");
    navMenu.setAttribute(
      "aria-label",
      document.documentElement.lang === "en"
        ? "Navigation menu"
        : "Menu de navegação",
    );
  } else {
    navMenu.removeAttribute("role");
    navMenu.removeAttribute("aria-modal");
    navMenu.removeAttribute("aria-label");
  }

  inertTargets.forEach((element) => {
    element.inert = shouldOpen;
  });

  if (shouldOpen) {
    navClose?.focus();
  } else if (returnFocus) {
    navToggle.focus();
  }
}

if (navMenu && navToggle) {
  navToggle.addEventListener("click", () => setMenuState(true));
  navClose?.addEventListener("click", () => setMenuState(false, true));
  navLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("show-menu")) {
      setMenuState(false, true);
    }
  });

  document.addEventListener("click", (event) => {
    if (!navMenu.classList.contains("show-menu")) return;
    const target = event.target;
    if (
      target instanceof Node &&
      !navMenu.contains(target) &&
      !navToggle.contains(target)
    ) {
      setMenuState(false, true);
    }
  });

  mobileDrawerQuery.addEventListener("change", (event) => {
    if (!event.matches && navMenu.classList.contains("show-menu")) {
      setMenuState(false);
    }
  });
}
