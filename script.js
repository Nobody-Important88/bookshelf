const thebooks = document.getElementById('bookList')
const input =document.getElementById('stuf')
let books =["The great Gastby","Lord of the flies","to kill a mocking bird","pride"]

function addfront(){
    const book = input.value.trim();
    if(book !==""){
        books.unshift(book);
        displayBooks()

    }
}


function addBack(){
    const book = input.value.trim();
    if(book !==""){
        books.push(book);
        displayBooks()
    }
}


function displayBooks(){
    let html1 = `
    <div>
        <span>front books</span>
    </div>`;
    
    for(let i =0; i<books.length; i++){
        html1 +=`
        <div>
        <span class="book-list">${i+1}. ${books[i]}</span>
        </div>
        `
    }
    html1 +=`
        <div>
        <span class="book-list">back</span>
        </div>
        `
    thebooks.innerHTML =html1;
    console.log(thebooks)
}
displayBooks()





function removeFront(index) {
        books.shift(index, 1);
        displayBooks();
}


function removeBack(index){
        books.pop(index,1);
        displayBooks();
}
