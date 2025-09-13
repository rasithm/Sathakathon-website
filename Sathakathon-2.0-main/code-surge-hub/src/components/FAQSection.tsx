import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQSection = () => {
  const faqs = [
    {
      question: "Can I participate remotely?",
      answer: "Absolutely! We support both in-person and virtual participation. Virtual participants get full access to workshops, mentoring sessions, and can present their projects to judges via video call. All resources and support are available online."
    },
    {
      question: "What technology stack should I use?",
      answer: "You're free to use any programming language, framework, or platform you prefer! Popular choices include JavaScript (React, Node.js), Python (Django, Flask), Java (Spring), C# (.NET), Swift (iOS), Kotlin (Android), and emerging technologies like Web3, AI/ML frameworks, or IoT platforms."
    },
    {
      question: "Do I need to have a team before registering?",
      answer: "No! You can register individually and we'll help you find teammates through our Discord server and team formation events. Teams can have 1-4 members. If you already have a team, that's great too! Solo participation is also welcome."
    },
    {
      question: "What if I'm a beginner programmer?",
      answer: "Beginners are absolutely welcome! We have workshops specifically designed for different skill levels, mentors available to help, and many successful projects come from first-time hackathon participants. Focus on learning and having fun!"
    },
    {
      question: "Are there any participation fees?",
      answer: "No, InnovateHack 2024 is completely free to participate! We provide free meals, snacks, swag, workshops, mentoring, and all the resources you need. Our generous sponsors make this possible."
    },
    {
      question: "What should I bring to the event?",
      answer: "Bring your laptop, chargers, any additional hardware you might need, and comfortable clothes for a long weekend of coding. We'll provide everything else including meals, drinks, snacks, and even some basic hardware components for IoT projects."
    },
    {
      question: "How does intellectual property work?",
      answer: "You own all the code and ideas you create during the hackathon! However, we encourage open-source projects and sharing your work with the community. Check our terms and conditions for full details."
    },
    {
      question: "Can I start working on my project before the hackathon?",
      answer: "No, all code must be written during the 48-hour hackathon period. However, you can brainstorm ideas, research technologies, and prepare designs or mockups beforehand. Learning new technologies through our pre-hackathon workshops is encouraged!"
    },
    {
      question: "What are the judging criteria?",
      answer: "Projects are judged on Innovation (30%), Technical Excellence (25%), Impact (25%), and Presentation (20%). Our panel of industry experts will evaluate live demos and consider factors like creativity, technical implementation, real-world applicability, and how well you present your solution."
    },
    {
      question: "Will there be food provided?",
      answer: "Yes! We provide all meals, snacks, and beverages throughout the weekend. We accommodate dietary restrictions and allergies - just let us know during registration. Expect breakfast, lunch, dinner, and plenty of coffee and energy drinks!"
    },
    {
      question: "How do I submit my project?",
      answer: "You'll submit your project through our online platform before the Sunday deadline. Submissions should include your source code, a demo video (2-3 minutes), a brief description, and any live deployment links. Detailed submission guidelines will be provided to registered participants."
    },
    {
      question: "What happens after the hackathon?",
      answer: "Winners will be announced at the closing ceremony. All participants receive certificates and swag. Many projects continue development after the hackathon, and we provide resources for turning your hack into a startup, including connections to investors and incubators."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Got questions? We've got answers! Find everything you need to know about InnovateHack 2024.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="tech-card bg-background border-primary/20">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-border/50">
                  <AccordionTrigger className="text-left text-lg font-semibold text-foreground hover:text-primary hover:no-underline py-6">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Still have questions? */}
          <div className="text-center mt-12">
            <div className="tech-card bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold mb-4 text-foreground">Still Have Questions?</h3>
              <p className="text-muted-foreground mb-6">
                Can't find what you're looking for? Our team is here to help!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="hero-button">
                  Contact Support
                </button>
                <button className="bg-secondary text-secondary-foreground px-6 py-3 rounded-lg font-semibold hover:scale-105 transition-all duration-300">
                  Join Discord Q&A
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;