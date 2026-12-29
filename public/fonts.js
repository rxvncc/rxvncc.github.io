const root = document.documentElement;
const show = () => root.classList.remove("loading");
root.classList.add("loading");
Promise.all(
  ["", "italic ", "700 "].map((style) =>
    document.fonts.load(`${style}1em "Noto Serif"`),
  ),
).then(show, show);
setTimeout(show, 3000);
