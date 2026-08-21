
function Book() {
    return 
(<div>

    <img src=" " width="1000px" height="500px" alt="Book Cover" />
    <h2>Price :450</h2>

</div>)

}
function App() {
    return (
        <div>
        <Book />
        <Book />
        <Book />
        
        </div>
    )
}
const parent = document.getElementById("root");
const root = ReactDOM.createRoot(parent);
root.render(<App />);