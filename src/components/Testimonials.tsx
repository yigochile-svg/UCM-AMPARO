import { motion } from "motion/react";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "La asesora comercial fue un 7. Vino a mi departamento, me explicó todo con peras y manzanas, sin letra chica. Contratar fue súper rápido y me dio mucha confianza dejar a mi familia protegida.",
    author: "Carlos R.",
    role: "Cliente nuevo",
    img: "https://i.pravatar.cc/150?img=11",
  },
  {
    quote:
      "Mi papá tiene 82 años y se descompensó un domingo en la tarde. Llamamos a UCM y el equipo de rescate llegó en minutos. Lo estabilizaron en su cama sin tener que llevarlo a urgencias. Un alivio tremendo.",
    author: "Ana Luisa V.",
    role: "Hija de paciente Senior",
    img: "https://i.pravatar.cc/150?img=32",
  },
  {
    quote:
      "Excelente la atención desde el primer contacto. Dejé mis datos en la web y me llamaron al tiro. La ejecutiva me armó un plan a la medida para mi señora y mis dos niños. Muy profesionales.",
    author: "Felipe M.",
    role: "Padre de familia",
    img: "https://i.pravatar.cc/150?img=53", // Changed image for Felipe
  },
  {
    quote:
      "Mi hijo de 4 años tuvo una crisis respiratoria severa a las 3 AM. El equipo médico llegó rapidísimo, con todos los equipos necesarios. Su trato fue tan humano que nos calmaron a todos.",
    author: "María José T.",
    role: "Madre de familia",
    img: "https://i.pravatar.cc/150?img=44",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonios" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-64 h-64 bg-emerald-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-3"
          >
            Testimonios
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-slate-900 mb-6"
          >
            Historias reales de <span className="text-blue-600">tranquilidad</span>
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-600"
          >
            UCM es uno de los servicios de protección en salud más reconocidos
            del país. Miles de hogares confían en nosotros por nuestra
            trayectoria, calidad humana y profesionalismo.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 relative group"
            >
              <Quote className="w-12 h-12 text-blue-50 absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform group-hover:scale-110" />
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <img
                  src={testimonial.img}
                  alt={testimonial.author}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-blue-50"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-slate-900">
                    {testimonial.author}
                  </h4>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-slate-700 italic leading-relaxed relative z-10 text-lg">
                "{testimonial.quote}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
