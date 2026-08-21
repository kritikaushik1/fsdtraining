const data =[{image:"https://m.media-amazon.com/images/I/51Z0nLAfLmL._SX218_BO1,204,203,200_QL40_FMwebp_.jpg", price:"500/-"},
    {image:"https://m.media-amazon.com/images/I/51Z0nLAfLmL._SX218_BO1,204,203,00_QL40_FMwebp_.jpg", price:"600/-"},
    {image:"https://m.media-amazon.com/images/I/51Z0nLAfLmL._SX218_BO1,204,203,200_QL40_FMwebp_.jpg", price:"700/-"},
    {image:"https://m.media-amazon.com/images/I/51Z0nLAfLmL._SX218_BO1,204,203,2_QL40_FMwebp_.jpg", price:"800/-"},
    {image:"https://m.media-amazon.com/images/I/51Z0nLAfLmL._SX218_BO1,204,203,200_QL40_FMwebp_.jpg", price:"900/-"}];

function Book(d) {
const child = document.createElement("div");
child.setAttribute("class", "card");
const image = document.createElement("img");
image.setAttribute("src", d.image);
image.setAttribute("alt", "Book Cover");
image.setAttribute("width", "200px");
image.setAttribute("height", "300px");
const h2 = document.createElement("h2");
h2.innerText = `Price : ${d.price}`;
child.appendChild(image);
child.appendChild(h2);
return child;
}

const parent = document.getElementById("root");
const book_list = document.createElement("div");
book_list.setAttribute("class", "book-list");
parent.appendChild(book_list);
book_list.appendChild(Book(data[0]));
book_list.appendChild(Book(data[1]));
book_list.appendChild(Book(data[2]));
