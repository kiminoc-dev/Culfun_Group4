/**
 * ============================================================================
 * CAMPUS CULINARY SHOWCASE - DISH DATA
 * ============================================================================
 * Update the `photos` paths below with your local image files inside `images/`.
 * Each dish expects three photos in this order:
 *   1. finished    -> Plated finished dish
 *   2. ingredients -> Raw ingredients and prep setup
 *   3. team        -> Group photo with the finished product
 * ============================================================================
 */
const dishesData = [
  {
    title: "Chocolate Chip Cookies",
    date: "Sep 2",
    category: "Snacks & Desserts",
    storyDescription:
      "Our very first culfun kitchen session kicked off with classic, golden-edged chocolate chip cookies. Focusing on creaming butter and brown sugar properly gave the batch a chewy center and crisp rim—setting a warm, collaborative tone for the rest of the semester.",
    ingredientsList: [
      "Unsalted butter",
      "Granulated white sugar",
      "Brown sugar (dark or light)",
      "Eggs",
      "Vanilla extract",
      "All-purpose flour",
      "Baking soda",
      "Salt",
      "Chocolate chips or chunks"
    ],
    photos: {
      finished: "images/cookies-finished.jpg",
      ingredients: "images/cookies-ingredients.jpg",
      team: "images/cookies-team.jpg"
    }
  },

  {
    title: "Poached Egg (with avocado toast)",
    date: "Sep 30",
    category: "Snacks & Desserts",
    storyDescription:
      "A creamy, chilled avocado dessert and shake inspired by classic Filipino merienda treats. Ripe avocados were scooped and blended with milk and a touch of sweetness, then chilled for a velvety texture that refreshed the whole kitchen crew.",
    ingredientsList: [
      "Egg",
      "Avocado",
      "Salt & pepper",
      "Lime or lemon",
      "Chili flakes",
      "Vinegar",
      "Bread",
      "Garlic"
    ],
    photos: {
      finished: "images/avocado-finished.jpg",
      ingredients: "images/avocado-ingredients.jpg",
      team: "images/avocado-team.jpg"
    }
  },
  {
    title: "Creamy Corn Soup",
    date: "Oct 7",
    category: "Starters",
    storyDescription:
      "Prepared as the opening course for our mid-term plated service, this pairing balanced crisp, bite-sized appetizers with a comforting, aromatic soup. Precision knife cuts for the aromatics and timing both elements hot to the pass were our biggest takeaways.",
    ingredientsList: [
      "Corn",
      "Butter",
      "Flour",
      "Garlic",
      "Cream",
      "Chili powder",
      "Salt and pepper"
    ],
    photos: {
      finished: "images/appetizer-soup-finished.jpg",
      ingredients: "images/appetizer-soup-ingredients.jpg",
      team: "images/appetizer-soup-team.jpg"
    }
  },
  {
    title: "Loaded Potato Bites",
    date: "Oct 7",
    category: "Starters",
    storyDescription:
      "Crisp, golden potato rounds loaded with diced ham, melted cheese, and fresh green onions, served with a velvety sweet potato purée and a bright roasted-pepper drizzle. Slicing the potatoes evenly and baking them until tender-crisp kept each bite balanced between creamy, savory, and smoky notes.",
    ingredientsList: [
      "Oil",
      "Cheese",
      "Potato",
      "Ham",
      "Onion leaves",
      "Butter"
    ],
    photos: {
      finished: "images/appetizer-potato-finished.jpg",
      ingredients: "images/appetizer-potato-ingredients.jpg",
      team: "images/appetizer-potato-team.jpg"
    }
  },
  {
    title: "Croque Madame w/Mornay Sauce",
    date: "Oct 14",
    category: "Mains",
    storyDescription:
      "A French bistro classic built with toasted brioche, savory ham, melted Gruyère, creamy Béchamel sauce, and crowned with a sunny-side-up egg. Mastering a lump-free Béchamel and achieving a golden, bubbly gratinated crust made this a standout main.",
    ingredientsList: [
      "4 slices white bread",
      "4 slices ham",
      "120 g cheese (Gruyère, Emmental, or Cheddar)",
      "2 eggs",
      "20 g butter",
      "For the béchamel sauce:",
      "20 g butter",
      "20 g flour",
      "250 ml milk",
      "A pinch of nutmeg",
      "Salt",
      "Black pepper"
    ],
    photos: {
      finished: "images/croque-madame-finished.jpg",
      ingredients: "images/croque-madame-ingredients.jpg",
      team: "images/croque-madame-team.jpg"
    }
  },
  {
    title: "Thai Cuisine Chicken Skewers",
    date: "Nov 4",
    category: "Mains",
    storyDescription:
      "Tender marinated chicken pieces threaded onto skewers and seared until smoky and caramelized. Balancing savory, sweet, and citrus notes in the marinade kept the meat juicy while delivering charred, flavorful edges.",
    ingredientsList: [
      "Boneless chicken thighs or breast",
      "Soy sauce & calamansi/lemon juice",
      "Garlic, ginger & brown sugar",
      "Bell peppers & red onion chunks",
      "Neutral oil & bamboo skewers"
    ],
    photos: {
      finished: "images/chicken-skewers-finished.jpg",
      ingredients: "images/chicken-skewers-ingredients.jpg",
      team: "images/chicken-skewers-team.jpg"
    }
  },
  {
    title: "Crispy Fish Fillet Sandwich(Cream Dory)",
    date: "Nov 11",
    category: "Mains",
    storyDescription:
      "Delicate white fish fillets seasoned and pan-seared to a crisp, golden exterior while keeping the inside flaky and moist. Finished with a bright lemon-butter herb drizzle that highlighted the freshness of the fish.",
    ingredientsList: [
      "Cream dory fish",
      "Flour",
      "Paprika",
      "Garlic powder",
      "Onion powder",
      "Baking powder",
      "Baking soda",
      "Bun bread",
      "Pickles",
      "Mayonnaise",
      "Lemon",
      "Red onion",
      "White sugar",
      "Salt",
      "Pepper"
    ],
    photos: {
      finished: "images/fish-fillet-finished.jpg",
      ingredients: "images/fish-fillet-ingredients.jpg",
      team: "images/fish-fillet-team.jpg"
    }
  },
  {
    title: "Charlie Chan Pasta",
    date: "Nov 18",
    category: "Mains",
    storyDescription:
      "Al dente pasta tossed in a rich, glossy sauce emulsified with starchy pasta water, sautéed garlic, and fresh herbs. Plating the pasta with height and a generous finish of grated Parmesan brought our special menu to a satisfying close.",
    ingredientsList: [
      "Bread",
      "Butter",
      "Garlic",
      "Onion",
      "Pepper",
      "Lemon",
      "Chicken",
      "Pasta",
      "Soy sauce",
      "Oyster sauce",
      "Cornstarch",
      "Char siu sauce",
      "Peanut butter",
      "Pasta water",
      "Sugar",
      "Chili paste",
      "Sesame oil",
      "Mushrooms"
    ],
    photos: {
      finished: "images/pasta-finished.jpg",
      ingredients: "images/pasta-ingredients.jpg",
      team: "images/pasta-team.jpg"
    }
  }
];

/* ============================================================================
 * Slide Stage Definitions (Order: 1. Finished -> 2. Ingredients -> 3. Team)
 * ============================================================================ */
const STAGES = [
  { key: "finished", badge: "🍽️ Finished Dish", icon: "🍽️", label: "Finished Product" },
  { key: "ingredients", badge: "🥕 Ingredients", icon: "🥕", label: "Ingredients & Prep" },
  { key: "team", badge: "👩‍🍳 Our Team", icon: "👩‍🍳", label: "Team & Product" }
];

/* ============================================================================
 * DOM References & State
 * ============================================================================ */
const dishGridEl = document.getElementById("dish-grid");
const filterButtons = document.querySelectorAll(".filter-pill");

const filterDockEl = document.getElementById("filter-dock");
const statDishesEl = document.querySelector('[data-stat="dishes"]');
const statCategoriesEl = document.querySelector('[data-stat="categories"]');
const collageCards = document.querySelectorAll(".collage-card");
const meetTeamBtn = document.getElementById("meet-team-btn");
const teamModalEl = document.getElementById("team-modal");
const teamModalCloseBtn = document.getElementById("team-modal-close");
const teamDialogEl = teamModalEl ? teamModalEl.querySelector(".modal-dialog") : null;
const teamGridEl = document.getElementById("team-grid");

const modalEl = document.getElementById("story-modal");
const modalDialogEl = modalEl.querySelector(".modal-dialog");
const modalCloseBtn = document.getElementById("modal-close-btn");
const modalTitleEl = document.getElementById("modal-title");
const modalCategoryEl = document.getElementById("modal-category");
const modalDateEl = document.getElementById("modal-date");
const modalTeaserEl = document.getElementById("modal-teaser");
const modalHeroMediaEl = document.getElementById("modal-hero-media");
const modalHeroSealEl = document.getElementById("modal-hero-seal");
const modalToggleBtn = document.getElementById("modal-toggle-btn");
const modalGalleryBtn = document.getElementById("modal-gallery-btn");
const modalDetailsEl = document.getElementById("modal-details");
const modalBtsEl = document.getElementById("modal-bts");
const modalDescriptionEl = document.getElementById("modal-description");
const modalIngredientsEl = document.getElementById("modal-ingredients-list");

const lightboxEl = document.getElementById("lightbox");
const lightboxCloseBtn = document.getElementById("lightbox-close");
const lightboxPrevBtn = document.getElementById("lightbox-prev");
const lightboxNextBtn = document.getElementById("lightbox-next");
const lightboxTrackEl = document.getElementById("lightbox-track");
const lightboxCaptionEl = document.getElementById("lightbox-caption");
const lightboxDotsEl = document.getElementById("lightbox-dots");

let activeCategory = "All";
let lastFocusedElement = null;
let teamReturnFocusEl = null;
let lightboxReturnFocusEl = null;
let lightboxSlide = 0;
let lightboxDots = [];
let lightboxDish = null;

/* ============================================================================
 * Helper: Build <img> with graceful fallback if local photo isn't added yet
 * ============================================================================ */
function createPhotoElement(src, altText, stage, dishTitle) {
  const wrapper = document.createElement("div");
  wrapper.style.width = "100%";
  wrapper.style.height = "100%";

  const img = document.createElement("img");
  img.src = src;
  img.alt = altText;
  img.loading = "lazy";
  img.draggable = false;

  img.addEventListener("error", () => {
    wrapper.innerHTML = "";
    const fallback = document.createElement("div");
    fallback.className = "photo-fallback";
    fallback.innerHTML = `
      <span class="photo-fallback-icon" aria-hidden="true">${stage.icon}</span>
      <span class="photo-fallback-title">${dishTitle} &mdash; ${stage.label}</span>
      <code class="photo-fallback-path">${src}</code>
    `;
    wrapper.appendChild(fallback);
  });

  wrapper.appendChild(img);
  return wrapper;
}

/* ============================================================================
 * Build a Single Dish Card with 3-Slide Interactive Carousel
 * ============================================================================ */
function createDishCard(dish, dishIndex) {
  const card = document.createElement("article");
  card.className = "dish-card";

  // Carousel Container
  const carousel = document.createElement("div");
  carousel.className = "carousel";
  carousel.setAttribute("tabindex", "0");
  carousel.setAttribute("aria-roledescription", "carousel");
  carousel.setAttribute("aria-label", `${dish.title} photos`);

  // Dynamic Stage Pill Badge (Top-Left)
  const stagePill = document.createElement("span");
  stagePill.className = "stage-pill";
  stagePill.textContent = STAGES[0].badge;

  // Date Badge (Top-Right)
  const dateBadge = document.createElement("span");
  dateBadge.className = "date-badge";
  dateBadge.textContent = dish.date;

  // Track & 3 Slides
  const track = document.createElement("div");
  track.className = "carousel-track";

  STAGES.forEach((stage) => {
    const slide = document.createElement("div");
    slide.className = "carousel-slide";
    const photoSrc = dish.photos[stage.key];
    const altText = `${dish.title} - ${stage.label}`;
    slide.appendChild(createPhotoElement(photoSrc, altText, stage, dish.title));
    track.appendChild(slide);
  });

  // Left & Right Arrow Buttons
  const prevBtn = document.createElement("button");
  prevBtn.type = "button";
  prevBtn.className = "carousel-btn carousel-btn--prev";
  prevBtn.setAttribute("aria-label", `Previous photo for ${dish.title}`);
  prevBtn.innerHTML = `
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polyline points="15 18 9 12 15 6"></polyline>
    </svg>
  `;

  const nextBtn = document.createElement("button");
  nextBtn.type = "button";
  nextBtn.className = "carousel-btn carousel-btn--next";
  nextBtn.setAttribute("aria-label", `Next photo for ${dish.title}`);
  nextBtn.innerHTML = `
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polyline points="9 18 15 12 9 6"></polyline>
    </svg>
  `;

  // Clickable Indicator Dots
  const dotsWrap = document.createElement("div");
  dotsWrap.className = "carousel-dots";
  const dots = STAGES.map((stage, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = idx === 0 ? "carousel-dot is-active" : "carousel-dot";
    dot.setAttribute("aria-label", `Show ${stage.label} for ${dish.title}`);
    dot.addEventListener("click", () => goToSlide(idx));
    dotsWrap.appendChild(dot);
    return dot;
  });

  let currentSlide = 0;

  function goToSlide(nextIndex) {
    currentSlide = (nextIndex + STAGES.length) % STAGES.length;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    stagePill.textContent = STAGES[currentSlide].badge;
    dots.forEach((d, idx) => {
      d.classList.toggle("is-active", idx === currentSlide);
    });
  }

  prevBtn.addEventListener("click", () => goToSlide(currentSlide - 1));
  nextBtn.addEventListener("click", () => goToSlide(currentSlide + 1));

  // Keyboard navigation when carousel is focused
  carousel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToSlide(currentSlide - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goToSlide(currentSlide + 1);
    }
  });

  // Mobile Touch / Swipe Support
  let touchStartX = 0;
  let touchStartY = 0;

  carousel.addEventListener(
    "touchstart",
    (event) => {
      const touch = event.changedTouches[0];
      touchStartX = touch.clientX;
      touchStartY = touch.clientY;
    },
    { passive: true }
  );

  carousel.addEventListener(
    "touchend",
    (event) => {
      const touch = event.changedTouches[0];
      const deltaX = touch.clientX - touchStartX;
      const deltaY = touch.clientY - touchStartY;

      // Trigger slide only on intentional horizontal swipe
      if (Math.abs(deltaX) > 36 && Math.abs(deltaX) > Math.abs(deltaY)) {
        if (deltaX < 0) {
          goToSlide(currentSlide + 1);
        } else {
          goToSlide(currentSlide - 1);
        }
      }
    },
    { passive: true }
  );

  carousel.append(stagePill, dateBadge, track, prevBtn, nextBtn, dotsWrap);

  // Card Details Body
  const body = document.createElement("div");
  body.className = "card-body";

  const metaRow = document.createElement("div");
  metaRow.className = "card-meta-row";

  const categoryTag = document.createElement("span");
  categoryTag.className = "category-tag";
  categoryTag.textContent = dish.category;
  metaRow.appendChild(categoryTag);

  const titleEl = document.createElement("h2");
  titleEl.className = "card-title";
  titleEl.textContent = dish.title;

  const summaryEl = document.createElement("p");
  summaryEl.className = "card-summary";
  summaryEl.textContent = dish.storyDescription;

  const actions = document.createElement("div");
  actions.className = "card-actions";

  const storyBtn = document.createElement("button");
  storyBtn.type = "button";
  storyBtn.className = "btn-story";
  storyBtn.textContent = "View Full Story & Photos";
  storyBtn.addEventListener("click", () => openStoryModal(dish, storyBtn));

  actions.appendChild(storyBtn);
  body.append(metaRow, titleEl, summaryEl, actions);

  card.append(carousel, body);
  return card;
}

/* ============================================================================
 * Render Grid by Category
 * ============================================================================ */
function renderDishes(category) {
  dishGridEl.innerHTML = "";

  const filtered =
    category === "All"
      ? dishesData
      : dishesData.filter((dish) => dish.category === category);

  filtered.forEach((dish, index) => {
    dishGridEl.appendChild(createDishCard(dish, index));
  });
}

/* ============================================================================
 * Filter Pill Interactions & Dynamic Counts
 * ============================================================================ */
function updateFilterCounts() {
  const counts = {
    All: dishesData.length,
    Mains: dishesData.filter((d) => d.category === "Mains").length,
    Starters: dishesData.filter((d) => d.category === "Starters").length,
    "Snacks & Desserts": dishesData.filter((d) => d.category === "Snacks & Desserts").length
  };

  document.querySelectorAll("[data-count]").forEach((badge) => {
    const key = badge.getAttribute("data-count");
    if (key in counts) {
      badge.textContent = counts[key];
    }
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const selected = btn.getAttribute("data-category");
    if (selected === activeCategory) return;

    activeCategory = selected;
    filterButtons.forEach((other) => {
      const isSelected = other === btn;
      other.classList.toggle("is-active", isSelected);
      other.setAttribute("aria-pressed", String(isSelected));
    });

    renderDishes(activeCategory);
  });
});

/* ============================================================================
 * Hero: Quick Stats, Featured Collage & Sticky Filter Dock
 * ============================================================================ */
function updateHeroStats() {
  if (statDishesEl) {
    statDishesEl.textContent = dishesData.length;
  }
  if (statCategoriesEl) {
    statCategoriesEl.textContent = new Set(dishesData.map((d) => d.category)).size;
  }
}

collageCards.forEach((card) => {
  const openFeaturedStory = () => {
    const title = card.getAttribute("data-dish");
    const dish = dishesData.find((d) => d.title === title);
    if (dish) {
      openStoryModal(dish, card);
    }
  };

  card.addEventListener("click", openFeaturedStory);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openFeaturedStory();
    }
  });
});

if (filterDockEl) {
  let dockTicking = false;

  const updateDockState = () => {
    filterDockEl.classList.toggle(
      "is-stuck",
      filterDockEl.getBoundingClientRect().top <= 0
    );
    dockTicking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!dockTicking) {
        dockTicking = true;
        window.requestAnimationFrame(updateDockState);
      }
    },
    { passive: true }
  );

  updateDockState();
}

/* ============================================================================
 * Modal: Premium Hero (Finished Dish) + Collapsible Full Story & Photos
 * ============================================================================ */
function setDetailsOpen(open) {
  modalDetailsEl.classList.toggle("is-open", open);
  modalToggleBtn.classList.toggle("is-open", open);
  modalToggleBtn.setAttribute("aria-expanded", String(open));
  modalDetailsEl.inert = !open;
  modalDetailsEl.setAttribute("aria-hidden", String(!open));
  const label = modalToggleBtn.querySelector(".btn-details-label");
  if (label) {
    label.textContent = open ? "Show Less" : "Explore the Full Story & Photos";
  }
}

function buildZoomHint(className) {
  const hint = document.createElement("span");
  hint.className = className;
  hint.setAttribute("aria-hidden", "true");
  hint.innerHTML = `
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7"></circle>
      <line x1="21" y1="21" x2="16.5" y2="16.5"></line>
      <line x1="11" y1="8" x2="11" y2="14"></line>
      <line x1="8" y1="11" x2="14" y2="11"></line>
    </svg>
  `;
  return hint;
}

function makePhotoTriggerable(el, dish, stageIndex) {
  el.onclick = () => openLightbox(dish, stageIndex, el);
  el.onkeydown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLightbox(dish, stageIndex, el);
    }
  };
}

function getTeaser(text) {
  const match = text.match(/^.*?[.!?](?=\s|$)/);
  return match ? match[0] : text;
}

function openStoryModal(dish, triggerEl) {
  lastFocusedElement = triggerEl || document.activeElement;

  modalTitleEl.textContent = dish.title;
  modalCategoryEl.textContent = dish.category;
  modalDateEl.textContent = dish.date;
  modalTeaserEl.textContent = getTeaser(dish.storyDescription);
  modalDescriptionEl.textContent = dish.storyDescription;

  // Hero: only the finished product photo, emphasizing the plated dish
  const finishedStage = STAGES[0];
  modalHeroMediaEl.innerHTML = "";
  modalHeroMediaEl.appendChild(
    createPhotoElement(
      dish.photos[finishedStage.key],
      `${dish.title} - ${finishedStage.label}`,
      finishedStage,
      dish.title
    )
  );
  modalHeroMediaEl.appendChild(buildZoomHint("modal-hero-zoom"));
  modalHeroMediaEl.setAttribute(
    "aria-label",
    `Open ${finishedStage.label} for ${dish.title}`
  );
  makePhotoTriggerable(modalHeroMediaEl, dish, 0);

  const dishNumber = dishesData.indexOf(dish) + 1;
  modalHeroSealEl.textContent = `No. ${String(dishNumber).padStart(2, "0")}`;
  modalGalleryBtn.onclick = () => openLightbox(dish, 0, modalHeroMediaEl);

  // Behind the scenes: ingredients + team photos
  modalBtsEl.innerHTML = "";
  STAGES.forEach((stage, stageIndex) => {
    if (stage.key === finishedStage.key) return;

    const figure = document.createElement("figure");
    figure.className = "modal-photo-card";
    figure.setAttribute("role", "button");
    figure.setAttribute("tabindex", "0");
    figure.setAttribute("aria-label", `Open ${stage.label} for ${dish.title}`);

    const frame = document.createElement("div");
    frame.className = "modal-photo-frame";
    frame.appendChild(
      createPhotoElement(
        dish.photos[stage.key],
        `${dish.title} - ${stage.label}`,
        stage,
        dish.title
      )
    );

    const caption = document.createElement("figcaption");
    caption.className = "modal-photo-caption";
    caption.textContent = stage.badge;

    makePhotoTriggerable(figure, dish, stageIndex);

    figure.append(frame, buildZoomHint("modal-photo-zoom"), caption);
    modalBtsEl.appendChild(figure);
  });

  // Render ingredient list
  modalIngredientsEl.innerHTML = "";
  dish.ingredientsList.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    modalIngredientsEl.appendChild(li);
  });

  // Every open starts on the hero with details collapsed
  setDetailsOpen(false);

  modalEl.hidden = false;
  document.body.classList.add("modal-open");
  modalDialogEl.focus();
}

modalToggleBtn.addEventListener("click", () => {
  setDetailsOpen(!modalDetailsEl.classList.contains("is-open"));
});

function closeStoryModal() {
  modalEl.hidden = true;
  document.body.classList.remove("modal-open");
  setDetailsOpen(false);
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

/* ============================================================================
 * Meet the Team Modal
 * ============================================================================ */
function openTeamModal(triggerEl) {
  teamReturnFocusEl = triggerEl || document.activeElement;

  teamGridEl.innerHTML = "";
  dishesData.forEach((dish) => {
    const figure = document.createElement("figure");
    figure.className = "team-card";

    const frame = document.createElement("div");
    frame.className = "modal-photo-frame";

    const img = document.createElement("img");
    img.src = dish.photos.team;
    img.alt = `${dish.title} team`;
    img.loading = "lazy";
    img.addEventListener("error", () => figure.remove());
    frame.appendChild(img);

    const caption = document.createElement("figcaption");
    caption.textContent = dish.title;

    figure.append(frame, caption);
    teamGridEl.appendChild(figure);
  });

  teamModalEl.hidden = false;
  document.body.classList.add("modal-open");
  if (teamDialogEl) teamDialogEl.focus();
}

function closeTeamModal() {
  teamModalEl.hidden = true;
  if (!modalEl.hidden || !lightboxEl.hidden) {
    document.body.classList.add("modal-open");
  } else {
    document.body.classList.remove("modal-open");
  }
  if (teamReturnFocusEl && typeof teamReturnFocusEl.focus === "function") {
    teamReturnFocusEl.focus();
  }
}

meetTeamBtn.addEventListener("click", () => openTeamModal(meetTeamBtn));
teamModalCloseBtn.addEventListener("click", closeTeamModal);
teamModalEl.addEventListener("click", (event) => {
  if (event.target === teamModalEl) {
    closeTeamModal();
  }
});

/* ============================================================================
 * Lightbox: Full-Screen Photo Carousel
 * ============================================================================ */
function openLightbox(dish, startIndex, triggerEl) {
  lightboxDish = dish;
  lightboxReturnFocusEl = triggerEl || document.activeElement;

  lightboxTrackEl.innerHTML = "";
  STAGES.forEach((stage) => {
    const slide = document.createElement("div");
    slide.className = "lightbox-slide";
    slide.appendChild(
      createPhotoElement(
        dish.photos[stage.key],
        `${dish.title} - ${stage.label}`,
        stage,
        dish.title
      )
    );
    lightboxTrackEl.appendChild(slide);
  });

  lightboxDotsEl.innerHTML = "";
  lightboxDots = STAGES.map((stage, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "lightbox-dot";
    dot.setAttribute("aria-label", `Show ${stage.label} for ${dish.title}`);
    dot.addEventListener("click", () => goToLightboxSlide(idx));
    lightboxDotsEl.appendChild(dot);
    return dot;
  });

  goToLightboxSlide(startIndex);

  lightboxEl.hidden = false;
  document.body.classList.add("modal-open");
  lightboxCloseBtn.focus();
}

function goToLightboxSlide(nextIndex) {
  lightboxSlide = (nextIndex + STAGES.length) % STAGES.length;
  lightboxTrackEl.style.transform = `translateX(-${lightboxSlide * 100}%)`;
  lightboxCaptionEl.textContent = lightboxDish
    ? `${lightboxDish.title} — ${STAGES[lightboxSlide].label}`
    : STAGES[lightboxSlide].label;
  lightboxDots.forEach((dot, idx) => {
    dot.classList.toggle("is-active", idx === lightboxSlide);
  });
}

function closeLightbox() {
  lightboxEl.hidden = true;
  lightboxDish = null;
  if (!modalEl.hidden) {
    document.body.classList.add("modal-open");
  } else {
    document.body.classList.remove("modal-open");
  }
  if (lightboxReturnFocusEl && typeof lightboxReturnFocusEl.focus === "function") {
    lightboxReturnFocusEl.focus();
  }
}

lightboxPrevBtn.addEventListener("click", () => goToLightboxSlide(lightboxSlide - 1));
lightboxNextBtn.addEventListener("click", () => goToLightboxSlide(lightboxSlide + 1));
lightboxCloseBtn.addEventListener("click", closeLightbox);

lightboxEl.addEventListener("click", (event) => {
  if (event.target === lightboxEl) {
    closeLightbox();
  }
});

// Keyboard navigation while the lightbox is open
document.addEventListener("keydown", (event) => {
  if (lightboxEl.hidden) return;
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    goToLightboxSlide(lightboxSlide - 1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    goToLightboxSlide(lightboxSlide + 1);
  }
});

// Touch / swipe support for the lightbox
let lightboxTouchStartX = 0;
let lightboxTouchStartY = 0;

lightboxEl.addEventListener(
  "touchstart",
  (event) => {
    const touch = event.changedTouches[0];
    lightboxTouchStartX = touch.clientX;
    lightboxTouchStartY = touch.clientY;
  },
  { passive: true }
);

lightboxEl.addEventListener(
  "touchend",
  (event) => {
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - lightboxTouchStartX;
    const deltaY = touch.clientY - lightboxTouchStartY;
    if (Math.abs(deltaX) > 36 && Math.abs(deltaX) > Math.abs(deltaY)) {
      goToLightboxSlide(deltaX < 0 ? lightboxSlide + 1 : lightboxSlide - 1);
    }
  },
  { passive: true }
);

modalCloseBtn.addEventListener("click", closeStoryModal);

modalEl.addEventListener("click", (event) => {
  if (event.target === modalEl) {
    closeStoryModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (!lightboxEl.hidden) {
    closeLightbox();
  } else if (!teamModalEl.hidden) {
    closeTeamModal();
  } else if (!modalEl.hidden) {
    closeStoryModal();
  }
});

/* ============================================================================
 * Initialize App
 * ============================================================================ */
updateFilterCounts();
updateHeroStats();
renderDishes(activeCategory);

/* ============================================================================
 * Dismiss Loading Skeleton
 * ============================================================================ */
const pageSkeletonEl = document.getElementById("page-skeleton");
const skeletonStartTime = performance.now();

function dismissPageSkeleton() {
  if (!pageSkeletonEl || pageSkeletonEl.classList.contains("is-done")) return;

  const elapsed = performance.now() - skeletonStartTime;
  const delay = Math.max(0, 450 - elapsed);

  window.setTimeout(() => {
    pageSkeletonEl.classList.add("is-done");
    window.setTimeout(() => pageSkeletonEl.remove(), 600);
  }, delay);
}

if (document.readyState === "complete") {
  dismissPageSkeleton();
} else {
  window.addEventListener("load", dismissPageSkeleton, { once: true });
}

window.setTimeout(dismissPageSkeleton, 4000);
