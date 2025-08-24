
import React, { useState } from 'react';

const CtaSection = () => {
    const [formData, setFormData] = useState({
        name: '',
        whatsapp: '',
        department: '',
        crop: ''
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prevState => ({ ...prevState, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Form data submitted:", formData);
        // Here you would typically send the data to a server
        setIsSubmitted(true);
    };

    const colombianDepartments = ["Amazonas", "Antioquia", "Arauca", "Atlántico", "Bolívar", "Boyacá", "Caldas", "Caquetá", "Casanare", "Cauca", "Cesar", "Chocó", "Córdoba", "Cundinamarca", "Guainía", "Guaviare", "Huila", "La Guajira", "Magdalena", "Meta", "Nariño", "Norte de Santander", "Putumayo", "Quindío", "Risaralda", "San Andrés y Providencia", "Santander", "Sucre", "Tolima", "Valle del Cauca", "Vaupés", "Vichada"];

    return (
        <section id="cta" className="py-16 md:py-24 bg-green-700 text-white">
            <div className="container mx-auto px-6 max-w-4xl text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Dé el Primer Paso Hacia un Campo Más Inteligente y Rentable
                </h2>
                <p className="text-lg text-green-200 mb-8 max-w-3xl mx-auto">
                    ¿Está listo para transformar su forma de trabajar? Hable con uno de nuestros asesores sin ningún compromiso. Entenderemos las necesidades de su cultivo y le daremos una cotización a su medida.
                </p>

                {isSubmitted ? (
                    <div className="bg-white text-green-800 p-8 rounded-lg shadow-xl">
                        <h3 className="text-2xl font-bold mb-2">¡Gracias!</h3>
                        <p className="text-lg">Hemos recibido su solicitud. Un asesor se pondrá en contacto con usted muy pronto por WhatsApp. ¡Prepárese para vivir mejor y regar fácil!</p>
                    </div>
                ) : (
                    <div className="bg-white p-8 rounded-lg shadow-xl text-left max-w-lg mx-auto">
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-slate-700">Nombre Completo</label>
                                <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-slate-900 shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500" />
                            </div>
                            <div>
                                <label htmlFor="whatsapp" className="block text-sm font-medium text-slate-700">Número de WhatsApp</label>
                                <input type="tel" name="whatsapp" id="whatsapp" required value={formData.whatsapp} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-slate-900 shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500" placeholder="Ej: 3001234567"/>
                            </div>
                             <div>
                                <label htmlFor="department" className="block text-sm font-medium text-slate-700">Departamento</label>
                                <select name="department" id="department" required value={formData.department} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-slate-900 shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500">
                                    <option value="">Seleccione su departamento</option>
                                    {colombianDepartments.map(dep => <option key={dep} value={dep}>{dep}</option>)}
                                </select>
                            </div>
                            <div>
                                <label htmlFor="crop" className="block text-sm font-medium text-slate-700">¿Qué cultiva principalmente? (Opcional)</label>
                                <input type="text" name="crop" id="crop" value={formData.crop} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-slate-900 shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500" />
                            </div>
                            <div>
                                <button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold text-lg py-3 px-6 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300 mt-4">
                                    SOLICITAR MI ASESORÍA GRATUITA
                                </button>
                            </div>
                        </form>
                    </div>
                )}
            </div>
        </section>
    );
};

export default CtaSection;
