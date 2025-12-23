
import React from "react";
import Image from "next/image";

import LogoIcon from "../../assets/header/icon.png";
import Logo from "../../assets/header/LOGO.png";
import heart from "../../assets/header/heart.png";
import search from "../../assets/header/search-normal.png";
import cart from "../../assets/header/shopping-bag.png";
import profile from "../../assets/header/profile.png";
import arrowDown from "../../assets/header/arrow-left.png";
import menu from '../../assets/header/menu.png'

import "./Header.css";

const Header = () => {
  return (
    <header className="header-section">
      <div className="header-container">
        <div className="header-logo-section">
          <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
             <Image src={menu} alt="menu" className="menu-icon" />
             <Image src={LogoIcon} alt="logo-icon" className="logo-icon" />
          </div>
          
          <Image src={Logo} alt="logo" className="logo" />
          <div className="logos-section">
            <Image src={search} alt="search" className="icons" />
            <Image src={heart} alt="heart" className="icons" />
            <Image src={cart} alt="shopping-cart" className="icons" />
            <Image src={profile} alt="profile" className="icons profile-icon" />
            <div className="lang-selection">
              <h1 className="eng-lg">ENG</h1>
              <Image src={arrowDown} alt="arrow-down" className="arrow-icon" />
            </div>
          </div>
        </div>

        <div className="taglist-section">
          <ul className="lists">
            <li className="list-item">SHOP</li>
            <li className="list-item">SKILLS</li>
            <li className="list-item">STORIES</li>
            <li className="list-item">ABOUT</li>
            <li className="list-item">CONTACT US</li>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Header;
