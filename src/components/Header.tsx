import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Início', href: '#hero' },
        { name: 'Sobre', href: '#about' },
        { name: 'Atuação', href: '#services' },
        { name: 'Diferenciais', href: '#differentiators' },
    ];

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                isScrolled ? "bg-white/95 backdrop-blur-md shadow-md py-4" : "bg-transparent py-6"
            )}
        >
            <div className="container mx-auto px-6 flex justify-between items-center">
                {/* Logo */}
                <a href="#" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 bg-gradient-to-br from-secondary to-secondary-dark rounded-sm flex items-center justify-center text-white font-serif font-bold text-xl shadow-lg group-hover:shadow-secondary/50 transition-shadow">
                        MM
                    </div>
                    <div className={cn("flex flex-col", isScrolled ? "text-primary" : "text-white")}>
                        <span className="font-serif font-bold text-lg leading-tight tracking-wide">MORAES & MACHADO</span>
                        <span className="text-[0.65rem] uppercase tracking-[0.2em] font-light">Advogados Associados</span>
                    </div>
                </a>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className={cn(
                                "text-sm font-medium tracking-wide transition-colors hover:text-secondary",
                                isScrolled ? "text-gray-600" : "text-gray-200"
                            )}
                        >
                            {link.name}
                        </a>
                    ))}
                    <a
                        href="#contact"
                        className="flex items-center gap-2 px-6 py-2.5 bg-secondary hover:bg-secondary-dark text-white text-sm font-semibold rounded transition-colors shadow-lg shadow-black/20"
                    >
                        <Phone size={16} />
                        Fale Conosco
                    </a>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-secondary"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} color={isScrolled ? '#D4AF37' : '#FFFFFF'} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 right-0 bg-white shadow-xl border-t border-gray-100 p-6 md:hidden"
                    >
                        <nav className="flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-gray-800 font-medium hover:text-secondary transition-colors"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </a>
                            ))}
                            <a
                                href="#contact"
                                className="flex items-center justify-center gap-2 w-full py-3 bg-secondary text-white font-semibold rounded"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Agende uma Consulta
                            </a>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;
