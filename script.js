const myLibrary = [];

class Book {
    constructor(title, author,pages, hasRead, id){
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.hasRead = hasRead;
        this.id = id;
        
    }

    toggleRead(){
        this.hasRead = !this.hasRead;
    }

    getReadStatus(){
        return this.hasRead? "has been Read" : "has not been Read";
    }
}

function addBookToLibrary(title, author, pages, hasRead)
{
    const id = crypto.randomUUID();
    const book = new Book(title, author, pages, hasRead, id);
    myLibrary.push(book);
    displayBooks();
}

function createBookCard(book, container){
    const card = document.createElement("div");
    card.dataset.id = book.id;
    card.classList.add("book-card");

    const titleText = document.createElement('h3');
    titleText.textContent = book.title;
    titleText.style.textAlign = "center";

    const authorName = document.createElement("div");
    authorName.textContent = book.author;
    
    const pageCount = document.createElement("div");
    pageCount.textContent = book.pages;

    const checkBox = document.createElement("input");
    checkBox.type = 'checkbox';
    checkBox.id = `hasRead-${book.id}`;
    checkBox.checked = book.hasRead;

    checkBox.addEventListener("change", () =>{
        book.toggleRead();
        card.classList.toggle("read", book.hasRead);
    })
    card.classList.toggle("read", book.hasRead);
    
    const label = document.createElement('label');
    label.htmlFor = `hasRead-${book.id}`;
    label.textContent = "Has Read";

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";

    removeButton.addEventListener("click", (e) =>{
        const id = card.dataset.id;

        const index = myLibrary.findIndex(book => book.id === id);
        if(index !== -1){
            myLibrary.splice(index, 1);
        }

        displayBooks();
    })
    
    card.appendChild(titleText);
    card.appendChild(authorName);
    card.appendChild(pageCount);
    card.appendChild(label);
    card.appendChild(checkBox);
    card.appendChild(removeButton);
    container.appendChild(card);
        
}

function displayBooks()
{
    const container = document.getElementById("container");
    container.innerHTML="";
    
    myLibrary.forEach(book =>
    {
        createBookCard(book, container);
    }
    );
    console.log(myLibrary);
}

const DisplayButton = document.getElementById("displayBooks");
DisplayButton.addEventListener("click", displayBooks);


const AddBook = document.getElementById("addBooks");
AddBook.addEventListener("click", createAndShowFormDialog);


function createAndShowFormDialog()
{
    console.log("Dialog openend");
    let dialog = document.createElement('dialog');
    dialog.id = "bookData";

    const form = document.createElement('form');
    form.id = 'inputForm';
    form.method = 'dialog';

    form.innerHTML = `
        <h2>Book Details</h2>
        <label for="title"> Book Title: </label>
        <input type="text" id="title">
        <label for="author"> Book Author: </label>
        <input type="text" id="author">
        <label for="pages">Page Count: </label>
        <input type="number" id="pages">
        <label for="hasRead">HasRead: </label>
        <input type="checkbox" id="hasRead">
        <button type="submit" value="submit">Submit</button>
        <button type="button" id="close-btn">Close</button>
        `;

    dialog.appendChild(form);
    document.body.appendChild(dialog);

    const titleInput = form.querySelector("#title");
    const authorInput = form.querySelector("#author");
    const pagesInput = form.querySelector("#pages");

    titleInput.addEventListener("input", validateTitle);
    authorInput.addEventListener("input", validateAuthor);
    pagesInput.addEventListener("input", validatePages);

    const closeButton = form.querySelector('#close-btn');
    closeButton.addEventListener('click', () => {
        dialog.close();
    })

    
    form.addEventListener("submit", function(e){
        e.preventDefault();
        console.log("submit triggered");
        const isTitleValid = validateTitle();
        const isAuthorValid = validateAuthor();
        const arePagesValid = validatePages();

        if(!isTitleValid || !isAuthorValid || !arePagesValid){
            console.log("validation failed");
            return;
        }

        dialog.close("submit");
    })

    dialog.addEventListener('close', () =>{
        console.log('Dialog return value: ', dialog.returnValue);

        if(dialog.returnValue === 'submit'){
            const title = form.querySelector("#title").value;
            const author = form.querySelector("#author").value;
            const pages = form.querySelector("#pages").value;
            const hasRead = form.querySelector('#hasRead').checked;

            addBookToLibrary(title, author, pages, hasRead);
        }
        dialog.remove();
    });

    dialog.showModal();
}