import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useSocket } from '../SocketContext';

const AuctionScreen = ({ auctionData }) => {
  const socket = useSocket();
  const [currentBid, setCurrentBid] = useState(auctionData?.currentBid || 0);
  const [highestBidder, setHighestBidder] = useState(auctionData?.highestBidder || 'None');
  const [timeLeft, setTimeLeft] = useState(auctionData?.timeLeft || 15);
  const [customBid, setCustomBid] = useState('');
  const [selectedTarget, setSelectedTarget] = useState('');
  const [hasScrewed, setHasScrewed] = useState(auctionData?.screwTokens !== undefined ? auctionData.screwTokens <= 0 : false);

  useEffect(() => {
    setSelectedTarget('');
    if (auctionData?.screwTokens !== undefined) {
      setHasScrewed(auctionData.screwTokens <= 0);
    }
    if (auctionData?.currentBid !== undefined) {
      setCurrentBid(auctionData.currentBid);
    }
    if (auctionData?.highestBidder !== undefined) {
      setHighestBidder(auctionData.highestBidder);
    }
    if (auctionData?.timeLeft !== undefined) {
      setTimeLeft(auctionData.timeLeft);
    }
  }, [auctionData?.artwork?.id, auctionData?.roundNumber, auctionData?.screwTokens, auctionData?.currentBid, auctionData?.highestBidder]);

  useEffect(() => {
    if (!socket) return;

    const handleAuctionUpdate = (data) => {
      setCurrentBid(data.currentBid);
      setHighestBidder(data.highestBidder || 'None');
      if (data.timeLeft !== undefined) {
        setTimeLeft(data.timeLeft);
      }
    };

    const handleTimerUpdate = (data) => {
      if (data.timeLeft !== undefined) {
        setTimeLeft(data.timeLeft);
      }
    };

    const handleScrewSuccess = () => {
      setHasScrewed(true);
    };

    socket.on('auction_update', handleAuctionUpdate);
    socket.on('timer_update', handleTimerUpdate);
    socket.on('screw_used_success', handleScrewSuccess);

    return () => {
      socket.off('auction_update', handleAuctionUpdate);
      socket.off('timer_update', handleTimerUpdate);
      socket.off('screw_used_success', handleScrewSuccess);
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
      className="w-full max-w-md my-auto relative z-10 px-2 sm:px-0"
    >
      <div className="absolute -inset-4 bg-gradient-to-br from-amber-500/20 via-indigo-500/10 to-transparent rounded-[2rem] sm:rounded-[2.5rem] blur-xl opacity-60 pointer-events-none animate-pulse"></div>

      <div className="glass-card p-4 sm:p-6 rounded-2xl sm:rounded-3xl relative overflow-hidden border-2 border-amber-500/40 shadow-xl max-h-[95vh] flex flex-col justify-between overflow-y-auto scrollbar-thin scrollbar-thumb-amber-500/20">
        <div>
          <h2 className="text-2xl sm:text-4xl font-black font-primary text-center mb-3 sm:mb-6 text-slate-900">Place Your Bid</h2>
          
          {artwork.isYourArt && (
            <div className="bg-amber-100 border-2 border-amber-600 text-amber-900 text-center py-1 px-3 sm:py-1.5 sm:px-4 rounded-full text-[10px] sm:text-xs font-black uppercase tracking-widest mb-3 sm:mb-6 w-max mx-auto shadow-sm">
              This is your artwork
            </div>
          )}

          <div className="relative mb-4 sm:mb-8 rounded-xl sm:rounded-2xl overflow-hidden shadow-md border-2 sm:border-4 border-amber-600 bg-white">
            <img src={artwork.imageData} alt="Artwork" className="w-full h-36 sm:h-48 object-contain" />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent pt-6 sm:pt-8 pb-2 sm:pb-3 px-3 sm:px-4 text-white">
              <p className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-amber-400 font-black mb-0.5">Artist</p>
              <p className="font-black text-base sm:text-xl leading-none">{artwork.artistName}</p>
            </div>
          </div>

          {!artwork.isYourArt && artwork.hint && (
            <motion.div 
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="bg-amber-50 p-3 sm:p-4 rounded-xl sm:rounded-2xl mb-4 sm:mb-8 border-2 border-amber-500/40 relative overflow-hidden"
            >
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-amber-600"></div>
              <h4 className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-slate-700 font-black mb-0.5 sm:mb-1 ml-2">Market Analysis</h4>
              <p className="text-slate-900 font-black ml-2 text-sm sm:text-base leading-tight">{artwork.hint}</p>
            </motion.div>
          )}

          <div className="grid grid-cols-2 gap-2 sm:gap-4 mb-4 sm:mb-8">
            <div className="bg-amber-50/60 p-2.5 sm:p-4 rounded-xl sm:rounded-2xl text-center border-2 border-slate-200">
              <p className="text-[10px] sm:text-xs uppercase tracking-widest text-slate-700 font-black mb-0.5 sm:mb-1">Current Bid</p>
              <motion.p 
                key={currentBid}
                initial={{ scale: 1.3 }}
                animate={{ scale: 1 }}
                className="text-2xl sm:text-4xl font-black font-primary text-slate-900"
              >
                ${currentBid}
              </motion.p>
            </div>
            <div className="bg-amber-50/60 p-2.5 sm:p-4 rounded-xl sm:rounded-2xl text-center border-2 border-slate-200 relative overflow-hidden">
              {timeLeft <= 5 && <div className="absolute inset-0 bg-red-500/10 animate-pulse"></div>}
              <p className="text-[10px] sm:text-xs uppercase tracking-widest text-slate-700 font-black mb-0.5 sm:mb-1">Time Left</p>
              <motion.p 
                key={timeLeft}
                animate={{ scale: timeLeft <= 5 ? [1, 1.15, 1] : 1 }}
                transition={{ repeat: timeLeft <= 5 ? Infinity : 0, duration: 1 }}
                className={`text-2xl sm:text-4xl font-black font-primary relative z-10 ${timeLeft <= 5 ? 'text-red-600' : 'text-amber-800'}`}
              >
                {timeLeft}s
              </motion.p>
            </div>
          </div>

          <div className="flex justify-between items-end mb-4 sm:mb-6 px-1">
            <div className="min-w-0 pr-2">
              <p className="text-[10px] sm:text-xs text-slate-700 font-black uppercase tracking-wider mb-0.5 sm:mb-1">Highest Bidder</p>
              <p className="font-black text-slate-900 text-base sm:text-xl truncate max-w-[120px] sm:max-w-[150px]">{highestBidder}</p>
            </div>
            <div className="bg-amber-100 border-2 border-amber-600 text-slate-900 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-right shrink-0">
              <span className="block text-[9px] sm:text-xs uppercase tracking-widest text-amber-800 font-black mb-0.5">Available Funds</span>
              <span className="font-black text-base sm:text-xl">${yourCash}</span>
            </div>
          </div>
        </div>

        {/* Bidding Controls */}
        <div className="space-y-2 sm:space-y-3">
          <div className="flex gap-1.5 sm:gap-2">
            <motion.button whileTap={{ scale: 0.95 }} onClick={() => placeBidAmount(100)} className="flex-1 bg-slate-700/50 border border-slate-600 text-slate-200 py-2.5 sm:py-3.5 rounded-xl font-bold hover:bg-slate-700 transition text-xs sm:text-base">+$100</motion.button>
            <motion.button whileTap={{ scale: 0.95 }} onClick={() => placeBidAmount(500)} className="flex-1 bg-slate-700 border border-slate-500 text-white py-2.5 sm:py-3.5 rounded-xl font-bold hover:bg-slate-600 transition shadow-[0_0_10px_rgba(0,0,0,0.2)] text-xs sm:text-base">+$500</motion.button>
            <motion.button whileTap={{ scale: 0.95 }} onClick={() => placeBidAmount(1000)} className="flex-1 bg-gradient-to-r from-amber-600 to-amber-500 text-slate-900 py-2.5 sm:py-3.5 rounded-xl font-bold hover:from-amber-500 hover:to-amber-400 transition shadow-[0_0_15px_rgba(245,158,11,0.4)] text-xs sm:text-base">+$1000</motion.button>
          </div>
          <div className="flex gap-1.5 sm:gap-2">
            <input 
              type="number" 
              value={customBid}
              onChange={(e) => setCustomBid(e.target.value)}
              placeholder="Total Bid (e.g. 2500)"
              className="flex-2 w-full p-2.5 sm:p-3.5 rounded-xl border border-slate-600 bg-slate-800 text-white placeholder-slate-500 text-xs sm:text-base focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
            <motion.button whileTap={{ scale: 0.95 }} onClick={placeCustomBid} className="flex-1 bg-amber-500 text-slate-900 font-black tracking-wider uppercase py-2.5 sm:py-3.5 px-3 sm:px-4 rounded-xl hover:bg-amber-400 transition shadow-[0_0_15px_rgba(245,158,11,0.3)] text-xs sm:text-base">BID</motion.button>
          </div>

          {/* V3 Interactive Screw Attack & Bank Loan Actions */}
          <div className="space-y-1.5 sm:space-y-2 pt-2 border-t border-amber-500/40">
            <div className="flex gap-1.5 sm:gap-2">
              <select
                value={selectedTarget}
                onChange={(e) => setSelectedTarget(e.target.value)}
                disabled={hasScrewed}
                className="flex-1 p-2 sm:p-2.5 rounded-xl border-2 border-red-500/40 bg-white text-slate-900 font-bold text-[10px] sm:text-xs focus:outline-none focus:ring-2 focus:ring-red-500 truncate disabled:opacity-40 disabled:bg-slate-200"
              >
                <option value="">{hasScrewed ? '-- Screw Used For This Lot --' : '-- Pick Target to Screw --'}</option>
                {(auctionData.players || []).map(p => (
                  <option key={p.socketId} value={p.socketId}>
                    {p.name}
                  </option>
                ))}
              </select>
              <motion.button
                whileTap={hasScrewed ? {} : { scale: 0.95 }}
                onClick={() => {
                  if (hasScrewed) return;
                  if (selectedTarget) {
                    socket.emit('screw_player', { targetPlayerId: selectedTarget });
                  } else {
                    alert("Please select a rival player from the dropdown first!");
                  }
                }}
                disabled={hasScrewed}
                className={`py-2 sm:py-2.5 px-3 sm:px-4 rounded-xl font-black text-[10px] sm:text-xs uppercase tracking-wider shadow-sm flex items-center gap-1 shrink-0 transition-all ${
                  hasScrewed 
                    ? 'bg-slate-700/50 text-slate-400 border border-slate-600 opacity-40 cursor-not-allowed line-through' 
                    : 'bg-red-600 hover:bg-red-500 text-white'
                }`}
              >
                <span>⚡</span> {hasScrewed ? 'SCREWED' : 'SCREW!'}
              </motion.button>
            </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => socket.emit('take_bank_loan')}
              className="w-full bg-slate-800/90 border border-amber-500/50 text-amber-300 hover:text-white hover:border-amber-400 py-2.5 sm:py-3 rounded-xl font-bold hover:bg-slate-700 transition text-[10px] sm:text-xs uppercase tracking-widest flex items-center justify-center gap-1.5 sm:gap-2 shadow-[0_0_15px_rgba(245,158,11,0.15)] relative overflow-hidden"
            >
              <span>🏦</span> Take $2,500 Bank Loan <span className="text-red-400 text-[9px] sm:text-[10px] font-extrabold ml-0.5 sm:ml-1">(-$3,500 Debt)</span>
            </motion.button>
          </div>
        </div>

      </div>
    </motion.div>
  );
};

export default AuctionScreen;
