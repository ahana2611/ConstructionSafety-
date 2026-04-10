import { useState, useEffect } from 'react';
import { Camera, AlertCircle, X, Maximize2, Video } from 'lucide-react';
import { MOCK_CAMERAS, MOCK_VIOLATIONS } from '../data/mockData';

export default function LiveMonitor() {
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());
  const [selectedCamera, setSelectedCamera] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const getCameraViolations = (camName) => {
    return MOCK_VIOLATIONS.filter(v => v.camera === camName).slice(0, 5);
  };

  return (
    <div className="h-full flex flex-col space-y-4">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <Camera className="w-6 h-6 text-blue-500" />
            Live Monitor
          </h1>
          <p className="text-gray-400 mt-1">Real-time AI analysis of CCTV feeds</p>
        </div>
        <div className="flex gap-4 items-center">
          <div className="flex items-center gap-2 text-sm border border-gray-700 bg-[#1a2535] px-3 py-1.5 rounded-lg">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
            <span className="text-gray-300 font-mono">{currentTime}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-1 gap-4 overflow-hidden">
        {/* Main Grid */}
        <div className={`flex-1 transition-all duration-300 ${selectedCamera ? 'hidden lg:block lg:w-2/3' : 'w-full'}`}>
          <div className={`grid gap-4 h-full ${
            selectedCamera ? 'grid-cols-2' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}>
            {MOCK_CAMERAS.map((cam) => (
              <div 
                key={cam.id}
                onClick={() => setSelectedCamera(cam)}
                className={`relative bg-[#0f1923] border ${
                  cam.status === 'violation' ? 'border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.2)]' : 'border-gray-800'
                } rounded-xl overflow-hidden group cursor-pointer h-full min-h-[250px]`}
              >
                {/* Simulated Feed */}
                <div className="absolute inset-0 bg-[#0f1923] opacity-80 z-0">
                  <div className="w-full h-full border border-gray-800/50 m-2 rounded translate-x-1 translate-y-1"></div>
                  {/* Just some geometric overlay to mimic AI vision */}
                  <div className="absolute top-[20%] left-[30%] w-24 h-32 border-2 border-green-500/30 rounded"></div>
                  {cam.status === 'violation' && (
                    <div className="absolute top-[40%] right-[20%] w-20 h-40 border-2 border-red-500 animate-pulse rounded">
                      <div className="absolute -top-6 left-0 bg-red-500 text-white text-[10px] px-1 font-bold">NO HELMET</div>
                    </div>
                  )}
                </div>

                {/* Overlays */}
                <div className="absolute inset-0 z-10 flex flex-col justify-between p-3 pointer-events-none">
                  <div className="flex justify-between items-start">
                    <div className="flex flex-col gap-1">
                      <span className="bg-black/60 backdrop-blur-sm text-white text-xs font-semibold px-2 py-1 rounded w-fit border border-gray-700/50">
                        {cam.name} • {cam.zone}
                      </span>
                      {cam.status === 'violation' ? (
                        <span className="bg-red-500/80 backdrop-blur-sm text-white text-xs px-2 py-0.5 rounded flex items-center gap-1 w-fit animate-pulse border border-red-500">
                          <AlertCircle className="w-3 h-3" /> Breach Detected
                        </span>
                      ) : (
                        <span className="bg-green-500/20 backdrop-blur-sm text-green-400 text-xs px-2 py-0.5 rounded w-fit border border-green-500/30">
                          Secure
                        </span>
                      )}
                    </div>
                    {cam.activeViolations > 0 && (
                      <span className="w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center text-xs font-bold border border-[#0f1923] shadow-lg">
                        {cam.activeViolations}
                      </span>
                    )}
                  </div>
                  <div className="flex justify-between items-end">
                    <span className="text-white/70 font-mono text-xs bg-black/40 px-1 rounded">{currentTime}</span>
                    <button className="p-1.5 bg-black/60 rounded hover:bg-white/20 text-white pointer-events-auto transition-colors">
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Expanded View Sidebar */}
        {selectedCamera && (
          <div className="w-full lg:w-1/3 bg-[#1a2535] border border-gray-800 rounded-xl flex flex-col h-full animate-in slide-in-from-right-8 duration-300">
            <div className="p-4 border-b border-gray-800 flex justify-between items-center bg-[#0f1923]/50 rounded-t-xl">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Camera className="w-5 h-5 text-blue-500" />
                  {selectedCamera.name}
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">{selectedCamera.zone}</p>
              </div>
              <button 
                onClick={() => setSelectedCamera(null)}
                className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 flex-1 overflow-y-auto">
              {/* Full feed placeholder */}
              <div className="w-full aspect-video bg-[#0f1923] rounded-lg border border-gray-800 mb-6 relative overflow-hidden group">
                  <div className="absolute inset-0 opacity-50 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,#ffffff05_2px,#ffffff05_4px)] transition-opacity"></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-gray-600 flex flex-col items-center">
                    <Video className="w-8 h-8 mb-2 opacity-50" />
                    <span className="text-xs font-mono">ENCRYPTED STREAM</span>
                  </div>
                  {/* Bounding Box mock */}
                  {selectedCamera.status === 'violation' && (
                    <div className="absolute top-1/4 left-1/3 w-1/4 h-1/2 border border-red-500 bg-red-500/10"></div>
                  )}
              </div>

              <h3 className="text-sm font-bold text-white mb-3 uppercase tracking-wider text-gray-500 border-b border-gray-800 pb-2">Recent Detections</h3>
              <div className="space-y-3">
                {getCameraViolations(selectedCamera.name).length > 0 ? (
                  getCameraViolations(selectedCamera.name).map((v) => (
                    <div key={v.id} className="bg-[#0f1923] p-3 rounded-lg border border-gray-800 flex gap-3">
                      <div className={`w-1 min-h-full rounded-full ${
                        v.severity === 'High' ? 'bg-red-500' :
                        v.severity === 'Medium' ? 'bg-amber-500' : 'bg-blue-500'
                      }`}></div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <span className="text-sm font-medium text-white">{v.type}</span>
                          <span className="text-xs text-gray-500">{new Date(v.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                        </div>
                        <div className="text-xs text-gray-400 mt-1">Worker: {v.workerId}</div>
                        <button className="mt-2 text-xs text-blue-400 hover:text-blue-300 transition-colors">Review Snapshot</button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500 text-sm">
                    No recent detections for this camera.
                  </div>
                )}
              </div>
            </div>
            
            <div className="p-4 border-t border-gray-800 bg-[#0f1923]/50 rounded-b-xl">
               <button className="w-full py-2 bg-gray-800 hover:bg-gray-700 text-white text-sm font-medium rounded-lg transition-colors">
                 Report False Positive
               </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}


