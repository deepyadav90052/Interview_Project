import React from 'react';
import { NavigationIcon, DestinationDeco } from './icons';
import Img1 from "../assets/Img1.png";
import Img2 from "../assets/Img2.png";
import Img3 from "../assets/Img3.png";

const DestinationCard = ({ image, title, price, duration }) => (
    <div className="bg-white rounded-3xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden group">
        <div className="overflow-hidden rounded-t-3xl">
            <img src={image} alt={title} className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500" />
        </div>
        <div className="p-6">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-poppins text-lg font-medium text-brand-text">{title}</h3>
                <span className="font-poppins text-brand-text">{price}</span>
            </div>
            <div className="flex items-center text-brand-text">
                <NavigationIcon />
                <span className="font-poppins text-base ml-2">{duration}</span>
            </div>
        </div>
    </div>
);

const Destinations = () => {
    const destinations = [
        {
            image: Img2,
            title: "Rome, Italy",
            price: "$5,42k",
            duration: "10 Days Trip"
        },
        {
            image: Img1,
            title: "London, UK",
            price: "$4.2k",
            duration: "12 Days Trip"
        },
        {
            image: Img3,
            title: "Full Europe",
            price: "$15k",
            duration: "28 Days Trip"
        }
    ];

    return (
        <section id="destinations" className="py-20 relative">
            <div className="absolute top-1/2 right-0 -translate-y-1/2 -z-10 pointer-events-none">
                <DestinationDeco />
            </div>
            <div className="container mx-auto px-6 lg:px-20">
                <div className="text-center mb-16">
                    <h3 className="font-poppins text-lg text-brand-text uppercase tracking-widest mb-2">Top Selling</h3>
                    <h2 className="font-volkhov text-4xl md:text-5xl font-bold text-brand-blue-dark">Top Destinations</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {destinations.map((destination, index) => (
                        <DestinationCard key={index} {...destination} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Destinations;
