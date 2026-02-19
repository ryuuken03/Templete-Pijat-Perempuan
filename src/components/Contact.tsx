import React from 'react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
    return (
        <section id="contact" className="py-24 bg-brand-green relative overflow-hidden text-white">
            <div className="absolute inset-0 bg-black/40 mix-blend-multiply"></div>

            {/* Background elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>

            <div className="container mx-auto px-4 max-w-4xl relative z-10 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-serif font-bold mb-8"
                >
                    Siap untuk Relaksasi Total?
                </motion.h2>
                <p className="text-xl mb-12 font-light max-w-2xl mx-auto leading-relaxed text-gray-200">
                    Jangan biarkan stres menumpuk. Reservasi sekarang untuk mendapatkan slot waktu terbaik Anda. Kami siap melayani Anda dengan sepenuh hati.
                </p>

                <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
                    <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href="https://wa.me/6281234567890?text=Halo%20Mirah%20Spa,%20saya%20ingin%20reservasi%20pijat"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#25D366] hover:bg-[#128C7E] text-white font-bold py-4 px-10 rounded-full transition-all duration-300 shadow-xl flex items-center gap-3 text-lg z-20"
                    >
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" /></svg>
                        Hubungi via WhatsApp
                    </motion.a>

                    <div className="text-left bg-white/10 p-6 rounded-xl backdrop-blur-sm border border-white/10 max-w-sm w-full">
                        <h5 className="font-bold text-lg mb-4 flex items-center gap-2 text-brand-gold">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> Jam Operasional
                        </h5>
                        <ul className="space-y-3 text-sm text-gray-200">
                            <li className="flex justify-between border-b border-white/10 pb-2"><span>Senin - Jumat</span> <span className="font-medium">09:00 - 20:00</span></li>
                            <li className="flex justify-between"><span>Sabtu - Minggu</span> <span className="font-medium">08:00 - 21:00</span></li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};
export default Contact;
