import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
    return (
        <section id="about" className="py-24 bg-brand-sand/10 relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl rounded-full"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-brand-green/5 rounded-full blur-3xl rounded-full"></div>

            <div className="container mx-auto px-4 md:px-8 max-w-6xl relative z-10">
                <div className="flex flex-col md:flex-row items-center gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="md:w-1/2 relative"
                    >
                        <div className="absolute top-4 left-4 w-full h-full border-2 border-brand-gold/30 rounded-lg -z-10 translate-x-4 translate-y-4"></div>
                        <img
                            src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                            alt="Traditional Massage Therapy"
                            className="rounded-lg shadow-2xl object-cover w-full h-[500px]"
                        />
                        <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-lg shadow-xl max-w-xs hidden md:block border-l-4 border-brand-gold">
                            <p className="text-brand-green font-serif italic text-lg">"Health is a state of body. Wellness is a state of being."</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="md:w-1/2 md:pl-10"
                    >
                        <h4 className="text-brand-gold font-bold uppercase tracking-widest text-sm mb-4">Tentang Kami</h4>
                        <h2 className="text-4xl md:text-5xl font-serif text-brand-green font-bold mb-8 leading-tight">
                            Kenyamanan & Privasi <br /><span className="text-brand-gold italic">Prioritas Utama</span>
                        </h2>

                        <p className="text-gray-600 mb-6 text-lg leading-relaxed font-light">
                            Mirah Spa hadir sebagai oase ketenangan di tengah kesibukan Anda. Kami mengkhususkan diri dalam layanan pijat tradisional Bali yang dirancang khusus untuk wanita, oleh terapis wanita berpengalaman.
                        </p>

                        <p className="text-gray-600 mb-8 text-lg leading-relaxed font-light">
                            Setiap sentuhan dirancang untuk meredakan ketegangan otot, melancarkan sirkulasi darah, dan mengembalikan keseimbangan energi tubuh Anda. Kami menjamin privasi dan keamanan penuh selama sesi terapi.
                        </p>

                        <div className="flex flex-col gap-4">
                            {[
                                "Terapis Wanita Bersertifikat",
                                "Bahan Alami Premium",
                                "Privasi & Kenyamanan Terjamin",
                                "Layanan Home Care Tersedia"
                            ].map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex items-center gap-4 group cursor-default"
                                >
                                    <div className="w-8 h-8 rounded-full bg-brand-gold/10 flex items-center justify-center group-hover:bg-brand-gold transition-colors duration-300">
                                        <svg className="w-4 h-4 text-brand-gold group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                    </div>
                                    <span className="text-brand-brown font-medium text-lg">{item}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
export default About;
