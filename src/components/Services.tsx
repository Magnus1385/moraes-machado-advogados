
import { motion } from 'framer-motion';
import { Scale, Users, Building2, Gavel, FileText, Briefcase } from 'lucide-react';

const services = [
    {
        icon: Scale,
        title: "Direito Civil",
        description: "Resolução de conflitos, contratos, responsabilidade civil e defesa de interesses em todas as esferas cíveis."
    },
    {
        icon: Building2,
        title: "Direito Empresarial",
        description: "Assessoria jurídica completa para empresas, desde a constituição até fusões, aquisições e compliance."
    },
    {
        icon: Users,
        title: "Direito de Família",
        description: "Atuação sensível e técnica em divórcios, guarda, pensão, inventários e planejamento sucessório."
    },
    {
        icon: Gavel,
        title: "Direito Penal",
        description: "Defesa técnica e estratégica em inquéritos e processos criminais, com foco na garantia de direitos."
    },
    {
        icon: FileText,
        title: "Direito Trabalhista",
        description: "Consultoria preventiva e contenciosa para empregadores e empregados nas relações de trabalho."
    },
    {
        icon: Briefcase,
        title: "Direito Tributário",
        description: "Planejamento tributário, recuperação de créditos e defesa em execuções fiscais."
    }
];

const Services = () => {
    return (
        <section id="services" className="py-20 md:py-32 bg-background">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-secondary font-bold tracking-widest text-sm uppercase mb-2 block">Nossa Expertise</span>
                    <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary mb-6">
                        Áreas de Atuação
                    </h2>
                    <p className="text-gray-600 text-lg">
                        Oferecemos soluções jurídicas abrangentes, unindo conhecimento técnico aprofundado e visão estratégica para alcançar os melhores resultados.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-white p-8 rounded-lg shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group"
                        >
                            <div className="w-14 h-14 bg-primary/5 rounded-lg flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                <service.icon size={28} />
                            </div>
                            <h3 className="text-xl font-serif font-bold text-primary mb-3 group-hover:text-secondary transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-gray-600 leading-relaxed text-sm">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
