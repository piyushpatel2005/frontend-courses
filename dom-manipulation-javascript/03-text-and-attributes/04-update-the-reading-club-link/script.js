const clubLink = document.querySelector("#club-link");
const destination = document.querySelector("#destination");
const previousHref = clubLink.getAttribute("href");
clubLink.setAttribute("href", "https://example.org/reading-club");
clubLink.setAttribute("aria-label", "View the reading club schedule");

function clearDraft(element) {
  // TODO: Step 1: Remove only the data-draft attribute.
}

clearDraft(clubLink);
destination.textContent = `Previous destination: ${previousHref}. Draft marker: ${clubLink.getAttribute("data-draft")}`;
