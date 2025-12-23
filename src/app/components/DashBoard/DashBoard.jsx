"use client"
import React, { useEffect, useState } from 'react'
import './DashBoard.css'
import Image from 'next/image'
import leftArrow from '../../assets/dashboard/arrow-left.png'
import axios from 'axios'
import Sidebar from '../Sidebar/Sidebar'
import ProductCard from '../ProductCard/ProductCard'
import arrowDown from '../../assets/header/arrow-left.png'
import tick from '../../assets/dashboard/Tick.png'

const DashBoard = () => {
    const [products, setProducts] = useState([])
    const [showFilter, setShowFilter] = useState(true)
    const [showSort, setShowSort] = useState(false)
    const [selectedSort, setSelectedSort] = useState('RECOMMENDED')

    const sortOptions = [
      'RECOMMENDED',
      'NEWEST FIRST',
      'POPULAR',
      'PRICE : HIGH TO LOW',
      'PRICE : LOW TO HIGH'
    ]

    const fetchProduct = async () => {
       try {
         const response = await axios.get('https://fakestoreapi.com/products')
         console.log(response)
         if(response.status === 200){
            setProducts(response.data)
         }
       } catch (error) {
        console.log(error)
       }
   }
 
 useEffect(() => {
   fetchProduct()
 }, [])

 const handleFilterToggle = () => {
  setShowFilter(prev => !prev)
 }

 const handleSortToggle = () => {
  setShowSort(prev => !prev)
 }

 const handleSortSelect = (option) => {
  setSelectedSort(option)
  setShowSort(false)
 }

 console.log(products)
  return (
    <div className='dashboard-section'>
       <div className='home-para'>
        <h2 className=''>HOME  |  <span className='active'>SHOP</span></h2>
       </div>
       
       <div className='dashboard-description-container'>
           <h1 className='heading'>DISCOVER OUR PRODUCTS</h1>
           <p className='description'>Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus scelerisque. Dolor integer scelerisque nibh amet mi ut elementum dolor.</p>
       </div> 
       
       <div className='dashboard-task-bar-container'>

        <div className='section-1-taskbar'>
           <h5 className='items-count'>{products?.length || 0} ITEMS</h5>
           <div style={{display:'flex', alignItems:'center', gap:'4px'}}>
             <Image src={leftArrow} alt="arrow-left" className='left-arrow' />
             <p onClick={handleFilterToggle} className='filter-text'>{`${showFilter ? 'HIDE' : 'SHOW'} FILTER`}</p>
           </div>
        </div>

        <h3 className='mobile-filter-text'>
          FILTER
        </h3>
         

        <div className='sort-container'>
           <div className='sort-selection-container-bar' onClick={handleSortToggle}>
              <h3 className='filter-heading'>{selectedSort}</h3>
              <Image 
                src={arrowDown} 
                alt="arrow-down" 
                className='arrow-down-d'
                style={{
                  transform: showSort ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.3s ease'
                }}
              />
           </div>
           {showSort && (
           <div className='sort-selection-section'>
             {sortOptions.map((option, index) => (
              <>
               {selectedSort === option ? 
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                {selectedSort === option && 
                <Image src={tick} alt='tick' className='tick-image' />}
                <p 
                 key={index}
                 className={`${selectedSort === option && 'active-sort-paragraph'} sort-paragraph`}
                 onClick={() => handleSortSelect(option)}
               >
                 {option}
               </p></div> : <p 
                 key={index}
                 className={`sort-paragraph`}
                 onClick={() => handleSortSelect(option)}
               >
                 {option}
               </p>}
               </>
             ))}
           </div>
           )}
        </div>
       </div>
        
        <main className='dashbaord-main-content-section'>
           <Sidebar showFilter={showFilter} />
           <div className='product-section'>
             {products?.map((product) => (
              <ProductCard product={product} productId={product.id} key={product.id} />
             ))}
           </div>
        </main>
    </div>
  )
}

export default DashBoard