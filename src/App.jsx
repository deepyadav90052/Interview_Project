import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Destinations from './components/Destinations';
import BookingSteps from './components/BookingSteps';
import Testimonials from './components/Testimonials';
import Partners from './components/Partners';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import { PlusPattern } from './components/icons';

function App() {
    return (
        <div className="min-h-screen bg-white relative overflow-hidden">
            <Header />
            <main>
                <Hero />
                <div className="relative">
                    <div className="absolute top-0 right-0 transform translate-x-1/4 -translate-y-1/4 -z-0">
                        <PlusPattern />
                    </div>
                    <Services />
                    <Destinations />
                </div>
                <BookingSteps />
                <Testimonials />
                <Partners />
                <Newsletter />
            </main>
            <Footer />
        </div>
    );
}

export default App;
