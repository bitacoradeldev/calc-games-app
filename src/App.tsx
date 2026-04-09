import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calculator, 
  TrendingUp, 
  Wallet, 
  ArrowRight, 
  Percent, 
  DollarSign, 
  RefreshCw,
  Info,
  ChevronRight,
  Target,
  ShieldCheck
} from 'lucide-react';

interface CalculationResults {
  fondoNecesario: number;
  costoOperativoVES: number;
  gananciaVES: number;
  totalCobrarVES: number;
  refugioBinance: number;
  rentabilidad: number;
}

export default function App() {
  // Tasas del Día
  const [tasaKontigo, setTasaKontigo] = useState<number>(0);
  const [tasaBinance, setTasaBinance] = useState<number>(0);

  // Datos de la Compra
  const [costoProducto, setCostoProducto] = useState<number>(0);
  const [comisionKontigo, setComisionKontigo] = useState<number>(0.15);
  const [gananciaDeseada, setGananciaDeseada] = useState<number>(0);

  const [results, setResults] = useState<CalculationResults | null>(null);

  const calculate = () => {
    if (tasaKontigo <= 0 || tasaBinance <= 0 || costoProducto <= 0) return;

    // Fondo Necesario en Tarjeta (USDC): Costo del producto / (1 - (Comisión Kontigo / 100))
    const fondoNecesario = costoProducto / (1 - (comisionKontigo / 100));

    // Costo Operativo en Bolívares (VES): Fondo Necesario en Tarjeta * Tasa Kontigo
    const costoOperativoVES = fondoNecesario * tasaKontigo;

    // Ganancia en Bolívares (VES): Ganancia deseada (USD) * Tasa Kontigo
    const gananciaVES = gananciaDeseada * tasaKontigo;

    // Monto Total a Cobrar al Cliente (VES): Costo Operativo en Bolívares + Ganancia en Bolívares
    const totalCobrarVES = costoOperativoVES + gananciaVES;

    // Refugio en Binance (USDT reales que quedan de ganancia): Ganancia en Bolívares / Tasa Binance
    const refugioBinance = gananciaVES / tasaBinance;

    // Porcentaje de Rentabilidad Real (%): (Refugio en Binance / Fondo Necesario en Tarjeta) * 100
    const rentabilidad = (refugioBinance / fondoNecesario) * 100;

    setResults({
      fondoNecesario,
      costoOperativoVES,
      gananciaVES,
      totalCobrarVES,
      refugioBinance,
      rentabilidad
    });
  };

  const formatCurrency = (value: number, currency: string) => {
    return new Intl.NumberFormat('es-VE', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-100 font-sans selection:bg-orange-500/30">
      <div className="max-w-4xl mx-auto px-4 py-12 md:py-20">
        {/* Header */}
        <header className="mb-12 text-center md:text-left">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-medium mb-4"
          >
            <TrendingUp size={14} />
            <span>Arbitraje P2P Venezuela</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
          >
            Calculadora de Arbitraje
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-xl"
          >
            Gestiona tus compras de juegos digitales y servicios con precisión. 
            Optimiza tu rentabilidad real entre Kontigo y Binance.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Inputs Section */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-8"
          >
            {/* Tasas del Día */}
            <section className="bg-[#141414] border border-white/5 rounded-2xl p-6 shadow-xl">
              <div className="flex items-center gap-2 mb-6 text-orange-400">
                <RefreshCw size={18} />
                <h2 className="text-sm font-semibold uppercase tracking-wider">Tasas del Día</h2>
              </div>
              <div className="grid grid-cols-1 gap-6">
                <div className="space-y-2">
                  <label className="text-xs text-gray-500 uppercase font-medium">Tasa Venta Kontigo (VES/USDC)</label>
                  <div className="relative">
                    <input 
                      type="number" 
                      value={tasaKontigo || ''} 
                      onChange={(e) => setTasaKontigo(parseFloat(e.target.value))}
                      placeholder="Ej: 45.50"
                      className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500/50 transition-colors text-lg font-mono"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 text-xs font-mono">VES</div>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-gray-500 uppercase font-medium">Tasa Compra Binance (VES/USDT)</label>
                  <div className="relative">
                    <input 
                      type="number" 
                      value={tasaBinance || ''} 
                      onChange={(e) => setTasaBinance(parseFloat(e.target.value))}
                      placeholder="Ej: 46.20"
                      className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500/50 transition-colors text-lg font-mono"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 text-xs font-mono">VES</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Datos de la Compra */}
            <section className="bg-[#141414] border border-white/5 rounded-2xl p-6 shadow-xl">
              <div className="flex items-center gap-2 mb-6 text-blue-400">
                <Calculator size={18} />
                <h2 className="text-sm font-semibold uppercase tracking-wider">Datos de la Compra</h2>
              </div>
              <div className="grid grid-cols-1 gap-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs text-gray-500 uppercase font-medium">Costo (USD)</label>
                    <div className="relative">
                      <input 
                        type="number" 
                        value={costoProducto || ''} 
                        onChange={(e) => setCostoProducto(parseFloat(e.target.value))}
                        placeholder="0.00"
                        className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500/50 transition-colors text-lg font-mono"
                      />
                      <DollarSign size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-gray-500 uppercase font-medium">Comisión (%)</label>
                    <div className="relative">
                      <input 
                        type="number" 
                        value={comisionKontigo} 
                        onChange={(e) => setComisionKontigo(parseFloat(e.target.value))}
                        step="0.01"
                        className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500/50 transition-colors text-lg font-mono"
                      />
                      <Percent size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600" />
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-gray-500 uppercase font-medium">Ganancia Deseada (USD)</label>
                  <div className="relative">
                    <input 
                      type="number" 
                      value={gananciaDeseada || ''} 
                      onChange={(e) => setGananciaDeseada(parseFloat(e.target.value))}
                      placeholder="0.00"
                      className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500/50 transition-colors text-lg font-mono"
                    />
                    <DollarSign size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600" />
                  </div>
                </div>
              </div>

              <button 
                onClick={calculate}
                className="w-full mt-8 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-400 hover:to-orange-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-orange-500/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2 group"
              >
                CALCULAR RESULTADOS
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </section>
          </motion.div>

          {/* Results Section */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="relative"
          >
            <AnimatePresence mode="wait">
              {!results ? (
                <motion.div 
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex flex-col items-center justify-center text-center p-8 bg-[#141414]/50 border border-dashed border-white/10 rounded-2xl"
                >
                  <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                    <Info className="text-gray-600" size={32} />
                  </div>
                  <h3 className="text-gray-400 font-medium">Esperando datos...</h3>
                  <p className="text-gray-600 text-sm mt-2">Ingresa las tasas y montos para ver el análisis financiero.</p>
                </motion.div>
              ) : (
                <motion.div 
                  key="results"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6"
                >
                  {/* Main Result Card */}
                  <div className="bg-gradient-to-br from-orange-500 to-orange-700 rounded-2xl p-8 shadow-2xl shadow-orange-500/20 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                      <Wallet size={120} />
                    </div>
                    <div className="relative z-10">
                      <span className="text-orange-100/70 text-xs font-bold uppercase tracking-[0.2em]">Cobrar al Cliente</span>
                      <div className="text-4xl md:text-5xl font-black mt-2 mb-1 tracking-tight">
                        {formatCurrency(results.totalCobrarVES, 'VES')}
                      </div>
                      <p className="text-orange-100/60 text-sm">Monto total sugerido para la operación</p>
                    </div>
                  </div>

                  {/* Steps Card */}
                  <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 space-y-6">
                    <div className="flex items-center gap-2 text-green-400">
                      <Target size={18} />
                      <h2 className="text-sm font-semibold uppercase tracking-wider">Plan de Ejecución</h2>
                    </div>

                    <div className="space-y-4">
                      <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center font-bold text-sm">1</div>
                        <div>
                          <p className="text-xs text-gray-500 uppercase font-bold mb-1">Carga Kontigo</p>
                          <p className="text-gray-200">Comprar <span className="text-orange-400 font-mono font-bold">{results.fondoNecesario.toFixed(2)} USDC</span> en Kontigo.</p>
                        </div>
                      </div>

                      <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-sm">2</div>
                        <div>
                          <p className="text-xs text-gray-500 uppercase font-bold mb-1">Refugio Binance</p>
                          <p className="text-gray-200">Comprar USDT en Binance con la ganancia restante. Obtendrás <span className="text-blue-400 font-mono font-bold">{results.refugioBinance.toFixed(2)} USDT</span> limpios.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Profitability Card */}
                  <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center text-green-500">
                        <ShieldCheck size={24} />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase font-bold">Rentabilidad Real</p>
                        <p className="text-gray-400 text-xs">Margen neto de la operación</p>
                      </div>
                    </div>
                    <div className="text-3xl font-black text-green-500 font-mono">
                      {results.rentabilidad.toFixed(2)}%
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Footer Info */}
        <footer className="mt-16 pt-8 border-t border-white/5 text-center">
          <p className="text-gray-600 text-xs flex items-center justify-center gap-1">
            <Info size={12} />
            Los cálculos incluyen comisiones de red y spreads de mercado aproximados.
          </p>
        </footer>
      </div>
    </div>
  );
}
