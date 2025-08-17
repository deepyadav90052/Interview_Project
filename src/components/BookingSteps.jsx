import React from 'react';
import { ChooseDestinationIcon, MakePaymentIcon, ReachAirportIcon, BuildingIcon, HeartIcon, TripStepDeco } from './icons';
import Group11 from "../assets/Group11.png";
import Group12 from "../assets/Group12.png";
import Group13 from "../assets/Group13.png";
import MaskGroup from "../assets/MaskGroup.png";
import Rectangle17 from "../assets/Rectangle17.png";
import Building1 from "../assets/Building1.png";
import MapIcon from "../assets/MapIcon.png";
import Send from "../assets/Send.png";
import Leaf from "../assets/LEAF.png";

const StepCard = ({ icon, title, description }) => (
    <div className="flex items-center space-x-5">
        <div className="flex-shrink-0">
            <img src={icon} alt={title} className="w-12 h-12 object-contain" />
        </div>
        <div>
            <h3 className="font-poppins text-base font-bold text-brand-text mb-1">{title}</h3>
            <p className="font-poppins text-base text-brand-text leading-tight max-w-xs">{description}</p>
        </div>
    </div>
);


const BookingSteps = () => {
    const steps = [
        {
            icon: Group13,
            title: "Choose Destination",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus."
        },
        {
            icon: Group12,
            title: "Make Payment",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus."
        },
        {
            icon: Group11,
            title: "Reach Airport on Selected Date",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus."
        }
    ];

    return (
        <section id="booking" className="py-20">
            <div className="container mx-auto px-6 lg:px-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="text-center lg:text-left">
                        <h3 className="font-poppins text-lg text-brand-text mb-3">Easy and Fast</h3>
                        <h2 className="font-volkhov text-4xl md:text-5xl font-bold text-brand-blue-dark mb-8 leading-snug">Book Your Next Trip In 3 Easy Steps</h2>
                        <div className="space-y-8">
                            {steps.map((step, index) => (
                                <StepCard key={index} {...step} />
                            ))}
                        </div>
                    </div>
                    <div className="relative flex justify-center lg:justify-end">
                        <div className="relative w-full max-w-sm">
                            <div className="absolute -right-24 -bottom-24 w-72 h-72 bg-brand-purple-light rounded-full -z-10"></div>
                            <div className="absolute -top-10 -left-16 -z-10">
                                <TripStepDeco />
                            </div>
                            <div className="bg-white rounded-3xl shadow-testimonial p-6 z-10 relative">
                                <img src={Rectangle17} alt="Trip to Greece" className="w-full h-40 object-cover rounded-2xl mb-6" />
                                <h4 className="font-poppins text-lg font-medium text-black mb-2">Trip To Greece</h4>
                                <div className="flex items-center text-brand-text text-sm mb-4">
                                    <span>14-29 June</span>
                                    <span className="mx-2">|</span>
                                    <span>by Robbin joseph</span>
                                </div>
                                <div className="flex items-center space-x-3 mb-6">
                                    <div className="w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center">
                                        <img src={MapIcon} alt="Map" className="w-5 h-5" />
                                    </div>
                                    <div className="w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center">
                                        <img src={Send} alt="Send" className="w-5 h-5" />
                                    </div>
                                    <div className="w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center">
                                        <img src={Leaf} alt="Leaf" className="w-5 h-5" />
                                    </div>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-2">
                                        <img src={Building1} alt="Building1" className="w-5 h-5" />
                                        <span className="text-brand-text text-sm">24 people going</span>
                                    </div>
                                    <HeartIcon />
                                </div>
                            </div>
                            <div className="absolute -bottom-12 -right-16 bg-white rounded-2xl shadow-lg p-4 flex items-start space-x-4 w-64 z-20">
                                <img src={MaskGroup} alt="Ongoing trip" className="w-12 h-12 rounded-full object-cover"/>
                                <div>
                                    <p className="text-sm text-brand-text">Ongoing</p>
                                    <h5 className="font-medium text-black">Trip to Rome</h5>
                                    <p className="text-sm"><span className="text-purple-600">40%</span> completed</p>
                                    <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                                        <div className="bg-purple-600 h-1.5 rounded-full" style={{width: '40%'}}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BookingSteps;
