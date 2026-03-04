import { Facebook, Instagram, Twitter } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Logo className="h-12 w-auto" variant="white" />
            </div>
            <p className="text-slate-400 leading-relaxed max-w-sm mb-6">
              Tu equipo de rescate médico en casa, siempre disponible. 40 años
              acompañando a las familias de Chile con profesionalismo y calidad
              humana.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">
              Enlaces Rápidos
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="#servicios"
                  className="hover:text-blue-400 transition-colors"
                >
                  Servicios
                </a>
              </li>
              <li>
                <a
                  href="#como-funciona"
                  className="hover:text-blue-400 transition-colors"
                >
                  Cómo Funciona
                </a>
              </li>
              <li>
                <a
                  href="#testimonios"
                  className="hover:text-blue-400 transition-colors"
                >
                  Testimonios
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="hover:text-blue-400 transition-colors"
                >
                  Preguntas Frecuentes
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">
              Contacto
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+56990001255"
                  className="hover:text-blue-400 transition-colors"
                >
                  +56 9 9000 1255
                </a>
              </li>
              <li>
                <a
                  href="mailto:contacto@contrataucm.cl"
                  className="hover:text-blue-400 transition-colors"
                >
                  contacto@contrataucm.cl
                </a>
              </li>
              <li>Av. Providencia 1234, Santiago, Chile</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center md:items-start gap-6 text-sm">
          <div className="flex flex-col gap-3 text-center md:text-left">
            <p>
              &copy; {new Date().getFullYear()} UCM. Todos los derechos
              reservados.
            </p>
            <p className="text-xs text-slate-500 max-w-2xl leading-relaxed">
              * Este sitio web es un portal comercial orientado exclusivamente a la cotización y contratación de planes y suscripciones mensuales. Si usted tiene una emergencia médica, por favor comuníquese directamente a los números de urgencia oficiales.
            </p>
          </div>
          <div className="flex gap-6 shrink-0">
            <a href="#" className="hover:text-white transition-colors">
              Políticas de Privacidad
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Términos y Condiciones
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
