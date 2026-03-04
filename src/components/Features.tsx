import { motion } from "motion/react";
import { PhoneCall, Ambulance, HeartPulse, Stethoscope } from "lucide-react";

const features = [
  {
    icon: <PhoneCall className="w-8 h-8 text-blue-600" />,
    title: "Orientación Inmediata",
    description:
      "Llama 24/7. Un equipo clínico te guiará y activará el móvil si es necesario.",
  },
  {
    icon: <Ambulance className="w-8 h-8 text-blue-600" />,
    title: "Respuesta en Urgencias",
    description:
      "Móviles equipados para estabilización y manejo de situaciones críticas en el hogar.",
  },
  {
    icon: <HeartPulse className="w-8 h-8 text-blue-600" />,
    title: "Apoyo en Riesgo Vital",
    description:
      "Personal capacitado para actuar en momentos donde cada minuto cuenta.",
  },
  {
    icon: <Stethoscope className="w-8 h-8 text-blue-600" />,
    title: "Evaluación Profesional",
    description:
      "Atención clínica domiciliaria para resolver problemas de salud sin ir a urgencias.",
  },
];

export default function Features() {
  return (
    <section id="servicios" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-3">
            Servicios Integrales
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Porque cuando pasa algo grave, cada minuto importa
          </h3>
          <p className="text-lg text-slate-600">
            Protección total para urgencias, emergencias y consultas
            domiciliarias.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-50 rounded-3xl p-8 border border-slate-100 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-900/5 transition-all group"
            >
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">
                {feature.title}
              </h4>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
