
import { motion } from 'framer-motion';
import { ArrowRight, Scale, Shield, Award } from 'lucide-react';

const Hero = () => {
    return (
        <section id="hero" className="relative min-h-screen flex items-center justify-center bg-primary overflow-hidden">
            {/* Background Image & Overlay */}
            <div className="absolute inset-0 bg-hero-pattern bg-cover bg-center bg-no-repeat bg-fixed opacity-40 mix-blend-overlay"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/80 to-primary/95"></div>

            {/* Abstract Shapes */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-secondary/10 to-transparent pointer-events-none"></div>

            <div className="container mx-auto px-6 relative z-10 pt-20">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <span className="inline-block py-1 px-3 border border-secondary/50 rounded-full text-secondary text-xs font-semibold tracking-widest uppercase mb-6 bg-secondary/10 backdrop-blur-sm">
                            Excelência Jurídica desde 1998
                        </span>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight">
                            Defendendo Seus Direitos com <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-yellow-200">Estratégia e Dedicação</span>
                        </h1>
                        <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                            Soluções jurídicas personalizadas para pessoas e empresas. Nossa missão é oferecer segurança jurídica através de um atendimento transparente e resultados efetivos.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <a
                            href="#contact"
                            className="w-full sm:w-auto px-8 py-4 bg-secondary hover:bg-secondary-dark text-white font-semibold rounded-md transition-all flex items-center justify-center gap-2 shadow-lg shadow-secondary/20 hover:shadow-secondary/40 hover:-translate-y-1"
                        >
                            Agendar Consulta
                            <ArrowRight size={20} />
                        </a>
                        <a
                            href="#services"
                            className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/20 hover:border-secondary text-white hover:text-secondary font-medium rounded-md transition-all backdrop-blur-sm"
                        >
                            Conheça Nossas Áreas
                        </a>
                    </motion.div>

                    {/* Quick Stats / Trust Indicators */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="mt-16 sm:mt-24 grid grid-cols-1 sm:grid-cols-3 gap-8 border-t border-white/10 pt-8"
                    >
                        {[
                            { icon: Scale, label: "Casos de Sucesso", value: "2.500+" },
                            { icon: Shield, label: "Anos de Experiência", value: "25+" },
                            { icon: Award, label: "Advogados Especialistas", value: "15+" },
                        ].map((item, index) => (
                            <div key={index} className="flex flex-col items-center">
                                <item.icon className="text-secondary mb-3 opacity-80" size={32} />
                                <span className="text-3xl font-bold text-white">{item.value}</span>
                                <span className="text-sm text-gray-400 uppercase tracking-wider">{item.label}</span>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
