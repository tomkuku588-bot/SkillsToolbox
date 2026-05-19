(function () {
  const storageKey = "skills-toolbox-lang";
  const supported = ["zh", "en"];
  const params = new URLSearchParams(window.location.search);

  function preferredLanguage() {
    const fromQuery = params.get("lang");
    if (supported.includes(fromQuery)) return fromQuery;

    const fromStorage = localStorage.getItem(storageKey);
    if (supported.includes(fromStorage)) return fromStorage;

    return navigator.language && navigator.language.toLowerCase().startsWith("en")
      ? "en"
      : "zh";
  }

  function textFor(element, lang) {
    return element.getAttribute(`data-i18n-${lang}`);
  }

  function applyLanguage(lang) {
    const activeLang = supported.includes(lang) ? lang : "zh";
    document.documentElement.lang = activeLang === "zh" ? "zh-CN" : "en";
    document.documentElement.dataset.lang = activeLang;
    document.body.dataset.lang = activeLang;
    localStorage.setItem(storageKey, activeLang);

    document.querySelectorAll(".localized[data-lang]").forEach((element) => {
      element.hidden = element.getAttribute("data-lang") !== activeLang;
    });

    document.querySelectorAll("[data-i18n-zh][data-i18n-en]").forEach((element) => {
      const nextText = textFor(element, activeLang);
      if (nextText !== null) element.textContent = nextText;
    });

    document.querySelectorAll("[data-lang-switcher]").forEach((button) => {
      const isActive = button.getAttribute("data-lang-switcher") === activeLang;
      button.setAttribute("aria-pressed", String(isActive));
    });

    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set("lang", activeLang);
    window.history.replaceState({}, "", nextUrl);
  }

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-lang-switcher]");
    if (!button) return;
    applyLanguage(button.getAttribute("data-lang-switcher"));
  });

  document.addEventListener("DOMContentLoaded", () => {
    applyLanguage(preferredLanguage());
  });

  window.SkillsToolboxLanguage = {
    get: () => document.documentElement.dataset.lang || preferredLanguage(),
    set: applyLanguage,
  };
})();
