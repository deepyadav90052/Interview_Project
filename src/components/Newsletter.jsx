import React from 'react';
import { SendIcon, PlusPatternRotated } from './icons';

const Newsletter = () => {
    return (
        <section className="py-20 relative">
            <div className="container mx-auto px-6 lg:px-20 relative">
                <div className="absolute top-0 right-0 -z-10">
                    <SendIcon />
                </div>
                <div className="absolute -bottom-20 -left-24 w-52 h-52 -z-10">
                    <PlusPatternRotated />
                </div>
                <div className="bg-newsletter-bg/20 rounded-tl-[129px] rounded-xl lg:rounded-tl-[129px] lg:rounded-2xl p-8 md:p-16 text-center relative z-10 overflow-hidden">
                    <div className="absolute top-0 right-0 -z-10 opacity-20">
                        <SendIcon />
                    </div>
                     <div className="absolute -bottom-16 -right-20 -z-10 transform rotate-180">
                        <SendIcon />
                    </div>
                    <h2 className="font-poppins text-2xl md:text-3xl font-semibold text-brand-text mb-10 max-w-3xl mx-auto">
                        Subscribe to get information, latest news and other
                        interesting offers about Jadoo
                    </h2>
                    <form className="flex flex-col md:flex-row justify-center items-center gap-6 max-w-xl mx-auto">
                        <div className="relative flex-1 w-full">
                            <div className="absolute left-6 top-1/2 transform -translate-y-1/2 pointer-events-none">
                                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="18" viewBox="0 0 21 18" fill="none">
                                    <path d="M18.999 0H2.99902C1.89902 0 0.999023 0.9 0.999023 2L1.00902 16C1.00902 17.1 1.89902 18 2.99902 18H18.999C20.099 18 20.999 17.1 20.999 16V2C20.999 0.9 20.099 0 18.999 0ZM18.999 4L10.999 9L2.99902 4V2L10.999 7L18.999 2V4Z" fill="#39425D"/>
                                </svg>
                            </div>
                            <input 
                                type="email" 
                                placeholder="Your email" 
                                className="w-full pl-14 pr-6 py-5 rounded-lg border-transparent bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange"
                            />
                        </div>
                        <button type="submit" className="bg-button-subscribe text-white px-7 py-5 rounded-lg hover:shadow-lg transition-all w-full md:w-auto font-semibold">
                            Subscribe
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Newsletter;
