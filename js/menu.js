// toggle the visibility of a group of links of the menu
const toggleGroup = button => {
  const expanded = button.getAttribute("aria-expanded") !== "true";
  const content = button.nextElementSibling;
  const icon = button.querySelector("svg");
  button.setAttribute("aria-expanded", String(expanded));
  if (content) {
    content.hidden = !expanded;
  }
  if (icon) {
    icon.style.transform = expanded ? "rotate(180deg)" : "";
  }
};

// @description initialize the fullscreen menu of the header
export const initMenu = (root = document) => {
  const menu = root.querySelector("[data-menu]");
  const openButton = root.querySelector("[data-menu-open]");
  if (!menu || !openButton) {
    return;
  }
  const closeButton = menu.querySelector("[data-menu-close]");
  const setOpen = open => {
    menu.hidden = !open;
    openButton.setAttribute("aria-expanded", String(open));
    root.body.style.overflow = open ? "hidden" : "";
    (open ? closeButton : openButton)?.focus();
  };
  openButton.addEventListener("click", () => setOpen(true));
  closeButton?.addEventListener("click", () => setOpen(false));
  // close the menu with the escape key
  root.addEventListener("keydown", event => {
    if (event.key === "Escape" && !menu.hidden) {
      setOpen(false);
    }
  });
  // expand or collapse groups of links
  menu.querySelectorAll("[data-menu-group]").forEach(button => {
    button.addEventListener("click", () => toggleGroup(button));
  });
};
initMenu();