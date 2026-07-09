import "./ProductCardV3.css";

function ProductCardV3({
  name,
  price,
  image,
  description,
  rating = 0,
  isSold = false,
  onAddToCart,
}) {
  const safePrice = Number(price || 0);
  const safeRating = Math.max(0, Math.min(5, rating));

  return (
    <article className="product-card-v3">
      <div className="product-card-v3__image-wrapper">
        <img src={image} alt={name} className="product-card-v3__image" />
        {isSold && <span className="product-card-v3__badge">SOLD</span>}
      </div>

      <div className="product-card-v3__content">
        <h3 className="product-card-v3__name">{name}</h3>

        {description && (
          <p className="product-card-v3__description">{description}</p>
        )}

        <div className="product-card-v3__meta">
          <p className="product-card-v3__price">${safePrice.toFixed(2)}</p>
          <p className="product-card-v3__rating">{"★".repeat(safeRating)}</p>
        </div>

        <button
          type="button"
          className="product-card-v3__button"
          onClick={onAddToCart}
          disabled={isSold}
        >
          {isSold ? "Unavailable" : "Add to cart"}
        </button>
      </div>
    </article>
  );
}

export default ProductCardV3;
