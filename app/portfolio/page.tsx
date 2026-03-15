import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    ExternalLink,
    Github,
    ArrowRight,
    Zap,
    Sparkles,
    TrendingUp,
    Rocket,
} from "lucide-react";

export default function PortfolioPage() {
    const projects = [
        {
            id: 1,
            title: "E-Commerce Platform",
            description:
                "A modern e-commerce platform with advanced features including real-time inventory, payment processing, and admin dashboard.",
            image: "/placeholder.svg?height=400&width=600",
            technologies: ["React", "Next.js", "Node.js", "MongoDB", "Stripe"],
            category: "Web Development",
            color: "text-blue-400",
            bg: "bg-blue-500/10",
            border: "border-blue-500/20",
            shadow: "shadow-[0_0_20px_rgba(59,130,246,0.15)]",
            featured: true,
        },
        {
            id: 2,
            title: "Mobile Banking App",
            description:
                "Secure mobile banking application with biometric authentication, transaction history, and detailed budget tracking.",
            image: "/placeholder.svg?height=400&width=600",
            technologies: ["React Native", "Firebase", "Node.js", "PostgreSQL"],
            category: "Mobile App",
            color: "text-emerald-400",
            bg: "bg-emerald-500/10",
            border: "border-emerald-500/20",
            shadow: "shadow-[0_0_20px_rgba(16,185,129,0.15)]",
            featured: true,
        },
        {
            id: 3,
            title: "3D Product Showcase",
            description:
                "Interactive 3D product visualization website with customizable materials and high-fidelity real-time rendering.",
            image: "/placeholder.svg?height=400&width=600",
            technologies: ["Three.js", "React", "WebGL", "GSAP"],
            category: "3D Website",
            color: "text-purple-400",
            bg: "bg-purple-500/10",
            border: "border-purple-500/20",
            shadow: "shadow-[0_0_20px_rgba(168,85,247,0.15)]",
            featured: true,
        },
        {
            id: 4,
            title: "Healthcare System",
            description:
                "Comprehensive healthcare management platform for hospitals with patient records and automated appointment scheduling.",
            image: "/placeholder.svg?height=300&width=400",
            technologies: ["Vue.js", "Laravel", "MySQL", "Docker"],
            category: "Web Development",
            featured: false,
        },
        {
            id: 5,
            title: "Real Estate App",
            description:
                "Property listing and management app with immersive virtual tours, mortgage calculators, and direct agent communication.",
            image: "/placeholder.svg?height=300&width=400",
            technologies: ["Flutter", "Firebase", "Google Maps API"],
            category: "Mobile App",
            featured: false,
        },
        {
            id: 6,
            title: "AI Analytics Dashboard",
            description:
                "Enterprise business intelligence dashboard infused with machine learning insights and predictive analytics models.",
            image: "/placeholder.svg?height=300&width=400",
            technologies: ["React", "Python", "TensorFlow", "D3.js"],
            category: "Web Development",
            featured: false,
        },
    ];

    const featuredProjects = projects.filter((project) => project.featured);
    const otherProjects = projects.filter((project) => !project.featured);

    return (
        <div className="min-h-screen bg-background selection:bg-primary/30 pb-20">
            {/* Hero Section */}
            <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden border-b border-white/5">
                {/* Animated Blobs */}
                <div className="absolute top-1/4 -left-20 w-72 h-72 bg-blue-500/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob" />
                <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000" />

                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-4xl mx-auto text-center mt-20">
                        <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-4 py-1.5 mb-8 animate-float">
                            <Sparkles className="h-4 w-4 text-primary" />
                            <span className="text-xs font-medium tracking-wider uppercase text-blue-200/80">
                                Featured Work
                            </span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-white">
                            Our
                            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent block mt-2">
                                Portfolio
                            </span>
                        </h1>
                        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                            A curated showcase of our finest engineering
                            achievements and successful digital transformations.
                        </p>
                    </div>
                </div>
            </section>

            {/* Featured Projects */}
            <section className="py-24 relative">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight text-white">
                            Flagship Deliveries
                        </h2>
                        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                            Our most impactful and innovative solutions built
                            for scale.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {featuredProjects.map((project) => (
                            <div
                                key={project.id}
                                className={`group bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl hover:border-white/20 transition-all duration-500 flex flex-col hover:-translate-y-2 overflow-hidden ${project.shadow}`}
                            >
                                <div className="relative h-56 w-full overflow-hidden">
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                                    <Image
                                        src={
                                            project.image || "/placeholder.svg"
                                        }
                                        alt={project.title}
                                        fill
                                        className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute top-4 left-4 z-20">
                                        <Badge
                                            className={`${project.bg} ${project.color} ${project.border} backdrop-blur-md border px-3 py-1`}
                                        >
                                            Featured
                                        </Badge>
                                    </div>
                                </div>

                                <div className="p-8 flex flex-col flex-grow">
                                    <div className="mb-4">
                                        <Badge
                                            variant="outline"
                                            className="bg-white/5 border-white/10 text-slate-300"
                                        >
                                            {project.category}
                                        </Badge>
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-3">
                                        {project.title}
                                    </h3>
                                    <p className="text-slate-400 mb-6 leading-relaxed flex-grow">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mb-8">
                                        {project.technologies.map((tech) => (
                                            <span
                                                key={tech}
                                                className="text-xs font-medium px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex gap-3 mt-auto">
                                        <Button className="flex-1 bg-white/10 hover:bg-white/20 text-white border border-white/10 rounded-xl">
                                            <ExternalLink className="h-4 w-4 mr-2" />
                                            Live Demo
                                        </Button>
                                        <Button
                                            variant="outline"
                                            className="bg-transparent border-white/10 hover:bg-white/5 text-white rounded-xl px-4"
                                        >
                                            <Github className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Case Study Section */}
            <section className="py-24 relative bg-white/[0.02] border-y border-white/5">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-16">
                            <Badge
                                variant="outline"
                                className="mb-4 border-primary/50 text-primary px-4 py-1"
                            >
                                Featured Case Study
                            </Badge>
                            <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight text-white">
                                Next-Gen E-Commerce
                            </h2>
                        </div>

                        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12 shadow-[0_0_30px_rgba(0,0,0,0.3)]">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                                <div className="relative rounded-2xl overflow-hidden aspect-video border border-white/10 group">
                                    <Image
                                        src="/placeholder.svg?height=600&width=800"
                                        alt="E-Commerce Platform Case Study"
                                        fill
                                        className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                                </div>

                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                                        <Zap className="h-6 w-6 text-amber-400" />
                                        The Challenge
                                    </h3>
                                    <p className="text-slate-400 mb-8 leading-relaxed">
                                        Our client needed a highly scalable
                                        e-commerce infrastructure capable of
                                        handling massive concurrent traffic
                                        spikes during peak holiday seasons,
                                        while ensuring sub-second load times and
                                        a seamless cross-device experience.
                                    </p>

                                    <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                                        <Rocket className="h-6 w-6 text-blue-400" />
                                        The Solution
                                    </h3>
                                    <p className="text-slate-400 mb-8 leading-relaxed">
                                        We architected a modern headless
                                        platform utilizing Next.js and React,
                                        coupled with a robust, auto-scaling
                                        microservices backend deployed on AWS
                                        Kubernetes.
                                    </p>

                                    <div className="grid grid-cols-2 gap-6 mt-8 border-t border-white/10 pt-8">
                                        <div className="bg-white/5 rounded-2xl p-6 border border-white/5 text-center">
                                            <div className="text-4xl font-black text-emerald-400 mb-2">
                                                +300%
                                            </div>
                                            <div className="text-sm text-slate-400 uppercase tracking-widest font-medium">
                                                Sales Growth
                                            </div>
                                        </div>
                                        <div className="bg-white/5 rounded-2xl p-6 border border-white/5 text-center">
                                            <div className="text-4xl font-black text-blue-400 mb-2">
                                                -50%
                                            </div>
                                            <div className="text-sm text-slate-400 uppercase tracking-widest font-medium">
                                                Load Times
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Other Projects */}
            <section className="py-24 relative">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight text-white">
                            More Explorations
                        </h2>
                        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                            A wider look at our diverse technical capabilities.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                        {otherProjects.map((project) => (
                            <div
                                key={project.id}
                                className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl hover:border-white/20 transition-all duration-500 overflow-hidden"
                            >
                                <div className="relative h-48 w-full overflow-hidden border-b border-white/10">
                                    <Image
                                        src={
                                            project.image || "/placeholder.svg"
                                        }
                                        alt={project.title}
                                        fill
                                        className="object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                                    />
                                </div>
                                <div className="p-6">
                                    <Badge
                                        variant="outline"
                                        className="bg-white/5 border-white/10 text-slate-300 mb-4"
                                    >
                                        {project.category}
                                    </Badge>
                                    <h3 className="text-xl font-bold text-white mb-2">
                                        {project.title}
                                    </h3>
                                    <p className="text-slate-400 text-sm mb-6 line-clamp-2">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {project.technologies
                                            .slice(0, 3)
                                            .map((tech) => (
                                                <span
                                                    key={tech}
                                                    className="text-[10px] uppercase tracking-wider font-medium px-2 py-1 rounded bg-white/5 text-slate-400"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        {project.technologies.length > 3 && (
                                            <span className="text-[10px] uppercase tracking-wider font-medium px-2 py-1 rounded bg-white/5 text-slate-400">
                                                +
                                                {project.technologies.length -
                                                    3}
                                            </span>
                                        )}
                                    </div>

                                    <Button
                                        variant="ghost"
                                        className="w-full text-slate-300 hover:text-white hover:bg-white/10 border border-transparent hover:border-white/10 rounded-xl"
                                    >
                                        Explore Details
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/10" />
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-4xl mx-auto text-center bg-white/5 backdrop-blur-xl border border-white/10 rounded-[3rem] p-12 md:p-20 shadow-[0_0_50px_rgba(99,102,241,0.1)]">
                        <TrendingUp className="h-12 w-12 text-primary mx-auto mb-6" />
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-white">
                            Ready to Build the Future?
                        </h2>
                        <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
                            Let's discuss how we can help bring your vision to
                            life with our proven engineering expertise.
                        </p>
                        <Button
                            size="lg"
                            className="bg-primary hover:bg-primary/90 text-white px-10 py-6 text-lg rounded-full transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(99,102,241,0.4)]"
                        >
                            Start a Project
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
}
