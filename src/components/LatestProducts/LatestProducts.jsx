import React from 'react';
import { use } from 'react';
import Product from '../Products/Product';

const LatestProducts = ({ latestProductPromise }) => {
    const latestProducts = use(latestProductPromise);

    return (
        <div className='max-w-[1440px] px-5 mx-auto w-full pt-10 md:pt-16 pb-13 md:pb-20'>
            <h2 className='text-[32px] md:text-[48px] font-medium text-center mb-8'> Recent <span className='gradient-text'>Products </span> </h2>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                {latestProducts.map(product =>
                    <Product key={product._id} product={product}></Product>)
                }
            </div>
        </div>
    );
};

export default LatestProducts;