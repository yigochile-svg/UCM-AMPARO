import { motion } from "motion/react";
import { MapPin, Globe, Ambulance } from "lucide-react";

export default function Coverage() {
  return (
    <section className="py-20 bg-slate-50" id="cobertura">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Cobertura a Nivel Nacional e Internacional
          </h2>
          <p className="text-lg text-slate-600">
            Con UCM no solo estás protegido en tu hogar. Gracias a nuestra alianza con la <strong>Red SIEM</strong> (Sistema Integrado de Emergencias Médicas), te acompañamos donde vayas.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
          >
            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
              <MapPin className="w-7 h-7 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Región Metropolitana</h3>
            <p className="text-slate-600">
              Cobertura directa con nuestra propia flota de ambulancias y vehículos de rescate avanzado en el Gran Santiago.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
          >
            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
              <Ambulance className="w-7 h-7 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Cobertura Nacional</h3>
            <p className="text-slate-600">
              A través de la Red SIEM, cuentas con asistencia de urgencia en las principales ciudades y regiones de todo Chile.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
          >
            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
              <Globe className="w-7 h-7 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Cobertura Internacional</h3>
            <p className="text-slate-600">
              Protección extendida en países de Latinoamérica asociados a la red de emergencias médicas móviles.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
