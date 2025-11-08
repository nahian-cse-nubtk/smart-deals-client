import React from 'react';
import { useLoaderData } from 'react-router';
import Products from '../../Components/Product/Products';

const Home = () => {
    const recentProducts = useLoaderData();
    //console.log(recentProducts);
    return (
        <div>
            <h1>This is Hero Section</h1>
            <h1>Recent Products{recentProducts.length}</h1>
            <div className='grid grid-cols-3'>
             {
                recentProducts.map(product=><Products key={product._id} product={product}></Products>)
             }
             </div>

        </div>
    );
};

export default Home;