const entrance = "east";
let direction;
switch (entrance) {
  case "east":
    direction = "Use the side entrance";
    // TODO 1: Stop before the default case.
  default:
    direction = "Ask at reception";
}
console.log(direction);
