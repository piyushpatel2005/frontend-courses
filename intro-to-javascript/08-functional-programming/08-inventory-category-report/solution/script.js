// Supplied report formatting; leave this helper unchanged.
function categoryLabels(groups) {
  const labels = [];
  for (const [category, records] of groups) {
    labels.push(`${category}: ${records.length}`);
  }
  return labels;
}

function byCategory(items) {
  return items.reduce((groups, item) => {
    if (!groups.has(item.category)) groups.set(item.category, []);
    groups.get(item.category).push(item);
    return groups;
  }, new Map());
}

// Supplied probe; leave this in place.
try {
  console.log(
    "CHECK 1: " +
      (() => {
        const items = [
          { category: "Garden", stock: 0 },
          { category: "Tools", stock: 5 },
          { category: "Garden", stock: 2 },
        ];
        const before = JSON.stringify(items);
        const groups = byCategory(items);
        const unchanged = JSON.stringify(items) === before;
        const garden = groups.get("Garden"),
          tools = groups.get("Tools");
        if (!Array.isArray(garden) || !Array.isArray(tools)) return false;
        const identity =
          garden[0] === items[0] &&
          garden[1] === items[2] &&
          tools[0] === items[1];
        const labels = categoryLabels(groups).join(" | ");
        garden.pop();
        const special = byCategory([
          { category: "__proto__" },
          { category: "constructor" },
          { category: "__proto__" },
        ]);
        return (
          unchanged &&
          identity &&
          labels === "Garden: 2 | Tools: 1" &&
          JSON.stringify(items) === before &&
          special.get("__proto__").length === 2 &&
          special.get("constructor").length === 1 &&
          byCategory([]).size === 0
        );
      })(),
  );
} catch (error) {
  console.log("CHECK 1: pending");
}
