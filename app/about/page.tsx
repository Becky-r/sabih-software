import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award, Target, Eye, Users, Calendar, Trophy } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 to-purple-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">About 
                <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                {" "}
                Sabih{" "}
              </span>
              software</h1>
            <p className="text-xl md:text-2xl text-gray-200">
              Pioneering software development since 2024, transforming ideas into digital reality
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="border-l-4 border-l-blue-500">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <Target className="h-8 w-8 text-blue-500 mr-3" />
                  <h2 className="text-2xl font-bold">Our Mission</h2>
                </div>
                <p className="text-gray-600 text-lg leading-relaxed">
                  To empower businesses with innovative software solutions that drive growth, efficiency, and digital
                  transformation. We believe in creating technology that not only meets today's needs but anticipates
                  tomorrow's challenges.
                </p>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-l-purple-500">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <Eye className="h-8 w-8 text-purple-500 mr-3" />
                  <h2 className="text-2xl font-bold">Our Vision</h2>
                </div>
                <p className="text-gray-600 text-lg leading-relaxed">
                  To be the leading software development partner that businesses trust for their most critical projects.
                  We envision a future where technology seamlessly integrates with human creativity to solve complex
                  problems.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Story</h2>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-blue-500 text-white rounded-full p-2 mt-1">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">2024 - The Beginning</h3>
                  <p className="text-gray-600">
                    Founded by three passionate developers with a shared vision of creating exceptional software.
                    Started with our first client project - a custom e-commerce platform.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-green-500 text-white rounded-full p-2 mt-1">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">2024 - Growing Team</h3>
                  <p className="text-gray-600">
                    Expanded to a team of 8 developers and designers. Launched our mobile app development division and
                    completed 8+ successful projects.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-purple-500 text-white rounded-full p-2 mt-1">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">2024 - Recognition</h3>
                  <p className="text-gray-600">
                    Received "Best Software Development Company" award. Pioneered 3D web experiences and expanded into
                    AI/ML solutions.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-orange-500 text-white rounded-full p-2 mt-1">
                  <Trophy className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">2025 - Today</h3>
                  <p className="text-gray-600">
                    Now a team of 10+ professionals, having delivered 8+ projects across 25 countries. Leading
                    innovation in 3D web development and immersive digital experiences.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our Leadership Team</h2>
            <p className="text-lg text-gray-600">The visionaries behind TechForge Solutions</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                  BY
                </div>
                <h3 className="text-xl font-semibold mb-2">Bereket Yimer</h3>
                <p className="text-blue-600 font-medium mb-3">CEO & Co-Founder</p>
                <p className="text-gray-600 text-sm">
                  Visionary leader with 2+ years in software development. Expert in strategic planning and business
                  growth.
                </p>
                <div className="flex flex-wrap gap-2 mt-4 justify-center">
                  <Badge variant="secondary">Leadership</Badge>
                  <Badge variant="secondary">Strategy</Badge>
                  <Badge variant="secondary">Full-Stack</Badge>
                  <Badge variant="secondary"> 3D Design</Badge>
                </div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-teal-500 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                  SJ
                </div>
                <h3 className="text-xl font-semibold mb-2">Robsen Tadese</h3>
                <p className="text-green-600 font-medium mb-3">Manager</p>
                <p className="text-gray-600 text-sm">
                  Creative director specializing in UI/UX design, 3D visualization, and user experience optimization. 
                  
                </p>
                <div className="flex flex-wrap gap-2 mt-4 justify-center">
                  <Badge variant="secondary"> UI/UX</Badge>
                  <Badge variant="secondary"> 3D Design</Badge>
                </div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                  NB
                </div>
                <h3 className="text-xl font-semibold mb-2">Nati Beshani</h3>
                <p className="text-purple-600 font-medium mb-3">Head of Team</p>
                <p className="text-gray-600 text-sm">
                Technical architect with expertise in full-stack development, cloud infrastructure, and emerging
                technologies.
                </p>
                <div className="flex flex-wrap gap-2 mt-4 justify-center">
                  <Badge variant="secondary">Full-Stack</Badge>
                  <Badge variant="secondary">Cloud</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Awards & Achievements */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Awards & Achievements</h2>
            <p className="text-lg text-gray-600">Recognition for our commitment to excellence</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center">
              <CardContent className="p-6">
                <Award className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Best Software Company 2025</h3>
                <p className="text-sm text-gray-600">Tech Innovation Awards</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <Trophy className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Excellence in Web Development</h3>
                <p className="text-sm text-gray-600">Digital Excellence Awards 2025</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <Users className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Top Employer 2025</h3>
                <p className="text-sm text-gray-600">Great Place to Work</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <Target className="h-12 w-12 text-purple-500 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Innovation Leader</h3>
                <p className="text-sm text-gray-600">Tech Pioneers 2025</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
