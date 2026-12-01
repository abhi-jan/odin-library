const myLibrary = [];

function Book(title, author, publisher, identifier, date_p, UID) {
  this.title = title
  this.author = author
  this.publisher = publisher
  this.identifier = identifier
  this.date_p = date_p
  this.UID = crypto.randomUUID()
  this.isCheckedOut = false;
  this.isRead = false;

}

function addBookToLibrary(title,author,publisher,identifier, date_p) {

const newBook = new Book(title,author,publisher,identifier,date_p)
myLibrary.push(newBook)
}

const container = document.getElementById("container")

function DisplayBooks() {
  container.replaceChildren();

  for (let i = 0; i < myLibrary.length; i++) {
    const book = myLibrary[i];
    const bookCard = document.createElement("div");
    bookCard.classList.add("book-card");

    const title = document.createElement("h3");
    title.textContent = `Title: ${book.title}`;
    bookCard.appendChild(title);

    const author = document.createElement("p");
    author.textContent = `Author: ${book.author}`;
    bookCard.appendChild(author);

    const publisher = document.createElement("p");
    publisher.textContent = `Publisher: ${book.publisher}`;
    bookCard.appendChild(publisher);

    const identifier = document.createElement("p");
    identifier.textContent = `Identifier: ${book.identifier}`;
    bookCard.appendChild(identifier);

    const publicationDate = document.createElement("p");
    publicationDate.textContent = `Publication date: ${book.date_p}`;
    bookCard.appendChild(publicationDate);

    const uid = document.createElement("p");
    uid.textContent = `UID: ${book.UID}`;
    bookCard.appendChild(uid);


    const buttons = document.createElement("div");
    buttons.classList.add("btn-ctnr");   


    const checkedOut = document.createElement("p");
    checkedOut.textContent = `Is checked out: ${book.isCheckedOut}`;
    bookCard.appendChild(checkedOut);

    const readStatus = document.createElement("p");
    readStatus.textContent = `Is read: ${book.isRead}`;
    bookCard.appendChild(readStatus);

    const checkButton = document.createElement("button");
    checkButton.textContent = `Book Checked out or Not`;
    checkButton.classList.add("check-button");

    const readButton = document.createElement("button");
    readButton.textContent = `Book Read or Not`;
    readButton.classList.add("read-button");
   
    buttons.appendChild(checkButton);
    buttons.appendChild(readButton);
    bookCard.appendChild(buttons);



    container.appendChild(bookCard);
  }

  const checkButtons = container.querySelectorAll(".check-button");
  checkButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
      myLibrary[index].isCheckedOut = !myLibrary[index].isCheckedOut;
      DisplayBooks();
    });
  });

  const readButtons = container.querySelectorAll(".read-button");
  readButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
      myLibrary[index].isRead = !myLibrary[index].isRead;
      DisplayBooks();
    });
  });
}

const newBookButton = document.getElementById("new-btn");
const newBookDialog = document.getElementById("new-book-dialog");
const newBookForm = document.getElementById("new-book-form");
const addBookButton = document.getElementById("add-book");

newBookButton.addEventListener("click", () => {
  newBookDialog.showModal();
});

addBookButton.addEventListener("click", (event) => {
  event.preventDefault();
  const formData = new FormData(newBookForm);
  addBookToLibrary(
    formData.get("title"),
    formData.get("author"),
    formData.get("publisher"),
    formData.get("identifier"),
    Number(formData.get("date_p"))
  );
  DisplayBooks();
  newBookForm.reset();
  newBookDialog.close();
});

addBookToLibrary("The Hobbit", "J.R.R. Tolkien", "George Allen & Unwin", "978-0547928227", "1937");
addBookToLibrary("Pride and Prejudice", "Jane Austen", "T. Egerton", "978-0141439518", "1813");
addBookToLibrary("Frankenstein", "Mary Shelley", "Lackington, Hughes, Harding, Mavor & Jones", "978-0486282114", "1818");
addBookToLibrary("The Great Gatsby", "F. Scott Fitzgerald", "Charles Scribner's Sons", "978-0743273565", "1925");
addBookToLibrary("Jane Eyre", "Charlotte Bronte", "Smith, Elder & Co.", "978-0141441146", "1847");
addBookToLibrary("Dracula", "Bram Stoker", "Archibald Constable and Company", "978-0486411095", "1897");
addBookToLibrary("Moby-Dick", "Herman Melville", "Harper & Brothers", "978-1503280786", "1851");
addBookToLibrary("Little Women", "Louisa May Alcott", "Roberts Brothers", "978-0147514011", "1868");
addBookToLibrary("The Time Machine", "H. G. Wells", "William Heinemann", "978-0451530707", "1895");

DisplayBooks();





