/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-orange': '#DF6951',
        'brand-yellow': '#F1A501',
        'brand-blue-dark': '#181E4B',
        'brand-text': '#5E6282',
        'brand-text-dark': '#212832',
        'brand-bg-light': '#F7F8FC',
        'newsletter-bg': '#DFD7F9',
        'brand-purple-light': 'rgba(223, 215, 249, 0.20)',
      },
      fontFamily: {
        poppins: ['"Poppins"', 'sans-serif'],
        volkhov: ['"Volkhov"', 'serif'],
        'open-sans': ['"Open Sans"', 'sans-serif'],
      },
      boxShadow: {
        'card': '0px 1.85px 3.15px 0px rgba(0,0,0,0.00), 0px 8.15px 6.52px 0px rgba(0,0,0,0.01), 0px 20px 13px 0px rgba(0,0,0,0.01), 0px 38.52px 25.48px 0px rgba(0,0,0,0.01), 0px 64.81px 46.85px 0px rgba(0,0,0,0.02), 0px 100px 80px 0px rgba(0,0,0,0.02)',
        'card-hover': '0px 20px 40px rgba(0, 0, 0, 0.08)',
        'cta': '0px 20px 35px 0px rgba(241, 165, 1, 0.15)',
        'play-button': '0px 15px 30px 0px rgba(223, 105, 81, 0.30)',
        'testimonial': '0px 1.852px 3.148px 0px rgba(0, 0, 0, 0), 0px 8.148px 6.519px 0px rgba(0, 0, 0, 0.01), 0px 20px 13px 0px rgba(0, 0, 0, 0.01), 0px 38.519px 25.481px 0px rgba(0, 0, 0, 0.01), 0px 64.815px 46.852px 0px rgba(0, 0, 0, 0.02), 0px 100px 80px 0px rgba(0, 0, 0, 0.02)',
      },
      backgroundImage: {
        'button-subscribe': 'linear-gradient(180deg, #FF946D 0%, #FF7D68 100%)',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.5s ease-out forwards',
      },
    },
  },
  plugins: [],
}
