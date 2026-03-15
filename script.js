const myLibrary = [];

function Book(title, author, pages, hasRead, id)
{
    if(!new.target)
    {
        throw Error("Use new keyword to create elements");
    }
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.hasRead = hasRead;
    this.id = id;

    const Read = (hasRead) =>{
        if(hasRead) return "has been read."
        else return "has not been read."
    }
    
}


function addBookToLibrary(title, author, pages, hasRead)
{
    const id = crypto.randomUUID();
    const book = new Book(title, author, pages, hasRead, id);
    myLibrary.push(book);
    displayBooks();
}

function displayBooks()
{
    const container = document.getElementById("container");
    container.innerHTML="";
    
    myLibrary.forEach(book =>
    {
        const card = document.createElement("div");
        card.dataset.id = book.id;
        card.style.color = 'white';
        card.style.backgroundColor = "black";
        card.style.padding = '10px';
        card.style.margin = '10px';
        card.style.width = '200px';
        card.style.height = '300px';

        const titleText = document.createElement('h3');
        titleText.textContent = book.title;
        titleText.style.textAlign = "center";

        const authorName = document.createElement("div");
        authorName.textContent = book.author;
        authorName.style.color = "white";
        
        const pageCount = document.createElement("div");
        pageCount.textContent = book.pages;
        pageCount.style.color = "white";

        const checkBox = document.createElement("input");
        checkBox.type = 'checkbox';
        checkBox.id = `hasRead-${book.id}`;
        checkBox.checked = book.hasRead;
        if(checkBox.checked){
            card.style.backgroundColor = "rgba(136, 27, 27, 0.63)"
        }

        checkBox.addEventListener("change", () =>{
            book.hasRead = checkBox.checked;
            if(checkBox.checked){
                card.style.backgroundColor = "rgba(136, 27, 27, 0.63)"
            }else{
                card.style.backgroundColor = "black";
            }
        })
        
        const label = document.createElement('label');
        label.htmlFor = `hasRead-${book.id}`;
        label.textContent = "Has Read";

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", (e) =>{
            const id = card.dataset.id;

            const index = myLibrary.findIndex(book => book.id === id);
            myLibrary.splice(index, 1);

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

    const closeButton = form.querySelector('#close-btn');
    closeButton.addEventListener('click', () => {
        dialog.close();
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