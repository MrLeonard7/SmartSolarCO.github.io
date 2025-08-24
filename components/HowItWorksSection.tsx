
import React from 'react';
import { WrenchIcon, SunIcon, CheckmarkIcon } from './icons';

const steps = [
    {
        icon: <WrenchIcon />,
        title: "PASO 1: INSTALA",
        description: "Usted mismo instala el sistema en minutos. Es tan simple como conectar las piezas. Sin necesidad de técnicos ni herramientas especiales."
    },
    {
        icon: <SunIcon />,
        title: "PASO 2: EL SOL TRABAJA",
        description: "El panel solar alimenta el sistema. El sensor inteligente mide la humedad del suelo y le dice al sistema cuándo regar. Ni antes, ni después. Justo cuando se necesita."
    },
    {
        icon: <CheckmarkIcon />,
        title: "PASO 3: COSECHA",
        description: "Usted se dedica a sus otras labores con la tranquilidad de que el riego está bajo control. Smart Solar se encarga del resto."
    }
];

const HowItWorksSection = () => {
    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-6 text-center max-w-6xl">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                    Tan Fácil que Parece Magia. Pero es Pura Tecnología.
                </h2>
                <p className="mt-4 mb-12 text-lg text-slate-600">
                    Olvídese de manuales complejos y configuraciones interminables.
                </p>
                <div className="grid md:grid-cols-3 gap-10">
                    {steps.map((step, index) => (
                        <div key={index} className="flex flex-col items-center p-6 bg-slate-50 rounded-lg shadow-md">
                            <div className="mb-4">{step.icon}</div>
                            <h3 className="text-xl font-bold text-slate-800 mb-2">{step.title}</h3>
                            <p className="text-slate-600">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorksSection;
