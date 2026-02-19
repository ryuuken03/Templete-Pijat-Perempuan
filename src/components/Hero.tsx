import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
    return (
        <section id="home" className="relative h-screen bg-cover bg-center overflow-hidden"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2670&q=80')" }}>
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-brand-green/90 md:bg-black/40" />

            <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4 max-w-4xl mx-auto">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="font-serif text-5xl md:text-7xl font-bold mb-6 drop-shadow-lg leading-tight tracking-wide"
                >
                    Sentuhan Tradisi, <br className="hidden md:block" />Relaksasi Sejati
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="font-sans text-lg md:text-2xl mb-10 max-w-2xl drop-shadow-md font-light tracking-wider"
                >
                    Eksklusif untuk wanita. Temukan ketenangan jiwa dan raga melalui pijatan tradisional Bali yang autentik.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="flex flex-col sm:flex-row gap-6 mt-8"
                >
                    <a href="#services" className="bg-brand-gold hover:bg-yellow-600 text-white font-semibold py-4 px-10 rounded-full transition-all shadow-xl transform hover:-translate-y-1 hover:shadow-2xl text-lg backdrop-blur-sm bg-opacity-90">
                        Jelajahi Layanan
                    </a>
                    <a href="#contact" className="border-2 border-white text-white font-semibold py-4 px-10 rounded-full hover:bg-white hover:text-brand-green transition-all shadow-xl text-lg transform hover:-translate-y-1">
                        Reservasi Sekarang
                    </a>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/80 cursor-pointer"
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            >
                <div className="w-[30px] h-[50px] rounded-full border-2 border-white flex justify-center p-2 box-border">
                    <div className="w-[2px] h-[10px] bg-white rounded-full animate-bounce"></div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
