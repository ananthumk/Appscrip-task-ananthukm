"use client"
import Image from 'next/image'
import React, { useState } from 'react'
import fav from '../../assets/header/heart.png'
import './ProductCard.css'

const ProductCard = ({ product, productId }) => {
  const [isFavorited, setIsFavorited] = useState(false)
  const [imageSrc, setImageSrc] = useState(product.image)  

  const toggleFavorite = () => {
    setIsFavorited(!isFavorited)
  }

  const handleImageError = () => {
    setImageSrc('/path/to/placeholder.jpg')  
  }

  return (
    <div key={productId} className='product-card'>
      <div className="image-container">
        <Image 
          src={imageSrc} 
          alt={product.title} 
          fill
          objectFit="contain" 
          className="product-image" 
          onError={handleImageError}  
        />
      </div>
      <h4 className='product-title'>{product.title}</h4>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <p className='signin-text'><span style={{ textDecoration: 'underline' }}>Sign in</span> or Create an account to see pricing</p>
        <Image 
          src={fav} 
          alt="fav-icon" 
          className={isFavorited ? 'fav-active-icon' : 'fav-icon'} 
          width={20} 
          height={20} 
          onClick={toggleFavorite}
        />
      </div>
    </div>
  )
}

export default ProductCard