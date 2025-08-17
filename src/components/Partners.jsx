import React from 'react';
import logo1 from '../assets/logo1.png';
import logo2 from '../assets/logo2.png';
import logo3 from '../assets/logo3.png';
import logo4 from '../assets/logo4.png';

const Partners = () => {
    const partners = [
        { src: logo1, alt: "Axon" },
        { src: logo2, alt: "Jetstar" },
        { src: logo1, alt: "Expedia" },
        { src: logo3, alt: "Qantas" },
        { src: logo4, alt: "Alitalia" }
    ];

    return (
        <section className="py-8 lg:py-4">
            <div className="container mx-auto px-6 lg:px-20">
                <div className="flex flex-wrap justify-around items-center gap-y-8 gap-x-4">
                    {partners.map((partner, index) => (
                        <div key={index} className="flex items-center justify-center p-2 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-auto">
                            <img src={partner.src} alt={partner.alt} className="h-8 md:h-10 object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Partners;
