import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useSocket } from '../SocketContext';

const HostScreen = () => {
  const socket = useSocket();
  const [roomCode, setRoomCode] = useState('');
  const [players, setPlayers] = useState([]);
  const [gameState, setGameState] = useState('LOBBY'); // LOBBY, DRAWING, BIDDING, RESULT, GAMEOVER
  const [artworksSubmitted, setArtworksSubmitted] = useState(0);
  const [totalExpected, setTotalExpected] = useState(0);
  
  // Auction specific state
  const [auctionData, setAuctionData] = useState(null);

  useEffect(() => {
    // Create room when host mounts
    socket.emit('create_room');

    socket.on('room_created', (data) => {
      setRoomCode(data.roomCode);
    });

    socket.on('room_update', (data) => {
      setPlayers(Object.values(data.players || {}));
    });

    socket.on('phase_change', (data) => {
      setGameState(data.phase);
    });

    socket.on('artwork_submitted', (data) => {
      setArtworksSubmitted(data.totalSubmitted);
      setTotalExpected(data.totalExpected);
    });

    socket.on('start_auction_round', (data) => {
      setAuctionData({
        ...data.artwork,
        roundNumber: data.roundNumber,
        totalRounds: data.totalRounds,
        currentBid: 0,
        highestBidder: 'None',
        timeLeft: 15
      });
      setGameState('BIDDING');
    });

    socket.on('auction_update', (data) => {
      setAuctionData(prev => ({
        ...prev,
        currentBid: data.currentBid,
        highestBidder: data.highestBidder,
        timeLeft: data.timeLeft
      }));
    });

    socket.on('timer_update', (data) => {
      setAuctionData(prev => prev ? { ...prev, timeLeft: data.timeLeft } : null);
    });

    socket.on('round_result', () => {
      setGameState('RESULT');
    });

    socket.on('game_over', () => {
      setGameState('GAMEOVER');
    });

    return () => {
      socket.off('room_created');
      socket.off('room_update');
      socket.off('phase_change');
      socket.off('artwork_submitted');
      socket.off('start_auction_round');
      socket.off('auction_update');
      socket.off('timer_update');
      socket.off('round_result');
      socket.off('game_over');
    };
  }, [socket]);

  const startGame = () => {
    if (players.length < 2) {
      alert("Need at least 2 players!");
      return;
    }
    socket.emit('start_drawing');
  };

  const startAuction = () => {
    socket.emit('start_auction');
  };

  const nextRound = () => {
    // Server handles this automatically after 5 seconds, but we can leave the button as a dummy or add server support later.
  };

  return (
    <div className="w-full max-w-6xl mx-auto mt-4 px-4">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-6xl font-black font-accent text-slate-900 tracking-wide">Auction Desk</h1>
          <p className="text-amber-700 uppercase tracking-[0.2em] text-base mt-2 font-black">Room Code: <span className="text-slate-900 text-3xl ml-2 tracking-widest bg-amber-100 px-4 py-1.5 rounded-lg border-2 border-amber-600 font-black">{roomCode}</span></p>
        </div>
        <div className="glass-card px-8 py-5 rounded-2xl flex flex-col items-center min-w-[140px] border-2 border-amber-500/50 shadow-md">
          <p className="text-xs text-slate-700 font-black uppercase tracking-wider mb-1">VIP Guests</p>
          <p className="text-4xl font-black text-slate-900">{players.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Controls */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-10 rounded-2xl min-h-[450px] flex flex-col justify-center items-center text-center relative overflow-hidden">
            
            {gameState === 'LOBBY' && (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="space-y-8 flex flex-col items-center z-10">
                <div className="bg-white p-3 rounded-2xl border-4 border-amber-600 shadow-md flex flex-col items-center">
                  <img 
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(window.location.origin)}`} 
                    alt="Join QR Code" 
                    className="w-36 h-36 rounded-lg"
                  />
                  <p className="text-[10px] font-black uppercase text-slate-700 tracking-wider mt-2">Scan to Join Room</p>
                </div>
                <h2 className="text-4xl font-accent font-black text-slate-900">The lobby is open...</h2>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={startGame}
                  className="bg-amber-500 text-slate-900 px-10 py-5 rounded-2xl font-black text-2xl uppercase tracking-wider hover:bg-amber-400 transition shadow-lg border-2 border-amber-600 font-primary"
                >
                  Commence Event
                </motion.button>
              </motion.div>
            )}

            {gameState === 'DRAWING' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 w-full max-w-md mx-auto z-10">
                <h2 className="text-5xl font-accent font-black text-slate-900 mb-2">Creation Phase</h2>
                <p className="text-slate-700 text-lg font-bold mb-8">Artists are preparing their masterpieces.</p>
                
                <div className="w-full bg-slate-200 rounded-full h-7 mb-2 border-2 border-slate-400 overflow-hidden p-1">
                  <div 
                    className="bg-amber-500 h-full rounded-full transition-all duration-700 ease-out relative" 
                    style={{ width: `${totalExpected ? (artworksSubmitted / totalExpected) * 100 : 0}%` }}
                  >
                    <div className="absolute inset-0 bg-white/30 animate-pulse"></div>
                  </div>
                </div>
                <p className="font-black text-slate-900 text-xl tracking-wider"><span className="text-amber-700 text-2xl">{artworksSubmitted}</span> / {totalExpected} Appraisals Ready</p>
                
                <div className="mt-12 pt-8 border-t border-slate-300">
                  <button 
                    onClick={startAuction}
                    className="text-slate-700 hover:text-slate-900 border-2 border-slate-400 hover:border-amber-600 px-6 py-3 rounded-xl font-black text-base transition"
                  >
                    Force Skip to Auction
                  </button>
                </div>
              </motion.div>
            )}

            {gameState === 'BIDDING' && auctionData && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full z-10">
                <div className="flex justify-between items-center mb-6 px-2">
                  <h2 className="text-3xl font-accent font-black text-slate-900">Lot {auctionData.roundNumber} <span className="text-slate-600 text-xl font-bold">of {auctionData.totalRounds}</span></h2>
                  <motion.div 
                    animate={auctionData.timeLeft <= 5 ? { scale: [1, 1.1, 1] } : {}}
                    transition={{ repeat: auctionData.timeLeft <= 5 ? Infinity : 0, duration: 1 }}
                    className={`px-5 py-2.5 rounded-xl font-black text-4xl font-accent border-2 ${auctionData.timeLeft <= 5 ? 'bg-red-100 border-red-600 text-red-700' : 'bg-amber-100 border-amber-600 text-amber-900'}`}
                  >
                    {auctionData.timeLeft}s
                  </motion.div>
                </div>
                
                <div className="bg-white p-6 rounded-2xl shadow-xl mb-8 flex justify-center border-4 border-amber-600 relative">
                  <img src={auctionData.imageData} alt="Current Auction" className="max-h-72 object-contain" />
                </div>
                
                <div className="grid grid-cols-2 gap-6">
                  <div className="glass-card p-6 rounded-2xl border-2 border-amber-500/50">
                    <p className="text-sm uppercase tracking-widest text-slate-700 font-black mb-1">Current Bid</p>
                    <p className="text-5xl font-black text-amber-700 font-accent">${auctionData.currentBid}</p>
                  </div>
                  <div className="glass-card p-6 rounded-2xl border-2 border-amber-500/50">
                    <p className="text-sm uppercase tracking-widest text-slate-700 font-black mb-1">Highest Bidder</p>
                    <p className="text-4xl font-black text-slate-900 truncate">{auctionData.highestBidder || '---'}</p>
                  </div>
                </div>
              </motion.div>
            )}

            {gameState === 'RESULT' && (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="space-y-8 z-10">
                <h2 className="text-6xl font-accent font-black text-slate-900">Lot Sold!</h2>
                <p className="text-slate-700 text-2xl font-bold">VIPs are reviewing their acquisitions.</p>
                <div className="inline-block mt-8">
                   <div className="w-20 h-1.5 bg-amber-600 rounded-full mx-auto animate-pulse"></div>
                   <p className="text-sm text-slate-700 font-black uppercase mt-4 tracking-widest">Preparing next lot...</p>
                </div>
              </motion.div>
            )}

            {gameState === 'GAMEOVER' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="z-10">
                <h2 className="text-6xl font-accent font-black text-amber-700 mb-6">Gavel Down</h2>
                <p className="text-slate-900 text-2xl font-black tracking-wider">The auction has concluded. Behold the final standings.</p>
              </motion.div>
            )}

          </div>
        </div>

        {/* Right Column: Player List */}
        <div className="glass-card p-6 rounded-2xl h-fit border-2 border-amber-500/40">
          <div className="flex items-center justify-between mb-6 pb-4 border-b-2 border-slate-200">
            <h3 className="font-black uppercase tracking-widest text-base text-amber-800">Registry</h3>
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-600"></span>
            </span>
          </div>
          
          {players.length === 0 ? (
            <p className="text-slate-600 font-bold italic text-center py-8 text-lg">Waiting for attendees...</p>
          ) : (
            <div className="space-y-4">
              {players.map((player, idx) => (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={player.socketId || idx} 
                  className="flex items-center p-3.5 bg-amber-50/50 rounded-xl border-2 border-slate-200 hover:border-amber-500 transition-colors group shadow-sm"
                >
                  <div className="relative">
                    <img src={player.avatar} alt="Avatar" className="w-14 h-14 rounded-full border-2 border-amber-500 bg-white mr-4" />
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="font-black text-slate-900 text-lg truncate tracking-wide">{player.name}</p>
                    <p className="text-base font-black text-amber-700">${player.cash}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HostScreen;
