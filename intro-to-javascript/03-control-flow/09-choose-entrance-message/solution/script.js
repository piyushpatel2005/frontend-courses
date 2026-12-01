function entranceMessage(entrance) {
  switch (entrance) {
    case "north":
      return "Main entrance";
    case "east":
      return "Side entrance";
    case "west":
      return "Garden entrance";
    default:
      return "Ask at reception";
  }
}
console.log(`North: ${entranceMessage("north")}`);
console.log(`East: ${entranceMessage("east")}`);
console.log(`West: ${entranceMessage("west")}`);
console.log(`Other: ${entranceMessage("south")},${entranceMessage("North")}`);
