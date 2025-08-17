import React, { useState, useEffect } from 'react';
import LogoImg from "../assets/Logo.png";


const MenuIcon = () => (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="12" width="16" height="2" fill="#212832"/>
        <rect x="10" y="17" width="16" height="2" fill="#212832"/>
        <rect x="10" y="22" width="16" height="2" fill="#212832"/>
    </svg>
);

const XIcon = () => (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M26 10L10 26" stroke="#212832" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10 10L26 26" stroke="#212832" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);


const NavLinks = ({ className, onItemClick }) => (
    <nav className={className}>
        <a href="#destinations" onClick={onItemClick} className="text-brand-text-dark hover:text-brand-orange transition-colors">Destinations</a>
        <a href="#" onClick={onItemClick} className="text-brand-text-dark hover:text-brand-orange transition-colors">Hotels</a>
        <a href="#" onClick={onItemClick} className="text-brand-text-dark hover:text-brand-orange transition-colors">Flights</a>
        <a href="#booking" onClick={onItemClick} className="text-brand-text-dark hover:text-brand-orange transition-colors">Bookings</a>
        <a href="#" onClick={onItemClick} className="text-brand-text-dark hover:text-brand-orange transition-colors">Login</a>
        <a href="#" onClick={onItemClick} className="px-5 py-2 border border-brand-text-dark rounded-md text-brand-text-dark hover:bg-brand-text-dark hover:text-white transition-colors">Sign up</a>
        <div className="flex items-center cursor-pointer">
            <span className="text-brand-text-dark font-bold">EN</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="10" height="6" viewBox="0 0 10 6" fill="none" className="ml-2">
                <path d="M0.5 1L5 5L9.5 1" stroke="#212832" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
        </div>
    </nav>
);

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const closeMenu = () => setIsOpen(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md' : 'bg-transparent'}`}>
            <div className="container mx-auto px-6 lg:px-20 flex justify-between items-center h-24">
                <div className="w-28">
                <a href="#">
                <img src={LogoImg} alt="Logo" className="h-12 w-auto" />
                </a>
                </div>
                <div className="hidden lg:flex items-center space-x-8">
                    <NavLinks className="flex items-center space-x-8 font-poppins text-[17px]" />
                </div>
                <div className="lg:hidden">
                    <button onClick={() => setIsOpen(!isOpen)} className="text-brand-blue-dark z-50 relative">
                        {isOpen ? <XIcon /> : <MenuIcon />}
                    </button>
                </div>
            </div>
            {isOpen && (
                <div className="lg:hidden fixed inset-0 bg-white/95 backdrop-blur-sm flex flex-col items-center justify-center animate-fade-in-up z-40" onClick={closeMenu}>
                    <NavLinks className="flex flex-col items-center space-y-8 text-xl" onItemClick={closeMenu} />
                </div>
            )}
        </header>
    );
};

export default Header;
