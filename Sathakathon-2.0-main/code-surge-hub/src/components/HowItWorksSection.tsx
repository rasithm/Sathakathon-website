import { UserPlus, Users, Code, Send, Award } from 'lucide-react';

const HowItWorksSection = () => {
  const steps = [
    {
      icon: UserPlus,
      title: "Register",
      description: "Sign up and get access to exclusive resources and our community Discord server.",
      step: 1
    },
    {
      icon: Users,
      title: "Form Teams",
      description: "Join a team of 4-6 people. Use our team-building platform to find the perfect match.",
      step: 2
    },
    {
      icon: Code,
      title: "Start Hacking",
      description: "Begin building your project with access to mentors. 24 hours of pure creation!",
      step: 3
    },
    {
      icon: Send,
      title: "Submit Projects",
      description: "Finalize and submit your project through our platform before the deadline. Don't forget your demo video!",
      step: 4
    },
    {
      icon: Award,
      title: "Judging & Awards",
      description: "Present to our expert judges and celebrate as we announce winners across multiple categories.",
      step: 5
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title">How It Works</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Your journey from idea to innovation in 5 simple steps
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="flex items-center mb-12 last:mb-0">
              {/* Step Number */}
              <div className="hidden md:flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full text-white font-bold text-xl mr-8 flex-shrink-0 animate-glow">
                {step.step}
              </div>

              {/* Mobile Step Icon */}
              <div className="md:hidden flex items-center justify-center w-12 h-12 bg-primary rounded-full text-white mr-4 flex-shrink-0">
                <step.icon className="h-6 w-6" />
              </div>

              {/* Content */}
              <div className="tech-card flex-1 ml-0 md:ml-4">
                <div className="flex items-start space-x-4">
                  {/* Desktop Icon */}
                  <div className="hidden md:block">
                    <step.icon className="h-8 w-8 text-primary mt-1" />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-3 text-foreground">{step.title}</h3>
                    <p className="text-muted-foreground text-lg">{step.description}</p>
                  </div>
                </div>
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute left-8 mt-16 w-0.5 h-12 bg-gradient-to-b from-primary to-secondary opacity-30"></div>
              )}
            </div>
          ))}
        </div>

        {/* Timeline Visual Enhancement */}
        <div className="hidden md:block relative max-w-5xl mx-auto">
          <div className="absolute left-8 top-0 w-0.5 h-full bg-gradient-to-b from-primary via-secondary to-accent opacity-20 -z-10"></div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="tech-card max-w-2xl mx-auto bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
            <h3 className="text-2xl font-bold mb-4 text-foreground">Ready to Start Your Journey?</h3>
            <p className="text-muted-foreground mb-6">
              Join hundreds of innovators and turn your ideas into reality .
            </p>
            <button className="hero-button">
              Register Now - It's Free!
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;