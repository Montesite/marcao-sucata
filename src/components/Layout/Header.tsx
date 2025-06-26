
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Menu, X } from 'lucide-react';
import { useIsMobile } from '../../hooks/use-mobile';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isMobile = useIsMobile();
  
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
  
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
  };
  
  return <>
      {/* Top Bar */}
      <div className="bg-black text-white py-1 xs:py-2 sm:py-3 md:py-4">
        <div className="container-custom flex justify-end items-center gap-2 sm:gap-4 lg:gap-6 px-4 sm:px-6">
          <a href="mailto:sucatamarcao8@gmail.com" className="flex items-center text-xs sm:text-sm hover:text-yellow-500 transition-colors">
            <Mail size={12} className="mr-1 sm:mr-2 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">sucatamarcao8@gmail.com</span>
            <span className="sm:hidden">Email</span>
          </a>
          <div className="flex items-center gap-2 sm:gap-3">
            <a href="tel:+551435234396" className="flex items-center text-xs sm:text-sm hover:text-yellow-500 transition-colors">
              <Phone size={12} className="mr-1 sm:mr-2 sm:w-4 sm:h-4" />
              <span className="hidden md:inline">(14) 3523-4396</span>
              <span className="md:hidden">Fixo</span>
            </a>
            <a href="tel:+5514997523632" className="flex items-center text-xs sm:text-sm hover:text-yellow-500 transition-colors">
              <Phone size={12} className="mr-1 sm:mr-2 sm:w-4 sm:h-4" />
              <span>(14) 99752-3632</span>
            </a>
          </div>
        </div>
      </div>
      
      {/* Main Header - Positioned directly below top bar */}
      <header className="absolute w-full z-10 top-0" style={{
        backgroundColor: '#474747',
        marginTop: isMobile ? '1.75rem' : '2.5rem'
      }}>
        <div className="container-custom py-2 sm:py-3 lg:py-4 px-4 sm:px-6">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="transition-all duration-300 transform hover:scale-[1.02]">
              <div className="flex items-center">
                <picture>
                  <source 
                    media="(max-width: 480px)" 
                    srcSet="/lovable-uploads/5d709bb6-b3eb-47d9-ac24-77b5442d684e.png" 
                  />
                  <img 
                    src="/lovable-uploads/5d709bb6-b3eb-47d9-ac24-77b5442d684e.png" 
                    alt="Marcão Sucatas - Logo" 
                    className="h-10 xs:h-12 sm:h-14 md:h-16 lg:h-20 w-auto"
                    loading="eager"
                  />
                </picture>
              </div>
            </Link>
            
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-3 xl:space-x-4 2xl:space-x-6">
              <a href="#inicio" onClick={e => {
                e.preventDefault();
                scrollToSection('inicio');
              }} className="nav-link text-white hover:text-yellow-500 cursor-pointer text-sm xl:text-base 2xl:text-lg px-2 py-1">
                Início
              </a>
              <a href="#sobre" onClick={e => {
                e.preventDefault();
                scrollToSection('sobre');
              }} className="nav-link text-white hover:text-yellow-500 cursor-pointer text-sm xl:text-base 2xl:text-lg px-2 py-1">
                Sobre
              </a>
              <a href="#servicos" onClick={e => {
                e.preventDefault();
                scrollToSection('servicos');
              }} className="nav-link text-white hover:text-yellow-500 cursor-pointer text-sm xl:text-base 2xl:text-lg px-2 py-1">
                Serviços
              </a>
              <a href="#contato" onClick={e => {
                e.preventDefault();
                scrollToSection('contato');
              }} className="nav-link text-white hover:text-yellow-500 cursor-pointer text-sm xl:text-base 2xl:text-lg px-2 py-1">
                Contato
              </a>
              
              <a href="#contato" onClick={e => {
                e.preventDefault();
                scrollToSection('contato');
              }} className="ml-2 xl:ml-4 bg-yellow-500 hover:bg-yellow-400 text-black px-3 sm:px-4 xl:px-6 py-2 xl:py-3 rounded font-medium transition-all text-xs sm:text-sm xl:text-base min-h-[36px] xl:min-h-[40px] flex items-center justify-center">
                SOLICITAR ORÇAMENTO
              </a>
            </nav>
            
            {/* Mobile Menu Button */}
            <button className="lg:hidden text-white hover:text-yellow-500 focus:outline-none p-2 min-h-[40px] min-w-[40px] flex items-center justify-center" onClick={toggleMobileMenu}>
              {isMobileMenuOpen ? <X size={18} className="sm:w-5 sm:h-5" /> : <Menu size={18} className="sm:w-5 sm:h-5" />}
            </button>
          </div>
        </div>
      </header>
      
      {/* Mobile Navigation Menu */}
      <div className={`fixed top-0 left-0 w-full h-full bg-black z-50 transform transition-transform duration-300 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="container-custom py-4 h-full flex flex-col px-4 sm:px-6">
          <div className="flex justify-between items-center mb-6 sm:mb-8 pt-2 sm:pt-4">
            <Link to="/" className="transition-all duration-300" onClick={() => setIsMobileMenuOpen(false)}>
              <picture>
                <img 
                  src="/lovable-uploads/5d709bb6-b3eb-47d9-ac24-77b5442d684e.png" 
                  alt="Marcão Sucatas - Logo" 
                  className="h-10 xs:h-12 w-auto"
                  loading="lazy"
                />
              </picture>
            </Link>
            <button className="text-white hover:text-yellow-500 focus:outline-none p-2 min-h-[40px] min-w-[40px] flex items-center justify-center" onClick={toggleMobileMenu}>
              <X size={18} className="sm:w-5 sm:h-5" />
            </button>
          </div>
          
          <div className="flex flex-col space-y-4 sm:space-y-6 text-sm xs:text-base sm:text-lg">
            <a href="#inicio" onClick={e => {
              e.preventDefault();
              scrollToSection('inicio');
            }} className="text-white hover:text-yellow-500 cursor-pointer py-2 sm:py-3 min-h-[44px] flex items-center">
              Início
            </a>
            <a href="#sobre" onClick={e => {
              e.preventDefault();
              scrollToSection('sobre');
            }} className="text-white hover:text-yellow-500 cursor-pointer py-2 sm:py-3 min-h-[44px] flex items-center">
              Sobre
            </a>
            <a href="#servicos" onClick={e => {
              e.preventDefault();
              scrollToSection('servicos');
            }} className="text-white hover:text-yellow-500 cursor-pointer py-2 sm:py-3 min-h-[44px] flex items-center">
              Serviços
            </a>
            <a href="#contato" onClick={e => {
              e.preventDefault();
              scrollToSection('contato');
            }} className="text-white hover:text-yellow-500 cursor-pointer py-2 sm:py-3 min-h-[44px] flex items-center">
              Contato
            </a>
            
            <a href="#contato" onClick={e => {
              e.preventDefault();
              scrollToSection('contato');
            }} className="bg-yellow-500 hover:bg-yellow-400 text-black px-4 sm:px-6 py-3 sm:py-4 rounded font-medium transition-all text-center mt-4 min-h-[48px] flex items-center justify-center">
              SOLICITAR ORÇAMENTO
            </a>
          </div>
          
          <div className="mt-auto pb-6 sm:pb-8">
            <div className="text-white/70 space-y-3 sm:space-y-4">
              <a href="tel:+551435234396" className="flex items-center text-sm hover:text-yellow-500 transition-colors py-2 min-h-[40px]">
                <Phone size={14} className="mr-2 sm:w-4 sm:h-4" />
                (14) 3523-4396 (Fixo)
              </a>
              <a href="tel:+5514997523632" className="flex items-center text-sm hover:text-yellow-500 transition-colors py-2 min-h-[40px]">
                <Phone size={14} className="mr-2 sm:w-4 sm:h-4" />
                (14) 99752-3632 (WhatsApp)
              </a>
              <a href="tel:+5514997993632" className="flex items-center text-sm hover:text-yellow-500 transition-colors py-2 min-h-[40px]">
                <Phone size={14} className="mr-2 sm:w-4 sm:h-4" />
                (14) 99799-3632
              </a>
              <a href="tel:+5514997632442" className="flex items-center text-sm hover:text-yellow-500 transition-colors py-2 min-h-[40px]">
                <Phone size={14} className="mr-2 sm:w-4 sm:h-4" />
                (14) 99763-2442
              </a>
              <a href="mailto:sucatamarcao8@gmail.com" className="flex items-center text-sm hover:text-yellow-500 transition-colors py-2 min-h-[40px]">
                <Mail size={14} className="mr-2 sm:w-4 sm:h-4" />
                sucatamarcao8@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </>;
};

export default Header;
