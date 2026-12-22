// Text animation: splits [data-blur] headings into letters that blur in from the right when they come on screen.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
  }), { threshold: 0.2 });
  document.querySelectorAll("[data-blur]").forEach((el) => {
    // Screen readers get the whole sentence, not single letters.
    if (!el.hasAttribute("aria-label")) el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
    const lines = el.querySelectorAll(".line");
    (lines.length ? lines : [el]).forEach((line) => {
      let i = 0;
      const texts = [], walk = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
      while (walk.nextNode()) texts.push(walk.currentNode);
      texts.forEach((node) => node.replaceWith(...node.data.split(/(\s+)/).filter(Boolean).map((part) => {
        if (!part.trim()) return " ";
        const word = document.createElement("span");
        word.className = "word";
        word.ariaHidden = "true";
        for (const c of part) {
          const char = document.createElement("span");
          char.className = "char";
          char.textContent = c;
          char.style.setProperty("--i", i++);
          word.append(char);
        }
        return word;
      })));
    });
    seen.observe(el);
  });
}

// The nav steps aside while you scroll down and comes back when you scroll up.
const nav = document.querySelector(".nav");
let last = scrollY;
addEventListener("scroll", () => {
  nav.classList.toggle("away", scrollY > last && scrollY > 80);
  last = scrollY;
}, { passive: true });

// On an Android phone the Android download comes first.
if (/Android/i.test(navigator.userAgent)) {
  document.querySelectorAll(".btns [data-android]").forEach((a) => {
    const mac = a.parentElement.querySelector("[data-download]");
    if (!mac) return;
    a.classList.replace("soft", "primary");
    mac.classList.replace("primary", "soft");
    a.parentElement.insertBefore(a, mac);
  });
  document.querySelectorAll(".nav [data-download]").forEach((a) => { a.href = "/download/Joshu.apk"; });
}
