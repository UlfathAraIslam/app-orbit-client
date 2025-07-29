import React from 'react';
import Banner from './Banner';
import FeaturedProducts from './FeaturedProducts';
import TrendingProducts from './TrendingProducts';
import Coupons from '../../Dashboard/Admin/Coupon/Coupons';

const Home = () => {
    return (
        <div>
            <Banner/>
            <FeaturedProducts/>
            <TrendingProducts/>
            <Coupons/>
        </div>
    );
};

export default Home;