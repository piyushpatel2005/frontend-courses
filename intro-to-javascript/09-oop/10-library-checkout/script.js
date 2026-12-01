class LibraryItem {
  #checkedOut = false;
  // TODO 1: Store title.
  constructor(title) {}
  // TODO 2: Read availability from private state.
  get available() {}
  // TODO 4: Check out an available item; reject a repeat checkout.
  checkout() {}
  // TODO 5: Return a loaned item; reject a repeat return.
  returnItem() {}
}
class Book extends LibraryItem {
  // TODO 3: Store author after the supplied parent call.
  constructor(title, author) {
    super(title);
  }
  // TODO 6: Describe this book and its current availability.
  describe() {}
}

// Supplied checkpoints. Do not replace them with fixed answers.
console.log(`CHECK title: ${new LibraryItem("River Atlas").title}`);
console.log(`CHECK available: ${new LibraryItem("River Atlas").available}`);
const book = new Book("River Atlas", "N. Vale");
console.log(
  `CHECK author: ${book.author} | inherits: ${book instanceof LibraryItem}`,
);
const first = book.checkout();
const afterFirst = book.available;
const second = book.checkout();
console.log(
  `CHECK checkout: ${first},${afterFirst} | repeat: ${second},${book.available}`,
);
console.log(`CHECK loan description: ${book.describe()}`);
const returned = book.returnItem();
const afterReturn = book.available;
console.log(
  `CHECK return: ${returned},${afterReturn} | repeat: ${book.returnItem()},${book.available}`,
);
console.log(`CHECK description: ${book.describe()}`);
console.log(`CHECK other: ${new Book("Coast Guide", "J. Reed").describe()}`);
