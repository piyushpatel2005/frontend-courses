function readPageLanguage() {
  return document.documentElement.lang;
}

// Supplied badge wiring; dataset is practiced later.
const pageLanguage = readPageLanguage();
console.log(pageLanguage);
document.body.dataset.language = pageLanguage;
