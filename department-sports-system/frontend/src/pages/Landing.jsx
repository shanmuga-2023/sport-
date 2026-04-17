import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Users, Trophy, ChevronRight } from 'lucide-react';

const Landing = () => {
    return (
        <div className="min-h-[calc(100vh-64px)] bg-gray-50 flex flex-col">
            {/* Hero Section */}
            <div className="relative overflow-hidden flex-1 flex items-center justify-center">
                <div className="absolute inset-0 bg-blue-600/5 mix-blend-multiply" />
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl" />
                <div className="absolute top-48 -left-24 w-72 h-72 bg-purple-400/20 rounded-full blur-3xl" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
                    <div className="text-center max-w-3xl mx-auto">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/50 text-blue-700 text-sm font-medium mb-6">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                            </span>
                            Registration for 2026 is Live
                        </div>
                        <h1 className="text-5xl tracking-tight font-extrabold text-gray-900 sm:text-6xl md:text-7xl mb-6">
                            <span className="block">Elevate Your</span>
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                                Department Glory
                            </span>
                        </h1>
                        <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl">
                            The ultimate platform to register for sports, track live matches, and lead your department to victory.
                            Join the competition today.
                        </p>
                        <div className="mt-8 sm:flex sm:justify-center gap-4">
                            <Link
                                to="/register"
                                className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg transition-all shadow-lg hover:shadow-blue-500/30 w-full sm:w-auto"
                            >
                                Register Now <ChevronRight className="ml-2 w-5 h-5" />
                            </Link>
                            <Link
                                to="/leaderboard"
                                className="inline-flex items-center justify-center px-8 py-3 border border-gray-200 text-base font-medium rounded-full text-gray-700 bg-white hover:bg-gray-50 md:py-4 md:text-lg transition-all w-full sm:w-auto mt-4 sm:mt-0"
                            >
                                View Leaderboard
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Feature Section */}
            <div className="bg-white py-16 sm:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {[
                            {
                                title: 'Seamless Registration',
                                description: 'Pick your sports, register in clicks, and get ready for the match.',
                                icon: Activity,
                                color: 'text-blue-600',
                                bg: 'bg-blue-50'
                            },
                            {
                                title: 'Department Stats',
                                description: 'Track exactly who is playing what for your department in real-time.',
                                icon: Users,
                                color: 'text-purple-600',
                                bg: 'bg-purple-50'
                            },
                            {
                                title: 'Live Leaderboard',
                                description: 'Watch the points roll in automatically as match scores are updated.',
                                icon: Trophy,
                                color: 'text-amber-600',
                                bg: 'bg-amber-50'
                            }
                        ].map((feature, idx) => (
                            <div key={idx} className="relative p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${feature.bg}`}>
                                    <feature.icon className={`w-6 h-6 ${feature.color}`} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                                <p className="text-gray-500">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Landing;
