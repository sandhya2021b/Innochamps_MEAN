import {link} from 'react-router-dom';

function Home() { 
    return (
        <div>
            <h1>Mini E-com application</h1>
            <p>Discover our range of products and enjoy shopping!</p>
            <link to="/products">View Products</link>
        </div>
    );
}

export default Home;