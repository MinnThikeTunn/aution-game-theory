import React from 'react';
import { motion } from 'framer-motion';

const FinalResultsScreen = ({ scores }) => {
  if (!scores) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      className="w-full max-w-lg mt-2 sm:mt-4 relative z-10 px-2 sm:px-0"
    >
      {/* Confetti effect placeholder / ambient background */}
      <div className="absolute -inset-4 sm:-inset-10 bg-gradient-to-b from-amber-500/20 via-indigo-500/20 to-transparent rounded-[2rem] sm:rounded-[3rem] blur-2xl opacity-70 pointer-events-none"></div>

      <div className="glass-card p-4 sm:p-10 rounded-2xl sm:rounded-3xl text-center border border-amber-500/30 shadow-[0_0_40px_rgba(245,158,11,0.15)] relative overflow-hidden max-h-[90vh] flex flex-col">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="shrink-0"
        >
          <h2 className="text-3xl sm:text-5xl font-bold font-primary text-amber-500 mb-1 sm:mb-2 drop-shadow-[0_0_15px_rgba(245,158,11,0.5)]">Auction Closed</h2>
          <p className="text-amber-400/80 mb-4 sm:mb-10 uppercase tracking-[0.2em] sm:tracking-[0.3em] text-[10px] sm:text-xs font-bold">Final Standings</p>
        </motion.div>
        
        <div className="space-y-3 sm:space-y-4 relative z-10 overflow-y-auto max-h-[60vh] sm:max-h-[50vh] pr-1 scrollbar-thin scrollbar-thumb-amber-500/20">
          {scores.map((player, index) => (
            <motion.div 
              key={player.id}
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.3 + (index * 0.1) }}
              className={`flex flex-col sm:flex-row sm:items-center p-3.5 sm:p-5 rounded-xl sm:rounded-2xl shadow-lg border relative overflow-hidden gap-3 sm:gap-4 ${
                index === 0 
                  ? 'bg-gradient-to-r from-amber-900/40 to-slate-800/80 border-amber-500/50' 
                  : index === 1
                    ? 'bg-slate-800/80 border-slate-400/30'
                    : index === 2
                      ? 'bg-slate-800/80 border-orange-800/30'
                      : 'bg-slate-900/60 border-slate-700/50'
              }`}
            >
              {index === 0 && <div className="absolute inset-0 bg-amber-500/5 animate-pulse pointer-events-none"></div>}
              
              <div className="flex items-center flex-1 min-w-0">
                <div className={`w-8 h-8 sm:w-12 sm:h-12 flex items-center justify-center rounded-full font-bold text-sm sm:text-xl mr-3 sm:mr-5 shrink-0 relative z-10 ${
                  index === 0 ? 'bg-gradient-to-br from-amber-400 to-amber-600 text-slate-900 shadow-[0_0_15px_rgba(245,158,11,0.5)]' 
                  : index === 1 ? 'bg-gradient-to-br from-slate-300 to-slate-500 text-slate-900'
                  : index === 2 ? 'bg-gradient-to-br from-orange-400 to-orange-700 text-slate-900'
                  : 'bg-slate-800 text-slate-400 border border-slate-600'
                }`}>
                  #{index + 1}
                </div>
                
                <img src={player.avatar} alt="Avatar" className={`w-10 h-10 sm:w-14 sm:h-14 rounded-full border-2 mr-3 sm:mr-5 shrink-0 relative z-10 ${index === 0 ? 'border-amber-400' : 'border-slate-600'}`} />
                
                <div className="flex-1 text-left relative z-10 min-w-0">
                <p className={`font-bold text-base sm:text-xl tracking-wide truncate ${index === 0 ? 'text-white' : 'text-slate-100'}`}>{player.name}</p>
                <p className="text-xs font-bold text-amber-300 uppercase tracking-wider mt-0.5 sm:mt-1 leading-tight">
                  {player.artworksWon} Artworks • ${player.commissions || 0} Royalties
                  {player.debtPenalty > 0 && <span className="text-red-400 font-bold ml-1 block sm:inline">(-${player.debtPenalty} Debt)</span>}
                </p>
              </div>
              </div>
              
              <div className="flex sm:flex-col items-center justify-between sm:justify-center sm:text-right relative z-10 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-700/50 sm:border-transparent">
                <p className="text-[9px] sm:text-[10px] uppercase tracking-widest text-amber-400 font-bold sm:mb-0.5">Net Worth</p>
                <p className={`font-bold text-xl sm:text-2xl font-primary ${index === 0 ? 'text-amber-400 drop-shadow-[0_0_5px_rgba(245,158,11,0.5)]' : 'text-white'}`}>
                  ${player.netWorth !== undefined ? player.netWorth : player.cash}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => window.location.reload()}
          className="mt-4 sm:mt-12 w-full bg-slate-800 border border-slate-600 hover:border-amber-500 text-slate-200 py-3 sm:py-4 rounded-xl font-bold hover:bg-slate-700 hover:text-white transition uppercase tracking-widest text-xs sm:text-sm relative z-10 shrink-0"
        >
          Attend Another Auction
        </motion.button>
      </div>
    </motion.div>
  );
};

export default FinalResultsScreen;
