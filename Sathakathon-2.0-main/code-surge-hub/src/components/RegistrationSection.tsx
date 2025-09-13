import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, MapPin, Users, Clock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const RegistrationSection = () => {
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    university: '',
    experience: '',
    teamPreference: '',
    interests: '',
    dietary: ''
  });

  // const handleSubmit = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   toast({
  //     title: "Registration Successful!",
  //     description: "Welcome to Sathakathon 2.0! Check your email for next steps.",
  //   });
  // };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast({
          title: "Registration Successful!",
          description: "Your details are saved. Welcome to Sathakathon 2.0!",
        });

        // Reset form after success
        setFormData({
          name: "",
          email: "",
          phone: "",
          university: "",
          experience: "",
          teamPreference: "",
          interests: "",
          dietary: "",
        });
      } else {
        const errorData = await response.json();
        toast({
          title: "Error",
          description: errorData.error || "Something went wrong.",
        });
      }
    } catch (error) {
      console.error(error);
      toast({
        title: "Network Error",
        description: "Could not connect to the server.",
      });
    }
  };


  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };




  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title">Register Now</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Secure your spot at the most exciting hackathon of the year. Registration is free!
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
          {/* Registration Form */}
          <Card className="tech-card border-primary/20">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-foreground">Join Sathakathon 2.0</CardTitle>
              <CardDescription className="text-lg">
                Fill out the form below to reserve your spot at this amazing event
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      placeholder="+91 9344533082"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="university">University/Company</Label>
                    <Input
                      id="university"
                      placeholder="Your university"
                      value={formData.university}
                      onChange={(e) => handleInputChange('university', e.target.value)}
                    />
                  </div>
                </div>

                {/* <div className="space-y-2">
                  <Label htmlFor="experience">Experience Level</Label>
                  <Select onValueChange={(value) => handleInputChange('experience', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your experience level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner (0-1 years)</SelectItem>
                      <SelectItem value="intermediate">Intermediate (2-4 years)</SelectItem>
                      <SelectItem value="advanced">Advanced (5+ years)</SelectItem>
                    </SelectContent>
                  </Select>
                </div> */}

                {/* <div className="space-y-2">
                  <Label htmlFor="team">Team Preference</Label>
                  <Select onValueChange={(value) => handleInputChange('teamPreference', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Do you want to join a team?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="solo">Work Solo</SelectItem>
                      <SelectItem value="existing">I have a team</SelectItem>
                      <SelectItem value="find">Help me find a team</SelectItem>
                    </SelectContent>
                  </Select>
                </div> */}

                <div className="space-y-2">
                  <Label htmlFor="interests">Description</Label>
                  <Textarea
                    id="interests"
                    // placeholder="What technologies or problem areas interest you? (AI/ML, Web3, IoT, etc.)"
                    value={formData.interests}
                    onChange={(e) => handleInputChange('interests', e.target.value)}
                    rows={3}
                  />
                </div>

                {/* <div className="space-y-2">
                  <Label htmlFor="dietary">Dietary Restrictions</Label>
                  <Input
                    id="dietary"
                    placeholder="Any dietary restrictions or allergies?"
                    value={formData.dietary}
                    onChange={(e) => handleInputChange('dietary', e.target.value)}
                  />
                </div> */}

                <Button type="submit" className="hero-button w-full">
                  <Users className="mr-2 h-5 w-5" />
                  Register for InnovateHack 2024
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Event Information */}
          <div className="space-y-6">
            <Card className="tech-card border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center text-xl font-bold text-foreground">
                  <Calendar className="mr-3 h-6 w-6 text-primary" />
                  Event Timeline
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-primary rounded-full"></div>
                  <div>
                    <div className="font-semibold">Registration Deadline</div>
                    <div className="text-muted-foreground">December 15, 2025</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-secondary rounded-full"></div>
                  <div>
                    <div className="font-semibold">Team Formation</div>
                    <div className="text-muted-foreground">January 22, 2026</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-accent rounded-full"></div>
                  <div>
                    <div className="font-semibold">Hackathon Weekend</div>
                    <div className="text-muted-foreground">Febuary 17-18, 2026</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="tech-card border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center text-xl font-bold text-foreground">
                  <MapPin className="mr-3 h-6 w-6 text-primary" />
                  Location Options
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="font-semibold">In-Person</div>
                  <div className="text-muted-foreground">Mohamed Sathak A.J collage of Engineering</div>
                  <div className="text-muted-foreground">34, Rajiv Gandhi Salai (OMR) Inside SIPCOT IT Park, Siruseri, Egattur, Chennai, Tamil Nadu 603103</div>
                </div>
                {/* <div>
                  <div className="font-semibold">Virtual</div>
                  <div className="text-muted-foreground">Join from anywhere in the world</div>
                  <div className="text-muted-foreground">Full access to workshops and mentoring</div>
                </div> */}
              </CardContent>
            </Card>

            <Card className="tech-card border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center text-xl font-bold text-foreground">
                  <Clock className="mr-3 h-6 w-6 text-primary" />
                  What's Included
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>24 hours of intense hacking</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Free meals and snacks</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Expert mentorship</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Technical workshops</span>
                </div>
                {/* <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>API access and tools</span>
                </div> */}
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Networking opportunities</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegistrationSection;