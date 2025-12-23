"use client"
import React, { useState } from 'react'
import usa from '../../assets/footer/USA.png'
import insta from '../../assets/footer/Insta.png'
import linkdln from '../../assets/footer/a.png'
import Gpay from '../../assets/footer/Gpay.png'
import Mastercard from '../../assets/footer/Mastercard.png'
import Paypal from '../../assets/footer/Paypal.png'
import Amex from '../../assets/footer/Amex.png'
import ApplePay from '../../assets/footer/Applepay.png'
import Opay from '../../assets/footer/opay.png'
import arrowDown from '../../assets/header/arrow-left.png'
import './Footer.css'
import Image from 'next/image'

const Footer = () => {
   const [option1, setOption1] = useState(false)
   const [option2, setOption2] = useState(false)
   const [option3, setOption3] = useState(false)
   return (
      <footer className='footer-section'>

         <div className='footer-subscribe-contact-section'>

            <div className='subscribe-container'>
               <h2 className='sub-heading'>Be the first to know</h2>
               <p className='paragraph'>Sign up for updates from mettā muse.</p>
               <div className='subscribe-section'>
                  <input type='email' placeholder='Enter your e-mail...' />
                  <button className='subscribe-btn'>Subscribe</button>
               </div>
            </div>

            <hr className='mobile-separator' />

            <div className='contact-conatiner'>
               <div className='details-container'>
                  <h2 className='sub-heading'>CONTACT US</h2>
                  
                  <p className='paragraph'>+44 221 133 5360</p>
                  <p className='paragraph'>customercare@mettamuse.com</p>
                 
               </div>

               <div className='details-container-mobile'>
                  <h2 className='sub-heading'>CALL US</h2>
                  <ul className='call-lists'>
                  <p className='contact-list'>+44 221 133 5360</p>
                  <li className='contact-list'>customercare@mettamuse.com</li>
                  </ul>
                 
               </div>

            <hr className='mobile-separator' />

               <div className='details-container' style={{ display: 'flex', flexDirection: 'column' }}>
                  <h2 className='sub-heading'>Currency</h2>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                     <Image src={usa} alt='usa' className='country-icon' />
                     <h3 style={{color:'#FFF', paddingBottom:'8px'}}>.</h3>
                     <h4 className='country-name'>USA</h4>
                  </div>
                  <p className='paragraph-sm'>Transactions will be completed in Euros and a currency reference is available on hover.</p>
                  <div></div>
               </div>
            </div>

         </div>

         <hr className='section-line'/>

         <div className='footer-bottom-section'>
            
            <div className='footer-company-details-section'>

               <div className='footer-details-sections'>
                  <h2 className='sub-heading'>mettā muse</h2>
                  <p className='lists-items'>About Us</p>
                  <p className='lists-items'>Stories</p>
                  <p className='lists-items'>Artisans</p>
                  <p className='lists-items'>Boutiques</p>
                  <p className='lists-items'>Contact Us</p>
                  <p className='lists-items'>EU Compliances Docs</p>
               </div>

            <hr className='mobile-separator' />


               <div className='footer-details-sections'>
                  <h2 className='sub-heading'>Quick Links</h2>
                  <p className='lists-items'>Orders & Shipping</p>
                  <p className='lists-items'>Join/Login as a Seller</p>
                  <p className='lists-items'>Payment & Pricing</p>
                  <p className='lists-items'>Return & Refunds</p>
                  <p className='lists-items'>FAQs</p>
                  <p className='lists-items'>Privacy Policy</p>
                  <p className='lists-items'>Terms & Conditions</p>
               </div>

            <hr className='mobile-separator' />


               <div className='footer-social-card-section'>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                     <h2 className='sub-heading'>FOLLOW US</h2>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Image src={insta} alt="instagram" className='social-icon' />
                        <Image src={linkdln} alt="linkdln" className='social-icon' />
                     </div>
                  </div>
            <hr className='mobile-separator' />

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                     <h2 className='sub-heading'>mettā muse Accepts</h2>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Image src={Gpay} alt="Gpay" className='pay-icon' />
                        <Image src={Mastercard} alt="Mastercard" className='pay-icon' />
                        <Image src={Paypal} alt="Paypal" className='pay-icon' />
                        <Image src={Amex} alt="Amex" className='pay-icon' />
                        <Image src={ApplePay} alt="ApplyPay" className='pay-icon' />
                        <Image src={Opay} alt="Opay" className='pay-icon' />
                     </div>
                  </div>
               </div>




            </div>

            <p className='copyright-text'>Copyright © 2023 mettamuse. All rights reserved.</p>
         </div>

         <div className='footer-bottom-section-mobile'>
            
            <div className='footer-company-details-section'>

               <div className='footer-details-sections'>
                  <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                       <h2 className='sub-heading'>mettā muse</h2>
                     <Image onClick={() => setOption1(prev => !prev)}
                     style={{ 
                transform: option1 ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.3s ease',
                cursor: 'pointer'
              }} src={arrowDown} alt="arrow-down" className='arrowDown' />
                  </div>
                  {option1 && <div>
                  <p className='lists-items'>About Us</p>
                  <p className='lists-items'>Stories</p>
                  <p className='lists-items'>Artisans</p>
                  <p className='lists-items'>Boutiques</p>
                  <p className='lists-items'>Contact Us</p>
                  <p className='lists-items'>EU Compliances Docs</p>
                  </div>}
                  
               </div>

            <hr className='mobile-separator' />


               <div className='footer-details-sections'>
                  <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                     <h2 className='sub-heading'>Quick Links</h2> 
                     <Image onClick={() => setOption2(prev => !prev)} style={{ 
                transform: option2 ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.3s ease',
                cursor: 'pointer'
              }} src={arrowDown} alt="arrow-down" className='arrowDown' />
                  </div>
                  {option2 && <div><p className='lists-items'>Orders & Shipping</p>
                  <p className='lists-items'>Join/Login as a Seller</p>
                  <p className='lists-items'>Payment & Pricing</p>
                  <p className='lists-items'>Return & Refunds</p>
                  <p className='lists-items'>FAQs</p>
                  <p className='lists-items'>Privacy Policy</p>
                  <p className='lists-items'>Terms & Conditions</p></div>}
                  
               </div>

            <hr className='mobile-separator' />


               <div className='footer-social-card-section'>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                     <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                     <h2 className='sub-heading'>FOLLOW US</h2>
                     <Image style={{ 
                transform: option3 ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.3s ease',
                cursor: 'pointer'
              }} onClick={() => {setOption3(prev => !prev)}} src={arrowDown} alt="arrow-down" className='arrowDown' />
                  </div>
                     {option3 && <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Image src={insta} alt="instagram" className='social-icon' />
                        <Image src={linkdln} alt="linkdln" className='social-icon' />
                     </div> }
                     
                  </div>
            <hr className='mobile-separator' />

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                     <h2 className='sub-heading'>mettā muse Accepts</h2>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Image src={Gpay} alt="Gpay" className='pay-icon' />
                        <Image src={Mastercard} alt="Mastercard" className='pay-icon' />
                        <Image src={Paypal} alt="Paypal" className='pay-icon' />
                        <Image src={Amex} alt="Amex" className='pay-icon' />
                        <Image src={ApplePay} alt="ApplyPay" className='pay-icon' />
                        <Image src={Opay} alt="Opay" className='pay-icon' />
                     </div>
                  </div>
               </div>




            </div>

            <p className='copyright-text'>Copyright © 2023 mettamuse. All rights reserved.</p>
         </div>

      </footer>
   )
}

export default Footer
