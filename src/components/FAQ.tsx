import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, MessageCircle } from "lucide-react";

const faqs = [
  {
    question: "¿Los planes cubren emergencias y riesgo vital?",
    answer:
      "Sí. Los planes UCM están diseñados para brindarte apoyo en situaciones de urgencia y riesgo vital. Nuestro equipo evalúa y envía un móvil equipado para estabilizar al paciente.",
  },
  {
    question: "¿Vienen al domicilio siempre?",
    answer:
      "Nuestro equipo clínico realiza una evaluación inicial inmediata. Si la situación lo amerita (urgencia o riesgo), el móvil sale hacia tu domicilio. También resolvemos consultas leves.",
  },
  {
    question: "¿Qué pasa si necesito traslado?",
    answer:
      "Si el profesional en domicilio determina que requieres hospitalización, UCM realiza el traslado asistido en ambulancia según protocolos clínicos de seguridad.",
  },
  {
    question: "¿Puedo usar UCM si ya tengo Isapre o Fonasa?",
    answer:
      "¡Por supuesto! UCM es un servicio privado complementario. Funcionamos independientemente de tu previsión y agilizamos tu acceso a atención de urgencia.",
  },
  {
    question: "¿Qué incluye el plan familiar?",
    answer:
      "Protección integral 24/7 para todo el grupo inscrito. Incluye orientación, atención de urgencias, visitas de especialistas de la salud a domicilio y traslado si corresponde.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-3">
            Preguntas Frecuentes
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Resolvemos tus dudas
          </h3>
          <p className="text-lg text-slate-600">
            Encuentra respuestas rápidas sobre nuestros servicios y cobertura.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50 hover:bg-white transition-colors"
            >
              <button
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-slate-900 pr-8">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${openIndex === index ? "rotate-180 text-blue-600" : ""}`}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center bg-blue-50 rounded-3xl p-8 border border-blue-100">
          <h4 className="text-xl font-bold text-slate-900 mb-2">
            ¿Tienes más dudas?
          </h4>
          <p className="text-slate-600 mb-6">
            Habla directamente con nosotros.
          </p>
          <a
            href="https://wa.me/56990001255"
            target="_blank"
            rel="noreferrer"
            className="inline-flex justify-center items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-full text-base font-semibold transition-all shadow-md shadow-green-500/20 hover:shadow-lg hover:-translate-y-0.5"
          >
            <MessageCircle className="w-5 h-5" />
            Chatear por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
