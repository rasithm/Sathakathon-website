import { useState } from "react";
import { Lightbulb, Cog, Target, Presentation } from "lucide-react";

const JudgingCriteriaSection = () => {
  const [showAll, setShowAll] = useState(false);

  const criteria = [
    {
      icon: Lightbulb,
      title: "Food Waste",
      weight: "30%",
      description:
        "How unique and groundbreaking is the solution? Does it present a novel approach to solving the problem?",
      details: [
        "Originality of the idea",
        "Creative use of technology",
        "Unique problem-solving approach",
        "Potential for disruption",
      ],
    },
    {
      icon: Cog,
      title: "Hostel Management",
      weight: "25%",
      description:
        "How well does the project integrate technology and demonstrate strong technical implementation?",
      details: [
        "Code quality and architecture",
        "Technical complexity",
        "Use of APIs and integrations",
        "Scalability and performance",
      ],
    },
    {
      icon: Target,
      title: "Transport",
      weight: "25%",
      description:
        "Does the project solve a real-world issue or offer long-term benefits to users or society?",
      details: [
        "Problem relevance",
        "Target audience reach",
        "Measurable benefits",
        "Sustainability of solution",
      ],
    },
    {
      icon: Presentation,
      title: "Placement & Training",
      weight: "20%",
      description:
        "How well is the project presented and demonstrated to judges and audience?",
      details: [
        "Demo quality",
        "Clarity of explanation",
        "User experience design",
        "Pitch effectiveness",
      ],
    },
    {
      icon: Presentation,
      title: "Innovation & Creativity",
      weight: "20%",
      description:
        "Does the team bring new ideas or approaches that push boundaries?",
      details: [
        "Innovative mindset",
        "Creative presentation",
        "New market opportunities",
        "Long-term potential",
      ],
    },
    {
      icon: Presentation,
      title: "Impact & Sustainability",
      weight: "20%",
      description:
        "Will the project create a meaningful and lasting impact on society?",
      details: [
        "Positive societal effect",
        "Environmental sustainability",
        "Community engagement",
        "Long-term benefits",
      ],
    },
  ];

  const visibleCriteria = showAll ? criteria : criteria.slice(0, 4);

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">How We Judge</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our expert panel of industry leaders will evaluate projects based on
            key criteria
          </p>
        </div>

        {/* Criteria Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-10">
          {visibleCriteria.map((criterion, index) => (
            <div
              key={index}
              className="tech-card group hover:scale-105 transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <criterion.icon className="h-8 w-8 text-white" />
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-2xl font-bold text-foreground">
                      {criterion.title}
                    </h3>
                    <span className="text-lg font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                      {criterion.weight}
                    </span>
                  </div>

                  <p className="text-muted-foreground mb-4 text-lg">
                    {criterion.description}
                  </p>

                  <ul className="space-y-2">
                    {criterion.details.map((detail, detailIndex) => (
                      <li
                        key={detailIndex}
                        className="flex items-center text-muted-foreground"
                      >
                        <div className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* See More Button */}
        {criteria.length > 4 && (
          <div className="flex justify-center mb-16">
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-6 py-2 bg-primary text-white font-semibold rounded-lg shadow-md hover:bg-primary/90 transition"
            >
              {showAll ? "See Less" : "See More"}
            </button>
          </div>
        )}

        {/* Judging Process (unchanged) */}
        <div className="tech-card bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-4 text-foreground">
              Judging Process
            </h3>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Our comprehensive judging process ensures fair evaluation and
              celebrates the most deserving projects
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-3">
                1
              </div>
              <h4 className="font-semibold mb-2 text-foreground">
                Initial Review
              </h4>
              <p className="text-muted-foreground">
                Technical review of all submitted projects
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-3">
                2
              </div>
              <h4 className="font-semibold mb-2 text-foreground">Live Demos</h4>
              <p className="text-muted-foreground">
                5-minute presentations to our judging panel
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-3">
                3
              </div>
              <h4 className="font-semibold mb-2 text-foreground">
                Final Deliberation
              </h4>
              <p className="text-muted-foreground">
                Judges discuss and select winners in each category
              </p>
            </div>
          </div>
        </div>

        {/* Meet the Judges */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold mb-8 text-foreground">
            Meet Our Expert Judges
          </h3>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              "Sarah Chen",
              "Marcus Johnson",
              "Dr. Emily Rodriguez",
              "Alex Kim",
            ].map((judge, index) => (
              <div
                key={index}
                className="tech-card text-center hover:scale-105 transition-transform"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white font-bold text-2xl">
                    {judge
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <div className="font-semibold text-foreground">{judge}</div>
                <div className="text-sm text-muted-foreground">
                  Tech Industry Leader
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default JudgingCriteriaSection;
