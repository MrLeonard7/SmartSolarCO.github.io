
import React, { useState } from 'react';
import { type FaqItem as FaqItemType } from '../types';
import { ChevronDownIcon } from './icons';

const faqData: FaqItemType[] = [
    {
        question: "¿Cuánto cuesta el sistema Smart Solar?",
        answer: "El costo varía según el tamaño de su cultivo y sus necesidades específicas. Por eso ofrecemos una asesoría gratuita, para darle una cotización personalizada y precisa, sin sorpresas. Es una inversión que se paga sola con el ahorro en tiempo, agua y combustible."
    },
    {
        question: "¿Qué pasa si no hay sol?",
        answer: "Nuestro sistema está diseñado para ser eficiente. La batería de alta capacidad almacena suficiente energía para regar durante varios días nublados. En el campo colombiano, el sol casi nunca es un problema."
    },
    {
        question: "¿Y si algo falla? ¿Tienen garantía?",
        answer: "¡Claro que sí! Smart Solar está construido para durar. Ofrecemos una garantía completa de 2 años en todos los componentes. Además, contamos con soporte técnico por WhatsApp para ayudarle con cualquier duda."
    },
    {
        question: "¿Es muy difícil de instalar?",
        answer: "Para nada. Lo diseñamos pensando en usted. La instalación es intuitiva, como armar un lego. No necesita herramientas especiales ni ser un experto en tecnología. En menos de una hora, su sistema estará funcionando."
    }
];

interface FaqItemProps {
  faq: FaqItemType;
  isOpen: boolean;
  onClick: () => void;
}

const FaqItem: React.FC<FaqItemProps> = ({ faq, isOpen, onClick }) => {
  return (
    <div className="border-b border-slate-200 py-4">
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center text-left focus:outline-none"
      >
        <h3 className="text-lg font-semibold text-slate-800">{faq.question}</h3>
        <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          <ChevronDownIcon />
        </span>
      </button>
      <div
        className={`grid overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="text-slate-600">{faq.answer}</p>
        </div>
      </div>
    </div>
  );
};

const FaqSection = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const handleToggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-16 md:py-24 bg-slate-50">
            <div className="container mx-auto px-6 max-w-3xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                        ¿Aún Tiene Dudas? Aquí se las Resolvemos.
                    </h2>
                </div>
                <div>
                    {faqData.map((faq, index) => (
                        <FaqItem
                            key={index}
                            faq={faq}
                            isOpen={openIndex === index}
                            onClick={() => handleToggle(index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FaqSection;
