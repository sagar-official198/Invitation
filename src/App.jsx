import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMusic, FiVolume2, FiChevronUp } from 'react-icons/fi'
import Scene from './components/Scene'
import FloatingOrbs from './components/FloatingOrbs'
import FlowerShower from './components/FlowerShower'
import './App.css'
import bgImage from './assets/bg.jpeg' 
import shyamImage from './assets/baba.jpeg' 
import gallery1 from "./assets/m1.jpeg";
import gallery2 from "./assets/m2.jpeg";
import gallery3 from "./assets/m3.jpeg";
import gallery4 from "./assets/m4.jpeg";
import gallery5 from "./assets/m5.jpeg";
import gallery6 from "./assets/m6.jpeg";
import gallery7 from "./assets/m7.jpeg";
import gallery8 from "./assets/m8.jpeg";
import gallery9 from "./assets/m9.jpeg";



const galleryImages = [
 
gallery1,
  gallery2,
  gallery3,
  gallery4,
  gallery5,
  gallery6,
  gallery7,
  gallery8,
  gallery9

]

function App() {
  const [loading, setLoading] = useState(true)
  const [musicOn, setMusicOn] = useState(true)
  const [showTop, setShowTop] = useState(false)
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  const audioRef = useRef(null)
  const hasUserInteractedRef = useRef(false)

  const startAudio = async () => {
    if (!hasUserInteractedRef.current) {
      return
    }

    const audio = audioRef.current ?? new Audio('/audio/background.mp3')
    audio.loop = true
    audio.volume = 0.4
    audio.preload = 'auto'
    audio.autoplay = true
    audioRef.current = audio

    try {
      await audio.play()
      setMusicOn(true)
    } catch {
      setMusicOn(false)
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    // Countdown target: 2026-08-02 at 19:00 local time
    const target = new Date('2026-08-02T19:00:00')

    const tick = () => {
      const now = new Date()
      let diff = Math.max(0, target.getTime() - now.getTime())

      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      diff -= days * (1000 * 60 * 60 * 24)
      const hours = Math.floor(diff / (1000 * 60 * 60))
      diff -= hours * (1000 * 60 * 60)
      const minutes = Math.floor(diff / (1000 * 60))
      diff -= minutes * (1000 * 60)
      const seconds = Math.floor(diff / 1000)

      setTimeLeft({ days, hours, minutes, seconds })
    }

    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 480)
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (loading) return undefined

    const handleInteraction = () => {
      hasUserInteractedRef.current = true
      void startAudio()
    }

    window.addEventListener('pointerdown', handleInteraction)
    window.addEventListener('keydown', handleInteraction)
    window.addEventListener('touchstart', handleInteraction)

    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
      }
      window.removeEventListener('pointerdown', handleInteraction)
      window.removeEventListener('keydown', handleInteraction)
      window.removeEventListener('touchstart', handleInteraction)
    }
  }, [loading])

  const toggleMusic = async () => {
    hasUserInteractedRef.current = true

    const audio = audioRef.current ?? new Audio('/audio/background.mp3')
    audio.loop = true
    audio.volume = 0.4
    audio.preload = 'auto'
    audio.autoplay = true
    audioRef.current = audio

    if (audio.paused) {
      try {
        await audio.play()
        setMusicOn(true)
      } catch {
        setMusicOn(false)
      }
    } else {
      audio.pause()
      setMusicOn(false)
    }
  }

  // RSVP removed per user request

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(125,211,252,0.35),_transparent_35%),linear-gradient(135deg,_#f6fcff,_#dceeff)] text-slate-800">
      <AnimatePresence>{loading ? <LoadingScreen /> : null}</AnimatePresence>
      <FlowerShower />

      <div className="fixed right-4 top-4 z-50 flex flex-col gap-3">
        <button type="button" aria-label="Toggle background music" onClick={toggleMusic} className="rounded-full border border-white/70 bg-white/80 p-3 shadow-[0_10px_30px_rgba(0,0,0,0.12)] backdrop-blur">
          {musicOn ? <FiVolume2 /> : <FiMusic />}
        </button>
        <div className="rounded-full border border-white/70 bg-white/80 px-4 py-2 text-sm shadow-[0_10px_30px_rgba(0,0,0,0.12)] backdrop-blur">
          Scroll • {Math.min(100, Math.round((window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100 || 0))}%
        </div>
      </div>

      <main>


 
        <Scene id="envelope" className="flex items-center justify-center">
          <FloatingOrbs />
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: [0, -10, 0],
              rotate: [0, 1, -1, 0],
            }}
            transition={{
              opacity: { duration: 1.1 },
              scale: { duration: 1.1 },
              y: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
              rotate: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="relative"
          >
            <div className="absolute inset-x-0 -top-8 text-center">
              <p className="inline-block rounded-full border border-[#c9a227]/20 bg-white/70 px-4 py-2 text-sm uppercase tracking-[0.35em] text-[#8B6A3E] shadow-sm backdrop-blur">
                ॥ श्री श्याम कृपा ॥
              </p>
            </div>
            <div className="relative rounded-[2.2rem] border border-white/70 bg-white/75 p-4 shadow-[0_30px_90px_rgba(0,0,0,0.16)] backdrop-blur-xl">
              <div className="absolute inset-0 rounded-[2.2rem] bg-gradient-to-br from-[#fff8e8]/70 to-transparent" />
              <img
                src={bgImage}
                alt="Khatu Shyam Ji"
                className="relative h-80 w-72 rounded-[1.5rem] object-cover sm:h-[24rem] sm:w-80"
              />
            </div>
          </motion.div>
        </Scene>

        <Scene id="letter" className="flex items-center justify-center">
          <FloatingOrbs />
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="relative z-10 max-w-3xl rounded-[2rem] border border-white/70 bg-white/80 p-8 text-center shadow-[0_25px_70px_rgba(0,0,0,0.12)] backdrop-blur-xl sm:p-12">
            <p className="text-sm uppercase tracking-[0.35em] text-[#8E6C88]">एक पावन संध्या</p>
            <h2 className="mt-4 font-[Playfair_Display] text-4xl leading-[1.25] sm:text-5xl font-['Tiro_Devanagari_Hindi']">एक शाम-बाबा श्याम के नाम</h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              लोग पूछते हैं मुझसे तुझ पर किसका हाथ है 👏👏
              <br />मां बाप की दुआ है और सांवरे का साथ है ❤️❤️
            </p>
          </motion.div>
        </Scene>

        <Scene id="celebrant" className="flex items-center justify-center">
          <FloatingOrbs />
          <div className="relative z-10 grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.9 }} className="overflow-hidden rounded-[2rem] border border-white/70 bg-white/70 p-3 shadow-[0_25px_70px_rgba(0,0,0,0.14)]">
              <img
                src={shyamImage}
                alt="Khatu Shyam Ji"
                className="h-[24rem] w-full rounded-[1.5rem] object-cover sm:h-[28rem]"
              />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.9 }} className="space-y-4 rounded-[2rem] border border-white/70 bg-white/70 p-8 shadow-[0_25px_70px_rgba(0,0,0,0.10)] backdrop-blur">
              <p className="text-sm uppercase tracking-[0.35em] text-[#8E6C88]">।। जय श्री श्याम ।।</p>
              <p className="text-lg leading-8 text-slate-600">
                मधुर भजनों, दिव्य संकीर्तन एवं
                <br />बाबा श्याम की कृपा से
                <br />इस पावन संध्या में
                <br />आप एवं आपके परिवार का
                <br />सादर स्वागत है।
              </p>
            </motion.div>
          </div>
        </Scene>

        <Scene id="details" className="flex items-center justify-center">
          <FloatingOrbs />
          <div className="relative z-10 grid max-w-6xl gap-8 lg:grid-cols-3">
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="rounded-[2rem] border border-white/70 bg-white/75 p-8 text-center shadow-[0_20px_50px_rgba(0,0,0,0.10)] backdrop-blur">
              <p className="text-sm uppercase tracking-[0.35em] text-[#C9A227]">दिनांक</p>
              <h3 className="mt-4 font-[Playfair_Display] text-3xl">2 अगस्त 2026,<br />दिन रविवार</h3>
              <p className="mt-3 text-slate-600">समय शाम 6:00 बजे से प्रभु इच्छा तक</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="rounded-[2rem] border border-white/70 bg-white/75 p-8 text-center shadow-[0_20px_50px_rgba(0,0,0,0.10)] backdrop-blur">
              <p className="text-sm uppercase tracking-[0.35em] text-[#C9A227]">स्थान</p>
              <h3 className="mt-4 font-[Playfair_Display] text-3xl">ई 1051, राजाजीपुरम, लखनऊ</h3>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="rounded-[2rem] border border-white/70 bg-white/75 p-8 text-center shadow-[0_20px_50px_rgba(0,0,0,0.10)] backdrop-blur">
              <p className="text-sm uppercase tracking-[0.35em] text-[#C9A227]">निवेदक</p>
              <h3 className="mt-4 font-[Playfair_Display] text-3xl">श्रीमती रमा अग्रवाल, <br />एवं समस्त मित्तल परिवार</h3>
              <p className="mt-3 text-slate-600">सम्पर्क:- 9415081295, 9451990444, 885831225, 7860946070</p>
            </motion.div>
          </div>
        </Scene>

        <Scene id="countdown" className="flex items-center justify-center">
          <FloatingOrbs />
          <div className="relative z-10 w-full max-w-4xl rounded-[2rem] border border-white/70 bg-white/80 p-8 shadow-[0_25px_70px_rgba(0,0,0,0.12)] backdrop-blur-xl sm:p-12">
            <p className="text-center text-sm uppercase tracking-[0.4em] text-[#8E6C88]">Countdown to the Evening</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-4">
              {Object.entries(timeLeft).map(([unit, value]) => (
                <div key={unit} className="rounded-[1.5rem] border border-[#C9A227]/20 bg-gradient-to-br from-[#fffaf1] to-[#f7f3ff] p-6 text-center shadow-sm">
                  <p className="font-[Playfair_Display] text-4xl sm:text-5xl">{String(value).padStart(2, '0')}</p>
                  <p className="mt-2 uppercase tracking-[0.3em] text-slate-500">{unit}</p>
                </div>
              ))}
            </div>
          </div>
        </Scene>

     

        <Scene id="gallery" className="flex items-center justify-center">
          <FloatingOrbs />
          <div className="relative z-10 w-full max-w-6xl">
            <h2 className="mb-8 text-center font-[Playfair_Display] text-4xl sm:text-5xl">अनमोल यादें</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {galleryImages.map((src, index) => (
                <motion.img
                    key={src}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      delay: index * 0.12,
                      duration: 0.6,
                    }}
                    src={src}
                    alt={`Gallery image ${index + 1}`}
                    className="h-72 w-full rounded-[1.5rem] object-cover shadow-[0_20px_50px_rgba(0,0,0,0.14)]"
                />
              ))}
            </div>
          </div>
        </Scene>

        

        <Scene id="thanks" className="flex items-center justify-center">
          <FloatingOrbs />
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative z-10 max-w-4xl rounded-[2rem] border border-white/70 bg-white/80 px-8 py-12 text-center shadow-[0_25px_70px_rgba(0,0,0,0.12)] backdrop-blur-xl sm:px-12">
            <p className="text-sm uppercase tracking-[0.35em] text-[#C9A227]">।। मंगलकामनाएँ ।।</p>
            <h2 className="mt-3 font-[Playfair_Display] text-4xl leading-[1.3] sm:text-5xl">बाबा श्याम का आशीर्वाद सदैव आप और आपके परिवार पर बना रहे</h2>
            <p className="mt-5 text-lg text-slate-600">राधे-राधे • जय श्री श्याम</p>
          </motion.div>
        </Scene>
      </main>

      <button type="button" aria-label="Scroll back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className={`fixed bottom-4 right-4 z-40 rounded-full bg-[#2D2D2D] p-3 text-white shadow-lg transition ${showTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}>
        <FiChevronUp />
      </button>
    </div>
  )
}

function LoadingScreen() {
  return (
    <motion.div initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 0.6 }} className="fixed inset-0 z-[60] flex items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(201,162,39,0.24),_transparent_35%),#fff8f0]">
      <div className="text-center">
        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} transition={{ duration: 0.8 }} className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#C9A227]/30 bg-white/80 shadow-xl">
          <span className="font-[Playfair_Display] text-3xl text-[#C9A227]">A</span>
        </motion.div>
        <p className="mt-6 text-sm uppercase tracking-[0.35em] text-[#8E6C88]">Preparing your invitation</p>
        <div className="mx-auto mt-5 h-2 w-52 overflow-hidden rounded-full bg-white/70">
          <motion.div initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 2.1, ease: 'easeInOut' }} className="h-full rounded-full bg-gradient-to-r from-[#C9A227] to-[#8E6C88]" />
        </div>
      </div>
    </motion.div>
  )
}

export default App
