import "./ProductCard.css";

function ProductCard({ name, price, image, isSold }) {
  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <img src={image} alt={name} className="product-image" />
        {isSold && <span className="sold-badge">SOLD</span>}
      </div>
      <div className="product-info">
        <h3 className="product-name">{name}</h3>
        <p className="product-price">${price.toFixed(2)}</p>
      </div>
    </div>
  );
}

export default ProductCard;
