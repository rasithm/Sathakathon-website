import { Lightbulb, Users, BookOpen, Trophy } from 'lucide-react';

const AboutSection = () => {
  const features = [
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Push the boundaries of technology and create groundbreaking solutions"
    },
    // {
    //   icon: Users,
    //   title: "Collaboration",
    //   description: "Work with talented developers, designers, and entrepreneurs"
    // },
    // {
    //   icon: BookOpen,
    //   title: "Learning",
    //   description: "Gain hands-on experience with cutting-edge tools and technologies"
    // },
    {
      icon: Trophy,
      title: "Prizes",
      description: "Compete for amazing prizes and recognition in the tech community"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title">What is Sathakathon 2.0 ?</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Sathakathon is the premier hackathon experience where the brightest minds come together 
            to solve real-world problems and build the future of technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Text Content */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-foreground">
              24 Hours of Pure Innovation
            </h3>
            <p className="text-lg text-muted-foreground">
              Join hundreds of passionate developers, designers, and entrepreneurs in an intensive 
              weekend of creativity and coding. Sathakaton 2.0 provides the perfect environment to learn, create, and connect.
            </p>
            <p className="text-lg text-muted-foreground">
              Our hackathon focuses on emerging technologies including AI/ML, Web3, IoT, and 
              sustainable tech solutions. With expert mentors, 
              you'll have everything you need to bring your ideas to life.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="tech-card text-center group hover:scale-105 transition-transform duration-300">
                <feature.icon className="h-12 w-12 text-primary mx-auto mb-4 group-hover:text-secondary transition-colors" />
                <h4 className="font-semibold text-lg mb-2 text-foreground">{feature.title}</h4>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="tech-card">
            <div className="text-4xl font-bold text-primary mb-2">2</div>
            <div className="text-muted-foreground">Years Running</div>
          </div>
          <div className="tech-card">
            <div className="text-4xl font-bold text-primary mb-2">1500+</div>
            <div className="text-muted-foreground">Alumni</div>
          </div>
          <div className="tech-card">
            <div className="text-4xl font-bold text-primary mb-2">100+</div>
            <div className="text-muted-foreground">Projects Built</div>
          </div>
          <div className="tech-card">
            <div className="text-4xl font-bold text-primary mb-2">50+</div>
            <div className="text-muted-foreground">Mentors</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;