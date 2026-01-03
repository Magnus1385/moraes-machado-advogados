
import { motion } from 'framer-motion';
import { Clock, MousePointerClick, ShieldCheck, HeartHandshake } from 'lucide-react';

const Differentiators = () => {
    return (
        <section id="differentiators" className="py-20 md:py-32 bg-primary text-white relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 translate-x-1/4"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <span className="text-secondary font-bold tracking-widest text-sm uppercase mb-2 block">Por que nos escolher?</span>
                        <h2 className="text-3xl md:text-5xl font-serif font-bold mb-8 leading-tight">
                            Excelência Comprovada e <span className="text-secondary">Resultados Reais</span>
                        </h2>
                        <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                            Não somos apenas advogados; somos parceiros estratégicos do seu sucesso. Nossa abordagem única combina tradição jurídica com inovação para entregar soluções que fazem a diferença.
                        </p>
                        <a
                            href="#contact"
                            className="inline-flex items-center gap-2 text-secondary font-semibold hover:text-white transition-colors border-b-2 border-secondary pb-1"
                        >
                            Fale com um especialista
                            <MousePointerClick size={18} />
                        </a>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                        {[
                            {
                                icon: ShieldCheck,
                                title: "Segurança Jurídica",
                                desc: "Análise minuciosa para blindar seus interesses e reduzir riscos."
                            },
                            {
                                icon: Clock,
                                title: "Agilidade",
                                desc: "Atuação proativa para resolver suas demandas no menor tempo possível."
                            },
                            {
                                icon: HeartHandshake,
                                title: "Atendimento Humanizado",
                                desc: "Você fala diretamente com quem resolve, sem intermediários desnecessários."
                            },
                            {
                                icon: Users, // Using generic Users if mapped externally, otherwise define or import
                                title: "Equipe Especializada",
                                desc: "Profissionais pós-graduados e reconhecidos em suas áreas de atuação."
                            }
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                className="bg-white/10 backdrop-blur-md p-6 rounded-lg border border-white/10 hover:bg-white/15 transition-colors"
                            >
                                <div className="text-secondary mb-4">
                                    {item.icon === Users ? <Users size={32} /> : <item.icon size={32} />} {/* Fallback if Users was intended from previous imports but not here, actually I need to import Users above */}
                                </div>
                                <h4 className="text-xl font-bold font-serif mb-2">{item.title}</h4>
                                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
// Small fix: need to import Users if I use it.
import { Users } from 'lucide-react';

export default Differentiators;
