import About from '@/components/About'
import { Campaigns } from '@/components/Campaigns'
import Carusel from '@/components/Carusel'
import Customers from '@/components/Customers'
import Reservasion from '@/components/Reservasion'
import MenuWrappers from '@/components/products/meniwrapper'
import React from 'react'

const Home = ({ categoryList, productList }) => {
  return (
    <>
      <Carusel/>
      <Campaigns/>
      <MenuWrappers categoryList={categoryList} productList={productList}/>
      <About/>
      <Reservasion/>
      <Customers/>
    </>
  )
}

export default Home
