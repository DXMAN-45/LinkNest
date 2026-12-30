"use client";

import { useEffect, useState } from "react";


import React from 'react'
import Link from 'next/link'
const Navbar = ({ scrollAbsolute = false }) => {

    const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!scrollAbsolute) return;

    const handleScroll = () => {
       const scrollPosition = window.scrollY;

      const totalScrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      setScrolled(scrollPosition / totalScrollableHeight > 0.5);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrollAbsolute]);



  return (
    <header className={`flex justify-center items-center ${
        scrollAbsolute && scrolled
          ? "absolute"
          : "fixed"
      } w-[80vw] rounded-full top-10 right-[10vw] bg-navy z-10`}>
        <nav className='flex justify-between items-center w-full px-10 py-4'>
            <div className="logo flex gap-1.5 items-center text-2xl cursor-default">LinkNest <img src="/logo.png" alt="logo" width="40" /></div>
            <ul className="nav-links flex gap-12 text-lg ">
                <Link className='cursor-pointer hover:text-accent hover:underline active:scale-95' href="/">Home</Link>
                <Link className='cursor-pointer hover:text-accent hover:underline active:scale-95' href="/about">About</Link>
                <Link className='cursor-pointer hover:text-accent hover:underline active:scale-95' href="/contact">Contact</Link>
                <Link className='cursor-pointer hover:text-accent hover:underline active:scale-95' href="/services">Services</Link>
                <Link className='cursor-pointer hover:text-accent hover:underline active:scale-95' href="/prices">Prices</Link>
            </ul>
            <div className="signup flex items-center gap-4">
                <button className='cursor-pointer py-2 px-4  bg-border rounded-full hover:brightness-110 active:scale-95'>Sign Up</button>
                <button className='cursor-pointer py-2 px-4 bg-accent rounded-full hover:brightness-110 active:scale-95'>Log In</button>
            </div>
        </nav>
    </header>
  )
}

export default Navbar