import React, { useState, useEffect } from 'react';
import { Sparkles, Volume2 } from 'lucide-react';
import { audioManager } from '../../utils/audio';

export function StoryScreen({ onNext }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: "Mika's Mystery Energy Box",
      paragraph: "Mika the inventor and her robot assistant Byte are opening their gadget workshop in Substitution City! Byte holds a power unit box marked 'x'. Since we don't know the exact charge inside yet, 'x' stands for the unknown value!",
      quote: "Replacing a variable letter with a real number is called substitution!",
      mascot: "In algebra, a letter like 'x' is just waiting to be given a real value!",
      audioId: "story_slide1_text",
      quoteAudioId: "story_slide1_quote",
      imgSrc: "/images/story/slide1.jpg"
    },
    {
      id: 2,
      title: "Adding Power Cells ➕",
      paragraph: "Mika plugs in 7 extra energy units to Byte's power unit 'x'. The new formula for total energy is x + 7. When Byte's power unit equals 5, we substitute x = 5 to get 5 + 7 = 12 energy units!",
      quote: "Substitute x = 5 into x + 7 to find 12 energy units!",
      mascot: "Just swap the letter 'x' with 5 and add!",
      audioId: "story_slide2_text",
      quoteAudioId: "story_slide2_quote",
      imgSrc: "/images/story/slide2.png"
    },
    {
      id: 3,
      title: "Multiple Power Cores 🔋🔋",
      paragraph: "Byte stacks 4 identical energy cells together. The expression is 4x, which means 4 times x! If each cell holds x = 6 energy units, we substitute x = 6 to get 4 times 6 = 24 energy units!",
      quote: "4x means 4 times x! When x = 6, 4 times 6 equals 24!",
      mascot: "Remember, a number next to a letter means multiplication!",
      audioId: "story_slide3_text",
      quoteAudioId: "story_slide3_quote",
      imgSrc: "/images/story/slide3.png"
    },
    {
      id: 4,
      title: "Subtracting Energy ➖",
      paragraph: "Mika builds a two-step laser gadget using the formula 3x − 2. When the core crystal x = 4, we substitute x = 4 into 3x − 2. First multiply 3 times 4 = 12, then subtract 2 to get 10 energy units!",
      quote: "For 3x − 2 with x = 4, multiply first: 3 times 4 = 12, then subtract 2 = 10!",
      mascot: "Always follow the order of operations: multiply before subtracting!",
      audioId: "story_slide4_text",
      quoteAudioId: "story_slide4_quote",
      imgSrc: "/images/story/slide4.png"
    },
    {
      id: 5,
      title: "Bracketed Gear Groups ⚙️",
      paragraph: "Byte configures a bracketed gear system formula: 2 times the quantity x + 3, written as 2(x + 3). If gear size x = 5, we solve inside the brackets first: 5 + 3 = 8, then multiply by 2 to get 16 RPM!",
      quote: "In 2(x + 3), calculate the brackets (5 + 3 = 8) first, then multiply by 2 to get 16!",
      mascot: "Brackets always take priority before multiplying!",
      audioId: "story_slide5_text",
      quoteAudioId: "story_slide5_quote",
      imgSrc: "/images/story/slide5.png"
    },
    {
      id: 6,
      title: "Perimeter Formulas 📏",
      paragraph: "Mika designs a rectangular circuit board using the real-world perimeter formula P = 2(l + b). If length l = 8 cm and width b = 4 cm, we substitute both values: P = 2(8 + 4) = 2 times 12 = 24 cm!",
      quote: "Substitute length l = 8 and width b = 4 into P = 2(l + b) to get 24 cm!",
      mascot: "Formulas are just recipes waiting for numbers to be plugged in!",
      audioId: "story_slide6_text",
      quoteAudioId: "story_slide6_quote",
      imgSrc: "/images/story/slide6.png"
    },
    {
      id: 7,
      title: "Twin Variables 🏙️",
      paragraph: "Byte balances a twin-variable power grid with formula 3a − 2b. If solar array a = 5 and wind generator b = 2, we substitute both variables: 3 times 5 minus 2 times 2 = 15 minus 4 = 11 power units!",
      quote: "Substitute a = 5 and b = 2 into 3a − 2b: 15 minus 4 = 11!",
      mascot: "When an expression has two variables, substitute each letter with its own value!",
      audioId: "story_slide7_text",
      quoteAudioId: "story_slide7_quote",
      imgSrc: "/images/story/slide7.png"
    },
    {
      id: 8,
      title: "Substitution Master! 🏆",
      paragraph: "Fantastic job! Substitution City's power grid is fully activated thanks to your substitution skills! You're ready to test your hands-on skills in the Simulation Stations and conquer the Practice Worlds!",
      quote: "You are now an official Substitution Master!",
      mascot: "Head to the Simulation Station to test your hands-on skills!",
      audioId: "story_slide8_text",
      quoteAudioId: "story_slide8_quote",
      imgSrc: "/images/story/slide8.png"
    }
  ];

  const slide = slides[currentSlide];

  useEffect(() => {
    audioManager.playPhrase(slide.audioId);
  }, [currentSlide]);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(prev => prev + 1);
    } else {
      audioManager.stop();
      onNext();
    }
  };

  const handlePrev = () => {
    if (currentSlide > 0) {
      setCurrentSlide(prev => prev - 1);
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-between p-4 md:p-6 overflow-hidden relative select-none">
      {/* Floating Ghost Background Numbers */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden font-heading font-black text-purple-400/10 z-0">
        <span className="absolute top-12 left-16 text-6xl">4x</span>
        <span className="absolute top-20 left-24 text-7xl">x=5</span>
        <span className="absolute top-8 left-1/4 text-5xl">2(x+3)</span>
        <span className="absolute bottom-36 left-12 text-7xl">3a-2b</span>
      </div>

      {/* Top Slide Progress Bar */}
      <div className="z-10 w-full max-w-5xl flex items-center justify-between gap-4 mt-1">
        <div className="flex-1 bg-slate-900/60 h-2.5 rounded-full overflow-hidden border border-purple-500/20">
          <div
            className="bg-gradient-to-r from-amber-400 to-amber-500 h-full transition-all duration-300"
            style={{ width: `${((currentSlide + 1) / 8) * 100}%` }}
          />
        </div>
        <div className="font-heading font-black text-base sm:text-lg text-white shrink-0">
          {currentSlide + 1} / 8
        </div>
      </div>

      {/* Main Story Card Modal */}
      <div className="z-10 max-w-5xl w-full bg-[#1b1246]/95 border border-purple-500/40 rounded-3xl p-6 md:p-8 shadow-2xl backdrop-blur-md flex flex-col md:flex-row items-center gap-6 md:gap-8 my-auto relative">
        {/* Large Left Visual Artwork Frame */}
        <div className="w-full md:w-5/12 bg-[#130932] border border-purple-400/40 rounded-2xl overflow-hidden flex items-center justify-center min-h-[300px] md:min-h-[360px] max-h-[420px] shadow-xl relative group shrink-0">
          <img
            src={slide.imgSrc}
            alt={slide.title}
            className="w-full h-full object-cover rounded-2xl shadow-md transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* Right Story Narrative Content */}
        <div className="w-full md:w-7/12 flex flex-col justify-between text-left gap-3.5">
          {/* Title */}
          <h3 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-amber-400 tracking-tight">
            {slide.title}
          </h3>

          {/* Body Paragraph */}
          <p className="font-body font-black text-base sm:text-lg md:text-xl text-slate-100 leading-relaxed">
            {slide.paragraph}
          </p>

          {/* Quoted Driving Question Chip */}
          <div
            onClick={() => audioManager.playPhrase(slide.quoteAudioId)}
            className="cursor-pointer inline-flex items-center justify-center gap-2.5 px-5 py-2.5 rounded-full border border-amber-400/50 bg-[#130932] text-amber-300 font-heading font-black text-sm sm:text-base md:text-lg hover:bg-amber-400/10 transition-colors shadow-md my-1"
          >
            <Sparkles className="w-5 h-5 text-amber-400 shrink-0" />
            <span>✨ "{slide.quote}" ✨</span>
            <Volume2 className="w-4 h-4 text-amber-400/80 ml-auto" />
          </div>

          {/* Mascot Line */}
          <div className="flex items-center gap-3.5 bg-white text-slate-900 px-5 py-3 rounded-full shadow-lg border border-slate-100">
            <div className="w-10 h-10 rounded-full bg-cyan-500 border border-cyan-300 flex items-center justify-center text-xl shrink-0">
              🤖
            </div>
            <p className="font-heading font-black text-sm sm:text-base md:text-lg text-slate-900 leading-snug">
              {slide.mascot}
            </p>
          </div>
        </div>
      </div>

      {/* Pagination & Controls Footer */}
      <div className="z-20 w-full max-w-5xl flex items-center justify-between -mt-6 mb-2 px-2">
        {/* Back Button */}
        <button
          onClick={handlePrev}
          disabled={currentSlide === 0}
          className={`px-10 py-3.5 rounded-full bg-[#1c1248] border border-purple-400/50 text-slate-200 hover:text-white font-heading font-black text-lg md:text-xl transition-all shadow-2xl flex items-center gap-2 cursor-pointer ${
            currentSlide === 0 ? 'opacity-40 cursor-not-allowed' : 'hover:bg-purple-900'
          }`}
        >
          <span>← Back</span>
        </button>

        {/* 8 Dot Pagination */}
        <div className="flex items-center gap-2.5 bg-[#1c1248]/90 border border-purple-500/40 px-5 py-2.5 rounded-full shadow-xl">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-3.5 rounded-full transition-all cursor-pointer ${
                currentSlide === idx
                  ? 'bg-amber-400 w-10 shadow-md shadow-amber-400/70'
                  : 'bg-purple-900/60 w-3.5 hover:bg-purple-700'
              }`}
            />
          ))}
        </div>

        {/* Next / Proceed Button */}
        <button
          onClick={handleNext}
          className="px-12 py-3.5 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 font-heading font-black text-lg md:text-xl shadow-[0_0_30px_rgba(245,179,1,0.8)] hover:scale-105 active:scale-98 transition-all flex items-center gap-2 cursor-pointer border border-amber-300"
        >
          <span>{currentSlide === slides.length - 1 ? 'Go to Simulate Phase! →' : 'Next →'}</span>
        </button>
      </div>
    </div>
  );
}

