import React, { useState, useEffect } from 'react';
import { Sparkles, Volume2 } from 'lucide-react';
import { audioManager } from '../../utils/audio';

export function StoryScreen({ onNext }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: "Maya's Sticker Stall",
      paragraph: "Maya and her brother Alex are setting up a sticker stall for the school fair. Maya brings a mystery box filled with stickers. Since we don't know how many stickers are inside, we call this unknown quantity 'x'!",
      quote: "How can we describe a secret quantity without knowing its exact number?",
      mascot: "In math, a letter like 'x' is just a placeholder for any secret number!",
      audioId: "story_slide1_text",
      quoteAudioId: "story_slide1_quote",
      imgSrc: "/images/story/slide1.png"
    },
    {
      id: 2,
      title: "Adding Loose Stickers ➕",
      paragraph: "Alex puts 3 extra shiny stickers on top of Maya's mystery box. Now, the total number of stickers is the unknown quantity 'x' plus 3. We write this expression as x + 3!",
      quote: "When we add to an unknown number, we write x plus 3!",
      mascot: "Notice how we don't need the exact total yet! The expression x + 3 tells the story.",
      audioId: "story_slide2_text",
      quoteAudioId: "story_slide2_quote",
      imgSrc: "/images/story/slide2.png"
    },
    {
      id: 3,
      title: "Multiple Mystery Boxes 📦📦",
      paragraph: "Later, their friend Leo brings 2 identical mystery boxes of stickers! Each box holds 'x' stickers. Together, 2 mystery boxes give us x + x, which we write simply as 2x!",
      quote: "Instead of writing x + x, mathematicians multiply and write 2x!",
      mascot: "When a number sits right next to a variable like 2x, it means 2 times x!",
      audioId: "story_slide3_text",
      quoteAudioId: "story_slide3_quote",
      imgSrc: "/images/story/slide3.png"
    },
    {
      id: 4,
      title: "Subtracting from the Stall ➖",
      paragraph: "Leo sells 1 sticker from his 3 mystery boxes. He started with 3x stickers and sold 1. So the remaining total is 3x - 1!",
      quote: "Subtracting from a group of unknowns gives us 3x minus 1!",
      mascot: "Awesome! Now you can subtract quantities from variable groups!",
      audioId: "story_slide4_text",
      quoteAudioId: "story_slide4_quote",
      imgSrc: "/images/story/slide4.png"
    },
    {
      id: 5,
      title: "Grouping with Brackets 🎒",
      paragraph: "Emma arrives with 2 bags. Each bag has 1 mystery box of 'x' stickers and 1 loose bonus sticker inside. So each bag has (x + 1) stickers. For 2 bags, we write 2 times (x + 1) or 2(x + 1)!",
      quote: "Brackets help us group terms together before multiplying!",
      mascot: "Brackets show that the multiplier applies to everything inside the group!",
      audioId: "story_slide5_text",
      quoteAudioId: "story_slide5_quote",
      imgSrc: "/images/story/slide5.png"
    },
    {
      id: 6,
      title: "The Grand Unboxing 🔓",
      paragraph: "Now comes the grand reveal! Maya opens her mystery box and counts 8 stickers inside. That means x equals 8! Let's substitute x = 8 into Alex's expression 2x + 3. 2 times 8 plus 3 equals 19 stickers!",
      quote: "Substituting a known number for a variable lets us evaluate the exact value!",
      mascot: "Replacing a letter with its numeric value is called substitution!",
      audioId: "story_slide6_text",
      quoteAudioId: "story_slide6_quote",
      imgSrc: "/images/story/slide6.png"
    },
    {
      id: 7,
      title: "Combining Like Terms 🧹",
      paragraph: "At the end of the day, Alex has 3x stickers and Maya has 2x stickers. When we combine like terms, 3x plus 2x simplifies to 5x stickers in total!",
      quote: "We can add or subtract like terms because they share the exact same variable!",
      mascot: "Just like combining 3 apples and 2 apples into 5 apples, 3x plus 2x equals 5x!",
      audioId: "story_slide7_text",
      quoteAudioId: "story_slide7_quote",
      imgSrc: "/images/story/slide7.png"
    },
    {
      id: 8,
      title: "Master of Expressions! 🎓",
      paragraph: "Congratulations! You have mastered the basics of algebraic expressions. You know how to use letters as unknowns, form expressions, evaluate values, and combine like terms!",
      quote: "You are now an official Algebra Quest Explorer!",
      mascot: "Head to the Simulation Station to test your hands-on tile skills!",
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
      {/* Floating Ghost Background Numbers/Variables */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden font-heading font-black text-purple-400/10 z-0">
        <span className="absolute top-12 left-16 text-6xl">54</span>
        <span className="absolute top-20 left-24 text-7xl">100</span>
        <span className="absolute top-8 left-1/4 text-5xl">91</span>
        <span className="absolute top-16 left-[28%] text-3xl">11</span>
        <span className="absolute top-10 left-[32%] text-4xl">66</span>
        <span className="absolute top-8 left-1/2 text-5xl">90</span>
        <span className="absolute top-12 right-[28%] text-4xl">30</span>
        <span className="absolute top-8 right-[24%] text-3xl">69</span>
        <span className="absolute top-16 right-1/4 text-7xl">500</span>
        <span className="absolute top-12 right-12 text-6xl">90</span>
        <span className="absolute top-28 right-24 text-6xl">347</span>
        <span className="absolute bottom-36 left-12 text-7xl">200</span>
        <span className="absolute bottom-28 right-16 text-8xl">999</span>
        <span className="absolute bottom-44 right-32 text-5xl">123</span>
        <span className="absolute top-1/3 left-10 text-6xl">x</span>
        <span className="absolute bottom-1/3 left-16 text-5xl">n</span>
        <span className="absolute top-1/2 right-12 text-6xl">a</span>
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
            <div className="w-10 h-10 rounded-full bg-amber-400 border border-amber-300 flex items-center justify-center text-xl shrink-0">
              🦊
            </div>
            <p className="font-heading font-black text-sm sm:text-base md:text-lg text-slate-900 leading-snug">
              {slide.mascot}
            </p>
          </div>
        </div>
      </div>

      {/* Pagination & Controls Footer (Touching / Docked to Bottom of Slide Card) */}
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
