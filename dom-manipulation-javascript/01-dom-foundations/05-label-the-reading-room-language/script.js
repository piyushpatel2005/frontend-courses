function readPageLanguage() {
  // TODO: Step 1: Return the current root element's language.
  return "";
}

// Supplied badge wiring; dataset is practiced later.
const pageLanguage = readPageLanguage();
console.log(pageLanguage);
document.body.dataset.language = pageLanguage;
