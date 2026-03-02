import ProductCard from "./productCard";

function ProductList({products}) {
  if (!products || products.length === 0) {
    return <p>No products available.</p>;
  }

  return (
    <div>
      <h2>Product List</h2>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
export default ProductList;