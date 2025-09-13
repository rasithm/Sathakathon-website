import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Calendar, Users, Trophy, Lightbulb } from 'lucide-react';
import heroImage from '@/assets/hero-bg.jpg';
import msasjce from '@/assets/msajce-Top.jpg';
import msajcelogo from '@/assets/sathak-logo.png';

const HeroSection = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 30,
    hours: 14,
    minutes: 25,
    seconds: 42
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-9">
      {/* <div className='h-15 w-full bg-white'>
        <img src={msajcelogo}  />
      </div> */}
      {/* Hero Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${msasjce})` }}
      />
      <div className="absolute inset-0 hero-section opacity-90" />
      
      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto">
        <div className='mt-10 bg-red'>

        </div>
        <div className="animate-slide-up">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-float">
            Sathakathon 2.0
            <span className="block bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
              
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto">
            The ultimate tech challenge where ideas come to life. Are you ready to hack the future?
          </p>

          {/* Countdown Timer */}
          <div className="flex justify-center gap-4 mb-12 flex-wrap">
            <div className="countdown-digit animate-glow">
              <div className="text-3xl font-bold text-primary">{timeLeft.days}</div>
              <div className="text-sm text-muted-foreground">DAYS</div>
            </div>
            <div className="countdown-digit animate-glow">
              <div className="text-3xl font-bold text-primary">{timeLeft.hours}</div>
              <div className="text-sm text-muted-foreground">HOURS</div>
            </div>
            <div className="countdown-digit animate-glow">
              <div className="text-3xl font-bold text-primary">{timeLeft.minutes}</div>
              <div className="text-sm text-muted-foreground">MINUTES</div>
            </div>
            <div className="countdown-digit animate-glow">
              <div className="text-3xl font-bold text-primary">{timeLeft.seconds}</div>
              <div className="text-sm text-muted-foreground">SECONDS</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button className="hero-button" size="lg">
              <Users className="mr-2 h-5 w-5" />
              Register Now
            </Button>
            <Button variant="outline" size="lg" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
              <Calendar className="mr-2 h-5 w-5" />
              View Schedule
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-2">
            <div className="tech-card bg-white/10 backdrop-blur-sm border-white/20">
              <Trophy className="h-8 w-8 text-yellow-400 mx-auto mb-3" />
              <div className="text-2xl font-bold text-black">₹50,000</div>
              <div className="text-gray-300">In Prizes</div>
            </div>
            <div className="tech-card bg-white/10 backdrop-blur-sm border-white/20">
              <Users className="h-8 w-8 text-blue-400 mx-auto mb-3" />
              <div className="text-2xl font-bold text-black">300+</div>
              <div className="text-gray-300">Participants</div>
            </div>
            <div className="tech-card bg-white/10 backdrop-blur-sm border-white/20">
              <Lightbulb className="h-8 w-8 text-purple-400 mx-auto mb-3" />
              <div className="text-2xl font-bold text-black">24</div>
              <div className="text-gray-300">Hours of Hacking</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;