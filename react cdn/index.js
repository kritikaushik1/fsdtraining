const data =[{image:"https://m.media-amazon.com/images/I/51Z0nLAfLmL._SX218_BO1,204,203,200_QL40_FMwebp_.jpg", price:"500/-"},
    {image:"https://m.media-amazon.com/images/I/51Z0nLAfLmL._SX218_BO1,204,203,00_QL40_FMwebp_.jpg", price:"600/-"},
    {image:"https://m.media-amazon.com/images/I/51Z0nLAfLmL._SX218_BO1,204,203,200_QL40_FMwebp_.jpg", price:"700/-"},
    {image:"https://m.media-amazon.com/images/I/51Z0nLAfLmL._SX218_BO1,204,203,2_QL40_FMwebp_.jpg", price:"800/-"},
    {image:"https://m.media-amazon.com/images/I/51Z0nLAfLmL._SX218_BO1,204,203,200_QL40_FMwebp_.jpg", price:"900/-"}];
function Book(props) {
  const image = React.createElement("img", { height: "500px" });
    const h2 = React.createElement("h2", null, `Price : ${props.price}`);
    const child = React.createElement("div", { className: "card" }, image, h2);
    return child;
  }
  const bookdata =data.map((d) =>React.createElement("div", { className: "book-list" }, Book(d))  );

 const parent = document.getElementById("root");
const book_list = React.createElement("div", { className: "book-list" }, bookdata);
ReactDOM.render(book_list, parent);
