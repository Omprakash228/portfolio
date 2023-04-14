'use client'

import { useState, useEffect } from 'react';
import { Inter } from 'next/font/google';

import './page.css';
import './images.css';
import Profile from './components/Profile';
import DevHome from './components/DevHome';
import ThreeDHome from './components/ThreeDHome';

const inter = Inter({ weight: ['400', '600', '900'], subsets: ['latin'] })

export default function Home() {
  const [index, setIndex] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const scrollDelay = 500;
  const compLength = 3;
  let prevScroll = new Date().valueOf();
  const imageOffset = [-65, -50, -35];

  function nextSlide() {
    setIndex((prevIndex) => prevIndex == compLength - 1 ? prevIndex : prevIndex + 1)
  }

  function prevSlide() {
    setIndex((prevIndex) => prevIndex == 0 ? 0 : prevIndex - 1)
  }

  function handleScroll(event: any) {
    const elapsedTime = new Date().valueOf() - prevScroll;

    if (!isScrolled || (isScrolled && elapsedTime > scrollDelay)) {
      prevScroll = new Date().valueOf();
      setIsScrolled(true);
      if (event.deltaY > 0)
        nextSlide();
      else
        prevSlide();
    }
  }

  return (
    <main className={`${inter.className}`}>
      <div className="homeContainer" onWheel={handleScroll}>
        <div className="componentContainer" style={{ transform: `translate3d(${-index * 100}%, 0, 0)` }}>
          <div className="component">
            <div className="component-img image img-profile" style={{ transform: `translateX(${imageOffset[index]}%)` }}></div>
            <Profile></Profile>
          </div>
          <div className="component">
            <div className="component-img image img-dev" style={{ transform: `translateX(${imageOffset[index]}%)` }}></div>
            <DevHome></DevHome>
          </div>
          <div className="component">
            <div className="component-img image img-3d" style={{ transform: `translateX(${imageOffset[index]}%)` }}></div>
            <ThreeDHome></ThreeDHome>
          </div>
        </div>
      </div>
      <div className="buttonContainer">
        <div className="align-left">{
          index == 0
            ? <div className='icon icon-left-disabled'></div>
            : <div className='icon icon-left' onClick={prevSlide}></div>
        }</div>

        <div className="align-center">
          <div>01</div>
          <div className="sliderContainer">
            <div className="slider" style={{ width: `${(index + 1) / compLength * 100}%` }}></div>
          </div>
          <div>{compLength.toString().padStart(2, '0')}</div>
        </div>

        <div className="align-right">{
          index == compLength - 1
            ? <div className='icon icon-right-disabled'></div>
            : <div className='icon icon-right' onClick={nextSlide}></div>
        }</div>
      </div>
    </main>
  )
}
