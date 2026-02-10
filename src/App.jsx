import React, { useState, useRef } from 'react';
import { Heart, MapPin, Calendar, Sparkles, Mail, Coffee } from 'lucide-react';

// Import local GIFs - put your GIF files in src/assets/
import yesGif from './assets/yes-gif.gif';
import noGif from './assets/no-gif.gif';

export default function ValentinesInvitation() {
  const [hasStarted, setHasStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [declineReason, setDeclineReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showYesGif, setShowYesGif] = useState(false);
  const [showNoGif, setShowNoGif] = useState(false);
  const contentRef = useRef(null);

  const scrollToBottom = () => {
    if (contentRef.current) {
      contentRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleNextStep = () => {
    if (step < 7) {
      setStep(step + 1);
      setTimeout(scrollToBottom, 100);
    }
  };

  const handleResponse = (answer) => {
    if (answer === 'yes') {
      setShowYesGif(true);
      setTimeout(() => {
        setShowYesGif(false);
        setStep(7);
      }, 3000);
    } else {
      setShowNoGif(true);
      setTimeout(() => {
        setShowNoGif(false);
        setStep(8);
      }, 3000);
    }
    setTimeout(scrollToBottom, 100);
  };

  const handleDateSelection = async (dateChoice) => {
    setIsSubmitting(true);
    
    const dateDetails = {
      option1: {
        dinner: 'Le Feu Steakhouse Makati',
        coffee: 'Yardstick'
      },
      option2: {
        hotel: 'Bon Appetite Hotel 8 - Tagaytay',
        coffee: 'Coffee Date (no specific place)',
        note: 'Maaga ang date (morning/afternoon)'
      }
    };

    const selectedDetails = dateDetails[dateChoice];
    
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: '76786867-f420-44b4-8755-f98be7b2e720',
          subject: '💕 Valentine\'s Date Response - She Said YES!',
          from_name: 'Valentine\'s Invitation App',
          message: `Great news! She said YES!\n\nSelected Date Option: ${dateChoice === 'option1' ? 'Option 1' : 'Option 2'}\n\n${dateChoice === 'option1' 
            ? `Dinner: ${selectedDetails.dinner}\nCoffee: ${selectedDetails.coffee}` 
            : `Hotel: ${selectedDetails.hotel}\nCoffee: ${selectedDetails.coffee}\nNote: ${selectedDetails.note}`}\n\nDate: February 12, 2026`
        })
      });
      
      const result = await response.json();
      if (result.success) {
        console.log('✅ Email sent successfully!');
      } else {
        console.error('❌ Email failed:', result);
      }
    } catch (error) {
      console.error('❌ Error sending email:', error);
    }
    
    setIsSubmitting(false);
    setStep(9);
    setTimeout(scrollToBottom, 100);
  };

  const handleDecline = async () => {
    if (!declineReason.trim()) return;
    setIsSubmitting(true);
    
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: '76786867-f420-44b4-8755-f98be7b2e720',
          subject: '💔 Valentine\'s Date Response - She Said No',
          from_name: 'Valentine\'s Invitation App',
          message: `She said no.\n\nReason: ${declineReason}`
        })
      });
      
      const result = await response.json();
      if (result.success) {
        console.log('✅ Email sent successfully!');
      } else {
        console.error('❌ Email failed:', result);
      }
    } catch (error) {
      console.error('❌ Error sending email:', error);
    }
    
    setIsSubmitting(false);
    scrollToBottom();
  };

  return (
    <div className="min-h-screen w-full relative overflow-x-hidden bg-gradient-to-br from-white via-red-50 to-pink-50">
      {/* Animated background hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 text-6xl md:text-7xl opacity-10 animate-float text-red-400">❤️</div>
        <div className="absolute top-32 right-20 text-4xl md:text-5xl opacity-15 animate-float-delayed text-pink-400">💕</div>
        <div className="absolute bottom-20 left-32 text-5xl md:text-6xl opacity-10 animate-float-slow text-red-300">❤️</div>
        <div className="absolute bottom-40 right-10 text-6xl md:text-7xl opacity-8 animate-float text-pink-300">💕</div>
        <div className="absolute top-1/2 left-1/4 text-3xl md:text-4xl opacity-12 animate-float-delayed text-red-400">❤️</div>
        <div className="absolute top-1/3 right-1/3 text-4xl md:text-5xl opacity-8 animate-float-slow text-pink-400">💕</div>
      </div>

      {/* Yes GIF Overlay */}
      {showYesGif && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
          <div className="bg-white rounded-3xl p-6 md:p-8 shadow-2xl max-w-md w-full mx-4 border-4 border-red-300">
            <div className="w-full aspect-square bg-pink-50 rounded-2xl overflow-hidden flex items-center justify-center">
              <img 
                src={yesGif}
                alt="Happy celebration"
                className="w-full h-full object-contain"
              />
            </div>
            <p className="text-2xl md:text-3xl text-center mt-4 font-bold text-red-600">Yay! 💕</p>
          </div>
        </div>
      )}

      {/* No GIF Overlay */}
      {showNoGif && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
          <div className="bg-white rounded-3xl p-6 md:p-8 shadow-2xl max-w-md w-full mx-4 border-4 border-gray-300">
            <div className="w-full aspect-square bg-gray-50 rounded-2xl overflow-hidden flex items-center justify-center">
              <img 
                src={noGif}
                alt="Sad reaction"
                className="w-full h-full object-contain"
              />
            </div>
            <p className="text-2xl md:text-3xl text-center mt-4 font-bold text-gray-600">Aww... 💔</p>
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="relative z-10 min-h-screen w-full flex flex-col items-center justify-center p-4 md:p-8">
        <div className="max-w-2xl w-full">
          
          {/* Initial Start Screen */}
          {!hasStarted && (
            <div 
              onClick={() => {
                setHasStarted(true);
                handleNextStep();
              }}
              className="cursor-pointer animate-fade-in touch-manipulation w-full"
            >
              <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-12 md:p-16 border-4 border-red-400 text-center hover:scale-105 active:scale-95 transition-all duration-300">
                <div className="mb-6 sm:mb-8">
                  <div className="text-6xl sm:text-7xl md:text-8xl mb-4">💌</div>
                  <h1 className="text-3xl sm:text-4xl md:text-6xl font-serif text-red-600 mb-4">
                    You've Got Mail
                  </h1>
                  <p className="text-xl sm:text-2xl md:text-3xl text-gray-700 mb-6">
                    A special invitation awaits...
                  </p>
                </div>
                
                <div className="animate-bounce">
                  <p className="text-lg sm:text-xl md:text-2xl text-red-600 font-bold">
                    👆 Click to continue 👆
                  </p>
                </div>
                
                <div className="mt-6 sm:mt-8 flex justify-center gap-3 sm:gap-4">
                  <span className="text-3xl sm:text-4xl">❤️</span>
                  <span className="text-3xl sm:text-4xl">💕</span>
                  <span className="text-3xl sm:text-4xl">❤️</span>
                </div>
              </div>
            </div>
          )}
          
          {/* Step 0: Hello (Centered alone - FULL SCREEN) */}
          {hasStarted && step === 0 && (
            <div 
              onClick={handleNextStep}
              className="cursor-pointer touch-manipulation animate-fade-in w-full min-h-[60vh] flex items-center justify-center"
            >
              <div className="text-center w-full">
                <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-serif text-red-600 animate-pulse-slow">
                  Hello ✨
                </h1>
              </div>
            </div>
          )}

          {/* Messages Container - Click to advance (Steps 1-6) */}
          {hasStarted && step >= 1 && step <= 6 && (
            <div 
              onClick={handleNextStep}
              className="cursor-pointer touch-manipulation w-full"
            >
              {/* Step 0: Hello */}
              {step >= 1 && (
                <div className={`text-center mb-6 sm:mb-8 transition-all duration-1000 ${step >= 0 ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
                  <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif text-red-600 mb-4 animate-pulse-slow">
                    Hello ✨
                  </h1>
                </div>
              )}

              {/* Step 1: I am */}
              {step >= 2 && (
                <div className={`bg-white rounded-3xl shadow-2xl p-6 sm:p-8 md:p-10 mb-4 sm:mb-6 border-4 border-red-400 transition-all duration-1000 ${step >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                  <div className="flex items-center justify-center gap-2 sm:gap-3 mb-4">
                    <Heart className="text-red-500 animate-heartbeat" size={24} />
                    <h2 className="text-2xl sm:text-3xl font-serif text-gray-800">I am</h2>
                    <Heart className="text-red-500 animate-heartbeat" size={24} />
                  </div>
                  <p className="text-3xl sm:text-4xl md:text-5xl font-bold text-red-600 text-center mb-2">
                    Giomarco A. Herrera
                  </p>
                  <p className="text-xl sm:text-2xl text-gray-600 text-center italic">
                    (your poging boyfriend)
                  </p>
                </div>
              )}

              {/* Step 2: Valentine's is coming */}
              {step >= 3 && (
                <div className={`bg-gradient-to-r from-red-50 to-pink-50 rounded-3xl shadow-xl p-6 sm:p-8 mb-4 sm:mb-6 border-2 border-red-300 transition-all duration-1000 ${step >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                  <p className="text-lg sm:text-xl md:text-2xl text-gray-700 text-center leading-relaxed">
                    As you know, <span className="text-red-600 font-bold">February 14</span> Valentine's Day is coming soon enough.
                  </p>
                </div>
              )}

              {/* Step 3: The ask */}
              {step >= 4 && (
                <div className={`bg-gradient-to-br from-red-100 to-pink-100 rounded-3xl shadow-2xl p-6 sm:p-8 md:p-10 mb-4 sm:mb-6 border-4 border-red-500 transition-all duration-1000 ${step >= 3 ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
                  <p className="text-lg sm:text-xl md:text-2xl text-gray-800 text-center leading-relaxed mb-4">
                    I, your poging boyfriend, want to take you out on a Valentine's date.
                  </p>
                  <div className="flex items-center justify-center gap-2">
                    <Sparkles className="text-red-600" size={24} />
                    <Sparkles className="text-red-600" size={28} />
                    <Sparkles className="text-red-600" size={24} />
                  </div>
                </div>
              )}

              {/* Step 4: The date */}
              {step >= 5 && (
                <div className={`bg-white rounded-3xl shadow-2xl p-6 sm:p-8 md:p-10 mb-4 sm:mb-6 border-4 border-red-600 transition-all duration-1000 ${step >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                  <p className="text-lg sm:text-xl md:text-2xl text-gray-700 text-center leading-relaxed mb-4">
                    The date that works for us is
                  </p>
                  <p className="text-3xl sm:text-4xl md:text-5xl font-bold text-red-600 text-center">
                    February 12, 2026
                  </p>
                </div>
              )}

              {/* Step 5: The formal ask */}
              {step >= 6 && (
                <div ref={contentRef} className={`bg-gradient-to-r from-red-100 via-pink-100 to-white rounded-3xl shadow-2xl p-6 sm:p-10 md:p-12 mb-6 sm:mb-8 border-4 border-red-400 transition-all duration-1000 ${step >= 5 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-gray-800 text-center mb-6 sm:mb-8 leading-relaxed">
                    I want to formally ask you to be my date this Valentine's. 💕
                  </h2>
                  
                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center max-w-xl mx-auto">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleResponse('yes');
                      }}
                      className="w-full sm:flex-1 px-8 sm:px-10 py-5 sm:py-6 bg-red-500 hover:bg-red-600 active:bg-red-700 text-white text-2xl sm:text-3xl font-bold rounded-2xl shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 border-4 border-red-700 touch-manipulation"
                    >
                      Yes! 💕
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleResponse('no');
                      }}
                      className="w-full sm:flex-1 px-8 sm:px-10 py-5 sm:py-6 bg-gray-400 hover:bg-gray-500 active:bg-gray-600 text-white text-2xl sm:text-3xl font-bold rounded-2xl shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 border-4 border-gray-600 touch-manipulation"
                    >
                      No 💔
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 7: Yes response - Show date options */}
          {step === 7 && (
            <div ref={contentRef} className="animate-fade-in w-full">
              <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 md:p-10 mb-4 sm:mb-6 border-4 border-red-400">
                <div className="text-center mb-6 sm:mb-8">
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-red-600 mb-3 sm:mb-4">
                    That's very nice! 🎉
                  </h2>
                  <p className="text-2xl sm:text-3xl text-gray-700">
                    I'm glad you've picked yes! 💚
                  </p>
                </div>

                <div className="bg-red-50 rounded-2xl p-6 sm:p-8 mb-6 border-2 border-red-300">
                  <p className="text-xl sm:text-2xl font-bold text-gray-800 text-center mb-6">
                    Choose our date itinerary! 🌟
                  </p>
                  
                  {/* Option 1 */}
                  <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg mb-6 border-3 border-pink-300">
                    <div className="text-center mb-4">
                      <span className="text-2xl sm:text-3xl font-bold text-pink-600">Option 1</span>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <Sparkles className="text-red-500 flex-shrink-0 mt-1" size={24} />
                        <div className="flex-1">
                          <span className="text-base sm:text-lg font-bold text-gray-800">Dinner: </span>
                          <span className="text-lg sm:text-xl text-red-600">Le Feu Steakhouse Makati</span>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Coffee className="text-red-600 flex-shrink-0 mt-1" size={24} />
                        <div className="flex-1">
                          <span className="text-base sm:text-lg font-bold text-gray-800">Coffee: </span>
                          <span className="text-lg sm:text-xl text-red-600">Yardstick</span>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDateSelection('option1')}
                      disabled={isSubmitting}
                      className="w-full mt-6 px-6 py-4 bg-pink-500 hover:bg-pink-600 active:bg-pink-700 disabled:bg-pink-300 text-white text-lg sm:text-xl font-bold rounded-xl shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 touch-manipulation"
                    >
                      Choose Option 1 🍽️
                    </button>
                  </div>

                  {/* Option 2 */}
                  <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border-3 border-red-300">
                    <div className="text-center mb-4">
                      <span className="text-2xl sm:text-3xl font-bold text-red-600">Option 2</span>
                      <p className="text-sm sm:text-base text-orange-600 font-semibold mt-2">
                        Disclaimer: Umaga date natin here
                      </p>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <MapPin className="text-red-500 flex-shrink-0 mt-1" size={24} />
                        <div className="flex-1">
                          <span className="text-base sm:text-lg font-bold text-gray-800">Hotel: </span>
                          <span className="text-lg sm:text-xl text-red-600">Bon Appetite Hotel 8 - Tagaytay</span>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Coffee className="text-red-600 flex-shrink-0 mt-1" size={24} />
                        <div className="flex-1">
                          <span className="text-base sm:text-lg font-bold text-gray-800">Coffee: </span>
                          <span className="text-lg sm:text-xl text-red-600">Coffee Date (no specific place)</span>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDateSelection('option2')}
                      disabled={isSubmitting}
                      className="w-full mt-6 px-6 py-4 bg-red-500 hover:bg-red-600 active:bg-red-700 disabled:bg-red-300 text-white text-lg sm:text-xl font-bold rounded-xl shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 touch-manipulation"
                    >
                      Choose Option 2 🏨
                    </button>
                  </div>

                  {isSubmitting && (
                    <p className="text-center mt-6 text-gray-600 text-lg sm:text-xl animate-pulse">
                      Sending your response... 💌
                    </p>
                  )}
                </div>

                <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg space-y-5 border-2 border-red-200">
                  <div className="flex items-center gap-4">
                    <Calendar className="text-red-500 flex-shrink-0" size={28} />
                    <div className="flex-1">
                      <span className="text-lg sm:text-xl font-bold text-gray-800">When: </span>
                      <span className="text-xl sm:text-2xl text-red-600">February 12, 2026</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <Heart className="text-pink-500 flex-shrink-0 animate-heartbeat" size={28} />
                    <div className="flex-1">
                      <span className="text-lg sm:text-xl font-bold text-gray-800">Why: </span>
                      <span className="text-xl sm:text-2xl text-pink-600 font-bold">Kasi mahal kita 💕</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <Sparkles className="text-red-500 flex-shrink-0" size={28} />
                    <div className="flex-1">
                      <span className="text-lg sm:text-xl font-bold text-gray-800">How: </span>
                      <span className="text-xl sm:text-2xl text-red-600">I'll pick you up.</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <Sparkles className="text-pink-500 flex-shrink-0" size={28} />
                    <div className="flex-1">
                      <span className="text-lg sm:text-xl font-bold text-gray-800">What to dress: </span>
                      <span className="text-xl sm:text-2xl text-red-600">Let's talk about it!</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 8: No response - Ask why */}
          {step === 8 && (
            <div ref={contentRef} className="animate-fade-in w-full">
              <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 md:p-10 border-4 border-gray-400">
                <div className="text-center mb-6 sm:mb-8">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-700 mb-3 sm:mb-4">
                    I understand... 💔
                  </h2>
                  <p className="text-xl sm:text-2xl text-gray-600">
                    Would you mind sharing why?
                  </p>
                </div>

                <textarea
                  value={declineReason}
                  onChange={(e) => setDeclineReason(e.target.value)}
                  placeholder="Your reason here..."
                  className="w-full h-32 sm:h-40 p-4 sm:p-6 text-lg sm:text-xl rounded-2xl border-2 border-gray-300 focus:border-red-500 focus:outline-none resize-none mb-6 box-border"
                />

                <div className="flex flex-col gap-4">
                  <button
                    onClick={handleDecline}
                    disabled={isSubmitting || !declineReason.trim()}
                    className="w-full px-6 sm:px-8 py-4 sm:py-5 bg-gray-500 hover:bg-gray-600 active:bg-gray-700 disabled:bg-gray-300 text-white text-xl sm:text-2xl font-bold rounded-xl shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 touch-manipulation flex items-center justify-center gap-3"
                  >
                    <Mail size={24} />
                    <span>{isSubmitting ? 'Sending...' : 'Send Response'}</span>
                  </button>

                  <div className="text-center text-lg sm:text-xl text-gray-600 my-2">or</div>

                  <button
                    onClick={() => handleResponse('yes')}
                    className="w-full px-6 sm:px-8 py-4 sm:py-5 bg-red-500 hover:bg-red-600 active:bg-red-700 text-white text-xl sm:text-2xl font-bold rounded-xl shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 border-4 border-red-700 touch-manipulation"
                  >
                    Changed my mind - Say YES! 💚
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Step 9: Final gratitude message */}
          {step === 9 && (
            <div ref={contentRef} className="animate-fade-in w-full">
              <div className="bg-gradient-to-br from-white to-red-50 rounded-3xl shadow-2xl p-8 sm:p-12 border-4 border-red-500 text-center">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-red-600 mb-4 sm:mb-6">
                  Thank You So Much! ❤️
                </h2>
                <p className="text-2xl sm:text-3xl text-gray-700 mb-4 sm:mb-6 leading-relaxed">
                  I'm incredibly grateful that you said yes.
                </p>
                <p className="text-xl sm:text-2xl text-gray-600 mb-6 sm:mb-8">
                  I've received your response and I'm so excited for our date! 💕
                </p>
                <p className="text-lg sm:text-xl text-gray-600 italic">
                  Can't wait to spend this special day with you! 🌹
                </p>
                <div className="mt-6 sm:mt-8 text-5xl sm:text-6xl">
                  ❤️ 💕 ❤️
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Click to continue label */}
      {hasStarted && step >= 1 && step <= 6 && (
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-red-100 px-4 py-2 rounded-full shadow-lg animate-bounce text-sm sm:text-base text-gray-800 font-bold z-20 border-2 border-red-300">
          Tap to continue 👆
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Quicksand:wght@400;500;600;700&display=swap');
        
        * {
          font-family: 'Quicksand', sans-serif;
          -webkit-tap-highlight-color: transparent;
        }
        
        h1, h2 {
          font-family: 'Playfair Display', serif;
        }

        .touch-manipulation {
          touch-action: manipulation;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }

        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(-5deg); }
        }

        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(3deg); }
        }

        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          25% { transform: scale(1.1); }
          50% { transform: scale(1); }
          75% { transform: scale(1.15); }
        }

        @keyframes pulse-slow {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.02); }
        }

        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 7s ease-in-out infinite;
          animation-delay: 1s;
        }

        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
          animation-delay: 2s;
        }

        .animate-heartbeat {
          animation: heartbeat 1.5s ease-in-out infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }

        .animate-bounce {
          animation: bounce 2s infinite;
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        /* Mobile optimizations */
        @media (max-width: 640px) {
          .animate-float,
          .animate-float-delayed,
          .animate-float-slow {
            animation-duration: 8s;
          }
        }
      `}</style>
    </div>
  );
}