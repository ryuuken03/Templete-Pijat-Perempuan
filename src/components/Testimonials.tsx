import React from 'react';
import { motion } from 'framer-motion';

const reviews = [
    { name: "Siti Rahma", comment: "Pijatannya sangat enak, badan jadi segar kembali. Tempatnya bersih dan nyaman banget. Highly recommended!", role: "Ibu Rumah Tangga" },
    { name: "Dewi Kartika", comment: "Suka banget sama lulurnya, kulit jadi halus. Terapisnya ramah, sopan, dan pijatannya pas.", role: "Karyawan Swasta" },
    { name: "Bunga Citra", comment: "Privasi sangat terjaga, cocok buat muslimah. Bakal langganan terus disini karena suasananya tenang banget.", role: "Mahasiswi" },
];

const Testimonials: React.FC = () => {
    return (
        <section id="testimonials" className="py-24 bg-white relative">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="text-center mb-16">
                    <h4 className="text-brand-gold font-bold uppercase tracking-widest text-sm mb-4">Kata Mereka</h4>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-serif text-brand-green font-bold mb-6"
                    >
                        Testimoni Pelanggan
                    </motion.h2>
                    <div className="w-24 h-1 bg-brand-gold mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.map((r, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: i * 0.2 }}
                            viewport={{ once: true }}
                            className="bg-brand-sand/20 p-8 rounded-2xl relative shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className="text-brand-gold text-6xl font-serif absolute top-2 left-6 opacity-30 select-none">"</div>
                            <p className="text-gray-600 mb-6 relative z-10 italic leading-relaxed pt-8 font-light">
                                {r.comment}
                            </p>
                            <div className="flex items-center gap-4 border-t border-brand-brown/10 pt-4">
                                <div className="w-12 h-12 rounded-full bg-brand-gold/20 flex items-center justify-center text-brand-brown font-bold text-xl">
                                    {r.name[0]}
                                </div>
                                <div>
                                    <h5 className="font-bold text-brand-green text-lg">{r.name}</h5>
                                    <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">{r.role}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
export default Testimonials;
