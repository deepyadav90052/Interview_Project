import React from 'react';
import { ServiceDeco } from './icons';
import Group48 from "../assets/Group48.png";
import Group49 from "../assets/Group49.png";
import Group50 from "../assets/Group50.png";
import Group51 from "../assets/Group51.png";

const ServiceCard = ({ icon, title, description, isActive }) => (
    <div className={`relative text-center p-8 rounded-3xl transition-all duration-300 group hover:-translate-y-4 hover:shadow-card z-10 ${isActive ? 'bg-white shadow-card' : 'bg-transparent'}`}>
        <div className="flex justify-center mb-6 h-20 items-end">
            {icon}
        </div>
        <h3 className="font-open-sans text-xl font-semibold text-brand-blue-dark mb-4">{title}</h3>
        <p className="font-poppins text-brand-text leading-relaxed">{description}</p>
        {isActive && (
            <div className="absolute -bottom-[25px] left-1/2 -translate-x-1/2 w-[100px] h-[100px] z-[-1]">
                <ServiceDeco />
            </div>
        )}
    </div>
);

const Services = () => {
    const services = [
        {
            icon: <img src={Group48} alt="Calculated Weather" className="h-20 mx-auto" />,
            title: "Calculated Weather",
            description: "Built Wicket longer admire do barton vanity itself do in it."
        },
        {
            icon: <img src={Group49} alt="Best Flights" className="h-20 mx-auto" />,
            title: "Best Flights",
            description: "Engrossed listening. Park gate sell they west hard for the.",
            isActive: true
        },
        {
            icon: <img src={Group50} alt="Local Events" className="h-20 mx-auto" />,
            title: "Local Events",
            description: "Barton vanity itself do in it. Preferred to men it engrossed listening."
        },
        {
            icon: <img src={Group51} alt="Customization" className="h-20 mx-auto" />,
            title: "Customization",
            description: "We deliver outsourced aviation services for military customers."
        }
    ];

    return (
        <section id="services" className="py-20 relative">
            <div className="container mx-auto px-6 lg:px-20">
                <div className="text-center mb-16">
                    <h3 className="font-poppins text-lg text-brand-text uppercase tracking-widest mb-2">Category</h3>
                    <h2 className="font-volkhov text-4xl md:text-5xl font-bold text-brand-blue-dark">We Offer Best Services</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                    {services.map((service, index) => (
                        <ServiceCard key={index} {...service} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
