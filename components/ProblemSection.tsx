
import React from 'react';
import { XCircleIcon } from './icons';

const painPoints = [
    { text: "Horas perdidas en una labor repetitiva." },
    { text: "Altos costos en combustible o electricidad." },
    { text: "Desperdicio de agua, un recurso cada vez más valioso." },
    { text: "Cosechas irregulares por un riego inconsistente." },
];

const ProblemSection = () => {
    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                        ¿Cansado del Trabajo que Nunca Termina?
                    </h2>
                    <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
                        Sabemos lo que es. Madrugar a regar, luchar con la manguera, el costo de la gasolina para la motobomba, y la preocupación constante de si el agua fue suficiente o demasiada. Es un trabajo físico agotador que le roba tiempo y dinero.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                    {painPoints.map((point, index) => (
                        <div key={index} className="flex items-start space-x-4">
                            <div className="flex-shrink-0">
                                <XCircleIcon />
                            </div>
                            <p className="text-lg text-slate-700">{point.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProblemSection;
