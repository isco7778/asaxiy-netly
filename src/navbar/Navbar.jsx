import React from 'react'
import "./Navbar.css"
import { IoIosSearch } from 'react-icons/io'
import { IoBagCheckOutline } from 'react-icons/io5'
import { CiCreditCard2, CiHeart, CiUser } from 'react-icons/ci'
import { FaBars } from 'react-icons/fa'
import { CgBrowser, CgTrack } from 'react-icons/cg'
import { BiBasket, BiCard } from 'react-icons/bi'
import { GiCaravan, GiScales } from 'react-icons/gi'
import { SlBasket } from 'react-icons/sl'
import { MdLanguage } from 'react-icons/md'

function Navbar() {
  return (
    <>
     <nav>
            <div className="navbar_top">
                <div className="nav_logo">
                    <img src="https://img.hhcdn.ru/employer-logo/7183120.png" alt="" />
                     <h2>asaxiy</h2>
                </div>
                <button className='nav_btn'>
                    <span><FaBars/></span>
                    Katalog
                </button>
                <div className="nav_search">
                    <input type="search" placeholder='Maxsulotlar va turkumlar izlash'/>
                    <button className='search_btn'><IoIosSearch/></button>
                </div>
                <div className="span">

                <span className='nav_page1'>
                    <GiScales />
                   Taqqoslash
                </span>
                 
                <span className='nav_page1'>
                    <CiCreditCard2 />
                    Tolov
                </span>

                <span className='nav_page'>
                    <GiCaravan />
                    Trec
                </span>

                <span className='nav_page1'>
                    <SlBasket />
                    Savatcha
                </span>
                 
                <span className='nav_page1'>
                    <CiHeart/>
                    Sevimlilar
                </span>

                <span className='nav_page'>
                    <MdLanguage />
                    русский
                </span>
                <span className='nav_page'>
                    <CiUser/>
                    kirish
                </span>
                </div>
            </div>
            <div className="navbar_bottom"></div>
        </nav>
    </>
  )
}

export default Navbar