import AllProducts from '@/components/product/AllProducts';
import Banner from '@/components/homepage/Banner';
import React from 'react';
import HomeSections from '@/components/home/HomeSections';

const Home = () => {
  return (
    <div className='bg-base-200 dark:bg-dark-bg'>
      <Banner></Banner>
      <AllProducts></AllProducts>
      <HomeSections products={[]}></HomeSections>
    </div>
  );
};

export default Home;