import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, User, ArrowRight, Clock } from "lucide-react"

export default function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      title: "The Future of Web Development: Trends to Watch in 2024",
      excerpt:
        "Explore the latest trends shaping the web development landscape, from AI integration to advanced frameworks.",
      image: "/placeholder.svg?height=200&width=400",
      author: "Sarah Johnson",
      date: "Dec 15, 2023",
      readTime: "5 min read",
      category: "Web Development",
      featured: true,
    },
    {
      id: 2,
      title: "Building Scalable Mobile Apps with React Native",
      excerpt: "Learn best practices for creating performant and maintainable React Native applications.",
      image: "/placeholder.svg?height=200&width=400",
      author: "Mike Davis",
      date: "Dec 12, 2023",
      readTime: "8 min read",
      category: "Mobile Development",
      featured: true,
    },
    {
      id: 3,
      title: "3D Web Experiences: The Next Frontier",
      excerpt: "Discover how Three.js and WebGL are revolutionizing user experiences on the web.",
      image: "/placeholder.svg?height=200&width=400",
      author: "Alex Smith",
      date: "Dec 10, 2023",
      readTime: "6 min read",
      category: "3D Development",
      featured: true,
    },
    {
      id: 4,
      title: "DevOps Best Practices for Modern Applications",
      excerpt: "Essential DevOps strategies for deploying and maintaining scalable applications.",
      image: "/placeholder.svg?height=200&width=400",
      author: "Jennifer Lee",
      date: "Dec 8, 2023",
      readTime: "7 min read",
      category: "DevOps",
      featured: false,
    },
    {
      id: 5,
      title: "UI/UX Design Principles That Drive Conversions",
      excerpt: "How thoughtful design decisions can significantly impact user engagement and business metrics.",
      image: "/placeholder.svg?height=200&width=400",
      author: "David Wilson",
      date: "Dec 5, 2023",
      readTime: "4 min read",
      category: "Design",
      featured: false,
    },
    {
      id: 6,
      title: "Securing Your Applications: A Developer's Guide",
      excerpt: "Essential security practices every developer should implement in their applications.",
      image: "/placeholder.svg?height=200&width=400",
      author: "Lisa Chen",
      date: "Dec 3, 2023",
      readTime: "9 min read",
      category: "Security",
      featured: false,
    },
  ]

  const featuredPosts = blogPosts.filter((post) => post.featured)
  const regularPosts = blogPosts.filter((post) => !post.featured)

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 to-purple-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6"><span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                {" "}
                Sabih{" "}
              </span>Insights & News</h1>
            <p className="text-xl md:text-2xl text-gray-200">
              Stay updated with the latest trends, tutorials, and insights from our development team
            </p>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Articles</h2>
            <p className="text-lg text-gray-600">Our most popular and impactful content</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredPosts.map((post) => (
              <Card key={post.id} className="hover:shadow-xl transition-shadow overflow-hidden">
                <div className="relative">
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    width={400}
                    height={200}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-blue-500 text-white">Featured</Badge>
                  </div>
                </div>
                <CardHeader>
                  <div className="mb-3">
                    <Badge variant="secondary">{post.category}</Badge>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 line-clamp-2">{post.title}</h3>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        {post.author}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {post.date}
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {post.readTime}
                    </div>
                  </div>
                  <Button className="w-full">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Posts */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Recent Articles</h2>
            <p className="text-lg text-gray-600">Latest insights from our team</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post) => (
              <Card key={post.id} className="hover:shadow-lg transition-shadow overflow-hidden">
                <div className="relative">
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    width={400}
                    height={150}
                    className="w-full h-40 object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="mb-3">
                    <Badge variant="secondary">{post.category}</Badge>
                  </div>
                  <h3 className="text-lg font-semibold mb-3 line-clamp-2">{post.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      {post.author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {post.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    Read Article
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Stay Updated</h2>
            <p className="text-lg text-gray-600 mb-8">
              Subscribe to our newsletter and never miss our latest articles and insights
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Button className="px-8 py-3">Subscribe</Button>
            </div>
            <p className="text-sm text-gray-500 mt-4">No spam, unsubscribe at any time</p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Browse by Category</h2>
            <p className="text-lg text-gray-600">Find articles that interest you most</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {["Web Development", "Mobile Development", "3D Development", "DevOps", "Design", "Security"].map(
              (category) => (
                <Link key={category} href={`/blog/category/${category.toLowerCase().replace(" ", "-")}`}>
                  <Card className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="p-4 text-center">
                      <h3 className="font-semibold text-sm">{category}</h3>
                    </CardContent>
                  </Card>
                </Link>
              ),
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
