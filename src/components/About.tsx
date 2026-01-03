
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="py-20 md:py-32 bg-white relative overflow-hidden">
            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
                {/* Image Side */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="relative"
                >
                    <div className="relative z-10 rounded-lg overflow-hidden shadow-2xl">
                        <img
                            src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80"
                            alt="Sala de reunião moderna"
                            className="w-full h-auto object-cover"
                        />
                    </div>
                    {/* Decorative Elements */}
                    <div className="absolute -top-6 -left-6 w-32 h-32 bg-secondary/10 rounded-full blur-2xl -z-10"></div>
                    <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10"></div>

                    <div className="absolute -bottom-10 -right-10 bg-white p-6 shadow-xl rounded-lg z-20 max-w-[200px] border-l-4 border-secondary hidden md:block">
                        <p className="text-4xl font-serif font-bold text-primary mb-1">25+</p>
                        <p className="text-gray-600 text-sm leading-tight">Anos de excelência e resultados comprovados.</p>
                    </div>
                </motion.div>

                {/* Text Side */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-secondary font-bold tracking-widest text-sm uppercase mb-2 block">Quem Somos</span>
                    <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary mb-6 leading-tight">
                        Tradição e Inovação na <br className="hidden lg:block" /> Advocacia Moderna
                    </h2>
                    <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                        Fundado em 1998, o escritório Moraes & Machado Advogados nasceu com o propósito de oferecer uma advocacia de excelência, pautada na ética, transparência e no compromisso inegociável com os interesses de nossos clientes.
                    </p>
                    <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                        Nossa equipe é formada por especialistas renomados em diversas áreas do direito, prontos para atuar em casos complexos com estratégias personalizadas e inovadoras.
                    </p>

                    <ul className="space-y-4 mb-10">
                        {[
                            "Equipe multidisciplinar e altamente qualificada.",
                            "Atendimento personalizado e humanizado.",
                            "Tecnologia aplicada à gestão jurídica.",
                            "Histórico comprovado de sucesso."
                        ].map((item, index) => (
                            <li key={index} className="flex items-center gap-3">
                                <CheckCircle2 className="text-secondary flex-shrink-0" size={20} />
                                <span className="text-gray-700 font-medium">{item}</span>
                            </li>
                        ))}
                    </ul>

                    <a
                        href="#contact"
                        className="inline-block px-8 py-3 bg-primary text-white font-semibold rounded hover:bg-primary-light transition-colors"
                    >
                        Saiba Mais Sobre Nós
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
