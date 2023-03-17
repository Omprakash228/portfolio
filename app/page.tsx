'use client'

import { useState, useEffect } from 'react';
import { Inter } from 'next/font/google'

import styles from './page.module.css'
import Profile from './components/Profile';
import DevHome from './components/DevHome';
import ThreeDHome from './components/ThreeDHome';

const inter = Inter({ subsets: ['latin'] })

export default function Home() { 
  const [index, setIndex] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const scrollDelay = 1000;
  const compLength = 3;  
  let prevScroll = new Date().valueOf();

  function nextSlide() {
    setIndex((prevIndex) => prevIndex == compLength - 1 ? 0 : prevIndex + 1)
  }

  function prevSlide() {
    setIndex((prevIndex) => prevIndex == 0 ? compLength - 1 : prevIndex - 1)
  }

  function handleScroll(event: any) {
    console.log(event);
    const elapsedTime = new Date().valueOf() - prevScroll;

    if(!isScrolled || (isScrolled && elapsedTime > scrollDelay)) {
      prevScroll = new Date().valueOf();
      setIsScrolled(true);
      if(event.deltaY > 0)
        nextSlide();
      else 
        prevSlide();
    }
  }

  return (
    <main>
      <div className={styles.homeContainer} onWheel={handleScroll}>
        <div className={styles.componentContainer} style={{ transform: `translate3d(${-index * 100}%, 0, 0)` }}>
          <Profile></Profile>
          <DevHome></DevHome>
          <ThreeDHome></ThreeDHome>
        </div>
      </div>
      <div>
        <button onClick={prevSlide}>Previous</button>
        <button onClick={nextSlide}>Next</button>
      </div>
    </main>
  )
}
