// convert a css color in rgb format to hex: "rgb(27, 31, 39)" -> "#1B1F27"
export const rgbToHex = color => {
  const values = (color.match(/\d+(\.\d+)?/g) || []).slice(0, 3).map(Number);
  if (values.length < 3) {
    return color;
  }
  return "#" + values.map(value => Math.round(value).toString(16).padStart(2, "0")).join("").toUpperCase();
};

// @description paint each swatch with its css variable and display the resolved hex value
// <div data-swatch="polar-dark-1">
//     <div data-swatch-color></div>
//     <span data-swatch-value></span>
// </div>
export const initSwatches = (root = document) => {
  root.querySelectorAll("[data-swatch]").forEach(swatch => {
    const color = swatch.querySelector("[data-swatch-color]");
    const value = swatch.querySelector("[data-swatch-value]");
    if (color) {
      color.style.backgroundColor = `var(--${swatch.dataset.swatch})`;
      if (value) {
        value.textContent = rgbToHex(getComputedStyle(color).backgroundColor);
      }
    }
  });
};
initSwatches();