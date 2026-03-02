import  products  from '../data/product';
import ProductCard from '../components/productCard';

function Products() { 
    return (
        <div>
            <h1>Our Products</h1>
            <div className="product-list">
                {products.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
}

export default Products;