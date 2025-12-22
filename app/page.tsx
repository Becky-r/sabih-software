import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  Code,
  Smartphone,
  Palette,
  Cloud,
  CuboidIcon as Cube,
  Globe,
  Star,
  Users,
  Award,
  Zap,
} from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white py-20 lg:py-32">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-2 mb-6">
                <Zap className="h-4 w-4 text-yellow-400" />
                <span className="text-sm font-medium">Innovative Software Solutions</span>
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Building the
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                {" "}
                Future{" "}
              </span>
              of Software
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto">
              We create cutting-edge web applications, mobile apps, and digital experiences that transform businesses
              and delight users.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white px-8 py-3 text-lg"
              >
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-black hover:bg-white/10 px-8 py-3 text-lg"
              >
                View Our Work 
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose Sabih software Design company?</h2>
            <p className="text-lg text-gray-600 mb-12">
              With over 1 years of experience and 7+ successful projects, we're your trusted partner in digital
              transformation.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Expert Team</h3>
                <p className="text-gray-600">8+ skilled developers and designers</p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Proven Results</h3>
                <p className="text-gray-600">7+ successful projects delivered</p>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
                <p className="text-gray-600">Agile development with quick turnaround</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Summary */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From concept to deployment, we offer comprehensive software development services
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Code className="h-12 w-12 text-blue-600 mb-4" />
                <h3 className="text-xl font-semibold mb-3">Web Development</h3>
                <p className="text-gray-600 mb-4">
                  Custom web applications built with modern frameworks like React, Next.js, and Node.js
                </p>
                <Link
                  href="/services"
                  className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center"
                >
                  Learn More <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Smartphone className="h-12 w-12 text-green-600 mb-4" />
                <h3 className="text-xl font-semibold mb-3">Mobile Apps</h3>
                <p className="text-gray-600 mb-4">Native and cross-platform mobile applications for iOS and Android</p>
                <Link
                  href="/services"
                  className="text-green-600 hover:text-green-700 font-medium inline-flex items-center"
                >
                  Learn More <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Palette className="h-12 w-12 text-purple-600 mb-4" />
                <h3 className="text-xl font-semibold mb-3">UI/UX Design</h3>
                <p className="text-gray-600 mb-4">
                  Beautiful, intuitive designs that enhance user experience and drive engagement
                </p>
                <Link
                  href="/services"
                  className="text-purple-600 hover:text-purple-700 font-medium inline-flex items-center"
                >
                  Learn More <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Cloud className="h-12 w-12 text-orange-600 mb-4" />
                <h3 className="text-xl font-semibold mb-3">DevOps & Cloud</h3>
                <p className="text-gray-600 mb-4">Scalable cloud infrastructure and automated deployment pipelines</p>
                <Link
                  href="/services"
                  className="text-orange-600 hover:text-orange-700 font-medium inline-flex items-center"
                >
                  Learn More <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Cube className="h-12 w-12 text-red-600 mb-4" />
                <h3 className="text-xl font-semibold mb-3">3D Animation</h3>
                <p className="text-gray-600 mb-4">
                  Stunning 3D animations and interactive experiences for web and mobile
                </p>
                <Link href="/services" className="text-red-600 hover:text-red-700 font-medium inline-flex items-center">
                  Learn More <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Globe className="h-12 w-12 text-teal-600 mb-4" />
                <h3 className="text-xl font-semibold mb-3">3D Websites</h3>
                <p className="text-gray-600 mb-4">Immersive 3D web experiences using Three.js and WebGL technologies</p>
                <Link
                  href="/services"
                  className="text-teal-600 hover:text-teal-700 font-medium inline-flex items-center"
                >
                  Learn More <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Technologies We Use</h2>
            <p className="text-lg text-gray-600">Cutting-edge tools and frameworks for modern development</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[
              "React",
              "Next.js",
              "Node.js",
              "TypeScript",
              "Python",
              "AWS",
              "Docker",
              "MongoDB",
              "PostgreSQL",
              "GraphQL",
              "Three.js",
              "Flutter",
            ].map((tech) => (
              <div
                key={tech}
                className="bg-white rounded-lg p-4 text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <Badge variant="secondary" className="w-full">
                  {tech}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-lg text-gray-600">Don't just take our word for it</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">
                  "TechForge delivered an exceptional web application that exceeded our expectations. Their attention to
                  detail and technical expertise is outstanding."
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold mr-3">
                    EA
                  </div>
                  <div>
                    <p className="font-semibold">Efrem Arega </p>
                    <p className="text-sm text-gray-500">founder, Sharon charite</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">
                  "The mobile app they developed for us has been a game-changer. User engagement increased by 300% after
                  launch."
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-semibold mr-3">
                    ZJ
                  </div>
                  <div>
                    <p className="font-semibold">Zebib Johnson</p>
                    <p className="text-sm text-gray-500">Founder, StartupXYZ</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">
                  "Professional, reliable, and innovative. TechForge is our go-to partner for all software development
                  needs."
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white font-semibold mr-3">
                    SB
                  </div>
                  <div>
                    <p className="font-semibold">Sami</p>
                    <p className="text-sm text-gray-500">CTO, diamend schoole</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-cyan-600  to-indigo-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help bring your ideas to life with cutting-edge technology
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="outline"className="bg-white border-white  text-blue-600 hover:bg-white/10 px-8 py-3 text-lg ">
              Request a Quote
            </Button>
            <Button size="lg" variant="outline" className="border-white  text-blue-600 hover:bg-white/10 px-8 py-3 text-lg">
              Schedule a Call
            </Button>
           
          </div>

        </div>
      </section>
    </div>
  )
}
