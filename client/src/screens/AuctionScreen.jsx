import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useSocket } from '../SocketContext';

const AuctionScreen = ({ auctionData }) => {
  const socket = useSocket();
  const [currentBid, setCurrentBid] = useState(0);
  const [highestBidder, setHighestBidder] = useState('None');
  const [timeLeft, setTimeLeft] = useState(15);
  const [customBid, setCustomBid] = useState('');
  const [selectedTarget, setSelectedTarget] = useState('');

  useEffect(() => {
    socket.on('auction_update', (data) => {
      setCurrentBid(data.currentBid);
      setHighestBidder(data.highestBidder || 'None');
      setTimeLeft(data.timeLeft);
    });

    socket.on('timer_update', (data) => {
      setTimeLeft(data.timeLeft);
    });

    return () => {
      socket.off('auction_update');
      socket.off('timer_update');
    };
  }, [socket]);

  const placeBidAmount = (amount) => {
    socket.emit('place_bid', { amount });
  };

  const placeCustomBid = () => {
    const total = parseInt(customBid, 10);
    if (!isNaN(total) && total > currentBid) {
      socket.emit('place_bid', { totalBid: total });
      setCustomBid('');
    }
  };

  const { artwork, roundNumber, totalRounds, yourCash } = auctionData;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      className="w-full max-w-md mt-4 relative z-10"
    >
      <div className="absolute -inset-4 bg-gradient-to-br from-amber-500/20 via-indigo-500/10 to-transparent rounded-[2.5rem] blur-xl opacity-60 pointer-events-none animate-pulse"></div>

      <div className="glass-card p-6 rounded-3xl relative overflow-hidden border-2 border-amber-500/40 shadow-xl">
        <h2 className="text-4xl font-black font-accent text-center mb-6 text-slate-900">Place Your Bid</h2>
        
        {artwork.isYourArt && (
          <div className="bg-amber-100 border-2 border-amber-600 text-amber-900 text-center py-1.5 px-4 rounded-full text-xs font-black uppercase tracking-widest mb-6 w-max mx-auto shadow-sm">
            This is your artwork
          </div>
        )}

        <div className="relative mb-8 rounded-2xl overflow-hidden shadow-md border-4 border-amber-600 bg-white">
          <img src={artwork.imageData} alt="Artwork" className="w-full h-48 object-contain" />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent pt-8 pb-3 px-4 text-white">
            <p className="text-xs uppercase tracking-[0.2em] text-amber-400 font-black mb-0.5">Artist</p>
            <p className="font-black text-xl leading-none">{artwork.artistName}</p>
          </div>
        </div>

        {!artwork.isYourArt && artwork.hint && (
          <motion.div 
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-amber-50 p-4 rounded-2xl mb-8 border-2 border-amber-500/40 relative overflow-hidden"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-amber-600"></div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-slate-700 font-black mb-1 ml-2">Market Analysis</h4>
            <p className="text-slate-900 font-black ml-2 text-base">{artwork.hint}</p>
          </motion.div>
        )}

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-amber-50/60 p-4 rounded-2xl text-center border-2 border-slate-200">
            <p className="text-xs uppercase tracking-widest text-slate-700 font-black mb-1">Current Bid</p>
            <motion.p 
              key={currentBid}
              initial={{ scale: 1.3 }}
              animate={{ scale: 1 }}
              className="text-4xl font-black font-accent text-slate-900"
            >
              ${currentBid}
            </motion.p>
          </div>
          <div className="bg-amber-50/60 p-4 rounded-2xl text-center border-2 border-slate-200 relative overflow-hidden">
            {timeLeft <= 5 && <div className="absolute inset-0 bg-red-500/10 animate-pulse"></div>}
            <p className="text-xs uppercase tracking-widest text-slate-700 font-black mb-1">Time Left</p>
            <motion.p 
              key={timeLeft}
              animate={{ scale: timeLeft <= 5 ? [1, 1.15, 1] : 1 }}
              transition={{ repeat: timeLeft <= 5 ? Infinity : 0, duration: 1 }}
              className={`text-4xl font-black font-accent relative z-10 ${timeLeft <= 5 ? 'text-red-600' : 'text-amber-800'}`}
            >
              {timeLeft}s
            </motion.p>
          </div>
        </div>

        <div className="flex justify-between items-end mb-6 px-1">
          <div>
            <p className="text-xs text-slate-700 font-black uppercase tracking-wider mb-1">Highest Bidder</p>
            <p className="font-black text-slate-900 text-xl truncate max-w-[150px]">{highestBidder}</p>
          </div>
          <div className="bg-amber-100 border-2 border-amber-600 text-slate-900 px-4 py-2 rounded-xl text-right">
            <span className="block text-xs uppercase tracking-widest text-amber-800 font-black mb-0.5">Available Funds</span>
            <span className="font-black text-xl">${yourCash}</span>
          </div>
        </div>

        {/* Bidding Controls */}
        <div className="space-y-3">
          <div className="flex gap-2">
            <motion.button whileTap={{ scale: 0.95 }} onClick={() => placeBidAmount(100)} className="flex-1 bg-slate-700/50 border border-slate-600 text-slate-200 py-3.5 rounded-xl font-bold hover:bg-slate-700 transition">+$100</motion.button>
            <motion.button whileTap={{ scale: 0.95 }} onClick={() => placeBidAmount(500)} className="flex-1 bg-slate-700 border border-slate-500 text-white py-3.5 rounded-xl font-bold hover:bg-slate-600 transition shadow-[0_0_10px_rgba(0,0,0,0.2)]">+$500</motion.button>
            <motion.button whileTap={{ scale: 0.95 }} onClick={() => placeBidAmount(1000)} className="flex-1 bg-gradient-to-r from-amber-600 to-amber-500 text-slate-900 py-3.5 rounded-xl font-bold hover:from-amber-500 hover:to-amber-400 transition shadow-[0_0_15px_rgba(245,158,11,0.4)]">+$1000</motion.button>
          </div>
          <div className="flex gap-2">
            <input 
              type="number" 
              value={customBid}
              onChange={(e) => setCustomBid(e.target.value)}
              placeholder="Total Bid (e.g. 2500)"
              className="flex-2 w-full p-3.5 rounded-xl border border-slate-600 bg-slate-800 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
            <motion.button whileTap={{ scale: 0.95 }} onClick={placeCustomBid} className="flex-1 bg-amber-500 text-slate-900 font-black tracking-wider uppercase py-3.5 px-4 rounded-xl hover:bg-amber-400 transition shadow-[0_0_15px_rgba(245,158,11,0.3)]">BID</motion.button>
          </div>

          {/* V3 Interactive Screw Attack & Bank Loan Actions */}
          <div className="space-y-2 pt-2 border-t border-amber-500/40">
            <div className="flex gap-2">
              <select
                value={selectedTarget}
                onChange={(e) => setSelectedTarget(e.target.value)}
                className="flex-1 p-2.5 rounded-xl border-2 border-red-500/40 bg-white text-slate-900 font-bold text-xs focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                <option value="">-- Pick Target to Screw --</option>
                {(auctionData.players || []).map(p => (
                  <option key={p.socketId} value={p.socketId}>
                    {p.name}
                  </option>
                ))}
              </select>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  if (selectedTarget) {
                    socket.emit('screw_player', { targetPlayerId: selectedTarget });
                  } else {
                    alert("Please select a rival player from the dropdown first!");
                  }
                }}
                className="bg-red-600 text-white font-black py-2.5 px-4 rounded-xl hover:bg-red-500 transition text-xs uppercase tracking-wider shadow-sm flex items-center gap-1"
              >
                <span>⚡</span> SCREW!
              </motion.button>
            </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => socket.emit('take_bank_loan')}
              className="w-full bg-emerald-100 border-2 border-emerald-600 text-emerald-900 py-2.5 rounded-xl font-black hover:bg-emerald-200 transition text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-sm"
            >
              <span>🏦</span> Take $2,500 Bank Loan (-$3,500 Debt)
            </motion.button>
          </div>
        </div>

      </div>
    </motion.div>
  );
};

export default AuctionScreen;
