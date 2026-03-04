import { motion } from "motion/react";
import { HeartPulse, Clock, ShieldPlus } from "lucide-react";

export default function SeniorPlan() {
  return (
    <section className="py-20 bg-white overflow-hidden" id="plan-senior">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/50 border border-emerald-200 text-emerald-700 text-sm font-medium mb-6">
              <HeartPulse className="w-4 h-4" />
              <span>Especial para Adultos Mayores</span>
            </div>
            <h2 className="text-4xl font-bold text-slate-900 mb-6 leading-tight">
              Tranquilidad para ellos, <br/>
              <span className="text-blue-600">paz mental para ti.</span>
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Sabemos que tus padres o abuelos necesitan un cuidado especial. Nuestro Plan Senior está diseñado para brindar asistencia médica rápida y oportuna ante cualquier emergencia, sin que tengan que salir de casa.
            </p>
            
            <div className="space-y-6 mb-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Atención 24/7 ante Urgencias</h3>
                  <p className="text-slate-600">Respuesta inmediata ante caídas, descompensaciones o cualquier riesgo vital, con un equipo de rescate médico capacitado para la atención de adultos mayores.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
                  <ShieldPlus className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Evita Exposición Innecesaria</h3>
                  <p className="text-slate-600">No los expongas a salas de espera llenas de virus ni a traslados incómodos. Llevamos la clínica a su domicilio.</p>
                </div>
              </div>
            </div>

            <a
              href="#cotizar"
              className="inline-flex justify-center items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-full text-base font-semibold transition-all shadow-lg shadow-emerald-500/20 hover:shadow-xl hover:-translate-y-0.5"
            >
              Cotizar Plan Senior
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-emerald-500 rounded-[2.5rem] transform -rotate-3 scale-105 opacity-10 blur-xl"></div>
            <img
              src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
              alt="Adulto mayor siendo atendido con cariño y profesionalismo"
              className="relative rounded-[2.5rem] shadow-2xl object-cover h-[500px] w-full"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-6 right-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4">
              <div className="bg-blue-100 p-3 rounded-full">
                <HeartPulse className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">Equipo Médico Experto</p>
                <p className="text-xs text-slate-500">Trato humano y cercano</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
