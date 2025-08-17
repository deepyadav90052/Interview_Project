
import React from 'react';
import { DecoreUnderline } from './icons';
import HeroImg from '../assets/Hero.png';
import PlaneImg from '../assets/plane.png';
import DecoreCopyImg from '../assets/Decore-copy.png';

const PlayButton = () => (
  <button className="relative flex items-center justify-center w-14 h-14 bg-brand-orange rounded-full shadow-play-button cursor-pointer group transition-transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-brand-orange/50">
    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="18" viewBox="0 0 15 18" fill="none">
      <path d="M15 9L0 17.6603L0 0.339746L15 9Z" fill="white"/>
    </svg>
  </button>
);

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-24 xl:pt-32 overflow-hidden">
      <div className="absolute top-0 right-0 w-[55vw] z-0 pointer-events-none">
        <img src={DecoreCopyImg} alt="" aria-hidden="true" className="w-full h-auto" />
      </div>

      <div className="container mx-auto px-6 lg:px-20 relative">
        <img src={PlaneImg} alt="Plane" className="absolute top-20 right-1/2 lg:right-[45%] w-32 animate-pulse z-20" />
        <img src={PlaneImg} alt="Plane" className="absolute top-32 right-20 w-32 animate-pulse hidden md:block z-20" />

        <div className="flex flex-col lg:flex-row items-center">
          <div className="lg:w-[45%] text-center lg:text-left mb-12 lg:mb-0">
            <h2 className="font-bold text-xl text-brand-orange uppercase mb-6 tracking-wider">
              Best Destinations around the world
            </h2>
            <h1 className="font-volkhov text-5xl md:text-6xl lg:text-7xl xl:text-[84px] font-bold text-brand-blue-dark leading-tight lg:leading-[89px] tracking-tighter mb-8">
              Travel, <span className="relative inline-block">enjoy<DecoreUnderline /></span> and live a new and full life
            </h1>
            <p className="font-poppins text-brand-text leading-loose mb-8 max-w-md mx-auto lg:mx-0">
              Built Wicket longer admire do barton vanity itself do in it. Preferred to sportsmen it engrossed listening.
              Park gate sell they west hard for the.
            </p>
            <div className="flex justify-center lg:justify-start items-center space-x-6">
              <a href="#" className="bg-brand-yellow text-white px-7 py-4 rounded-lg shadow-cta hover:bg-opacity-90 transition-all font-medium">
                Find out more
              </a>
              <div className="flex items-center space-x-4">
                <PlayButton />
                <span className="text-brand-text font-medium">Play Demo</span>
              </div>
            </div>
          </div>

          <div className="lg:w-[55%] mt-12 lg:mt-0 flex justify-center lg:justify-end">
            <div className="relative w-[90%] lg:w-full max-w-3xl z-10">
              <img src={HeroImg} alt="Traveller with a backpack looking at a mountain range" className="w-full h-auto" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

