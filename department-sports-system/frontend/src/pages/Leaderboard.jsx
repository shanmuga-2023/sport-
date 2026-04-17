import React, { useState, useEffect } from 'react';
import { Trophy, Medal, Award } from 'lucide-react';
import api from '../api';

const Leaderboard = () => {
    const [leaderboard, setLeaderboard] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchLeaderboard();
        // In a real app we might use WebSocket or polling. For now, we fetch once.
        const interval = setInterval(fetchLeaderboard, 10000);
        return () => clearInterval(interval);
    }, []);

    const fetchLeaderboard = async () => {
        try {
            const res = await api.get('/departments/leaderboard');
            setLeaderboard(res.data);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching leaderboard');
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">Loading leaderboard...</div>;
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <div className="text-center mb-12">
                <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
                <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Live Leaderboard</h1>
                <p className="mt-4 text-xl text-gray-600">Which department will take the crown?</p>
            </div>

            <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
                <ul className="divide-y divide-gray-100">
                    {leaderboard.map((dept, index) => (
                        <li key={dept._id} className={`p-6 flex items-center transition-colors ${index === 0 ? 'bg-amber-50/50' : 'hover:bg-gray-50'}`}>
                            <div className="flex-shrink-0 w-16 text-center">
                                {index === 0 ? (
                                    <Medal className="w-10 h-10 text-yellow-500 mx-auto" />
                                ) : index === 1 ? (
                                    <Medal className="w-8 h-8 text-gray-400 mx-auto" />
                                ) : index === 2 ? (
                                    <Medal className="w-8 h-8 text-amber-600 mx-auto" />
                                ) : (
                                    <span className="text-2xl font-bold text-gray-400">#{index + 1}</span>
                                )}
                            </div>
                            <div className="ml-6 flex-1">
                                <h3 className={`text-2xl font-bold ${index === 0 ? 'text-amber-900' : 'text-gray-900'}`}>{dept.name}</h3>
                            </div>
                            <div className="ml-6 flex-shrink-0 text-right">
                                <div className="flex items-center gap-2">
                                    <span className="text-4xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                                        {dept.totalPoints}
                                    </span>
                                    <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">pts</span>
                                </div>
                            </div>
                        </li>
                    ))}
                    {leaderboard.length === 0 && (
                        <li className="p-8 text-center text-gray-500">
                            No departments registered yet.
                        </li>
                    )}
                </ul>
            </div>
        </div>
    );
};

export default Leaderboard;
