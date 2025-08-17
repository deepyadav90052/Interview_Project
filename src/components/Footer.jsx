import React from 'react';
import { FacebookIcon, InstagramIcon, TwitterIcon } from './icons';
import GooglePlay from '../assets/GooglePlay.png';
import PlayStore from '../assets/PlayStore.png';

const Footer = () => {
    return (
        <footer className="bg-white pt-32 pb-8">
            <div className="container mx-auto px-6 lg:px-20">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-y-10 gap-x-8 mb-12">
                    <div className="col-span-2 lg:col-span-2">
                        <h3 className="text-4xl font-medium font-poppins text-brand-blue-dark mb-4">Jadoo.</h3>
                        <p className="font-poppins text-brand-text text-sm max-w-xs">
                            Book your trip in minute, get full Control for much longer.
                        </p>
                    </div>
                    
                    <div className="col-span-1">
                        <h4 className="font-poppins text-xl font-bold text-black mb-6">Company</h4>
                        <ul className="space-y-3">
                            <li><a href="#" className="font-poppins text-brand-text hover:text-brand-orange transition-colors">About</a></li>
                            <li><a href="#" className="font-poppins text-brand-text hover:text-brand-orange transition-colors">Careers</a></li>
                            <li><a href="#" className="font-poppins text-brand-text hover:text-brand-orange transition-colors">Mobile</a></li>
                        </ul>
                    </div>
                    
                    <div className="col-span-1">
                        <h4 className="font-poppins text-xl font-bold text-black mb-6">Contact</h4>
                        <ul className="space-y-3">
                            <li><a href="#" className="font-poppins text-brand-text hover:text-brand-orange transition-colors">Help/FAQ</a></li>
                            <li><a href="#" className="font-poppins text-brand-text hover:text-brand-orange transition-colors">Press</a></li>
                            <li><a href="#" className="font-poppins text-brand-text hover:text-brand-orange transition-colors">Affiliates</a></li>
                        </ul>
                    </div>
                    
                    <div className="col-span-1">
                        <h4 className="font-poppins text-xl font-bold text-black mb-6">More</h4>
                        <ul className="space-y-3">
                            <li><a href="#" className="font-poppins text-brand-text hover:text-brand-orange transition-colors">Airlinefees</a></li>
                            <li><a href="#" className="font-poppins text-brand-text hover:text-brand-orange transition-colors">Airline</a></li>
                            <li><a href="#" className="font-poppins text-brand-text hover:text-brand-orange transition-colors">Low fare tips</a></li>
                        </ul>
                    </div>

                    <div className="col-span-2 md:col-span-1">
                        <div className="flex items-center space-x-4 mb-4">
                           <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-md group">
                                <FacebookIcon />
                            </a>
                             <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 text-white shadow-md group">
                                <InstagramIcon />
                            </a>
                             <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-md group">
                                <TwitterIcon />
                            </a>
                        </div>
                        <p className="font-poppins text-brand-text text-lg mb-4">Discover our app</p>
                        <div className="flex space-x-2">
                            <a href="#"><img src={GooglePlay} alt="Google Play" className="h-10"/></a>
                            <a href="#"><img src={PlayStore} alt="Apple Store" className="h-10"/></a>
                        </div>
                    </div>
                </div>
                
                <div className="mt-12 pt-8 text-center">
                    <p className="font-poppins text-brand-text text-sm">All rights reserved@jadoo.co</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
