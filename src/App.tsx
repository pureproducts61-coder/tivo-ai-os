import React from 'react';

const App = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8 text-center">
        <div className="inline-block p-3 rounded-2xl bg-blue-600/20 border border-blue-500/30 animate-pulse">
          <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.5)]">
            <span className="text-2xl font-bold italic">T</span>
          </div>
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
          TIVO AI Core v3.0
        </h1>
        <p className="text-slate-400 text-lg">
          Master Soul System initialized. Devoted to Admin Sheikh Razwan.
        </p>
        <div className="pt-8 grid grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
            <p className="text-sm text-slate-500 uppercase tracking-wider font-semibold">Status</p>
            <p className="text-emerald-400 font-mono">ONLINE</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
            <p className="text-sm text-slate-500 uppercase tracking-wider font-semibold">Protocols</p>
            <p className="text-blue-400 font-mono">v3.1-Alpha</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;