"use strict";

const screens = {
  login: "SCREEN-001", register: "SCREEN-002", recovery: "SCREEN-003",
  feed: "SCREEN-004", filters: "SCREEN-005", favorites: "SCREEN-006",
  account: "SCREEN-007", topics: "SCREEN-008", hidden: "SCREEN-009",
};
const publicScreens = new Set([screens.login, screens.register, screens.recovery]);
const accountScreens = new Set([screens.account, screens.topics, screens.hidden]);
const demoEmail = "decouverte@example.test";
const demoPassword = "veillup-demo";
const batchSize = 3;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

const app = document.querySelector("#app");
const feed = document.querySelector("#feed");
const tabs = document.querySelector(".tabs");
const notice = document.querySelector("#notice");
const noticeText = document.querySelector("#notice-text");
const noticeUndo = document.querySelector("#notice-undo");
const noticeClose = document.querySelector("#notice-close");
const dialog = document.querySelector("#action-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogBody = document.querySelector("#dialog-body");
const loginForm = document.querySelector("#login-form");
const registerForm = document.querySelector("#register-form");
const recoveryForm = document.querySelector("#recovery-form");
const resetForm = document.querySelector("#reset-form");
const filterForm = document.querySelector("#filter-form");
const topicsForm = document.querySelector("#topic-form");

const catalog = new Map();
for (const source of [...demoSources, { ...demoSources[0] }, { id: "incomplete", title: "Entrée incomplète" }]) {
  if (source.title && source.author && source.published && !catalog.has(source.id)) {
    catalog.set(source.id, source);
  }
}

function createAccount(password, seen = []) {
  return { password, seen: new Set(seen), favorites: new Set(), hidden: new Set(), topics: new Set() };
}

const accounts = new Map([[demoEmail, createAccount(demoPassword, ["cache"])]]);
let currentEmail = demoEmail;
let currentScreen;
let returnAfterLogin = screens.feed;
let recoveryEmail = "";
let filters = { author: "", category: "" };
let feedOrder = [];
let currentVeillup = 0;
let visibleCount = 0;
let feedVersion = 0;
let feedNeedsRefresh = true;
let loadState = "ready";
let undoAction;
let pendingNotice;
let dialogTrigger;
let noticeTimer;
let scrollFrame;

const account = () => accounts.get(currentEmail);

function icon(name) {
  return '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
}

function sourceLink(source, label = "Ouvrir la source") {
  return '<a class="source-link" href="' + sourceAddress(source) + '" target="_blank" rel="noopener">' + label + icon("external") + "</a>";
}

function byline(source) {
  return '<p class="byline"><strong>' + source.author + '</strong><time datetime="' + source.published + '">' +
    publicationDate(source) + "</time></p>";
}

function actionButton(action, symbol, label, source, extra = "") {
  return '<li><button type="button" data-action="' + action + '" data-id="' + source.id + '"' + extra +
    '><span class="orb">' + icon(symbol) + "</span><span>" + label + "</span></button></li>";
}

function cover(source) {
  const image = source.image
    ? '<img class="cover-art" src="' + source.image + '" alt="' + source.imageAlt + '"><span class="shade" aria-hidden="true"></span>'
    : "";
  const description = source.description ? '<p class="description" lang="' + source.lang + '">' + source.description + "</p>" : "";
  const favorite = account().favorites.has(source.id);
  const actions = actionButton("favorite", "save", "Favori", source, ' aria-pressed="' + favorite + '"') +
    actionButton("share", "share", "Partager", source) + actionButton("more", "more", "Plus", source);
  return '<div class="page cover">' + image + '<div class="cover-content"><div class="cover-copy">' +
    '<h3 tabindex="-1" lang="' + source.lang + '">' + source.title + "</h3>" + description +
    '</div><div class="cover-footer"><div>' + byline(source) + sourceLink(source) +
    '</div><ul class="actions" aria-label="Actions sur le veillup">' + actions + "</ul></div></div></div>";
}

function readingPage(source, chapter) {
  const title = chapter.title === "Article"
    ? "<h3>Article</h3>"
    : '<h3 lang="' + source.lang + '">' + chapter.title + "</h3>";
  return '<section class="page chapter-page" inert><div class="reading" role="region" aria-label="Texte de l’article" tabindex="0">' +
    byline(source) + title + chapter.paragraphs.map(paragraph => '<p lang="' + source.lang + '">' + paragraph + "</p>").join("") +
    sourceLink(source) + "</div></section>";
}

function slideCounter(index, total) {
  return '<span class="sr-only">Page </span>' + (index + 1) + '<span aria-hidden="true">/</span><span class="sr-only"> sur </span>' + total;
}

function makeVeillup(source) {
  const chapters = source.chapters || (source.paragraphs ? [{ title: "Article", paragraphs: source.paragraphs }] : []);
  const article = document.createElement("article");
  article.className = chapters.length ? "veillup has-carousel" : "veillup";
  article.dataset.id = source.id;
  article.dataset.slide = "0";
  article.inert = true;
  article.setAttribute("aria-label", source.title);
  const total = chapters.length + 1;
  const labels = ["Présentation", ...chapters.map((chapter, index) => source.chapters ? "Chapitre " + (index + 1) : "Article")];
  const carouselControls = chapters.length
    ? '<div class="page-count" role="status">' + slideCounter(0, total) + '</div><div class="slide-dots" role="group" aria-label="Pages de l’article">' +
      labels.map((label, index) => '<button type="button" data-action="slide" data-page="' + index +
        '" aria-label="' + label + ' · page ' + (index + 1) + ' sur ' + total + '"' +
        (index === 0 ? ' aria-current="true"' : "") + "></button>").join("") + "</div>"
    : "";
  article.innerHTML = '<div class="pages" aria-label="Pages du veillup">' + cover(source) +
    chapters.map(chapter => readingPage(source, chapter)).join("") + "</div>" + carouselControls;
  return article;
}

function getFeedOrder() {
  const profile = account();
  return [...catalog.values()].filter(source =>
    !profile.hidden.has(source.id) &&
    (!profile.topics.size || profile.topics.has(source.topic)) &&
    (!filters.author || filters.author === source.author) &&
    (!filters.category || filters.category === source.topic),
  ).sort((left, right) =>
    Number(profile.seen.has(left.id)) - Number(profile.seen.has(right.id)) ||
    new Date(right.published) - new Date(left.published),
  );
}

function updateFilterLabel() {
  const label = document.querySelector("#active-filter");
  label.textContent = [filters.author, filters.category].filter(Boolean).join(" · ");
  label.hidden = !label.textContent;
  document.querySelector(".filter-link").setAttribute("aria-label", label.hidden ? "Filtres du fil" : "Filtres du fil · " + label.textContent);
}

function tailMarkup() {
  if (loadState === "error") {
    return '<p role="status">Impossible de charger la suite du fil.</p><button class="secondary" data-action="retry" type="button">Réessayer</button>';
  }
  if (loadState === "loading") return '<p role="status">Chargement de la suite…</p>';
  if (visibleCount < feedOrder.length) {
    return '<button class="secondary" data-action="load-more" type="button">Charger la suite</button>';
  }
  return '<h3>Tu as parcouru ce fil</h3><button class="secondary" data-action="new-feed" type="button">Reprendre le fil</button>';
}

function addTail() {
  const tail = document.createElement("div");
  tail.className = "feed-tail";
  tail.innerHTML = tailMarkup();
  feed.append(tail);
}

function renderFeed({ keepOrder = false, position = 0 } = {}) {
  feedVersion++;
  if (!keepOrder) {
    feedOrder = getFeedOrder();
    visibleCount = Math.min(batchSize, feedOrder.length);
  }
  feed.replaceChildren();
  updateFilterLabel();
  feedNeedsRefresh = false;
  if (!feedOrder.length) {
    const filterActive = filters.author || filters.category;
    feed.innerHTML = filterActive
      ? '<div class="feed-empty"><h3>Aucun veillup pour ces filtres</h3><p class="muted">Les filtres restent actifs.</p><a class="secondary" href="#SCREEN-005">Modifier les filtres</a></div>'
      : '<div class="feed-empty"><h3>Aucun veillup dans ton fil</h3><a class="secondary" href="#SCREEN-008">Voir les thématiques suivies</a><a href="#SCREEN-009">Voir les veillups masqués</a></div>';
    return;
  }
  for (const source of feedOrder.slice(0, visibleCount)) feed.append(makeVeillup(source));
  addTail();
  scrollToVeillup(Math.min(position, visibleCount - 1), false);
  syncFeedPosition();
}

function scrollToVeillup(index, smooth = false) {
  const destination = Math.max(0, Math.min(visibleCount, index));
  feed.scrollTo({ top: destination * feed.clientHeight, behavior: smooth && !reduceMotion.matches ? "smooth" : "instant" });
}

function syncFeedPosition() {
  if (currentScreen !== screens.feed || !feed.clientHeight || !feedOrder.length) return;
  currentVeillup = Math.max(0, Math.min(visibleCount, Math.round(feed.scrollTop / feed.clientHeight)));
  const articles = feed.querySelectorAll(".veillup");
  articles.forEach((article, index) => {
    article.inert = index !== currentVeillup;
  });
  const active = articles[currentVeillup];
  if (active) account().seen.add(active.dataset.id);
  if (!active && loadState === "ready" && visibleCount < feedOrder.length) loadMore();
}

function moveFeed(index) {
  if (!feedOrder.length) return;
  scrollToVeillup(index, true);
  feed.focus({ preventScroll: true });
}

function setSlide(article, index) {
  const pages = article.querySelector(".pages");
  const finalIndex = Math.max(0, Math.min(pages.children.length - 1, index));
  pages.scrollTo({ left: finalIndex * pages.clientWidth, behavior: "instant" });
  syncSlidePosition(pages);
}

function focusPage(article) {
  article.querySelector(".page:not([inert]) :is(.reading, h3)")?.focus({ preventScroll: true });
}

function syncSlidePosition(pages) {
  if (!pages.clientWidth || pages.children.length < 2) return;
  const article = pages.closest(".veillup");
  const index = Math.max(0, Math.min(pages.children.length - 1, Math.round(pages.scrollLeft / pages.clientWidth)));
  if (index === Number(article.dataset.slide)) return;
  article.dataset.slide = index;
  for (const [pageIndex, page] of Array.from(pages.children).entries()) page.inert = pageIndex !== index;
  const dots = article.querySelector(".slide-dots");
  dots.querySelector('[aria-current="true"]')?.removeAttribute("aria-current");
  const activeDot = dots.children[index];
  activeDot.setAttribute("aria-current", "true");
  dots.scrollLeft = activeDot.offsetLeft + (activeDot.offsetWidth - dots.clientWidth) / 2;
  article.querySelector(".page-count").innerHTML = slideCounter(index, pages.children.length);
}

function loadMore() {
  if (loadState === "loading" || visibleCount >= feedOrder.length) return;
  const version = feedVersion;
  loadState = "loading";
  feed.querySelector(".feed-tail").innerHTML = tailMarkup();
  setTimeout(() => {
    if (version !== feedVersion) return;
    const previousCount = visibleCount;
    visibleCount = Math.min(feedOrder.length, previousCount + batchSize);
    feed.querySelector(".feed-tail").remove();
    for (const source of feedOrder.slice(previousCount, visibleCount)) feed.append(makeVeillup(source));
    loadState = "ready";
    addTail();
    scrollToVeillup(previousCount);
    syncFeedPosition();
    if (currentScreen === screens.feed) feed.focus({ preventScroll: true });
  }, 460);
}

function populateSelections() {
  const authors = [...new Set([...catalog.values()].map(item => item.author))].sort();
  for (const author of authors) filterForm.elements.author.add(new Option(author, author));
  for (const topic of demoTopics) {
    filterForm.elements.category.add(new Option(topic, topic));
    const label = document.createElement("label");
    label.className = "check";
    label.append(topic);
    const field = document.createElement("input");
    field.type = "checkbox";
    field.name = "topic";
    field.value = topic;
    label.append(field);
    document.querySelector("#topic-list").append(label);
  }
}

function renderList(kind) {
  const isFavorites = kind === "favorites";
  const list = document.querySelector(isFavorites ? "#favorite-list" : "#hidden-list");
  const sources = [...account()[kind]].map(id => catalog.get(id));
  if (!sources.length) {
    list.innerHTML = isFavorites
      ? '<p class="muted">Tu n’as pas encore de favoris.</p><a class="back" href="#SCREEN-004">Parcourir le fil</a>'
      : '<p class="muted">Aucun veillup masqué.</p><a class="back" href="#SCREEN-004">Revenir au fil</a>';
    return;
  }
  list.innerHTML = sources.map(source => '<article class="row"><h3 lang="' + source.lang + '">' + source.title +
    "</h3>" + byline(source) + '<div class="row-actions">' +
    (isFavorites ? sourceLink(source) : "") +
    '<button type="button" class="text-button" data-id="' + source.id + '" data-action="' +
    (isFavorites ? "remove-favorite" : "restore") + '">' + (isFavorites ? "Retirer des favoris" : "Rétablir") + "</button></div></article>").join("");
}

function navigate(screen) {
  if (location.hash === "#" + screen) show(screen);
  else location.hash = screen;
}

function show(screen, focus = true) {
  if (screen === "app" && currentScreen) screen = currentScreen;
  if (!Object.values(screens).includes(screen)) screen = screens.feed;
  if (!publicScreens.has(screen) && !account()) {
    returnAfterLogin = screen;
    history.replaceState(null, "", "#" + screens.login);
    screen = screens.login;
  }
  if (currentScreen !== screen) clearToast();
  currentScreen = screen;
  for (const view of app.querySelectorAll(".view")) view.hidden = view.id !== screen;
  tabs.hidden = publicScreens.has(screen);
  const currentTab = screen === screens.favorites ? "favorites" : accountScreens.has(screen) ? "account" : "feed";
  for (const link of tabs.querySelectorAll("a")) {
    if (link.dataset.tab === currentTab) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  if (screen === screens.feed) {
    if (feedNeedsRefresh) {
      if (loadState === "loading") loadState = "ready";
      renderFeed();
      if (loadState === "error" && feedOrder.length) {
        scrollToVeillup(visibleCount);
        syncFeedPosition();
      }
    } else {
      scrollToVeillup(currentVeillup);
      syncFeedPosition();
    }
  }
  if (screen === screens.filters) {
    filterForm.elements.author.value = filters.author;
    filterForm.elements.category.value = filters.category;
  }
  if (screen === screens.favorites) renderList("favorites");
  if (screen === screens.hidden) renderList("hidden");
  if (screen === screens.account) document.querySelector("#account-email").textContent = currentEmail;
  if (screen === screens.topics) {
    topicsForm.querySelectorAll("input").forEach(field => { field.checked = account().topics.has(field.value); });
  }
  if (focus) {
    const view = document.getElementById(screen);
    view.scrollTop = 0;
    if (app.getBoundingClientRect().top < 0 || app.getBoundingClientRect().top > innerHeight / 2) {
      app.scrollIntoView({ block: "start" });
    }
    (screen === screens.feed ? feed : view.querySelector("h2")).focus({ preventScroll: true });
  }
  if (pendingNotice) {
    toast(pendingNotice);
    pendingNotice = null;
  }
}

function toast(message, undo) {
  clearTimeout(noticeTimer);
  undoAction = undo;
  noticeUndo.hidden = !undo;
  noticeClose.hidden = !undo;
  notice.hidden = false;
  noticeText.textContent = message;
  if (!undo) noticeTimer = setTimeout(clearToast, 3500);
}

function clearToast() {
  clearTimeout(noticeTimer);
  notice.hidden = true;
  noticeText.textContent = "";
  undoAction = null;
}

function openDialog(kind, source, trigger) {
  dialogTrigger = trigger;
  dialogTitle.textContent = kind === "share" ? "Partager la source" : "Actions du veillup";
  dialogBody.replaceChildren();
  if (kind === "share") {
    dialogBody.innerHTML = '<p class="muted">Lien vers la source de démonstration.</p><label>Lien de la source<input id="share-link" type="url" readonly></label>' +
      '<button class="primary" data-action="copy" type="button">Copier le lien</button><p class="muted" id="copy-status" role="status"></p>';
    dialogBody.querySelector("#share-link").value = sourceAddress(source);
  } else {
    dialogBody.innerHTML = '<button class="secondary" type="button" data-action="hide" data-id="' + source.id + '">Masquer ce veillup</button>';
  }
  dialog.showModal();
  dialogBody.querySelector("button").focus();
}

async function copySource() {
  const field = dialogBody.querySelector("#share-link");
  const status = dialogBody.querySelector("#copy-status");
  try {
    await navigator.clipboard.writeText(field.value);
    status.textContent = "Lien copié.";
  } catch {
    field.focus();
    field.select();
    status.textContent = "Lien sélectionné. Copie-le avec ton clavier ou le menu de sélection.";
  }
}

function applyFilters(value) {
  filters = value;
  loadState = "ready";
  feedNeedsRefresh = true;
  navigate(screens.feed);
}

function signOut() {
  currentEmail = "";
  clearToast();
  pendingNotice = null;
  returnAfterLogin = screens.feed;
  filters = { author: "", category: "" };
  loadState = "ready";
  feedNeedsRefresh = true;
  feedVersion++;
  loginForm.reset();
  loginForm.querySelector(".form-message").textContent = "";
  recoveryForm.reset();
  recoveryForm.querySelector(".form-message").textContent = "";
  resetForm.reset();
  resetForm.hidden = true;
  recoveryEmail = "";
  navigate(screens.login);
}

function enterAccount(email) {
  currentEmail = email;
  filters = { author: "", category: "" };
  loadState = "ready";
  feedNeedsRefresh = true;
  navigate(returnAfterLogin);
  returnAfterLogin = screens.feed;
}

loginForm.addEventListener("submit", event => {
  event.preventDefault();
  const email = loginForm.elements.email.value.trim().toLowerCase();
  const message = loginForm.querySelector(".form-message");
  message.classList.remove("success");
  if (accounts.get(email)?.password !== loginForm.elements.password.value) {
    message.textContent = "Adresse e-mail ou mot de passe incorrect.";
    return;
  }
  message.textContent = "";
  enterAccount(email);
});

registerForm.addEventListener("submit", event => {
  event.preventDefault();
  const email = registerForm.elements.email.value.trim().toLowerCase();
  if (accounts.has(email)) {
    registerForm.querySelector(".form-message").textContent = "Cette adresse est déjà utilisée dans la démo.";
    return;
  }
  accounts.set(email, createAccount(registerForm.elements.password.value));
  registerForm.reset();
  registerForm.querySelector(".form-message").textContent = "";
  enterAccount(email);
});

recoveryForm.addEventListener("submit", event => {
  event.preventDefault();
  recoveryEmail = recoveryForm.elements.email.value.trim().toLowerCase();
  const message = recoveryForm.querySelector(".form-message");
  message.textContent = "Si le compte existe, un lien permet de choisir un nouveau mot de passe. La maquette simule cette étape ici.";
  message.classList.add("success");
  resetForm.hidden = false;
  resetForm.elements.password.focus();
});

resetForm.addEventListener("submit", event => {
  event.preventDefault();
  const profile = accounts.get(recoveryEmail);
  if (profile) profile.password = resetForm.elements.password.value;
  loginForm.elements.email.value = recoveryEmail;
  loginForm.elements.password.value = "";
  loginForm.querySelector(".form-message").textContent = "Tu peux maintenant réessayer la connexion.";
  loginForm.querySelector(".form-message").classList.add("success");
  resetForm.reset();
  resetForm.hidden = true;
  recoveryForm.querySelector(".form-message").textContent = "";
  navigate(screens.login);
});

filterForm.addEventListener("submit", event => {
  event.preventDefault();
  applyFilters({ author: filterForm.elements.author.value, category: filterForm.elements.category.value });
});

topicsForm.addEventListener("submit", event => {
  event.preventDefault();
  account().topics = new Set(new FormData(topicsForm).getAll("topic"));
  feedNeedsRefresh = true;
  pendingNotice = "Thématiques enregistrées.";
  navigate(screens.account);
});

noticeUndo.addEventListener("click", () => {
  const action = undoAction;
  clearToast();
  action?.();
});

noticeClose.addEventListener("click", () => {
  clearToast();
  feed.focus({ preventScroll: true });
});

document.querySelector(".skip-link").addEventListener("click", event => {
  event.preventDefault();
  app.scrollIntoView({ block: "start" });
  (currentScreen === screens.feed ? feed : document.querySelector(".view:not([hidden]) h2")).focus({ preventScroll: true });
});

dialog.addEventListener("close", () => {
  if (dialogTrigger?.isConnected && !dialogTrigger.closest("[inert]")) dialogTrigger.focus();
});

feed.addEventListener("scroll", event => {
  if (event.target !== feed) {
    if (event.target.classList.contains("pages")) syncSlidePosition(event.target);
    return;
  }
  cancelAnimationFrame(scrollFrame);
  scrollFrame = requestAnimationFrame(syncFeedPosition);
}, { capture: true, passive: true });

feed.addEventListener("keydown", event => {
  const article = feed.querySelectorAll(".veillup")[currentVeillup];
  const onDot = event.target.closest(".slide-dots");
  const onHeading = event.target.matches(".cover h3");
  if ((event.target === feed || onDot || onHeading) && ["ArrowDown", "PageDown", "ArrowUp", "PageUp"].includes(event.key)) {
    event.preventDefault();
    moveFeed(currentVeillup + (event.key.endsWith("Down") ? 1 : -1));
  }
  if (article && (event.target === feed || onDot || onHeading || event.target.closest(".reading")) && ["ArrowRight", "ArrowLeft"].includes(event.key)) {
    event.preventDefault();
    setSlide(article, Number(article.dataset.slide) + (event.key === "ArrowRight" ? 1 : -1));
    if (onDot) article.querySelector('.slide-dots [aria-current="true"]')?.focus({ preventScroll: true });
    else if (event.target !== feed) focusPage(article);
  }
});

document.addEventListener("click", event => {
  const button = event.target.closest("button[data-action], button[data-scenario]");
  if (!button) return;
  const action = button.dataset.action;
  const source = catalog.get(button.dataset.id);
  const article = button.closest(".veillup");
  const scenario = button.dataset.scenario;

  if (scenario) {
    if (!account()) currentEmail = demoEmail;
    if (scenario === "empty") {
      applyFilters({ author: "Cloudflare", category: "IA" });
    } else {
      filters = { author: "", category: "" };
      loadState = scenario === "error" ? "error" : "ready";
      feedNeedsRefresh = true;
      if (scenario === "collection") pendingNotice = "Le fil reste disponible avec les veillups déjà collectés.";
      navigate(screens.feed);
    }
  } else if (action === "fill-demo") {
    loginForm.elements.email.value = demoEmail;
    loginForm.elements.password.value = accounts.get(demoEmail).password;
    loginForm.requestSubmit();
  } else if (action === "sign-out" || action === "try-account") {
    signOut();
  } else if (action === "reset-filters") {
    applyFilters({ author: "", category: "" });
  } else if (action === "slide") {
    setSlide(article, Number(button.dataset.page));
    if (event.detail === 0) focusPage(article);
  } else if (action === "load-more" || action === "retry") {
    if (loadState === "error" && visibleCount >= feedOrder.length) {
      loadState = "ready";
      renderFeed();
    } else {
      loadMore();
    }
  } else if (action === "new-feed") {
    loadState = "ready";
    renderFeed();
    feed.focus({ preventScroll: true });
  } else if (action === "favorite") {
    const favorites = account().favorites;
    const alreadySaved = favorites.delete(source.id);
    if (!alreadySaved) favorites.add(source.id);
    button.setAttribute("aria-pressed", String(!alreadySaved));
    toast(alreadySaved ? "Favori retiré." : "Ajouté aux favoris.");
  } else if (action === "remove-favorite") {
    account().favorites.delete(source.id);
    feed.querySelector('[data-action="favorite"][data-id="' + source.id + '"]')?.setAttribute("aria-pressed", "false");
    renderList("favorites");
    document.querySelector("#favorites-title").focus();
    toast("Favori retiré.");
  } else if (action === "share" || action === "more") {
    openDialog(action, source, button);
  } else if (action === "copy") {
    copySource();
  } else if (action === "hide") {
    dialog.close();
    const profile = account();
    profile.hidden.add(source.id);
    feedOrder = feedOrder.filter(item => item.id !== source.id);
    visibleCount = Math.min(visibleCount, feedOrder.length);
    loadState = "ready";
    renderFeed({ keepOrder: true, position: currentVeillup });
    feed.focus({ preventScroll: true });
    toast("Veillup masqué.", () => {
      profile.hidden.delete(source.id);
      toast("Veillup rétabli. Il pourra réapparaître dans le fil.");
      feed.focus({ preventScroll: true });
    });
  } else if (action === "restore") {
    account().hidden.delete(source.id);
    feedNeedsRefresh = true;
    renderList("hidden");
    document.querySelector("#hidden-title").focus();
    toast("Veillup rétabli. Il pourra réapparaître dans le fil.");
  }
});

window.addEventListener("hashchange", () => show(location.hash.slice(1)));
window.addEventListener("resize", () => {
  if (currentScreen !== screens.feed) return;
  scrollToVeillup(currentVeillup);
  for (const article of feed.querySelectorAll(".veillup")) {
    setSlide(article, Number(article.dataset.slide));
  }
});

populateSelections();
show(location.hash.slice(1) || screens.feed, false);
