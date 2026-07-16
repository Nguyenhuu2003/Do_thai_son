// Page data: derived from the actual portfolio content.
// group = section label shown as a divider in the table of contents.
const PAGES = [
  { n: 1,  title: "Cover",                              group: "Giới thiệu" },
  { n: 2,  title: "Thông tin & CV",                      group: "Giới thiệu" },
  { n: 3,  title: "Mục lục dự án",                       group: "Giới thiệu" },
  { n: 4,  title: "UX/UI Project",                       group: "UX/UI Project" },
  { n: 5,  title: "Playee — Overview",                   group: "Playee · Payment Gateway" },
  { n: 6,  title: "Playee — User Flow",                  group: "Playee · Payment Gateway" },
  { n: 7,  title: "Playee — UI Design",                  group: "Playee · Payment Gateway" },
  { n: 8,  title: "Playee — Mobile App Screens",         group: "Playee · Payment Gateway" },
  { n: 9,  title: "Playee — App Screens",                group: "Playee · Payment Gateway" },
  { n: 10, title: "Playee — Order & Profile",            group: "Playee · Payment Gateway" },
  { n: 11, title: "Playee — Style Guide",                group: "Playee · Payment Gateway" },
  { n: 12, title: "Playee — Game Center & News",         group: "Playee · Payment Gateway" },
  { n: 13, title: "Playee — Order Details",              group: "Playee · Payment Gateway" },
  { n: 14, title: "GMS v3.0 — Overview",                 group: "GMS v3.0 · Garage Management" },
  { n: 15, title: "GMS v3.0 — Information Architecture", group: "GMS v3.0 · Garage Management" },
  { n: 16, title: "GMS v3.0 — Order & Quote Flow",       group: "GMS v3.0 · Garage Management" },
  { n: 17, title: "GMS v3.0 — Service & Appointment",    group: "GMS v3.0 · Garage Management" },
  { n: 18, title: "GMS v3.0 — Additional Screens",       group: "GMS v3.0 · Garage Management" },
  { n: 19, title: "VietMentor Abroad — Overview",        group: "VietMentor Abroad" },
  { n: 20, title: "VietMentor Abroad — Screens",         group: "VietMentor Abroad" },
  { n: 21, title: "Avatar One — Overview",                group: "Avatar One" },
  { n: 22, title: "Avatar One — Screens",                 group: "Avatar One" },
  { n: 23, title: "Landing Page — UI Design",             group: "Landing Page" },
  { n: 24, title: "Rootslab — Homepage",                  group: "Landing Page" },
  { n: 25, title: "GITS — Homepage",                      group: "Landing Page" },
  { n: 26, title: "DualFin Markets — Landing Page",       group: "Landing Page" },
  { n: 27, title: "Amcolab — Overview",                   group: "Landing Page" },
  { n: 28, title: "Amcolab — AI Platform",                group: "Landing Page" },
  { n: 29, title: "Thank You",                            group: "Landing Page" },
];

const pad = (n) => String(n).padStart(2, "0");

const viewer = document.getElementById("viewer");
const tocList = document.getElementById("tocList");

let lastGroup = null;
const frag = document.createDocumentFragment();
const tocFrag = document.createDocumentFragment();

PAGES.forEach((p) => {
  // viewer page
  const section = document.createElement("section");
  section.className = "page";
  section.id = `page-${p.n}`;

  const img = document.createElement("img");
  img.src = `assets/pages/page-${pad(p.n)}.webp`;
  img.alt = `${p.title} — trang ${p.n}`;
  img.loading = p.n <= 2 ? "eager" : "lazy";
  img.decoding = "async";
  section.appendChild(img);

  const meta = document.createElement("div");
  meta.className = "page-meta";
  meta.innerHTML = `<span>${pad(p.n)}</span><span>${p.title}</span>`;
  section.appendChild(meta);

  frag.appendChild(section);

  // toc entry
  if (p.group !== lastGroup) {
    const groupEl = document.createElement("li");
    groupEl.className = "toc-group";
    groupEl.textContent = p.group;
    groupEl.setAttribute("aria-hidden", "true");
    tocFrag.appendChild(groupEl);
    lastGroup = p.group;
  }
  const li = document.createElement("li");
  const a = document.createElement("a");
  a.href = `#page-${p.n}`;
  a.dataset.page = p.n;
  a.innerHTML = `<span class="toc-num">${pad(p.n)}</span><span>${p.title}</span>`;
  li.appendChild(a);
  tocFrag.appendChild(li);
});

viewer.appendChild(frag);
tocList.appendChild(tocFrag);

document.getElementById("pageTotal").textContent = pad(PAGES.length);

// ---------- Active page tracking ----------
const pageCurrentEl = document.getElementById("pageCurrent");
const tocLinks = Array.from(tocList.querySelectorAll("a"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const num = entry.target.id.replace("page-", "");
        pageCurrentEl.textContent = pad(Number(num));
        tocLinks.forEach((a) => a.classList.toggle("active", a.dataset.page === num));
      }
    });
  },
  { root: null, rootMargin: "-45% 0px -45% 0px", threshold: 0 }
);

document.querySelectorAll(".page").forEach((el) => observer.observe(el));

// ---------- TOC drawer ----------
const menuBtn = document.getElementById("menuBtn");
const tocPanel = document.getElementById("tocPanel");
const tocScrim = document.getElementById("tocScrim");

function toggleToc(open) {
  const isOpen = open ?? !tocPanel.classList.contains("open");
  tocPanel.classList.toggle("open", isOpen);
  tocScrim.classList.toggle("open", isOpen);
  menuBtn.setAttribute("aria-expanded", String(isOpen));
}

menuBtn.addEventListener("click", () => toggleToc());
tocScrim.addEventListener("click", () => toggleToc(false));
tocList.addEventListener("click", (e) => {
  if (e.target.closest("a")) toggleToc(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggleToc(false);
});

// ---------- Fullscreen ----------
const fullscreenBtn = document.getElementById("fullscreenBtn");
fullscreenBtn.addEventListener("click", async () => {
  try {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  } catch (err) {
    // Fullscreen API unavailable (e.g. some mobile browsers) — fall back to a CSS-only mode
    document.body.classList.toggle("fs-mode");
  }
});
document.addEventListener("fullscreenchange", () => {
  document.body.classList.toggle("fs-mode", Boolean(document.fullscreenElement));
});
