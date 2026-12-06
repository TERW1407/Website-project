// Pages the menu search can find. Add a line here when you add a page.
const SITE_PAGES = [
    {
        title: "Home",
        url: "index.html",
        keywords: "history hive personalized learning lessons events quizzes about",
    },
    {
        title: "Games",
        url: "games.html",
        keywords: "games educational play quiz activities",
    },
];

const menuToggle = document.getElementById("menu-toggle");
const backdrop = document.getElementById("menu-backdrop");
const nav = document.getElementById("nav");

function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    menuToggle.setAttribute("aria-expanded", open);
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (!open) setSearch(false);
}

menuToggle.addEventListener("click", () => {
    setMenu(!document.body.classList.contains("menu-open"));
});
backdrop.addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
});

// --- Search ---
const search = document.createElement("div");
search.id = "nav-search";
search.innerHTML = `
    <div id="search-box" hidden>
        <input id="search-input" type="search" placeholder="Search pages…" aria-label="Search pages" autocomplete="off">
        <ul id="search-results"></ul>
    </div>
    <button id="search-toggle" type="button" aria-label="Search pages" aria-expanded="false" aria-controls="search-box">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.5"/>
            <line x1="15.5" y1="15.5" x2="21" y2="21" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
        </svg>
    </button>`;
nav.appendChild(search);

const searchToggle = document.getElementById("search-toggle");
const searchBox = document.getElementById("search-box");
const searchInput = document.getElementById("search-input");
const searchResults = document.getElementById("search-results");

function setSearch(open) {
    searchBox.hidden = !open;
    searchToggle.setAttribute("aria-expanded", open);
    if (open) {
        searchInput.focus();
        showResults();
    } else {
        searchInput.value = "";
    }
}

function showResults() {
    const words = searchInput.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const matches = SITE_PAGES.filter((page) => {
        const text = (page.title + " " + page.keywords).toLowerCase();
        return words.every((word) => text.includes(word));
    });
    searchResults.innerHTML = "";
    if (matches.length === 0) {
        const li = document.createElement("li");
        li.className = "no-results";
        li.textContent = "No pages found";
        searchResults.appendChild(li);
        return;
    }
    for (const page of matches) {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = page.url;
        a.textContent = page.title;
        li.appendChild(a);
        searchResults.appendChild(li);
    }
}

searchToggle.addEventListener("click", () => setSearch(searchBox.hidden));
searchInput.addEventListener("input", showResults);
searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        const first = searchResults.querySelector("a");
        if (first) window.location.href = first.href;
    }
});
