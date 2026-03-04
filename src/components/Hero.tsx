import { motion } from "motion/react";
import { ShieldCheck, PhoneCall, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-50">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1516549655169-df83a0774514?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Fondo de salud"
          className="w-full h-full object-cover opacity-10"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-slate-50/80 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/50 border border-blue-200 text-blue-700 text-sm font-medium mb-6">
              <ShieldCheck className="w-4 h-4" />
              <span>40 años protegiendo familias en Chile</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6">
              Tu equipo de rescate médico en casa,{" "}
              <span className="text-blue-600">siempre disponible.</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 mb-8 leading-relaxed max-w-xl">
              Con UCM cuentas con atención de urgencias, apoyo en caso de riesgo
              vital, orientación inmediata y evaluación en tu domicilio por
              profesionales capacitados. Tranquilidad real para ti y quienes más
              quieres.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#cotizar"
                className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-base font-semibold transition-all shadow-lg shadow-blue-600/20 hover:shadow-xl hover:shadow-blue-600/30 hover:-translate-y-0.5"
              >
                Quiero Cotizar un Plan
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/56990001255"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-8 py-4 rounded-full text-base font-semibold transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
              >
                <PhoneCall className="w-5 h-5 text-green-500" />
                Hablar con un Asesor
              </a>
            </div>
            <div className="mt-10 flex flex-col gap-6">
              <div className="flex items-center gap-4 text-sm text-slate-500 font-medium">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <img
                      key={i}
                      className="w-8 h-8 rounded-full border-2 border-white"
                      src={`https://i.pravatar.cc/100?img=${i + 10}`}
                      alt="Usuario"
                      referrerPolicy="no-referrer"
                    />
                  ))}
                </div>
                <p>Más de 10,000 familias confían en nosotros</p>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-green-500" />
                  <span>Garantía de Satisfacción</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <PhoneCall className="w-4 h-4 text-green-500" />
                  <span>Respuesta Rápida</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mt-12 lg:mt-0"
          >
            <div className="absolute inset-0 bg-blue-600 rounded-[2rem] sm:rounded-[2.5rem] transform rotate-3 scale-105 opacity-10 blur-xl"></div>
            <img
              src="/familia-ucm.jpg.png"
              alt="Familia feliz firmando contrato con ejecutiva en su departamento"
              className="relative rounded-[2rem] sm:rounded-[2.5rem] shadow-2xl object-cover h-[400px] sm:h-[500px] lg:h-[600px] w-full"
            />

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="absolute -bottom-6 -left-2 sm:-left-6 bg-white p-3 sm:p-4 rounded-2xl shadow-xl flex items-center gap-3 sm:gap-4 border border-slate-100"
            >
              <div className="bg-green-100 p-2 sm:p-3 rounded-full">
                <PhoneCall className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Atención 24/7
                </p>
                <p className="text-xs text-slate-500">Respuesta inmediata</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
