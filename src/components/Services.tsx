import React from 'react';
import { motion } from 'framer-motion';

const services = [
    { title: "Traditional Balinese Massage", description: "Pijat seluruh tubuh dengan teknik urut dan tekan untuk melancarkan aliran darah.", price: "Rp 250k / 60 Menit" },
    { title: "Reflexology & Foot Spa", description: "Pijat refleksi kaki untuk meredakan lelah dan meningkatkan kesehatan organ dalam.", price: "Rp 150k / 45 Menit" },
    { title: "Body Lulur & Scrub", description: "Perawatan kulit menggunakan lulur alami rempah untuk mengangkat sel kulit mati.", price: "Rp 200k / 45 Menit" },
    { title: "Hot Stone Therapy", description: "Terapi batu hangat untuk relaksasi otot mendalam dan mengurangi stres.", price: "Rp 300k / 60 Menit" },
    { title: "Totok Wajah (Face Acupressure)", description: "Teknik pijat wajah untuk memperlancar sirkulasi dan membuat wajah lebih segar.", price: "Rp 100k / 30 Menit" },
    { title: "Paket Ratu Sehari", description: "Kombinasi Massage, Lulur, dan Totok Wajah untuk relaksasi total.", price: "Rp 500k / 150 Menit" },
];

const Services: React.FC = () => {
    return (
        <section id="services" className="py-24 bg-brand-green text-white relative">
            <div className="container mx-auto px-4 max-w-6xl relative z-10">
                <div className="text-center mb-16">
                    <h4 className="text-brand-gold font-bold uppercase tracking-widest text-sm mb-4">Menu Pilihan</h4>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-serif font-bold mb-6"
                    >
                        Layanan Perawatan Tubuh
                    </motion.h2>
                    <div className="w-24 h-1 bg-brand-gold mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((s, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-all duration-300 group cursor-pointer"
                        >
                            <div className="w-12 h-12 bg-brand-gold/20 rounded-full flex items-center justify-center mb-6 group-hover:bg-brand-gold transition-colors duration-300">
                                <svg className="w-6 h-6 text-brand-gold group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-serif font-bold mb-3 group-hover:text-brand-gold transition-colors">{s.title}</h3>
                            <p className="text-gray-300 mb-6 font-light leading-relaxed min-h-[60px]">{s.description}</p>
                            <div className="border-t border-white/10 pt-4 flex justify-between items-center">
                                <span className="text-brand-gold font-bold text-lg">{s.price}</span>
                                <button className="text-sm font-medium hover:text-brand-gold transition-colors flex items-center gap-1 group/btn">
                                    Book Now <svg className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mt-16">
                    <p className="text-gray-400 italic mb-6">* Harga dapat berubah sewaktu-waktu. Harap konfirmasi saat pemesanan.</p>
                    <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href="#contact"
                        className="inline-block bg-brand-gold hover:bg-white hover:text-brand-green text-white font-bold py-3 px-8 rounded-full transition-all duration-300 shadow-lg"
                    >
                        Selengkapnya & Reservasi
                    </motion.a>
                </div>
            </div>
        </section>
    );
};
export default Services;
