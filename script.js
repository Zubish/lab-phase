const stories = [
  {
    title: "Cities test new transit plans as commuters return downtown",
    category: "world",
    summary: "Urban planners are studying flexible routes, cleaner buses, and safer pedestrian spaces.",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Regional leaders coordinate response after severe weather",
    category: "world",
    summary: "Emergency teams are moving supplies while local officials update residents in affected areas.",
    image: "https://images.unsplash.com/photo-1527482797697-8795b05a13fe?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Markets open higher after technology shares gain momentum",
    category: "business",
    summary: "Investors are watching earnings reports and fresh signals from the global economy.",
    image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Small firms adapt as digital payments become the default",
    category: "business",
    summary: "Business owners are upgrading tools to track sales, serve customers, and reduce delays.",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "New classroom tools aim to make online learning more personal",
    category: "tech",
    summary: "Developers are building study platforms that adapt to learners and simplify feedback.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Cybersecurity teams warn users about smarter phishing attempts",
    category: "tech",
    summary: "Analysts say strong passwords, updates, and careful link checking remain essential.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Health teams publish a new guide for community wellness",
    category: "health",
    summary: "The guidance focuses on preventive care, better sleep, nutrition, and local support networks.",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Clinics expand mobile outreach for routine checkups",
    category: "health",
    summary: "Health workers are bringing screenings closer to families who live far from major hospitals.",
    image: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Championship race tightens after dramatic weekend finish",
    category: "sports",
    summary: "Fans are looking ahead to a decisive run of matches after a surprising result.",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Young athletes make history in national tournament",
    category: "sports",
    summary: "A new generation of competitors is drawing attention with confident performances.",
    image: "https://images.unsplash.com/photo-1543351611-58f69d7c1781?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Campaign teams sharpen messages before final debate",
    category: "politics",
    summary: "Candidates are focusing on jobs, public services, and voter turnout in key districts.",
    image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Lawmakers question agencies during budget hearings",
    category: "politics",
    summary: "Committee members asked for clearer timelines on infrastructure, education, and health plans.",
    image: "https://images.unsplash.com/photo-1541872705-1f73c6400ec9?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Film festival opens with new voices and packed screenings",
    category: "entertainment",
    summary: "Directors, actors, and fans gathered for a week of premieres and panel talks.",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Streaming platforms invest in local original series",
    category: "entertainment",
    summary: "Studios are backing regional stories as audiences ask for more familiar voices on screen.",
    image: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=900&q=80",
  },
];

const sectionDetails = {
  world: {
    label: "World",
    title: "World reports with verified global context",
    description: "Follow international developments, city updates, diplomacy, and regional response stories.",
  },
  politics: {
    label: "Politics",
    title: "Politics coverage focused on decisions and public impact",
    description: "Track elections, policy debates, public funding, and leadership decisions.",
  },
  business: {
    label: "Business",
    title: "Business news for markets, companies, and everyday money",
    description: "Read updates on markets, startups, consumer trends, and workplace shifts.",
  },
  tech: {
    label: "Tech",
    title: "Technology stories shaping work, learning, and security",
    description: "Explore AI tools, cybersecurity, digital education, and product innovation.",
  },
  health: {
    label: "Health",
    title: "Health updates for communities and daily wellbeing",
    description: "Find coverage on care access, research, prevention, and wellness guidance.",
  },
  sports: {
    label: "Sports",
    title: "Sports highlights, competition, and rising talent",
    description: "Catch major results, athlete stories, tournament updates, and fan moments.",
  },
  entertainment: {
    label: "Entertainment",
    title: "Entertainment coverage from screens, stages, and culture",
    description: "Follow film, streaming, festivals, artists, and creative industry news.",
  },
};

const storyGrid = document.querySelector("#story-grid");
const categoryList = document.querySelector("#category-list");
const archiveList = document.querySelector("#archive-list");
const filterButtons = document.querySelectorAll(".filter");
const searchInput = document.querySelector("#search-input");
const tickerText = document.querySelector("#ticker-text");
const currentTime = document.querySelector("#current-time");
const subscribeButton = document.querySelector("#subscribe-button");
const menuButton = document.querySelector(".menu-button");
const categoryHero = document.querySelector("#category-hero");

let activeCategory = "all";

function formatCategory(category) {
  return category.charAt(0).toUpperCase() + category.slice(1);
}

function createStoryCard(story) {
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
  return article;
}

function renderHomeStories() {
  if (!storyGrid || !searchInput) {
    return;
  }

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
  filteredStories.forEach((story) => storyGrid.appendChild(createStoryCard(story)));

  if (!filteredStories.length) {
    storyGrid.innerHTML = '<p class="empty-message">No stories match your search.</p>';
  }
}

function renderCategoryPage() {
  if (!categoryList || !categoryHero) {
    return;
  }

  const category = document.body.dataset.section;
  const details = sectionDetails[category];
  const categoryStories = stories.filter((story) => story.category === category);

  document.title = `VisionEcho | ${details.label}`;
  categoryHero.innerHTML = `
    <p class="section-label">${details.label}</p>
    <h1>${details.title}</h1>
    <p>${details.description}</p>
  `;

  categoryList.innerHTML = "";
  categoryStories.forEach((story) => categoryList.appendChild(createStoryCard(story)));

  if (archiveList) {
    archiveList.innerHTML = "";
    stories
      .filter((story) => story.category !== category)
      .slice(0, 6)
      .forEach((story) => {
        const item = document.createElement("li");
        item.textContent = `${formatCategory(story.category)}: ${story.title}`;
        archiveList.appendChild(item);
      });
  }
}

function updateTime() {
  if (!currentTime) {
    return;
  }

  const now = new Date();
  currentTime.textContent = now.toLocaleString([], {
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function rotateTicker() {
  if (!tickerText) {
    return;
  }

  const headlines = stories.map((story) => story.title);
  let index = 0;

  setInterval(() => {
    index = (index + 1) % headlines.length;
    tickerText.textContent = headlines[index];
  }, 4500);
}

function setCategory(category) {
  activeCategory = category;
  filterButtons.forEach((item) => {
    item.classList.toggle("active", item.dataset.category === category);
  });
  renderHomeStories();
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setCategory(button.dataset.category);
  });
});

if (searchInput) {
  searchInput.addEventListener("input", renderHomeStories);
}

if (menuButton) {
  menuButton.addEventListener("click", () => {
    const isOpen = document.body.classList.toggle("nav-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

if (subscribeButton) {
  subscribeButton.addEventListener("click", () => {
    alert("Thanks for visiting VisionEcho, an educational news project.");
  });
}

renderHomeStories();
renderCategoryPage();
updateTime();
rotateTicker();
setInterval(updateTime, 60000);
