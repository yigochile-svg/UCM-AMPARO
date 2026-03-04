import { Phone } from "lucide-react";
import Logo from "./Logo";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className="bg-slate-800 text-slate-300 text-xs py-1.5 text-center px-4 font-medium tracking-wide">
        Portal Comercial: Exclusivo para cotización y contratación de nuevos planes
      </div>
      <div className="bg-white/90 backdrop-blur-md border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <Logo className="h-10 w-auto" />
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#servicios"
              className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
            >
              Servicios
            </a>
            <a
              href="#como-funciona"
              className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
            >
              Cómo Funciona
            </a>
            <a
              href="#testimonios"
              className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
            >
              Testimonios
            </a>
            <a
              href="#faq"
              className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
            >
              Preguntas Frecuentes
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/56990001255"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>+56 9 9000 1255</span>
            </a>
            <a
              href="#cotizar"
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all shadow-sm shadow-blue-600/20 hover:shadow-md hover:shadow-blue-600/30"
            >
              Cotizar Plan
            </a>
          </div>
        </div>
      </div>
      </div>
    </nav>
  );
}
