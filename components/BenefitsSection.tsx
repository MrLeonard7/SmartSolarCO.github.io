
import React from 'react';
import { WaterDropIcon, ClockIcon, SproutIcon, SunIcon, ThumbsUpIcon, ShieldCheckIcon } from './icons';

const benefits = [
    { icon: <WaterDropIcon />, title: "Ahorro de Agua", description: "Usa hasta un 60% menos de agua con riego de precisión." },
    { icon: <ClockIcon />, title: "Ahorro de Tiempo", description: "Libera horas de su día para otras tareas importantes." },
    { icon: <SproutIcon />, title: "Mejora en la Producción", description: "Cosechas más grandes y de mejor calidad con riego consistente." },
    { icon: <SunIcon />, title: "Cero Costos de Energía", description: "Funciona 100% con energía solar. Adiós a las facturas." },
    { icon: <ThumbsUpIcon />, title: "Fácil de Usar", description: "Diseñado para ser intuitivo. Sin complicaciones técnicas." },
    { icon: <ShieldCheckIcon />, title: "Hecho para el Campo", description: "Durable y resistente, construido para las condiciones del agro." },
];

const BenefitsSection = () => {
    return (
        <section className="py-16 md:py-24 bg-slate-50">
            <div className="container mx-auto px-6 max-w-6xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                        Más que un Sistema de Riego, una Inversión Inteligente.
                    </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {benefits.map((benefit, index) => (
                        <div key={index} className="bg-white p-6 rounded-lg shadow-lg flex flex-col items-center text-center transition-transform transform hover:-translate-y-2">
                            <div className="mb-4">{benefit.icon}</div>
                            <h3 className="text-xl font-bold text-slate-800 mb-2">{benefit.title}</h3>
                            <p className="text-slate-600">{benefit.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BenefitsSection;
