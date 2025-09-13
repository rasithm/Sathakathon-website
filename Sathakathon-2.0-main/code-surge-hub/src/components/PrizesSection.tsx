import { Trophy, Star, Zap, Heart, Globe, Smartphone } from 'lucide-react';

const PrizesSection = () => {
  const prizes = [
    {
      icon: Trophy,
      title: "Grand Prize",
      amount: "₹15,000",
      description: "Overall best project across all categories",
      color: "text-yellow-500",
      bgColor: "from-yellow-500/20 to-orange-500/20",
      borderColor: "border-yellow-500/30"
    },
    {
      icon: Trophy,
      title: "Runner Up",
      amount: "₹8,000",
      description: "Most innovative application of artificial intelligence",
      color: "text-blue-500",
      bgColor: "from-blue-500/20 to-cyan-500/20",
      borderColor: "border-blue-500/30"
    },
    {
      icon: Trophy,
      title: "2nd Runner Up",
      amount: "₹6,000",
      description: "Outstanding creativity and unique approach",
      color: "text-purple-500",
      bgColor: "from-purple-500/20 to-pink-500/20",
      borderColor: "border-purple-500/30"
    },
    // {
    //   icon: Heart,
    //   title: "Social Impact Award",
    //   amount: "₹5,000",
    //   description: "Project with the greatest potential for positive social impact",
    //   color: "text-red-500",
    //   bgColor: "from-red-500/20 to-pink-500/20",
    //   borderColor: "border-red-500/30"
    // },
    // {
    //   icon: Globe,
    //   title: "Sustainability Champion",
    //   amount: "₹5,000",
    //   description: "Best solution addressing environmental challenges",
    //   color: "text-green-500",
    //   bgColor: "from-green-500/20 to-emerald-500/20",
    //   borderColor: "border-green-500/30"
    // },
    // {
    //   icon: Smartphone,
    //   title: "Best Mobile App",
    //   amount: "₹4,000",
    //   description: "Outstanding mobile application (iOS/Android)",
    //   color: "text-indigo-500",
    //   bgColor: "from-indigo-500/20 to-blue-500/20",
    //   borderColor: "border-indigo-500/30"
    // }
  ];

  const sponsors = [
    { name: "TechCorp", role: "Platinum Sponsor" },
    { name: "InnovateLabs", role: "Gold Sponsor" },
    { name: "StartupHub", role: "Silver Sponsor" },
    { name: "CloudTech", role: "Bronze Sponsor" },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title">The Prizes</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Compete for over ₹50,000 in prizes, internship opportunities, and exclusive access to cutting-edge tools
          </p>
        </div>

        {/* Prize Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {prizes.map((prize, index) => (
            <div 
              key={index} 
              className={`tech-card bg-gradient-to-br ${prize.bgColor} border ${prize.borderColor} hover:scale-105 transition-all duration-300 group`}
            >
              <div className="text-center">
                <prize.icon className={`h-12 w-12 ${prize.color} mx-auto mb-4 group-hover:scale-110 transition-transform`} />
                <h3 className="text-xl font-bold mb-2 text-foreground">{prize.title}</h3>
                <div className={`text-3xl font-bold ${prize.color} mb-3`}>{prize.amount}</div>
                <p className="text-muted-foreground">{prize.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Prizes */}
        <div className="tech-card bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20 mb-16">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-6 text-foreground">Plus Amazing Additional Prizes!</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="text-lg font-semibold text-primary mb-2">Internship Opportunities</div>
                <p className="text-muted-foreground">Exclusive internship offers from our sponsor companies</p>
              </div>
              <div>
                <div className="text-lg font-semibold text-primary mb-2">API Credits & Tools</div>
                <p className="text-muted-foreground">₹10,000+ worth of free API credits and development tools</p>
              </div>
              <div>
                <div className="text-lg font-semibold text-primary mb-2">Mentorship Programs</div>
                <p className="text-muted-foreground">One-on-one mentorship with industry leaders</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sponsors */}
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-8 text-foreground">Made Possible By Our Amazing Sponsors</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {sponsors.map((sponsor, index) => (
              <div key={index} className="tech-card text-center hover:scale-105 transition-transform">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full mx-auto mb-3 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">{sponsor.name[0]}</span>
                </div>
                <div className="font-semibold text-foreground">{sponsor.name}</div>
                <div className="text-sm text-muted-foreground">{sponsor.role}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrizesSection;