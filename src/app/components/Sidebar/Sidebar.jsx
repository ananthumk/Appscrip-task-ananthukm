import React, { useState } from 'react'
import arrow from '../../assets/header/arrow-left.png'
import './Sidebar.css'
import Image from 'next/image'

const initialCategories = [
    {id: 1, heading: 'Ideal For', category: 'All', open: false},
    {id: 2, heading: 'Occasion', category: 'All', open: false},
    {id: 3, heading: 'Work', category: 'All', open: false},
    {id: 4, heading: 'Fabric', category: 'All', open: false},
    {id: 5, heading: 'Segment', category: 'All', open: false},
    {id: 6, heading: 'Suitable for', category: 'All', open: false},
    {id: 7, heading: 'Raw Materials', category: 'All', open: false},
    {id: 8, heading: 'Pattern', category: 'All', open: false},
]

const Sidebar = ({ showFilter }) => {
  const [categories, setCategories] = useState(initialCategories)

  const handleToggle = (id) => {
    setCategories(categories.map(category => 
      category.id === id 
        ? { ...category, open: !category.open }
        : category
    ))
  }

  if (!showFilter) return null
 
  return (
    <div className='sidebar-section'>
       <div className='sidebar-input-conatiner'>
           <input type="checkbox" id='checkbox' className='checkboc-input' />
           <label htmlFor='checkbox' className='input-label'>Customizable</label>
       </div>

       <hr className='separator' />
       
       {categories?.map(category => (
           <div key={category.id} className='category-section'>
        <div className='heading-section'>
            <div style={{display:'flex', flexDirection:'column', gap: '4px'}}>
            <p className='category-sub-heading'>{category.heading}</p>
            <p className='selected-category'>{category.category}</p>
            </div>
            <Image 
              onClick={() => handleToggle(category.id)} 
              src={arrow} 
              alt="arrow" 
              className='arrowIcon' 
              style={{ 
                transform: category.open ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.3s ease',
                cursor: 'pointer'
              }}
            />
        </div>
        {category.open && 
         <div className='category-selection-conatiner'>
            <p className='unselect-text'>Unselect all</p>
            <div className='checkbox-category-conatiner'>
                <input type='checkbox' id={`men-${category.id}`} className='catgeory-checkbox-input' />
                <label htmlFor={`men-${category.id}`} className='category-label'>Men</label>
            </div>
            <div className='checkbox-category-conatiner'>
                <input type='checkbox' id={`women-${category.id}`} className='catgeory-checkbox-input' />
                <label htmlFor={`women-${category.id}`} className='category-label'>Women</label>
            </div>
            <div className='checkbox-category-conatiner'>
                <input type='checkbox' id={`baby-${category.id}`} className='catgeory-checkbox-input' />
                <label htmlFor={`baby-${category.id}`} className='category-label'>Baby & Kids</label>
            </div>
         </div> }
         <hr className='separator' />
       </div>
       ))}
    </div>
  )
}

export default Sidebar