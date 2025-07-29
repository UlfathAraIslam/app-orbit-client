import React from 'react';
import Banner from './Banner';
import FeaturedProducts from './FeaturedProducts';
import TrendingProducts from './TrendingProducts';
import Coupons from '../../Dashboard/Admin/Coupon/Coupons';
import WhyChooseUs from './WhyChooseUs';
import HowItWorks from './HowItWorks';

const Home = () => {
    return (
        <div>
            <Banner/>
            <FeaturedProducts/>
            <TrendingProducts/>
            <Coupons/>
            <WhyChooseUs/>
            <HowItWorks/>
        </div>
    );
};

export default Home;