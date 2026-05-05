const stories = [
  {
    title: "Cities test new transit plans as commuters return downtown",
    category: "world",
    summary: "Urban planners are studying flexible routes, cleaner buses, and safer pedestrian spaces.",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Markets open higher after technology shares gain momentum",
    category: "business",
    summary: "Investors are watching earnings reports and fresh signals from the global economy.",
    image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "New classroom tools aim to make online learning more personal",
    category: "tech",
    summary: "Developers are building study platforms that adapt to learners and simplify feedback.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Championship race tightens after dramatic weekend finish",
    category: "sports",
    summary: "Fans are looking ahead to a decisive run of matches after a surprising result.",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Campaign teams sharpen messages before final debate",
    category: "politics",
    summary: "Candidates are focusing on jobs, public services, and voter turnout in key districts.",
    image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Film festival opens with new voices and packed screenings",
    category: "entertainment",
    summary: "Directors, actors, and fans gathered for a week of premieres and panel talks.",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=80",
  },
];

const storyGrid = document.querySelector("#story-grid");
const filterButtons = document.querySelectorAll(".filter");
const searchInput = document.querySelector("#search-input");
const navLinks = document.querySelectorAll(".primary-nav a");
const tickerText = document.querySelector("#ticker-text");
const currentTime = document.querySelector("#current-time");
const subscribeButton = document.querySelector("#subscribe-button");
const menuButton = document.querySelector(".menu-button");

let activeCategory = "all";

function formatCategory(category) {
  return category.charAt(0).toUpperCase() + category.slice(1);
}

function renderStories() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const filteredStories = stories.filter((story) => {
    const matchesCategory = activeCategory === "all" || story.category === activeCategory;
    const matchesSearch =
      story.title.toLowerCase().includes(searchTerm) ||
      story.summary.toLowerCase().includes(searchTerm) ||
      story.category.toLowerCase().includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  storyGrid.innerHTML = "";

  filteredStories.forEach((story) => {
    const article = document.createElement("article");
    article.className = "story-card";
    article.dataset.category = story.category;

    const image = document.createElement("img");
    image.src = story.image;
    image.alt = story.title;

    const body = document.createElement("div");
    body.className = "story-body";

    const meta = document.createElement("span");
    meta.className = "meta";
    meta.textContent = formatCategory(story.category);

    const title = document.createElement("h3");
    title.textContent = story.title;

    const summary = document.createElement("p");
    summary.textContent = story.summary;

    body.append(meta, title, summary);
    article.append(image, body);
    storyGrid.appendChild(article);
  });

  if (!filteredStories.length) {
    storyGrid.innerHTML = '<p class="empty-message">No stories match your search.</p>';
  }
}

function updateTime() {
  const now = new Date();
  currentTime.textContent = now.toLocaleString([], {
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function rotateTicker() {
  const headlines = stories.map((story) => story.title);
  let index = 0;

  setInterval(() => {
    index = (index + 1) % headlines.length;
    tickerText.textContent = headlines[index];
  }, 4500);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setCategory(button.dataset.category);
  });
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    setCategory(link.dataset.category);
    document.body.classList.remove("nav-open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

function setCategory(category) {
  activeCategory = category;
  filterButtons.forEach((item) => {
    item.classList.toggle("active", item.dataset.category === category);
  });
  renderStories();
}

searchInput.addEventListener("input", renderStories);

menuButton.addEventListener("click", () => {
  const isOpen = document.body.classList.toggle("nav-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

subscribeButton.addEventListener("click", () => {
  alert("Thanks for visiting this educational CNN clone project.");
});

renderStories();
updateTime();
rotateTicker();
setInterval(updateTime, 60000);
