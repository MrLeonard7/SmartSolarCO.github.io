
import React from 'react';
import { type Testimonial } from '../types';

const testimonials: Testimonial[] = [
    {
        name: "José Vargas",
        role: "Caficultor",
        location: "Boyacá",
        quote: "Antes perdía medio día regando. Ahora, con Smart Solar, ese tiempo lo uso para cuidar mis matas. La inversión se pagó sola con el ahorro en gasolina y el tiempo que me devolvió. ¡Una maravilla!",
        image: "https://picsum.photos/seed/jose/200/200"
    },
    {
        name: "María Rojas",
        role: "Productora de Hortalizas",
        location: "Antioquia",
        quote: "En mi finca no llega la luz. La motobomba era un dolor de cabeza. Smart Solar me dio independencia total. Mis tomates nunca habían salido tan parejos. Es tecnología que sí entiende al campesino.",
        image: "https://picsum.photos/seed/maria/200/200"
    }
];

const SocialProofSection = () => {
    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                        No nos Crea a Nosotros. Créale a Otros Agricultores.
                    </h2>
                </div>
                <div className="grid md:grid-cols-2 gap-10">
                    {testimonials.map((testimonial) => (
                        <div key={testimonial.name} className="bg-slate-50 p-8 rounded-lg shadow-lg flex flex-col">
                            <p className="text-slate-600 italic mb-6 flex-grow">"{testimonial.quote}"</p>
                            <div className="flex items-center">
                                <img src={testimonial.image} alt={testimonial.name} className="w-16 h-16 rounded-full mr-4 object-cover" />
                                <div>
                                    <p className="font-bold text-slate-800">{testimonial.name}</p>
                                    <p className="text-sm text-slate-500">{testimonial.role}, {testimonial.location}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="mt-12 flex justify-center items-center space-x-6">
                    <div className="text-center">
                        <img src="https://flagcdn.com/co.svg" alt="Bandera de Colombia" className="h-8 mx-auto mb-2" />
                        <p className="font-semibold text-slate-600 text-sm">Hecho en Colombia</p>
                    </div>
                     <div className="text-center">
                        <span className="text-3xl">🌱</span>
                        <p className="font-semibold text-slate-600 text-sm">Apoya el Agro Colombiano</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SocialProofSection;
