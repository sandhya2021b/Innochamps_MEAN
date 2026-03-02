
import "../App.css"
function ProductCard({ product }) {
  return (
    <div className="product-card" style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
      <p>Name: {product.name}</p>
      <p>Price: ₹{product.price}</p>
    </div>
  );
}

export default ProductCard;
