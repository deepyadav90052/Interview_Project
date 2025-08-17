import React from 'react';
import { ChevronUp, ChevronDown } from './icons';
import Image from "../assets/Image.png";

const Testimonials = () => {
    return (
        <section id="testimonials" className="py-20 relative">
            <div className="container mx-auto px-6 lg:px-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="text-center lg:text-left lg:pr-12">
                        <h3 className="font-poppins text-lg text-brand-text uppercase tracking-widest mb-2">Testimonials</h3>
                        <h2 className="font-volkhov text-4xl md:text-5xl font-bold text-brand-blue-dark mb-20 leading-snug">What people say about Us.</h2>
                        <div className="flex space-x-4 justify-center lg:justify-start">
                            <div className="w-3 h-3 bg-brand-blue-dark rounded-full"></div>
                            <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                            <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="absolute -top-12 -right-12 flex flex-col space-y-12">
                           <button className="text-gray-400 hover:text-brand-blue-dark transition-colors focus:outline-none"><ChevronUp /></button>
                           <button className="text-gray-400 hover:text-brand-blue-dark transition-colors focus:outline-none"><ChevronDown /></button>
                        </div>
                        <div className="relative z-10">
                            <div className="bg-white rounded-xl shadow-testimonial p-8 relative">
                                <img src={Image} alt="Mike Taylor" className="absolute -top-8 -left-8 w-16 h-16 rounded-full object-cover border-4 border-white" />
                                <p className="font-poppins text-brand-text leading-relaxed mb-6">"On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no."</p>
                                <h4 className="font-poppins text-lg font-semibold text-brand-blue-dark">Mike Taylor</h4>
                                <p className="font-poppins text-brand-text text-sm">Lahore, Pakistan</p>
                            </div>
                        </div>
                         <div className="absolute -bottom-10 -right-10 bg-white rounded-xl shadow-testimonial p-8 relative z-0 opacity-50 hidden xl:block">
                                <p className="font-poppins text-brand-text leading-relaxed mb-6">"On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no."</p>
                                <h4 className="font-poppins text-lg font-semibold text-brand-blue-dark">Chris Thomas</h4>
                                <p className="font-poppins text-brand-text text-sm">CEO of Red Button</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
