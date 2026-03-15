"use client";

import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Box } from "@react-three/drei";

const ThreeDWebsitePage = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white p-8">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-bold text-center mb-6">
                    Discover the Power of 3D Websites
                </h1>
                <p className="text-lg text-center mb-12 max-w-3xl mx-auto text-gray-300">
                    3D websites bring interactive, immersive, and visually
                    stunning experiences to users. From product showcases to
                    creative portfolios, 3D elevates your digital presence.
                </p>

                {/* Features Section */}
                <div className="grid md:grid-cols-3 gap-8 mb-16">
                    {[
                        {
                            title: "Immersive Design",
                            desc: "Engage users with realistic and interactive visuals.",
                        },
                        {
                            title: "Interactive Experience",
                            desc: "Navigate products or scenes in real-time with mouse and touch support.",
                        },
                        {
                            title: "Creative Freedom",
                            desc: "Design without limits – animations, depth, and spatial storytelling.",
                        },
                    ].map((item, i) => (
                        <div
                            key={i}
                            className="bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition"
                        >
                            <h2 className="text-2xl font-semibold mb-2">
                                {item.title}
                            </h2>
                            <p className="text-gray-400">{item.desc}</p>
                        </div>
                    ))}
                </div>

                {/* 3D Demo */}
                <h2 className="text-3xl font-bold mb-4 text-center">
                    Live 3D Demo
                </h2>
                <p className="text-gray-400 text-center mb-4">
                    Interact with the 3D object below – drag to rotate.
                </p>
                <div className="h-[400px] w-full bg-gray-900 rounded-xl overflow-hidden mb-16">
                    <Canvas>
                        <ambientLight />
                        <directionalLight position={[2, 2, 5]} intensity={1} />
                        <OrbitControls enableZoom={true} />
                        <Box args={[2, 2, 2]}>
                            <meshStandardMaterial
                                attach="material"
                                color="#4ade80"
                            />
                        </Box>
                    </Canvas>
                </div>

                {/* Why Choose 3D */}
                <div className="text-center max-w-4xl mx-auto">
                    <h2 className="text-3xl font-bold mb-4">
                        Why Choose 3D Websites?
                    </h2>
                    <ul className="text-left text-gray-300 space-y-3 list-disc list-inside">
                        <li>Next-level user engagement and retention</li>
                        <li>Stand out in crowded digital markets</li>
                        <li>
                            Perfect for product visualization and storytelling
                        </li>
                        <li>
                            Compatible with modern browsers and responsive on
                            all devices
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default ThreeDWebsitePage;
