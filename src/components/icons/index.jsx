import React from 'react';

export const Logo = () => (
    <img src="https://i.imgur.com/k6L5gC3.png" alt="Jadoo Logo" className="w-full h-auto" />
);

export const DecoreUnderline = () => (
    <svg className="absolute -bottom-1 left-0 w-full -z-10" width="385" height="12" viewBox="0 0 385 12" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2.5 9.5C118.5 3.5 292.5 2.5 382.5 9.5" stroke="#DF6951" strokeWidth="4" strokeLinecap="round"/>
    </svg>
);

export const DecoreHeroBg = () => (
    <svg width="794" height="882" viewBox="0 0 794 882" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g opacity="0.8" filter="url(#filter0_d_2_40)">
        <path d="M110.519 3.15663e-05C110.519 3.15663e-05 110.519 3.15663e-05 110.519 0L110.519 735C110.519 798.137 61.656 847 0 847L588.5 847C659.863 847 717.5 789.363 717.5 718V0L110.519 3.15663e-05Z" fill="#F1A501"/>
        </g>
        <defs>
        <filter id="filter0_d_2_40" x="-35" y="-35" width="787.5" height="917" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix"/>
        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
        <feOffset/>
        <feGaussianBlur stdDeviation="17.5"/>
        <feComposite in2="hardAlpha" operator="out"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.945098 0 0 0 0 0.647059 0 0 0 0 0.00392157 0 0 0 0.2 0"/>
        <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_2_40"/>
        <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_2_40" result="shape"/>
        </filter>
        </defs>
    </svg>
);

export const PlaneHero = ({className}) => (
    <svg className={className} width="137" height="134" viewBox="0 0 137 134" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M137 2.22245e-05L-2.21535e-05 53.5L52 67L69.5 134L137 2.22245e-05Z" fill="#DF6951"/>
    </svg>
);

export const ServiceDeco = () => (
    <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 25C0 11.1929 11.1929 0 25 0H100V75C100 88.8071 88.8071 100 75 100H0V25Z" fill="#DF6951"/>
    </svg>
);

export const PlusPattern = () => (
    <svg width="153" height="153" viewBox="0 0 153 153" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g opacity="0.1">
            <path d="M15.1484 0.902344H0.148438V15.9023H15.1484V0.902344Z" fill="#181E4B"/>
            <path d="M15.1484 30.9023H0.148438V45.9023H15.1484V30.9023Z" fill="#181E4B"/>
            <path d="M15.1484 60.9023H0.148438V75.9023H15.1484V60.9023Z" fill="#181E4B"/>
            <path d="M15.1484 90.9023H0.148438V105.902H15.1484V90.9023Z" fill="#181E4B"/>
            <path d="M15.1484 120.902H0.148438V135.902H15.1484V120.902Z" fill="#181E4B"/>
            <path d="M45.1484 0.902344H30.1484V15.9023H45.1484V0.902344Z" fill="#181E4B"/>
            <path d="M45.1484 30.9023H30.1484V45.9023H45.1484V30.9023Z" fill="#181E4B"/>
            <path d="M45.1484 60.9023H30.1484V75.9023H45.1484V60.9023Z" fill="#181E4B"/>
            <path d="M45.1484 90.9023H30.1484V105.902H45.1484V90.9023Z" fill="#181E4B"/>
            <path d="M45.1484 120.902H30.1484V135.902H45.1484V120.902Z" fill="#181E4B"/>
            <path d="M75.1484 0.902344H60.1484V15.9023H75.1484V0.902344Z" fill="#181E4B"/>
            <path d="M75.1484 30.9023H60.1484V45.9023H75.1484V30.9023Z" fill="#181E4B"/>
            <path d="M75.1484 60.9023H60.1484V75.9023H75.1484V60.9023Z" fill="#181E4B"/>
            <path d="M75.1484 90.9023H60.1484V105.902H75.1484V90.9023Z" fill="#181E4B"/>
            <path d="M75.1484 120.902H60.1484V135.902H75.1484V120.902Z" fill="#181E4B"/>
            <path d="M105.148 0.902344H90.1484V15.9023H105.148V0.902344Z" fill="#181E4B"/>
            <path d="M105.148 30.9023H90.1484V45.9023H105.148V30.9023Z" fill="#181E4B"/>
            <path d="M105.148 60.9023H90.1484V75.9023H105.148V60.9023Z" fill="#181E4B"/>
            <path d="M105.148 90.9023H90.1484V105.902H105.148V90.9023Z" fill="#181E4B"/>
            <path d="M105.148 120.902H90.1484V135.902H105.148V120.902Z" fill="#181E4B"/>
            <path d="M135.148 0.902344H120.148V15.9023H135.148V0.902344Z" fill="#181E4B"/>
            <path d="M135.148 30.9023H120.148V45.9023H135.148V30.9023Z" fill="#181E4B"/>
            <path d="M135.148 60.9023H120.148V75.9023H135.148V60.9023Z" fill="#181E4B"/>
            <path d="M135.148 90.9023H120.148V105.902H135.148V90.9023Z" fill="#181E4B"/>
            <path d="M135.148 120.902H120.148V135.902H135.148V120.902Z" fill="#181E4B"/>
        </g>
    </svg>
);

export const PlusPatternRotated = () => (
    <svg width="153" height="153" viewBox="0 0 153 153" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform -rotate-90">
        <g opacity="0.1">
            <path d="M15.1484 0.902344H0.148438V15.9023H15.1484V0.902344Z" fill="#181E4B"/>
            <path d="M15.1484 30.9023H0.148438V45.9023H15.1484V30.9023Z" fill="#181E4B"/>
            <path d="M15.1484 60.9023H0.148438V75.9023H15.1484V60.9023Z" fill="#181E4B"/>
            <path d="M15.1484 90.9023H0.148438V105.902H15.1484V90.9023Z" fill="#181E4B"/>
            <path d="M15.1484 120.902H0.148438V135.902H15.1484V120.902Z" fill="#181E4B"/>
            <path d="M45.1484 0.902344H30.1484V15.9023H45.1484V0.902344Z" fill="#181E4B"/>
            <path d="M45.1484 30.9023H30.1484V45.9023H45.1484V30.9023Z" fill="#181E4B"/>
            <path d="M45.1484 60.9023H30.1484V75.9023H45.1484V60.9023Z" fill="#181E4B"/>
            <path d="M45.1484 90.9023H30.1484V105.902H45.1484V90.9023Z" fill="#181E4B"/>
            <path d="M45.1484 120.902H30.1484V135.902H45.1484V120.902Z" fill="#181E4B"/>
            <path d="M75.1484 0.902344H60.1484V15.9023H75.1484V0.902344Z" fill="#181E4B"/>
            <path d="M75.1484 30.9023H60.1484V45.9023H75.1484V30.9023Z" fill="#181E4B"/>
            <path d="M75.1484 60.9023H60.1484V75.9023H75.1484V60.9023Z" fill="#181E4B"/>
            <path d="M75.1484 90.9023H60.1484V105.902H75.1484V90.9023Z" fill="#181E4B"/>
            <path d="M75.1484 120.902H60.1484V135.902H75.1484V120.902Z" fill="#181E4B"/>
            <path d="M105.148 0.902344H90.1484V15.9023H105.148V0.902344Z" fill="#181E4B"/>
            <path d="M105.148 30.9023H90.1484V45.9023H105.148V30.9023Z" fill="#181E4B"/>
            <path d="M105.148 60.9023H90.1484V75.9023H105.148V60.9023Z" fill="#181E4B"/>
            <path d="M105.148 90.9023H90.1484V105.902H105.148V90.9023Z" fill="#181E4B"/>
            <path d="M105.148 120.902H90.1484V135.902H105.148V120.902Z" fill="#181E4B"/>
            <path d="M135.148 0.902344H120.148V15.9023H135.148V0.902344Z" fill="#181E4B"/>
            <path d="M135.148 30.9023H120.148V45.9023H135.148V30.9023Z" fill="#1E1E1E"/>
            <path d="M135.148 60.9023H120.148V75.9023H135.148V60.9023Z" fill="#1E1E1E"/>
            <path d="M135.148 90.9023H120.148V105.902H135.148V90.9023Z" fill="#1E1E1E"/>
            <path d="M135.148 120.902H120.148V135.902H135.148V120.902Z" fill="#1E1E1E"/>
        </g>
    </svg>
);


export const CalculatedWeatherIcon = () => (
    <img src="https://i.imgur.com/k6L5gC3.png" alt="Calculated Weather" className="w-12 h-auto" />
);

export const BestFlightsIcon = () => (
    <img src="https://i.imgur.com/J3hL6Ew.png" alt="Best Flights" className="w-24 h-auto" />
);

export const LocalEventsIcon = () => (
    <img src="https://i.imgur.com/5Jp3YxR.png" alt="Local Events" className="w-12 h-auto" />
);

export const CustomizationIcon = () => (
    <img src="https://i.imgur.com/UflU1zF.png" alt="Customization" className="w-12 h-auto" />
);

export const NavigationIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M15.4854 0.514454L0.499939 7.49994L7.4854 8.48543L8.47088 15.4709L15.4854 0.514454Z" stroke="#181E4B" strokeWidth="0.8"/>
    </svg>
);

export const DestinationDeco = () => (
    <img src="https://i.imgur.com/m4h4eKq.png" alt="decoration" className="w-24" />
);

export const ChooseDestinationIcon = () => (
    <img src="https://i.imgur.com/G5TfB36.png" alt="Choose Destination" className="w-12 h-12" />
);

export const MakePaymentIcon = () => (
    <img src="https://i.imgur.com/2Y4z2Y1.png" alt="Make Payment" className="w-12 h-12" />
);

export const ReachAirportIcon = () => (
    <img src="https://i.imgur.com/4qD0gGz.png" alt="Reach Airport" className="w-12 h-12" />
);

export const BuildingIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14.6667 14.6667V6L8.00004 1.33333L1.33337 6V14.6667H5.33337V9.33333H10.6667V14.6667H14.6667Z" stroke="#84829A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export const HeartIcon = () => (
    <svg width="20" height="18" viewBox="0 0 20 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M17.071 1.00021C15.9324 -0.111075 14.4081 -0.334251 12.9925 0.334855C11.5769 1.00396 10.5195 2.42857 10.2354 3.99921L10.0003 3.99921L9.76527 3.99921C9.48115 2.42857 8.42377 1.00396 7.00818 0.334855C5.59259 -0.334251 4.06822 -0.111075 2.92962 1.00021C0.48812 3.39321 0.73812 7.43021 3.48812 10.1802L10.0003 16.6922L16.5124 10.1802C19.2624 7.43021 19.5124 3.39321 17.071 1.00021Z" fill="#DF6951"/>
    </svg>
);

export const TripStepDeco = () => (
    <svg width="403" height="155" viewBox="0 0 403 155" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M309.284 153.201C333.093 149.444 353.943 141.959 371.834 130.746C389.725 119.533 402.166 105.513 402.166 88.6842C402.166 59.5736 369.833 59.5736 337.5 59.5736C305.167 59.5736 269.833 59.5736 269.833 88.6842C269.833 105.513 282.275 119.533 300.166 130.746C318.057 141.959 338.907 149.444 362.716 153.201" stroke="#39425D" strokeOpacity="0.1" strokeWidth="2"/>
        <path d="M269.833 88.6842C269.833 88.6842 227.5 88.6842 227.5 74.1289C227.5 59.5736 195.167 59.5736 162.833 59.5736C130.5 59.5736 95.1667 59.5736 95.1667 74.1289C95.1667 88.6842 130.5 88.6842 130.5 88.6842" stroke="#39425D" strokeOpacity="0.1" strokeWidth="2"/>
        <path d="M95.1667 74.1289C95.1667 74.1289 52.8333 74.1289 52.8333 59.5736C52.8333 45.0184 20.5 45.0184 -11.8333 45.0184" stroke="#39425D" strokeOpacity="0.1" strokeWidth="2"/>
        <path d="M130.5 88.6842C130.5 88.6842 130.5 103.239 116 103.239C101.5 103.239 101.5 129.211 116 129.211C130.5 129.211 130.5 155.182 116 155.182" stroke="#39425D" strokeOpacity="0.1" strokeWidth="2"/>
        <path d="M-11.8333 45.0184C-11.8333 45.0184 -11.8333 30.4631 -26.3333 30.4631C-40.8333 30.4631 -40.8333 4.49211 -26.3333 4.49211C-11.8333 4.49211 -11.8333 -21.4789 -26.3333 -21.4789" stroke="#39425D" strokeOpacity="0.1" strokeWidth="2"/>
    </svg>
);

export const ChevronUp = () => (
    <svg width="16" height="9" viewBox="0 0 16 9" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M15 8L8 1L1 8" stroke="#3E2E4D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export const ChevronDown = () => (
    <svg width="16" height="9" viewBox="0 0 16 9" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1 1L8 8L15 1" stroke="#BCB7C2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export const SendIcon = () => (
    <svg width="70" height="70" viewBox="0 0 70 70" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M70 0L0 27.5L27.5 35.5L35 65L70 0Z" fill="url(#paint0_linear_2_43)"/>
        <defs>
        <linearGradient id="paint0_linear_2_43" x1="35" y1="0" x2="35" y2="65" gradientUnits="userSpaceOnUse">
        <stop stopColor="#747DEF"/>
        <stop offset="1" stopColor="#5E3BE1"/>
        </linearGradient>
        </defs>
    </svg>
);


export const FacebookIcon = () => (
    <svg width="10" height="18" viewBox="0 0 10 18" fill="none" xmlns="http://www.w3.org/2000/svg" className="group-hover:fill-current fill-[#181E4B] transition-colors">
        <path d="M9.18731 9.97241H6.56231V17.5H2.62481V9.97241H0.687314V6.99991H2.62481V5.04366C2.62481 3.16241 3.75356 2.07491 5.48731 2.07491L8.01606 2.08366V5.00616H6.58106C6.16606 5.00616 5.93731 5.23366 5.93731 5.66491V6.99991H8.56231L8.21981 9.97241H5.93731V9.30991" fill="#181E4B"/>
    </svg>
);

export const InstagramIcon = () => (
    <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg" className="group-hover:fill-current fill-white transition-colors">
        <circle cx="10.5" cy="10.5" r="10.5" fill="url(#paint0_radial_2_61)"/>
        <path d="M14.625 6.375C14.625 5.97826 14.4669 5.60054 14.1855 5.31911C13.9041 5.03768 13.5264 4.87949 13.125 4.87949H7.875C7.47364 4.87949 7.09592 5.03768 6.81449 5.31911C6.53306 5.60054 6.375 5.97826 6.375 6.37949V11.6295C6.375 12.0262 6.53306 12.404 6.81449 12.6854C7.09592 12.9668 7.47364 13.125 7.875 13.125H13.125C13.5264 13.125 13.9041 12.9668 14.1855 12.6854C14.4669 12.404 14.625 12.0262 14.625 11.6295V6.37949V6.375Z" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12.375 9.79453C12.375 10.2976 12.1798 10.7801 11.8315 11.1285C11.4831 11.4768 10.9996 11.672 10.5 11.672C10.0004 11.672 9.51694 11.4768 9.16854 11.1285C8.82015 10.7801 8.625 10.2976 8.625 9.79453C8.625 9.29147 8.82015 8.80902 9.16854 8.46062C9.51694 8.11223 10.0004 7.91702 10.5 7.91702C10.9996 7.91702 11.4831 8.11223 11.8315 8.46062C12.1798 8.80902 12.375 9.29147 12.375 9.79453Z" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12.875 6.95455V6.95355" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        <defs>
        <radialGradient id="paint0_radial_2_61" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(22.05 1.05) rotate(135.251) scale(22.5636)">
        <stop stopColor="#5151E5"/>
        <stop offset="0.229167" stopColor="#7237B6"/>
        <stop offset="0.526042" stopColor="#C13584"/>
        <stop offset="0.78125" stopColor="#F56040"/>
        <stop offset="1" stopColor="#FCAF45"/>
        </radialGradient>
        </defs>
    </svg>
);

export const TwitterIcon = () => (
    <svg width="18" height="15" viewBox="0 0 18 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="group-hover:fill-current fill-[#181E4B] transition-colors">
        <path d="M18 1.755C17.337 2.0475 16.632 2.24875 15.888 2.3475C16.635 1.90125 17.199 1.18 17.478 0.33C16.779 0.7425 15.999 1.035 15.174 1.1925C14.505 0.48 13.518 0 12.426 0C10.326 0 8.622 1.7025 8.622 3.8025C8.622 4.095 8.658 4.3725 8.712 4.6425C5.796 4.49625 3.087 3.01125 1.251 0.675C0.945 1.1925 0.765 1.79125 0.765 2.43C0.765 3.81 1.485 5.04375 2.565 5.76C1.926 5.74125 1.323 5.56125 0.81 5.28375V5.3325C0.81 7.29375 2.205 8.9475 4.095 9.3525C3.807 9.4275 3.501 9.46125 3.186 9.46125C2.925 9.46125 2.673 9.4425 2.43 9.39375C2.952 11.01 4.5 12.15 6.345 12.1837C4.968 13.2825 3.24 13.9013 1.35 13.9013C1.053 13.9013 0.756 13.8825 0.477 13.845C2.052 14.8537 4.014 15.4837 6.129 15.4837C12.42 15.4837 16.173 10.2525 16.173 5.7825C16.173 5.6025 16.164 5.4225 16.155 5.2425C16.848 4.74375 17.487 4.1025 18 3.33375C17.379 3.60375 16.713 3.79125 16.002 3.88125C16.713 3.45375 17.241 2.7675 17.52 1.95375L18 1.755Z" fill="#181E4B"/>
    </svg>
);
