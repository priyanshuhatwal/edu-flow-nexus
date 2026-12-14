import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  MonitorUp, 
  PhoneOff, 
  Users, 
  MessageSquare,
  Settings
} from "lucide-react";

const LaunchLiveClass = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Refs for video elements and streams
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  // States for controls
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isSharingScreen, setIsSharingScreen] = useState(false);
  const [error, setError] = useState("");

  // Initialize Camera & Mic
  useEffect(() => {
    startStream();
    return () => stopStream(); // Cleanup on unmount
  }, []);

  const startStream = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      setError("Could not access camera or microphone. Please check permissions.");
      console.error(err);
    }
  };

  const stopStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
    }
  };

  // Toggle Microphone
  const toggleMic = () => {
    if (streamRef.current) {
      const audioTrack = streamRef.current.getAudioTracks()[0];
      audioTrack.enabled = !audioTrack.enabled;
      setIsMicOn(audioTrack.enabled);
    }
  };

  // Toggle Camera
  const toggleCamera = () => {
    if (streamRef.current) {
      const videoTrack = streamRef.current.getVideoTracks()[0];
      videoTrack.enabled = !videoTrack.enabled;
      setIsCameraOn(videoTrack.enabled);
    }
  };

  // Screen Share Logic
  const toggleScreenShare = async () => {
    if (!isSharingScreen) {
      try {
        const screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true });
        videoRef.current.srcObject = screenStream;
        setIsSharingScreen(true);

        // Handle when user clicks "Stop Sharing" on browser bar
        screenStream.getVideoTracks()[0].onended = () => {
          stopScreenShare();
        };
      } catch (err) {
        console.error("Screen share cancelled", err);
      }
    } else {
      stopScreenShare();
    }
  };

  const stopScreenShare = () => {
    videoRef.current.srcObject = streamRef.current;
    setIsSharingScreen(false);
  };

  const endCall = () => {
    stopStream();
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-[#0F1115] text-white flex flex-col overflow-hidden">
      
      {/* TOP HEADER: CLASS INFO */}
      <header className="p-6 flex justify-between items-center bg-gradient-to-b from-black/50 to-transparent absolute top-0 w-full z-10">
        <div className="flex items-center gap-4">
          <div className="bg-red-600 px-3 py-1 rounded-md flex items-center gap-2 animate-pulse">
            <div className="w-2 h-2 bg-white rounded-full" />
            <span className="text-xs font-bold uppercase tracking-widest">Live</span>
          </div>
          <div>
            <h1 className="text-lg font-bold">Classroom ID: {id}</h1>
            <p className="text-xs text-slate-400 font-medium">Teacher's Streaming Dashboard</p>
          </div>
        </div>
        
        <div className="flex gap-4">
          <button className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl transition-all border border-white/10">
            <Users size={20} />
          </button>
          <button className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl transition-all border border-white/10">
            <MessageSquare size={20} />
          </button>
        </div>
      </header>

      {/* MAIN VIEWPORT: VIDEO FEED */}
      <main className="flex-1 relative flex items-center justify-center p-4">
        {error ? (
          <div className="text-center bg-red-900/20 p-8 rounded-3xl border border-red-500/50">
            <p className="text-red-400 font-bold mb-4">{error}</p>
            <button onClick={startStream} className="px-6 py-2 bg-red-600 rounded-xl">Retry Connection</button>
          </div>
        ) : (
          <div className="relative w-full max-w-6xl aspect-video rounded-[2.5rem] overflow-hidden bg-slate-900 shadow-2xl border border-white/5 shadow-indigo-500/10">
            {/* The actual video element */}
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              muted 
              className={`w-full h-full object-cover ${isSharingScreen ? 'object-contain' : ''} transform ${!isSharingScreen ? 'scale-x-[-1]' : ''}`}
            />
            
            {/* Visual indicator for Mic/Cam off */}
            {!isCameraOn && !isSharingScreen && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900">
                <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center mb-4">
                  <VideoOff size={40} className="text-slate-600" />
                </div>
                <p className="text-slate-500 font-bold tracking-widest uppercase text-xs">Camera is Disabled</p>
              </div>
            )}
          </div>
        )}
      </main>

      {/* BOTTOM CONTROL BAR */}
      <footer className="p-10 flex items-center justify-center gap-6 bg-gradient-to-t from-black/80 to-transparent absolute bottom-0 w-full">
        <div className="bg-slate-900/80 backdrop-blur-2xl p-4 rounded-[2.5rem] flex items-center gap-6 border border-white/10 shadow-2xl">
          
          {/* MIC TOGGLE */}
          <ControlButton 
            onClick={toggleMic} 
            active={isMicOn} 
            icon={isMicOn ? <Mic size={22} /> : <MicOff size={22} />} 
          />

          {/* VIDEO TOGGLE */}
          <ControlButton 
            onClick={toggleCamera} 
            active={isCameraOn} 
            icon={isCameraOn ? <Video size={22} /> : <VideoOff size={22} />} 
          />

          {/* SCREEN SHARE TOGGLE */}
          <ControlButton 
            onClick={toggleScreenShare} 
            active={isSharingScreen} 
            icon={<MonitorUp size={22} />} 
            isScreenShare 
          />

          {/* SETTINGS */}
          <button className="p-4 rounded-full text-slate-400 hover:text-white transition-colors">
            <Settings size={22} />
          </button>

          {/* DISCONNECT */}
          <button 
            onClick={endCall}
            className="ml-4 bg-red-600 hover:bg-red-700 p-5 rounded-full text-white shadow-lg shadow-red-900/40 hover:rotate-90 transition-all duration-500"
          >
            <PhoneOff size={26} />
          </button>
        </div>
      </footer>
    </div>
  );
};

/* Sub-component for buttons */
const ControlButton = ({ onClick, active, icon, isScreenShare }) => (
  <button 
    onClick={onClick}
    className={`p-5 rounded-full transition-all duration-300 relative group ${
      isScreenShare && active ? "bg-indigo-600 text-white" : 
      active ? "bg-white/5 text-white hover:bg-white/10" : "bg-red-600/20 text-red-500 hover:bg-red-600/30"
    }`}
  >
    {icon}
    {active && !isScreenShare && (
        <div className="absolute top-0 right-0 w-3 h-3 bg-indigo-500 rounded-full border-2 border-[#0F1115]" />
    )}
  </button>
);

export default LaunchLiveClass;