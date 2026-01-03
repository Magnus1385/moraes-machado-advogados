import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const Contact = () => {
    const [formState, setFormState] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate submission
        alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
        setFormState({ name: '', email: '', phone: '', message: '' });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormState({ ...formState, [e.target.name]: e.target.value });
    };

    return (
        <section id="contact" className="py-20 md:py-32 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-secondary font-bold tracking-widest text-sm uppercase mb-2 block">Fale Conosco</span>
                    <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary mb-6">
                        Agende Sua Consulta
                    </h2>
                    <p className="text-gray-600 text-lg">
                        Estamos prontos para ouvir seu caso e apresentar as melhores soluções jurídicas. Entre em contato e agende um horário.
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-10">
                    {/* Contact Info Card */}
                    <div className="bg-primary text-white p-10 rounded-lg shadow-xl h-full flex flex-col justify-between">
                        <div>
                            <h3 className="text-2xl font-serif font-bold mb-8">Informações de Contato</h3>
                            <div className="space-y-8">
                                <div className="flex items-start gap-4">
                                    <MapPin className="text-secondary shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-bold text-lg mb-1">Endereço</h4>
                                        <p className="text-gray-300 leading-relaxed">Av. Paulista, 1000 - Bela Vista<br />São Paulo - SP, 01310-100</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <Phone className="text-secondary shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-bold text-lg mb-1">Telefone</h4>
                                        <p className="text-gray-300">+55 (11) 3333-4444</p>
                                        <p className="text-gray-300">+55 (11) 99999-8888 (WhatsApp)</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <Mail className="text-secondary shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-bold text-lg mb-1">E-mail</h4>
                                        <p className="text-gray-300 break-all">contato@moraesemachado.com.br</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <Clock className="text-secondary shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-bold text-lg mb-1">Horário</h4>
                                        <p className="text-gray-300">Seg - Sex: 09:00 - 18:00</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-2 bg-white p-10 rounded-lg shadow-lg">
                        <h3 className="text-2xl font-serif font-bold text-primary mb-8">Envie uma Mensagem</h3>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Nome Completo</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formState.name}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-md border border-gray-300 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors bg-gray-50"
                                        placeholder="Seu nome"
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Telefone / WhatsApp</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formState.phone}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-md border border-gray-300 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors bg-gray-50"
                                        placeholder="(11) 99999-9999"
                                        required
                                    />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">E-mail</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formState.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-md border border-gray-300 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors bg-gray-50"
                                    placeholder="seu@email.com"
                                    required
                                />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Mensagem</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formState.message}
                                    onChange={handleChange}
                                    rows={4}
                                    className="w-full px-4 py-3 rounded-md border border-gray-300 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors bg-gray-50"
                                    placeholder="Descreva brevemente seu caso..."
                                    required
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full md:w-auto px-8 py-3 bg-secondary hover:bg-secondary-dark text-white font-semibold rounded-md transition-all flex items-center justify-center gap-2 shadow-lg"
                            >
                                Enviar Mensagem
                                <Send size={18} />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
