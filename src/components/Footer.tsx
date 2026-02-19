import React from 'react';
import { Flower, Instagram, Facebook, MapPin, Mail, Phone } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-[#1a1a1a] text-white py-16 border-t border-brand-gold/30">
            <div className="container mx-auto px-4 max-w-6xl flex flex-col md:flex-row justify-between items-start gap-12">
                <div className="md:w-1/3">
                    <div className="flex items-center gap-2 font-serif text-2xl font-bold text-brand-sand mb-6">
                        <Flower className="w-8 h-8 text-brand-gold" />
                        <span>Mirah Spa</span>
                    </div>
                    <p className="text-gray-400 mb-6 text-sm leading-relaxed font-light">
                        Jasa Pijat Tradisional Personal Khusus Perempuan. Menghadirkan ketenangan dan relaksasi sejati dengan sentuhan terapis berpengalaman.
                    </p>
                    <div className="flex gap-4">
                        <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-gold hover:text-brand-green transition-all duration-300"><Instagram className="w-5 h-5" /></a>
                        <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-gold hover:text-brand-green transition-all duration-300"><Facebook className="w-5 h-5" /></a>
                    </div>
                </div>

                <div className="md:w-1/3">
                    <h5 className="font-bold text-lg mb-6 text-brand-gold font-serif">Tautan Cepat</h5>
                    <ul className="space-y-3 text-sm text-gray-400 font-light">
                        <li><a href="#home" className="hover:text-brand-gold transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-brand-gold rounded-full"></span> Beranda</a></li>
                        <li><a href="#about" className="hover:text-brand-gold transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-brand-gold rounded-full"></span> Tentang Kami</a></li>
                        <li><a href="#services" className="hover:text-brand-gold transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-brand-gold rounded-full"></span> Layanan</a></li>
                        <li><a href="#testimonials" className="hover:text-brand-gold transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-brand-gold rounded-full"></span> Testimoni</a></li>
                    </ul>
                </div>

                <div className="md:w-1/3">
                    <h5 className="font-bold text-lg mb-6 text-brand-gold font-serif">Lokasi & Kontak</h5>
                    <ul className="space-y-4 text-sm text-gray-400 font-light">
                        <li className="flex gap-3 items-start">
                            <MapPin className="w-5 h-5 text-brand-gold shrink-0 mt-1" />
                            <span>Jl. Senopati No. 123, Kebayoran Baru, Jakarta Selatan, 12190</span>
                        </li>
                        <li className="flex gap-3 items-center">
                            <Phone className="w-5 h-5 text-brand-gold shrink-0" />
                            <span>+62 812 3456 7890</span>
                        </li>
                        <li className="flex gap-3 items-center">
                            <Mail className="w-5 h-5 text-brand-gold shrink-0" />
                            <span>info@mirahspa.com</span>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="border-t border-white/5 mt-12 pt-8 text-center text-sm text-gray-500 font-light">
                &copy; {new Date().getFullYear()} Mirah Spa. All rights reserved. Created with Antigravity.
            </div>
        </footer>
    );
};
export default Footer;
