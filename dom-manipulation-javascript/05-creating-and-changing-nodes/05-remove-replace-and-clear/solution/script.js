function removeNotice(node) {
  node.remove();
}
removeNotice(document.querySelector("#expired"));
document.querySelector("#scratch").replaceChildren();
