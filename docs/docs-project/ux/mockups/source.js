"use strict";

const original = document.querySelector("#original");
const source = demoSources.find(item => "#" + item.id === location.hash);

function content(tag, text, lang) {
  const element = document.createElement(tag);
  element.textContent = text;
  if (lang) element.lang = lang;
  original.append(element);
}

if (source) {
  content("h1", source.title, source.lang);
  content("p", source.author + " · " + new Date(source.published).toLocaleDateString("fr-FR"));
  if (source.description) content("p", source.description, source.lang);
  if (source.chapters) {
    for (const chapter of source.chapters) {
      content("h2", chapter.title, source.lang);
      for (const paragraph of chapter.paragraphs) content("p", paragraph, source.lang);
    }
  } else if (source.paragraphs) {
    for (const paragraph of source.paragraphs) content("p", paragraph, source.lang);
  } else {
    content("p", "Cette source fictive sert à essayer l’ouverture et le partage dans la maquette.");
  }
} else {
  content("h1", "Source introuvable");
}
