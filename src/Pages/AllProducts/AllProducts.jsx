import React from 'react';
import { useLoaderData } from 'react-router';
import Products from '../../Components/Product/Products';

const AllProducts = () => {
    const allProductsData = useLoaderData();
    //console.log(allProductsData);
    return (
        <div>
            <h1>All products here{allProductsData.length}</h1>
            {
                allProductsData.map(product=><Products key={product._id} product={product}></Products>)
            }
        </div>
    );
};

export default AllProducts;