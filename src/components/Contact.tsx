import { motion } from "motion/react";
import { ShieldCheck, CheckCircle2 } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="cotizar"
      className="py-24 bg-blue-600 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] opacity-10 bg-cover bg-center mix-blend-overlay" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-white"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/50 border border-blue-400 text-sm font-medium mb-6">
              <ShieldCheck className="w-4 h-4" />
              <span>Protección Inmediata</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Solicita tu cotización y protege a tu familia hoy
            </h2>
            <p className="text-lg text-blue-100 mb-8 leading-relaxed">
              Déjanos tus datos y un ejecutivo te contactará en breve. Respuesta
              en menos de 5 minutos.
            </p>
            <ul className="space-y-4">
              {[
                "Evaluación inmediata 24/7",
                "Atención domiciliaria según necesidad",
                "Traslado asistido cuando corresponde",
                "Acompañamiento humano y profesional",
              ].map((item, index) => (
                <li
                  key={index}
                  className="flex items-center gap-3 text-blue-50"
                >
                  <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl relative"
          >
            <div className="absolute -top-6 -right-6 bg-green-500 text-white w-24 h-24 rounded-full flex items-center justify-center text-center font-bold text-sm shadow-lg transform rotate-12 border-4 border-white">
              ¡Respuesta
              <br />
              Rápida!
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-6">
              Cotiza tu Plan UCM
            </h3>
            <form className="space-y-5" action="https://formsubmit.co/amparorojaso@gmail.com" method="POST">
              <input type="hidden" name="_subject" value="Nuevo requerimiento de cotización UCM" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="nombre"
                    className="block text-sm font-medium text-slate-700 mb-1"
                  >
                    Nombre
                  </label>
                  <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all bg-slate-50 focus:bg-white"
                    placeholder="Ej. Juan Pérez"
                  />
                </div>
                <div>
                  <label
                    htmlFor="rut"
                    className="block text-sm font-medium text-slate-700 mb-1"
                  >
                    RUT
                  </label>
                  <input
                    type="text"
                    id="rut"
                    name="rut"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all bg-slate-50 focus:bg-white"
                    placeholder="12.345.678-9"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="telefono"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Teléfono
                </label>
                <input
                  type="tel"
                  id="telefono"
                  name="telefono"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all bg-slate-50 focus:bg-white"
                  placeholder="+56 9 1234 5678"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Correo Electrónico
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all bg-slate-50 focus:bg-white"
                  placeholder="juan@ejemplo.com"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-blue-600/20 hover:shadow-xl hover:-translate-y-0.5 mt-4"
              >
                Solicitar Cotización
              </button>
              <p className="text-xs text-center text-slate-500 mt-4 flex items-center justify-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                Tus datos están protegidos y seguros.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
