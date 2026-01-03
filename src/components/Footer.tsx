
import { Facebook, Instagram, Linkedin, ArrowUp } from 'lucide-react';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="bg-primary-light text-white pt-16 pb-8 border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div>
                        <div className="flex flex-col mb-6">
                            <span className="font-serif font-bold text-xl leading-tight tracking-wide text-white">MORAES & MACHADO</span>
                            <span className="text-[0.65rem] uppercase tracking-[0.2em] font-light text-gray-400">Advogados Associados</span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            Compromisso com a ética e a excelência jurídica, oferecendo soluções estratégicas para defender seus direitos.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary hover:text-white transition-all duration-300">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary hover:text-white transition-all duration-300">
                                <Linkedin size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary hover:text-white transition-all duration-300">
                                <Facebook size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-lg font-serif font-bold mb-6 text-secondary">Links Rápidos</h4>
                        <ul className="space-y-3">
                            {['Início', 'Sobre Nós', 'Áreas de Atuação', 'Diferenciais', 'Contato'].map((link) => (
                                <li key={link}>
                                    <a href="#" className="text-gray-400 hover:text-secondary transition-colors text-sm">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Areas */}
                    <div>
                        <h4 className="text-lg font-serif font-bold mb-6 text-secondary">Áreas de Atuação</h4>
                        <ul className="space-y-3">
                            {['Direito Civil', 'Direito Empresarial', 'Direito de Família', 'Direito Trabalhista', 'Direito Penal'].map((area) => (
                                <li key={area}>
                                    <a href="#" className="text-gray-400 hover:text-secondary transition-colors text-sm">
                                        {area}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Institutional */}
                    <div>
                        <h4 className="text-lg font-serif font-bold mb-6 text-secondary">Institucional</h4>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-gray-400 hover:text-secondary transition-colors text-sm">Política de Privacidade</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-secondary transition-colors text-sm">Termos de Uso</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-secondary transition-colors text-sm">Trabalhe Conosco</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm text-center md:text-left">
                        &copy; {new Date().getFullYear()} Moraes & Machado Advogados. Todos os direitos reservados.
                    </p>
                    <button
                        onClick={scrollToTop}
                        className="flex items-center gap-2 text-sm text-gray-400 hover:text-secondary transition-colors"
                    >
                        Voltar ao topo <ArrowUp size={16} />
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
