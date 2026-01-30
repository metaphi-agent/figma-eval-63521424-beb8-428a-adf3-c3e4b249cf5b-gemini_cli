import React from 'react';
import { Button } from '../ui/Button';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 lg:pt-48 pb-20 overflow-hidden min-h-[90vh] flex items-center">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none overflow-hidden">
         {/* Gradient Background */}
         <div className="absolute inset-0 bg-gradient-to-b from-white via-[#fcfbff] to-white/0"></div>
         
         {/* Decorative Elements */}
         <img 
            src="./assets/patterns/vector-13.svg" 
            alt="" 
            className="absolute top-24 left-0 w-[120px] lg:w-[150px] opacity-60 translate-x-[-20%] rotate-12" 
         />
         <img 
            src="./assets/patterns/dots.svg" 
            alt="" 
            className="absolute top-48 left-10 w-[180px] lg:w-[220px] opacity-40 animate-pulse" 
         />
      </div>

      <div className="container mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
        {/* Left Content */}
        <div className="max-w-2xl relative z-10 animate-in slide-in-from-left-4 duration-700 fade-in">
          <h1 className="font-poppins font-bold text-5xl lg:text-[64px] leading-[1.15] text-dark mb-8 tracking-tight">
            Committed to People <br />
            <span className="text-primary relative inline-block">
              Committed
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary/20 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                 <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
              </svg>
            </span> to the Future
          </h1>
          <p className="font-nunito text-xl lg:text-2xl text-grey mb-10 leading-relaxed max-w-lg">
            An enim nullam tempor sapien gravida donec enim ipsum porta justo congue magna at
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="shadow-xl shadow-primary/20 hover:shadow-primary/30 hover:-translate-y-1 transition-all duration-300">
              Get Started Now
            </Button>
            <Button variant="outline" size="lg" className="hover:-translate-y-1 transition-all duration-300">
              Learn More
            </Button>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative z-10 flex justify-center lg:justify-end animate-in slide-in-from-right-4 duration-1000 fade-in delay-200">
          <div className="relative">
             <div className="absolute -inset-4 bg-primary/20 blur-[60px] rounded-full -z-10 opacity-60"></div>
             <img 
                src="./assets/images/hero-cards.png" 
                alt="Dashboard Preview" 
                className="w-full max-w-[500px] lg:max-w-[650px] h-auto object-contain drop-shadow-2xl hover:scale-[1.02] transition-transform duration-500"
                loading="eager"
             />
          </div>
        </div>
      </div>
    </section>
  );
};
