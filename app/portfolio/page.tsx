import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, ArrowRight } from "lucide-react"

export default function PortfolioPage() {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description:
        "A modern e-commerce platform with advanced features including real-time inventory, payment processing, and admin dashboard.",
      image: "/placeholder.svg?height=300&width=400",
      technologies: ["React", "Next.js", "Node.js", "MongoDB", "Stripe"],
      category: "Web Development",
      link: "#",
      github: "#",
      featured: true,
    },
    {
      id: 2,
      title: "Mobile Banking App",
      description:
        "Secure mobile banking application with biometric authentication, transaction history, and budget tracking.",
      image: "/placeholder.svg?height=300&width=400",
      technologies: ["React Native", "Firebase", "Node.js", "PostgreSQL"],
      category: "Mobile App",
      link: "#",
      github: "#",
      featured: true,
    },
    {
      id: 3,
      title: "3D Product Showcase",
      description: "Interactive 3D product visualization website with customizable materials and real-time rendering.",
      image: "/placeholder.svg?height=300&width=400",
      technologies: ["Three.js", "React", "WebGL", "GSAP"],
      category: "3D Website",
      link: "#",
      github: "#",
      featured: true,
    },
    {
      id: 4,
      title: "Healthcare Management System",
      description:
        "Comprehensive healthcare management platform for hospitals with patient records and appointment scheduling.",
      image: "/placeholder.svg?height=300&width=400",
      technologies: ["Vue.js", "Laravel", "MySQL", "Docker"],
      category: "Web Development",
      link: "#",
      github: "#",
      featured: false,
    },
    {
      id: 5,
      title: "Real Estate Mobile App",
      description:
        "Property listing and management app with virtual tours, mortgage calculator, and agent communication.",
      image: "/placeholder.svg?height=300&width=400",
      technologies: ["Flutter", "Firebase", "Google Maps API"],
      category: "Mobile App",
      link: "#",
      github: "#",
      featured: false,
    },
    {
      id: 6,
      title: "AI-Powered Analytics Dashboard",
      description: "Business intelligence dashboard with machine learning insights and predictive analytics.",
      image: "/placeholder.svg?height=300&width=400",
      technologies: ["React", "Python", "TensorFlow", "D3.js"],
      category: "Web Development",
      link: "#",
      github: "#",
      featured: false,
    },
  ]

  const featuredProjects = projects.filter((project) => project.featured)
  const otherProjects = projects.filter((project) => !project.featured)

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 to-purple-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Our 
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                {" "}
                Portfolio{" "}
              </span>
              </h1>
            <p className="text-xl md:text-2xl text-gray-200">
              Showcasing our best work and successful project deliveries
            </p>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
            <p className="text-lg text-gray-600">Our most impactful and innovative solutions</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <Card key={project.id} className="hover:shadow-xl transition-shadow overflow-hidden">
                <div className="relative">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    width={400}
                    height={300}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-blue-500 text-white">Featured</Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="mb-3">
                    <Badge variant="secondary">{project.category}</Badge>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{project.title}</h3>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Live
                    </Button>
                    <Button size="sm" variant="outline">
                      <Github className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Case Study: E-Commerce Platform</h2>
              <p className="text-lg text-gray-600">Deep dive into our most successful project</p>
            </div>
            <Card>
              <CardContent className="p-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <Image
                      src="/placeholder.svg?height=300&width=400"
                      alt="E-Commerce Platform"
                      width={400}
                      height={300}
                      className="w-full rounded-lg"
                    />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-4">The Challenge</h3>
                    <p className="text-gray-600 mb-6">
                      Our client needed a scalable e-commerce platform that could handle high traffic volumes during
                      peak seasons while providing a seamless user experience across all devices.
                    </p>
                    <h3 className="text-2xl font-bold mb-4">The Solution</h3>
                    <p className="text-gray-600 mb-6">
                      We built a modern, responsive platform using React and Next.js with a robust backend
                      infrastructure that can scale automatically based on demand.
                    </p>
                    <h3 className="text-2xl font-bold mb-4">Results</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">300%</div>
                        <div className="text-sm text-gray-600">Increase in Sales</div>
                      </div>
                      <div className="text-center p-4 bg-green-50 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">50%</div>
                        <div className="text-sm text-gray-600">Faster Load Times</div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Other Projects */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">More Projects</h2>
            <p className="text-lg text-gray-600">Additional work showcasing our diverse capabilities</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherProjects.map((project) => (
              <Card key={project.id} className="hover:shadow-lg transition-shadow overflow-hidden">
                <div className="relative">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    width={400}
                    height={200}
                    className="w-full h-40 object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="mb-3">
                    <Badge variant="secondary">{project.category}</Badge>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{project.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{project.technologies.length - 3}
                      </Badge>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help bring your vision to life with our proven expertise
          </p>
          <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
            Start Your Project <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  )
}
