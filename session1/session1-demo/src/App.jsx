// import ProductCard from "./ProductCard";
import ProductCard from "./ProductCard";
import ProductCardV3 from "./ProductCardV3";
import "./App.css";

function App() {
  return (
    <div style={{ padding: 40 }}>
      <ProductCard
        name="Data Structures Textbook"
        price={45.0}
        image="https://picsum.photos/300/200"
        isSold={false}
      />
      <hr />
      <ProductCard
        name="Used Laptop"
        price={350.0}
        image="https://picsum.photos/300/200?2"
        isSold={true}
      />
      <hr />
      <ProductCardV3
        name="Wireless Headphones"
        price={89.99}
        image="https://picsum.photos/300/200?3"
        description="Noise-cancelling over-ear headphones with 30-hour battery life."
        rating={4}
        isSold={false}
        onAddToCart={() => alert("Added to cart")}
      />
    </div>
  );
}
export default App;
