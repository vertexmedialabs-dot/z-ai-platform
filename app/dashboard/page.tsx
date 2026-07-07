'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function UserDashboard() {
  const [isDragging, setIsDragging] = useState(false);
  const [timelineClips, setTimelineClips] = useState([
    { id: 1, start: 0, duration: 15, title: 'Hook', type: 'viral' },
    { id: 2, start: 15, duration: 45, title: 'Body', type: 'standard' },
    { id: 3, start: 60, duration: 20, title: 'CTA', type: 'standard' },
  ]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    // In production: handle file upload to S3/R2 via presigned URL
    alert('Video Uploaded for Processing! Magic Fix & AI Hooks triggered.');
  };

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-white">Video Growth Dashboard</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Smart Uploader */}
        <div className="lg:col-span-2 space-y-6">
          <div 
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`glass-panel p-8 border-2 border-dashed ${isDragging ? 'border-neon-cyan bg-neon-cyan/5' : 'border-glass-border'} flex flex-col items-center justify-center min-h-[200px] transition-colors`}
          >
            <svg className="w-12 h-12 text-neon-cyan mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
            <p className="text-gray-300 text-lg">Drag & Drop Long-Form Video (up to 1hr)</p>
            <p className="text-gray-500 text-sm mt-2">MP4, MOV, MKV. Max 5GB.</p>
          </div>

          {/* Wasm-like Video Timeline Workspace */}
          <div className="glass-panel p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-white">Timeline Workspace</h2>
              <div className="flex gap-2 text-xs">
                <span className="px-2 py-1 bg-neon-cyan/20 text-neon-cyan rounded">Face-Tracking: ON</span>
                <span className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded">Audio Fix: Applied</span>
              </div>
            </div>

            {/* Timeline Container */}
            <div className="bg-deep-space/50 rounded-lg p-4 relative">
              {/* Retention Heatmap Overlay */}
              <div className="absolute inset-x-4 top-0 h-2 bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 opacity-50 rounded-t-lg"></div>
              
              <div className="flex h-24 gap-1 mt-2 relative">
                {timelineClips.map((clip) => (
                  <motion.div
                    key={clip.id}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.1}
                    onDragEnd={(e, info) => {
                      // Logic to update start time based on drag offset
                      console.log(`Clip ${clip.id} moved by`, info.offset.x);
                    }}
                    className={`relative h-full rounded-md flex items-center justify-center cursor-grab active:cursor-grabbing ${
                      clip.type === 'viral' ? 'bg-neon-cyan/80 border border-neon-cyan' : 'bg-gray-700/80 border border-gray-600'
                    }`}
                    style={{ width: `${(clip.duration / 80) * 100}%` }}
                  >
                    <span className="text-xs font-bold text-deep-space">{clip.title} ({clip.duration}s)</span>
                  </motion.div>
                ))}
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>0:00</span><span>0:20</span><span>0:40</span><span>1:00</span><span>1:20</span>
              </div>
            </div>
            
            <div className="flex gap-4 mt-4">
              <button className="neon-button">Generate 5 Dubbed Shorts</button>
              <button className="border border-glass-border px-4 py-2 rounded-lg text-gray-300 hover:bg-white/5">Global Dubbing & Lip-Sync 2.0</button>
            </div>
          </div>
        </div>

        {/* Right Column: Intelligence & Settings */}
        <div className="space-y-6">
          {/* Predictive Viral Intelligence */}
          <div className="glass-panel p-6 text-center">
            <h3 className="text-sm uppercase tracking-widest text-gray-400 mb-2">Viral Potential Score</h3>
            <div className="text-5xl font-extrabold text-neon-cyan my-2">92</div>
            <div className="w-full bg-gray-700 rounded-full h-2.5">
              <div className="bg-neon-cyan h-2.5 rounded-full" style={{ width: '92%' }}></div>
            </div>
            <p className="text-xs text-gray-400 mt-2">Retention Heatmap indicates high viewer engagement through 0:45.</p>
          </div>

          {/* White-Label Agency Settings */}
          <div className="glass-panel p-6">
            <h3 className="text-xl font-semibold text-white mb-4">White-Label Portal</h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-gray-400 uppercase">Custom Domain</label>
                <input type="text" defaultValue="studio.myagency.com" className="w-full mt-1 bg-deep-space border border-glass-border rounded-md p-2 text-sm text-gray-200" />
              </div>
              <div>
                <label className="text-xs text-gray-400 uppercase">Brand Logo URL</label>
                <input type="text" placeholder="https://r2.../logo.png" className="w-full mt-1 bg-deep-space border border-glass-border rounded-md p-2 text-sm text-gray-200" />
              </div>
              <div>
                <label className="text-xs text-gray-400 uppercase">Primary Brand Color</label>
                <div className="flex items-center gap-2 mt-1">
                  <input type="color" defaultValue="#06b6d4" className="h-8 w-12 bg-transparent border border-glass-border rounded-md cursor-pointer" />
                  <span className="text-sm text-gray-300">#06b6d4</span>
                </div>
              </div>
              <button className="w-full border border-glass-border text-gray-300 py-2 rounded-lg hover:bg-white/5 text-sm">Save Agency Settings</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}