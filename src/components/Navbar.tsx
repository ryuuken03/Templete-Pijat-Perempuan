import React, { useState, useEffect } from 'react';
import { Menu, X, Flower } from 'lucide-react';

const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'Tentang Kami', href: '#about' },
        { name: 'Layanan', href: '#services' },
        { name: 'Testimoni', href: '#testimonials' },
        { name: 'Kontak', href: '#contact' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
            <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
                <a href="#" className="flex items-center gap-2 font-serif text-2xl font-bold text-brand-green">
                    <Flower className="w-8 h-8 text-brand-gold" />
                    <span>Mirah Spa</span>
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a key={link.name} href={link.href} className={`text-sm font-medium transition-colors hover:text-brand-gold ${scrolled ? 'text-gray-700' : 'text-white drop-shadow-md'}`}>
                            {link.name}
                        </a>
                    ))}
                    <a href="#contact" className="bg-brand-gold hover:bg-yellow-600 text-white px-6 py-2 rounded-full font-medium transition-colors shadow-lg">
                        Reservasi
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <button className="md:hidden text-brand-green" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X /> : <Menu className={scrolled ? 'text-brand-green' : 'text-white'} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg py-4 flex flex-col gap-4 px-6 border-t border-gray-100">
                    {navLinks.map((link) => (
                        <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-brand-gold py-2 border-b border-gray-50 last:border-0">
                            {link.name}
                        </a>
                    ))}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
