// Problem 2: Composition - Library and Book
// Implement your Book and Library classes below

class Book {
    constructor(title, author, isbn) {
        [this.title, this.author, this.isbn] = [title, author, isbn]
        this.isAvailable = true
    }

}

class Library {
    #books;
    #checkedOut;
    constructor(name) {
        this.name = name
        this.#books = []
        this.#checkedOut = []
    }
    addBook(book) {
        if (book instanceof Book)
            this.#books.push(book)
    }
    get books() {
        return [...this.#books]
    }
    get checkedOut() {
        return [...this.#checkedOut]
    }
    checkoutBook(title) {
        let bin = [[],this.#checkedOut.length]
        this.#books.forEach(b=>b.title!=title?bin[0].push(b):this.#checkedOut.push(b))
        this.#books=[...bin[0]]
        this.#checkedOut.slice(-1)[0].isAvailable=false
        return bin[1] != this.#checkedOut.length
    }
    returnBook(title) {
        let bin = [[],this.#checkedOut.length]
        this.#checkedOut.forEach(b=>b.title!=title?bin[0].push(b):this.#books.push(b))
        this.#checkedOut=[...bin[0]]
        this.#books.slice(-1)[0].isAvailable=true
        return bin[1] != this.#checkedOut.length
    }

}
const book1 = new Book("The Great Gatsby", "F. Scott Fitzgerald", "978-0743273565");
const book2 = new Book("To Kill a Mockingbird", "Harper Lee", "978-0061120084");
const book3 = new Book("1984", "George Orwell", "978-0451524935");

const library = new Library("City Library");
console.log(library); // Library { name: "City Library" }

// 1. Adding books to the library
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);

// OR if you use the get syntax:
console.log(library.books);
/*
[
  Book { title: "The Great Gatsby", author: "F. Scott Fitzgerald", isbn: "978-0743273565", isAvailable: true },
  Book { title: "To Kill a Mockingbird", author: "Harper Lee", isbn: "978-0061120084", isAvailable: true },
  Book { title: "1984", author: "George Orwell", isbn: "978-0451524935", isAvailable: true }
]
*/

// 2. Checking out a book
console.log(library.checkoutBook("The Great Gatsby")); // true
console.log(library.checkoutBook("Unknown Book")); // false (not in library)

console.log(book1.isAvailable); // false
console.log(library.books.length); // 2
console.log(library.checkedOut.length); // 1

// 3. Returning a book
console.log(library.returnBook("The Great Gatsby")); // true
console.log(book1.isAvailable); // true
console.log(library.books.length); // 3
console.log(library.checkedOut.length); // 0


module.exports = { Book, Library };
