import React from 'react';

const HeroSection = () => {
    return (
        <section className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
<a href="https://freeimage.host/i/Fyqh4Cg"><img src="https://iili.io/Fyqh4Cg.md.png" alt="Fyqh4Cg.md.png" border="0" className="w-full h-full object-cover"/></a>
            </div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
            
            {/* Content */}
            <div className="relative z-20 p-4 max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4 animate-fade-in-down">
                    El Campo se Riega Solo. Tú Cosechas los Resultados.
                </h1>
                <h2 className="text-lg md:text-xl lg:text-2xl font-light mb-8 max-w-3xl mx-auto animate-fade-in-up">
                    Presentamos Smart Solar: el sistema de riego inteligente y 100% solar que le devuelve su tiempo y aumenta la rentabilidad de su cultivo. Sin complicaciones, sin facturas de luz, sin esfuerzo.
                </h2>
                <a 
                    href="#cta"
                    className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-bold text-lg md:text-xl py-4 px-10 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300 animate-bounce-in"
                >
                    SÍ, QUIERO MI ASESORÍA GRATUITA
                </a>
                <p className="mt-6 text-sm md:text-base text-gray-300 animate-fade-in">
                    *Confianza y tecnología para el agricultor colombiano.*
                </p>
            </div>
        </section>
    );
};

export default HeroSection;
