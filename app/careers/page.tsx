import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Clock, DollarSign, Heart, Zap, Coffee, Gamepad2, GraduationCap, Shield } from "lucide-react"

export default function CareersPage() {
  const jobOpenings = [
    {
      id: 1,
      title: "Senior Full Stack Developer",
      department: "Engineering",
      location: "Remote / San Francisco",
      type: "Full-time",
      salary: "$120k - $160k",
      description:
        "We're looking for an experienced full-stack developer to join our core team and work on cutting-edge web applications.",
      requirements: ["5+ years React/Node.js experience", "TypeScript proficiency", "Cloud platform experience"],
      posted: "2 days ago",
    },
    {
      id: 2,
      title: "UI/UX Designer",
      department: "Design",
      location: "Remote / New York",
      type: "Full-time",
      salary: "$90k - $120k",
      description:
        "Join our design team to create beautiful, user-centered experiences for web and mobile applications.",
      requirements: ["3+ years UI/UX experience", "Figma expertise", "Portfolio of web/mobile designs"],
      posted: "1 week ago",
    },
    {
      id: 3,
      title: "DevOps Engineer",
      department: "Infrastructure",
      location: "Remote",
      type: "Full-time",
      salary: "$110k - $140k",
      description: "Help us build and maintain scalable infrastructure for our growing portfolio of applications.",
      requirements: ["AWS/Azure experience", "Docker/Kubernetes", "CI/CD pipeline expertise"],
      posted: "3 days ago",
    },
    {
      id: 4,
      title: "Mobile Developer (React Native)",
      department: "Engineering",
      location: "Remote / Austin",
      type: "Full-time",
      salary: "$100k - $130k",
      description: "Build amazing mobile experiences using React Native for our diverse client projects.",
      requirements: ["3+ years React Native", "iOS/Android deployment", "Redux/Context API"],
      posted: "5 days ago",
    },
    {
      id: 5,
      title: "3D Artist / Developer",
      department: "Creative",
      location: "Remote / Los Angeles",
      type: "Full-time",
      salary: "$80k - $110k",
      description: "Create stunning 3D visualizations and interactive experiences for web and mobile platforms.",
      requirements: ["Three.js/WebGL experience", "Blender/Maya proficiency", "Creative portfolio"],
      posted: "1 week ago",
    },
    {
      id: 6,
      title: "Junior Frontend Developer",
      department: "Engineering",
      location: "Remote",
      type: "Full-time",
      salary: "$60k - $80k",
      description: "Perfect opportunity for a junior developer to grow their skills in a supportive environment.",
      requirements: ["1+ years React experience", "HTML/CSS/JavaScript", "Eagerness to learn"],
      posted: "4 days ago",
    },
  ]

  const benefits = [
    {
      icon: Heart,
      title: "Health & Wellness",
      description: "Comprehensive health, dental, and vision insurance plus wellness stipend",
    },
    {
      icon: Zap,
      title: "Flexible Work",
      description: "Remote-first culture with flexible hours and unlimited PTO",
    },
    {
      icon: GraduationCap,
      title: "Learning & Growth",
      description: "$2000 annual learning budget for courses, conferences, and books",
    },
    {
      icon: Coffee,
      title: "Great Perks",
      description: "Free lunch, snacks, coffee, and team building activities",
    },
    {
      icon: Gamepad2,
      title: "Fun Environment",
      description: "Game room, team outings, and a culture that values work-life balance",
    },
    {
      icon: Shield,
      title: "Security & Stability",
      description: "401k matching, stock options, and long-term career growth",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 to-purple-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Join 
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                {" "}
                 Team{" "}
              </span>
             </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8">
              Build amazing software with passionate developers and designers who love what they do
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="outline" className="bg-white text-blue-600 hover:bg-white/10">
                View Open Positions
              </Button>
              <Button size="lg" variant="outline" className="border-white text-blue-600 hover:bg-white/10">
                Learn About Our Culture
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Company Culture */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Work With Us?</h2>
            <p className="text-lg text-gray-600">
              We believe that great software comes from great teams. Join a culture that values innovation,
              collaboration, and personal growth.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <benefit.icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Job Openings */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Current Openings</h2>
            <p className="text-lg text-gray-600">Find your next career opportunity with us</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {jobOpenings.map((job) => (
              <Card key={job.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl mb-2">{job.title}</CardTitle>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <Badge variant="secondary">{job.department}</Badge>
                        <Badge variant="outline">{job.type}</Badge>
                      </div>
                    </div>
                    <div className="text-sm text-gray-500">{job.posted}</div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{job.description}</p>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="h-4 w-4" />
                      {job.location}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <DollarSign className="h-4 w-4" />
                      {job.salary}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="h-4 w-4" />
                      {job.type}
                    </div>
                  </div>
                  <div className="mb-4">
                    <h4 className="font-semibold mb-2">Key Requirements:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {job.requirements.map((req, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-blue-500 mt-1">•</span>
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Button className="w-full">Apply Now</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Stats */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Growing Team</h2>
            <p className="text-lg text-gray-600">Join a diverse and talented group of professionals</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">12+</div>
              <div className="text-gray-600">Team Members</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">15</div>
              <div className="text-gray-600">Countries</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">1</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-600 mb-2">95%</div>
              <div className="text-gray-600">Employee Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Hiring Process</h2>
              <p className="text-lg text-gray-600">Simple, transparent, and designed to find the best fit</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="bg-blue-500 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  1
                </div>
                <h3 className="text-lg font-semibold mb-2">Application</h3>
                <p className="text-gray-600 text-sm">Submit your resume and portfolio</p>
              </div>
              <div className="text-center">
                <div className="bg-green-500 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  2
                </div>
                <h3 className="text-lg font-semibold mb-2">Phone Screen</h3>
                <p className="text-gray-600 text-sm">Brief conversation with our HR team</p>
              </div>
              <div className="text-center">
                <div className="bg-purple-500 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  3
                </div>
                <h3 className="text-lg font-semibold mb-2">Technical Interview</h3>
                <p className="text-gray-600 text-sm">Discuss your experience and skills</p>
              </div>
              <div className="text-center">
                <div className="bg-orange-500 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  4
                </div>
                <h3 className="text-lg font-semibold mb-2">Final Interview</h3>
                <p className="text-gray-600 text-sm">Meet the team and discuss culture fit</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
