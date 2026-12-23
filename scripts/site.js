export async function loadJSON(path) {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Failed to load ${path}`);
  }
  return response.json();
}

// Same four sections on every page. The homepage header in index.html mirrors this list.
const sections = [
  ["thoughts", "/thoughts/", "Wondering Thoughts"],
  ["notes", "/notes/", "Technical Reflections"],
  ["projects", "/#experiments", "Playground"],
  ["work", "/#work", "Work"]
];

export function renderHeader(active) {
  const header = document.querySelector(".site-header");
  header.className = "lab-header shell";
  header.innerHTML = `
    <a class="wordmark" href="/">Laura<span>.</span> Barbosa</a>
    <nav aria-label="Main navigation">
      ${sections.map(([id, href, label]) => `<a href="${href}" ${active === id ? 'aria-current="page"' : ""}>${label}</a>`).join("")}
    </nav>
    <a class="contact" href="mailto:lauragiuffridabarbosa@gmail.com">Get in touch ↗</a>
  `;
}

export function renderFooter() {
  const footer = document.querySelector(".footer");
  footer.className = "shell lab-footer";
  footer.innerHTML = `
    <div><a class="wordmark" href="/">Laura<span>.</span> Barbosa</a><p>Product, AI and technical exploration.</p></div>
    <div id="socials"><a href="https://github.com/giuffridait">GitHub ↗</a><a href="https://www.linkedin.com/in/laura-barbosa-a33b9614/">LinkedIn ↗</a><a href="https://x.com/laurbarbos">X ↗</a></div>
  `;
}

export function createTagList(tags) {
  return tags
    .map((tag) => `<span class="tag">${tag}</span>`)
    .join("");
}
