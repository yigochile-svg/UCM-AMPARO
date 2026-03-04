import { motion } from "motion/react";
import { Phone, Navigation, HeartHandshake } from "lucide-react";

const steps = [
  {
    icon: <Phone className="w-6 h-6 text-white" />,
    title: "1. Llamas a nuestra línea exclusiva 24/7",
    description:
      "Un equipo clínico evalúa la situación inmediatamente y te entrega orientación.",
  },
  {
    icon: <Navigation className="w-6 h-6 text-white" />,
    title: "2. Móvil UCM en camino",
    description:
      "Si corresponde, enviamos una unidad para evaluar, estabilizar y atender en tu hogar.",
  },
  {
    icon: <HeartHandshake className="w-6 h-6 text-white" />,
    title: "3. Atención Integral",
    description:
      "Resolvemos en domicilio o realizamos traslado asistido si el paciente lo requiere.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="py-24 bg-slate-900 text-white relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1582719478250-c89402bb73e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] opacity-10 bg-cover bg-center mix-blend-overlay" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-blue-400 font-semibold tracking-wide uppercase text-sm mb-3">
              Proceso Simple
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Así funciona UCM cuando tu familia enfrenta una urgencia
            </h3>
            <p className="text-lg text-slate-300 mb-10 leading-relaxed">
              Con UCM no estás solo. Tienes un equipo de rescate listo para
              actuar cuando tu familia lo necesita.
            </p>
            <a
              href="#cotizar"
              className="inline-flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full text-base font-semibold transition-all shadow-lg shadow-blue-600/20 hover:shadow-xl hover:shadow-blue-500/30 hover:-translate-y-0.5"
            >
              Ver Planes Disponibles
            </a>
          </motion.div>

          <div className="space-y-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative pl-12 md:pl-16"
              >
                {/* Connecting Line */}
                {index !== steps.length - 1 && (
                  <div className="absolute left-6 top-14 bottom-[-2rem] w-0.5 bg-slate-800" />
                )}

                <div className="absolute left-0 top-1 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-lg shadow-blue-600/30 border-4 border-slate-900">
                  {step.icon}
                </div>

                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-6 rounded-2xl hover:bg-slate-800 transition-colors">
                  <h4 className="text-xl font-bold mb-2 text-white">
                    {step.title}
                  </h4>
                  <p className="text-slate-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
