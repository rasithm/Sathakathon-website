import { BookOpen, Users, Code, MessageSquare } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const MentorshipSection = () => {
  const workshops = [
    {
      title: "AI/ML Fundamentals",
      time: "Friday 2:00 PM",
      mentor: "Dr. Sarah Chen",
      description: "Introduction to machine learning concepts and practical implementation with Python and TensorFlow.",
      tags: ["AI", "Python", "TensorFlow"]
    },
    {
      title: "Full-Stack Web Development",
      time: "Friday 4:00 PM",
      mentor: "Marcus Johnson",
      description: "Building modern web applications with React, Node.js, and cloud deployment strategies.",
      tags: ["React", "Node.js", "Cloud"]
    },
    {
      title: "Blockchain & Web3",
      time: "Saturday 10:00 AM",
      mentor: "Alex Kim",
      description: "Smart contracts, DeFi protocols, and building decentralized applications on Ethereum.",
      tags: ["Blockchain", "Solidity", "DeFi"]
    },
    {
      title: "Mobile App Development",
      time: "Saturday 2:00 PM",
      mentor: "Emily Rodriguez",
      description: "Cross-platform mobile development with React Native and deployment to app stores.",
      tags: ["React Native", "Mobile", "iOS", "Android"]
    },
    {
      title: "DevOps & Deployment",
      time: "Saturday 4:00 PM",
      mentor: "David Wilson",
      description: "Container orchestration, CI/CD pipelines, and scalable cloud infrastructure.",
      tags: ["Docker", "Kubernetes", "AWS"]
    },
    {
      title: "UI/UX Design for Developers",
      time: "Sunday 10:00 AM",
      mentor: "Lisa Chang",
      description: "Design thinking, user research, and creating beautiful, intuitive user interfaces.",
      tags: ["Design", "Figma", "UX Research"]
    }
  ];

  const mentors = [
    {
      name: "Dr. Sarah Chen",
      role: "AI Research Director",
      company: "TechCorp",
      expertise: ["Machine Learning", "Computer Vision", "Natural Language Processing"],
      bio: "15+ years in AI research with publications in top-tier conferences"
    },
    {
      name: "Marcus Johnson",
      role: "Senior Full-Stack Engineer",
      company: "StartupHub",
      expertise: ["React", "Node.js", "Microservices", "Cloud Architecture"],
      bio: "Built scalable systems serving millions of users"
    },
    {
      name: "Alex Kim",
      role: "Blockchain Developer",
      company: "CryptoLabs",
      expertise: ["Ethereum", "Smart Contracts", "DeFi", "Web3"],
      bio: "Core contributor to major DeFi protocols"
    },
    {
      name: "Emily Rodriguez",
      role: "Mobile Engineering Lead",
      company: "AppInnovate",
      expertise: ["React Native", "Flutter", "iOS", "Android"],
      bio: "Led development of award-winning mobile applications"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title">Mentorship</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get expert guidance and learn cutting-edge technologies from industry leaders
          </p>
        </div>

        {/* Pre-Hackathon Resources */}
        <div className="mb-16">
          {/* <h3 className="text-3xl font-bold text-center mb-8 text-foreground">Pre-Hackathon Resources</h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Card className="tech-card border-primary/20 text-center hover:scale-105 transition-transform">
              <CardContent className="pt-6">
                <BookOpen className="h-12 w-12 text-primary mx-auto mb-4" />
                <h4 className="font-bold text-lg mb-2">Learning Resources</h4>
                <p className="text-muted-foreground">Curated tutorials and documentation</p>
              </CardContent>
            </Card>

            <Card className="tech-card border-primary/20 text-center hover:scale-105 transition-transform">
              <CardContent className="pt-6">
                <MessageSquare className="h-12 w-12 text-secondary mx-auto mb-4" />
                <h4 className="font-bold text-lg mb-2">Discord Community</h4>
                <p className="text-muted-foreground">Connect with participants and mentors</p>
              </CardContent>
            </Card>

            <Card className="tech-card border-primary/20 text-center hover:scale-105 transition-transform">
              <CardContent className="pt-6">
                <Users className="h-12 w-12 text-accent mx-auto mb-4" />
                <h4 className="font-bold text-lg mb-2">Office Hours</h4>
                <p className="text-muted-foreground">One-on-one sessions with mentors</p>
              </CardContent>
            </Card>

            <Card className="tech-card border-primary/20 text-center hover:scale-105 transition-transform">
              <CardContent className="pt-6">
                <Code className="h-12 w-12 text-primary mx-auto mb-4" />
                <h4 className="font-bold text-lg mb-2">Code Templates</h4>
                <p className="text-muted-foreground">Starter projects and boilerplates</p>
              </CardContent>
            </Card>
          </div> */}

          {/* Platform Links */}
          <div className="text-center space-y-4">
            <div className="tech-card bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20 max-w-2xl mx-auto">
              <h4 className="text-xl font-bold mb-4 text-foreground">Join Our Community</h4>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="hero-button">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Join Discord Server
                </Button>
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                  <Users className="mr-2 h-4 w-4" />
                  Book Office Hours
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Workshop Schedule */}
        {/* <div className="mb-16">
          <h3 className="text-3xl font-bold text-center mb-8 text-foreground">Workshop Schedule</h3>
          
          <div className="grid lg:grid-cols-2 gap-6">
            {workshops.map((workshop, index) => (
              <Card key={index} className="tech-card border-primary/20 hover:scale-105 transition-transform">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl text-foreground">{workshop.title}</CardTitle>
                      <CardDescription className="text-lg font-semibold text-primary">
                        {workshop.time} • {workshop.mentor}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{workshop.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {workshop.tags.map((tag, tagIndex) => (
                      <span 
                        key={tagIndex} 
                        className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div> */}

        {/* Meet the Mentors */}
        <div>
          <h3 className="text-3xl font-bold text-center mb-8 text-foreground">Meet Your Mentors</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {mentors.map((mentor, index) => (
              <Card key={index} className="tech-card border-primary/20 hover:scale-105 transition-transform">
                <CardContent className="pt-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-xl">
                        {mentor.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-foreground">{mentor.name}</h4>
                      <p className="text-primary font-semibold">{mentor.role}</p>
                      <p className="text-muted-foreground mb-3">{mentor.company}</p>
                      <p className="text-muted-foreground text-sm mb-3">{mentor.bio}</p>
                      
                      <div className="flex flex-wrap gap-2">
                        {mentor.expertise.map((skill, skillIndex) => (
                          <span 
                            key={skillIndex} 
                            className="bg-secondary/10 text-secondary px-2 py-1 rounded text-xs font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MentorshipSection;