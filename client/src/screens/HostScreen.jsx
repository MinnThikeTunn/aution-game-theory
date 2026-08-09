import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useSocket } from '../SocketContext';
import { resolveJoinUrl, getQrCodeApiUrl } from '../utils/qrUrlResolver';
import FinalResultsScreen from './FinalResultsScreen';

const HostScreen = () => {
  const socket = useSocket();
  const [roomCode, setRoomCode] = useState('');
  const [players, setPlayers] = useState([]);
  const [gameState, setGameState] = useState('LOBBY'); // LOBBY, DRAWING, BIDDING, RESULT, GAMEOVER
  const [finalScores, setFinalScores] = useState([]);
  const [artworksSubmitted, setArtworksSubmitted] = useState(0);
  const [totalExpected, setTotalExpected] = useState(0);
  const [copied, setCopied] = useState(false);
  const [ngrokUrl, setNgrokUrl] = useState('');
  
  // Auction specific state
  const [auctionData, setAuctionData] = useState(null);

  const joinUrl = resolveJoinUrl(typeof window !== 'undefined' ? window.location.origin : '', ngrokUrl);
  const qrCodeUrl = getQrCodeApiUrl(joinUrl, 160);

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(joinUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  useEffect(() => {
    // Create room when host mounts
    socket.emit('create_room');

    socket.on('room_created', (data) => {
      setRoomCode(data.roomCode);
      if (data.ngrokUrl) {
        setNgrokUrl(data.ngrokUrl);
      }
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

    socket.on('game_over', (data) => {
      if (data && (data.scores || data.results)) {
        setFinalScores(data.scores || data.results);
      }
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
    <div className="w-full max-w-6xl mx-auto mt-2 sm:mt-4 px-2 sm:px-4">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-8 gap-3 sm:gap-0">
        <div>
          <h1 className="text-3xl sm:text-6xl font-black font-primary text-slate-900 tracking-wide">Auction Desk</h1>
          <p className="text-amber-700 uppercase tracking-[0.15em] sm:tracking-[0.2em] text-xs sm:text-base mt-1 sm:mt-2 font-black flex items-center flex-wrap gap-2">Room Code: <span className="text-slate-900 text-xl sm:text-3xl tracking-widest bg-amber-100 px-3 py-1 sm:px-4 sm:py-1.5 rounded-lg border-2 border-amber-600 font-black">{roomCode}</span></p>
        </div>
        <div className="glass-card px-4 py-2.5 sm:px-8 sm:py-5 rounded-xl sm:rounded-2xl flex sm:flex-col items-center justify-between sm:justify-center min-w-[120px] sm:min-w-[140px] border-2 border-amber-500/50 shadow-md w-full sm:w-auto">
          <p className="text-xs text-slate-700 font-black uppercase tracking-wider mb-0 sm:mb-1">VIP Guests</p>
          <p className="text-2xl sm:text-4xl font-black text-slate-900">{players.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-8">
        {/* Left Column: Controls */}
        <div className="lg:col-span-2 space-y-4 sm:space-y-6">
          <div className="glass-card p-4 sm:p-10 rounded-2xl min-h-[350px] sm:min-h-[450px] flex flex-col justify-center items-center text-center relative overflow-hidden">
            
            {gameState === 'LOBBY' && (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="space-y-4 sm:space-y-6 flex flex-col items-center z-10 w-full max-w-md">
                <div className="bg-white p-3 sm:p-4 rounded-2xl sm:rounded-[32px] border-4 border-amber-600 shadow-xl flex flex-col items-center transition-all duration-300 hover:shadow-2xl">
                  <img 
                    src={qrCodeUrl} 
                    alt="Join QR Code" 
                    className="w-28 h-28 sm:w-36 sm:h-36 rounded-xl sm:rounded-2xl"
                  />
                  <p className="text-[10px] sm:text-[11px] font-black uppercase text-slate-800 tracking-wider mt-2 sm:mt-3">Scan to Join Room</p>
                </div>
                <div className="flex items-center justify-between w-full gap-2 bg-slate-900/10 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-slate-900/20">
                  <span className="text-[10px] sm:text-xs font-mono font-black text-slate-900 truncate max-w-[200px] sm:max-w-xs">{joinUrl}</span>
                  <button 
                    onClick={handleCopyLink}
                    className="bg-amber-500 hover:bg-amber-400 text-slate-900 text-[10px] sm:text-xs font-black px-2.5 py-1 rounded-full transition shadow-sm shrink-0"
                  >
                    {copied ? 'Copied! ✓' : 'Copy Link'}
                  </button>
                </div>
                <h2 className="text-2xl sm:text-4xl font-primary font-black text-slate-900">The lobby is open...</h2>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={startGame}
                  className="bg-amber-500 text-slate-900 px-6 py-3.5 sm:px-10 sm:py-5 rounded-2xl sm:rounded-[32px] font-black text-lg sm:text-2xl uppercase tracking-wider hover:bg-amber-400 transition shadow-lg border-2 border-amber-600 font-primary w-full sm:w-auto"
                >
                  Commence Event
                </motion.button>
              </motion.div>
            )}

            {gameState === 'DRAWING' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4 sm:space-y-6 w-full max-w-md mx-auto z-10">
                <h2 className="text-3xl sm:text-5xl font-primary font-black text-slate-900 mb-1 sm:mb-2">Creation Phase</h2>
                <p className="text-slate-700 text-sm sm:text-lg font-bold mb-4 sm:mb-8">Artists are preparing their masterpieces.</p>
                
                <div className="w-full bg-slate-200 rounded-full h-5 sm:h-7 mb-2 border-2 border-slate-400 overflow-hidden p-1">
                  <div 
                    className="bg-amber-500 h-full rounded-full transition-all duration-700 ease-out relative" 
                    style={{ width: `${totalExpected ? (artworksSubmitted / totalExpected) * 100 : 0}%` }}
                  >
                    <div className="absolute inset-0 bg-white/30 animate-pulse"></div>
                  </div>
                </div>
                <p className="font-black text-slate-900 text-base sm:text-xl tracking-wider"><span className="text-amber-700 text-xl sm:text-2xl">{artworksSubmitted}</span> / {totalExpected} Appraisals Ready</p>
                
                <div className="mt-6 sm:mt-12 pt-4 sm:pt-8 border-t border-slate-300">
                  <button 
                    onClick={startAuction}
                    className="text-slate-700 hover:text-slate-900 border-2 border-slate-400 hover:border-amber-600 px-4 py-2 sm:px-6 sm:py-3 rounded-xl font-black text-xs sm:text-base transition"
                  >
                    Force Skip to Auction
                  </button>
                </div>
              </motion.div>
            )}

            {gameState === 'BIDDING' && auctionData && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full z-10">
                <div className="flex justify-between items-center mb-4 sm:mb-6 px-1 sm:px-2">
                  <h2 className="text-xl sm:text-3xl font-primary font-black text-slate-900">Lot {auctionData.roundNumber} <span className="text-slate-600 text-sm sm:text-xl font-bold">of {auctionData.totalRounds}</span></h2>
                  <motion.div 
                    animate={auctionData.timeLeft <= 5 ? { scale: [1, 1.1, 1] } : {}}
                    transition={{ repeat: auctionData.timeLeft <= 5 ? Infinity : 0, duration: 1 }}
                    className={`px-3 py-1.5 sm:px-5 sm:py-2.5 rounded-xl font-black text-2xl sm:text-4xl font-primary border-2 ${auctionData.timeLeft <= 5 ? 'bg-red-100 border-red-600 text-red-700' : 'bg-amber-100 border-amber-600 text-amber-900'}`}
                  >
                    {auctionData.timeLeft}s
                  </motion.div>
                </div>
                
                <div className="bg-white p-3 sm:p-6 rounded-2xl shadow-xl mb-4 sm:mb-8 flex justify-center border-2 sm:border-4 border-amber-600 relative">
                  <img src={auctionData.imageData} alt="Current Auction" className="max-h-48 sm:max-h-72 object-contain" />
                </div>
                
                <div className="grid grid-cols-2 gap-3 sm:gap-6">
                  <div className="glass-card p-3 sm:p-6 rounded-xl sm:rounded-2xl border-2 border-amber-500/50">
                    <p className="text-[10px] sm:text-sm uppercase tracking-widest text-slate-700 font-black mb-0.5 sm:mb-1">Current Bid</p>
                    <p className="text-2xl sm:text-5xl font-black text-amber-700 font-primary">${auctionData.currentBid}</p>
                  </div>
                  <div className="glass-card p-3 sm:p-6 rounded-xl sm:rounded-2xl border-2 border-amber-500/50 min-w-0">
                    <p className="text-[10px] sm:text-sm uppercase tracking-widest text-slate-700 font-black mb-0.5 sm:mb-1">Highest Bidder</p>
                    <p className="text-xl sm:text-4xl font-black text-slate-900 truncate">{auctionData.highestBidder || '---'}</p>
                  </div>
                </div>
              </motion.div>
            )}

            {gameState === 'RESULT' && (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="space-y-8 z-10">
                <h2 className="text-6xl font-primary font-black text-slate-900">Lot Sold!</h2>
                <p className="text-slate-700 text-2xl font-bold">VIPs are reviewing their acquisitions.</p>
                <div className="inline-block mt-8">
                   <div className="w-20 h-1.5 bg-amber-600 rounded-full mx-auto animate-pulse"></div>
                   <p className="text-sm text-slate-700 font-black uppercase mt-4 tracking-widest">Preparing next lot...</p>
                </div>
              </motion.div>
            )}

            {gameState === 'GAMEOVER' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="z-10 w-full flex justify-center">
                <FinalResultsScreen scores={finalScores} />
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
