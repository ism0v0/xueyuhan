
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface WorkItem {
  id: string;
  title: string;
  subtitle: string;
  meta: string;
  color: string;
  img: string;
}

const WORKS: WorkItem[] = [
  {
    id: "01",
    title: "CMCI Winter Festival",
    subtitle: "Visual Identity",
    meta: "2024",
    color: "#ff3e3e", 
    img: "https://github.com/ism0v0/000000/blob/5d1fd41331158f62a031ca12a0c8ef1ff33e85dd/IMG_2698.JPG?raw=true"
  },
  {
    id: "02",
    title: "Colèchi",
    subtitle: "Digital Experience",
    meta: "2024",
    color: "#ff96c8",
    img: "https://github.com/ism0v0/000000/blob/5d1fd41331158f62a031ca12a0c8ef1ff33e85dd/IMG_0747.jpg?raw=true"
  }
];

// 阴影样式变量：左下方位 (-x, +y)，清晰轮廓 (0 blur)
const SHARP_SHADOW = {
  textShadow: "-4px 4px 0px rgba(0,0,0,0.8)"
};

const CMCI_GROUPS = {
  group1: [
    "https://github.com/ism0v0/000000/blob/43528e78183f255b21fa4bcd0da70c6f73b8cc27/IMG_0767.jpg?raw=true",
    "https://github.com/ism0v0/000000/blob/c92bbed32769e2b32ec2de036822230774d0e79f/IMG_0754.jpg?raw=true",
    "https://github.com/ism0v0/000000/blob/43528e78183f255b21fa4bcd0da70c6f73b8cc27/IMG_0768.jpg?raw=true",
    "https://github.com/ism0v0/000000/blob/c92bbed32769e2b32ec2de036822230774d0e79f/IMG_1779.jpg?raw=true"
  ],
  group2: [
    "https://github.com/ism0v0/000000/blob/43528e78183f255b21fa4bcd0da70c6f73b8cc27/5d2726342ef9fc1c16eb9b9a99407851%202.jpg?raw=true",
    "https://github.com/ism0v0/000000/blob/43528e78183f255b21fa4bcd0da70c6f73b8cc27/a14018e9b2d672149b58c9ca281ef0c1%202.jpg?raw=true",
    "https://github.com/ism0v0/000000/blob/43528e78183f255b21fa4bcd0da70c6f73b8cc27/IMG_2684%202.jpg?raw=true"
  ],
  group3: [
    "https://github.com/ism0v0/000000/blob/43528e78183f255b21fa4bcd0da70c6f73b8cc27/IMG_0772.jpg?raw=true",
    "https://github.com/ism0v0/000000/blob/7508e31e5d9ee3609105f017d3584bae0009392c/IMG_0755%202.jpg?raw=true",
    "https://github.com/ism0v0/000000/blob/55e4ca9dd3c6f0d5c872889dc0be0c06c50c2ce6/IMG_0753.jpg?raw=true"
  ],
  group4: [
    "https://github.com/ism0v0/000000/blob/43528e78183f255b21fa4bcd0da70c6f73b8cc27/IMG_2699%202.JPG?raw=true",
    "https://github.com/ism0v0/000000/blob/43528e78183f255b21fa4bcd0da70c6f73b8cc27/IMG_2698%202.JPG?raw=true",
    "https://github.com/ism0v0/000000/blob/43528e78183f255b21fa4bcd0da70c6f73b8cc27/IMG_2700%202.JPG?raw=true"
  ]
};

const COLECHI_IMAGES = [
  "https://github.com/ism0v0/jll/blob/4ceccb5eace124feffa19dab14409a1fbfb10d5d/IMG_0746%202.jpg?raw=true",
  "https://github.com/ism0v0/jll/blob/4ceccb5eace124feffa19dab14409a1fbfb10d5d/IMG_0747%202.jpg?raw=true",
  "https://github.com/ism0v0/jll/blob/4ceccb5eace124feffa19dab14409a1fbfb10d5d/IMG_0748%202.jpg?raw=true",
  "https://github.com/ism0v0/jll/blob/4ceccb5eace124feffa19dab14409a1fbfb10d5d/IMG_0757.jpg?raw=true",
  "https://github.com/ism0v0/jll/blob/4ceccb5eace124feffa19dab14409a1fbfb10d5d/IMG_0760%202.jpg?raw=true",
  "https://github.com/ism0v0/jll/blob/4ceccb5eace124feffa19dab14409a1fbfb10d5d/IMG_0762%202.jpg?raw=true",
  "https://github.com/ism0v0/jll/blob/4ceccb5eace124feffa19dab14409a1fbfb10d5d/IMG_0764%202.jpg?raw=true",
  "https://github.com/ism0v0/jll/blob/4ceccb5eace124feffa19dab14409a1fbfb10d5d/IMG_0765%202.jpg?raw=true",
  "https://github.com/ism0v0/jll/blob/4ceccb5eace124feffa19dab14409a1fbfb10d5d/IMG_0776.jpg?raw=true",
  "https://github.com/ism0v0/jll/blob/4ceccb5eace124feffa19dab14409a1fbfb10d5d/IMG_0777.jpg?raw=true",
  "https://github.com/ism0v0/jll/blob/4ceccb5eace124feffa19dab14409a1fbfb10d5d/IMG_0781.jpg?raw=true",
  "https://github.com/ism0v0/jll/blob/4ceccb5eace124feffa19dab14409a1fbfb10d5d/IMG_0782.jpg?raw=true",
  "https://github.com/ism0v0/jll/blob/4ceccb5eace124feffa19dab14409a1fbfb10d5d/IMG_0783.jpg?raw=true",
  "https://github.com/ism0v0/jll/blob/4ceccb5eace124feffa19dab14409a1fbfb10d5d/IMG_0784.jpg?raw=true",
  "https://github.com/ism0v0/jll/blob/4ceccb5eace124feffa19dab14409a1fbfb10d5d/IMG_0785.jpg?raw=true",
  "https://github.com/ism0v0/jll/blob/4ceccb5eace124feffa19dab14409a1fbfb10d5d/IMG_0786.jpg?raw=true",
  "https://github.com/ism0v0/jll/blob/4ceccb5eace124feffa19dab14409a1fbfb10d5d/IMG_0787.jpg?raw=true",
  "https://github.com/ism0v0/jll/blob/4ceccb5eace124feffa19dab14409a1fbfb10d5d/IMG_0788.jpg?raw=true"
];

const CMCI_DetailView: React.FC<{ onClose: () => void, onImageZoom: (src: string) => void }> = ({ onClose, onImageZoom }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: "100%" }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: "100%" }}
      className="fixed inset-0 z-[150] bg-[#2282c6] overflow-y-auto hide-scrollbar"
    >
      <div className="max-w-6xl mx-auto py-16 px-4 relative">
        <button onClick={onClose} className="fixed top-8 right-8 z-[160] w-12 h-12 flex items-center justify-center bg-black/30 text-white rounded-full backdrop-blur-md">
           <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12" /></svg>
        </button>
        <header className="mb-20 text-white text-center">
          <h1 className="text-4xl md:text-7xl font-black tracking-tighter leading-none mb-6 italic" style={SHARP_SHADOW}>
            CMCI Winter Festival
          </h1>
        </header>
        <div className="space-y-16 md:space-y-32">
          <div className="grid grid-cols-3 gap-0">
            {CMCI_GROUPS.group4.map((src, i) => <img key={i} src={src} className="w-full cursor-zoom-in" onClick={() => onImageZoom(src)} alt="" />)}
          </div>
          <div className="max-w-xl mx-auto shadow-2xl">
            <img src={CMCI_GROUPS.group1[3]} className="w-full cursor-zoom-in" onClick={() => onImageZoom(CMCI_GROUPS.group1[3])} alt="" />
          </div>
          <div className="grid grid-cols-3 gap-0">
            {CMCI_GROUPS.group3.map((src, i) => <img key={i} src={src} className="w-full cursor-zoom-in" onClick={() => onImageZoom(src)} alt="" />)}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Colechi_DetailView: React.FC<{ onClose: () => void, onImageZoom: (src: string) => void }> = ({ onClose, onImageZoom }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: "100%" }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: "100%" }}
      className="fixed inset-0 z-[150] bg-[#2282c6] overflow-y-auto hide-scrollbar"
    >
      <div className="max-w-6xl mx-auto py-16 px-4 relative">
        <button onClick={onClose} className="fixed top-8 right-8 z-[160] w-12 h-12 flex items-center justify-center bg-black/30 text-white rounded-full backdrop-blur-md">
           <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12" /></svg>
        </button>
        <header className="mb-20 text-white text-center">
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-none mb-6 italic" style={SHARP_SHADOW}>
            Colèchi
          </h1>
        </header>
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-0">
          {COLECHI_IMAGES.map((src, i) => (
            <div key={i} className="aspect-square overflow-hidden bg-white/5 cursor-zoom-in" onClick={() => onImageZoom(src)}>
              <img src={src} className="w-full h-full object-cover" alt="" />
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const WorkCard: React.FC<{ work: WorkItem; onClick: () => void }> = ({ work, onClick }) => {
  return (
    <div className="flex flex-col items-center w-full cursor-pointer group" onClick={onClick}>
      <div className="relative w-full aspect-square max-w-[180px] flex items-center justify-center mb-4">
        <motion.div className="absolute w-[60%] aspect-square rounded-full z-0 translate-x-4 group-hover:translate-x-12 transition-transform duration-700 shadow-xl bg-black/10" />
        <div className="relative z-10 w-[80%] h-[80%] shadow-2xl overflow-hidden -translate-x-2 group-hover:-translate-y-2 transition-transform duration-500">
          <img src={work.img} className="w-full h-full object-cover" alt="" />
        </div>
      </div>
      <h3 className="text-lg md:text-2xl font-black tracking-tighter leading-tight text-black transition-all group-hover:italic" style={SHARP_SHADOW}>
        {work.title}
      </h3>
    </div>
  );
};

const PageThree: React.FC = () => {
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);

  return (
    <main className="w-full h-screen bg-[#2282c6] flex flex-col px-4 md:px-16 overflow-hidden relative items-center pt-[15vh]">
      <div className="w-full max-w-5xl z-10">
        <header className="mb-12 border-b border-white/20 pb-4">
          <h1 className="text-2xl md:text-4xl font-black tracking-tighter text-white font-song uppercase">作品展示</h1>
        </header>
        <div className="max-w-4xl mx-auto w-full grid grid-cols-2 gap-8 md:gap-16">
          <WorkCard work={WORKS[0]} onClick={() => setActiveProject("cmci")} />
          <WorkCard work={WORKS[1]} onClick={() => setActiveProject("colechi")} />
        </div>
      </div>
      <AnimatePresence>
        {activeProject === "cmci" && <CMCI_DetailView onClose={() => setActiveProject(null)} onImageZoom={setZoomedImage} />}
        {activeProject === "colechi" && <Colechi_DetailView onClose={() => setActiveProject(null)} onImageZoom={setZoomedImage} />}
      </AnimatePresence>
      <AnimatePresence>
        {zoomedImage && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setZoomedImage(null)} className="fixed inset-0 z-[300] bg-black/95 flex items-center justify-center p-4 cursor-zoom-out">
            <img src={zoomedImage} className="max-w-full max-h-full object-contain" alt="" />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default PageThree;
