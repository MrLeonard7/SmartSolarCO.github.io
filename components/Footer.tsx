
import React from 'react';
import { FacebookIcon, YoutubeIcon, WhatsAppIcon } from './icons';

const Footer = () => {
    return (
        <footer className="bg-slate-800 text-slate-300">
            <div className="container mx-auto px-6 py-12">
                <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
                    <div className="md:col-span-1">
                        <h3 className="text-2xl font-bold text-white">Smart Solar</h3>
                        <p className="italic mt-2">"Riega fácil, vive mejor."</p>
                    </div>
                    <div className="md:col-span-1">
                        <h4 className="font-semibold text-white mb-3">Contacto</h4>
                        <div className="flex items-center justify-center md:justify-start space-x-2">
                           <WhatsAppIcon />
                           <span>+57 300 123 4567</span>
                        </div>
                        <a href="mailto:contacto@smartsolar.co" className="block mt-2 hover:text-orange-400">contacto@smartsolar.co</a>
                    </div>
                     <div className="md:col-span-1">
                        <h4 className="font-semibold text-white mb-3">Síganos</h4>
                        <div className="flex justify-center md:justify-start space-x-4">
                            <a href="#" aria-label="Facebook" className="hover:text-orange-400 transition-colors">
                                <FacebookIcon />
                            </a>
                            <a href="#" aria-label="YouTube" className="hover:text-orange-400 transition-colors">
                                <YoutubeIcon />
                            </a>
                        </div>
                    </div>
                </div>
                <div className="mt-12 border-t border-slate-700 pt-8 text-center text-sm text-slate-400">
                    <p>© 2025 Smart Solar. Todos los derechos reservados. Una solución para el campo colombiano.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
