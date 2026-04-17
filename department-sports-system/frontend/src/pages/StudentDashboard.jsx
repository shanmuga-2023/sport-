import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { PlayCircle, CheckCircle, Clock } from 'lucide-react';
import api from '../api';

const StudentDashboard = () => {
    const { user } = useContext(AuthContext);
    const [sports, setSports] = useState([]);
    const [myRegistrations, setMyRegistrations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [sportRes, regRes] = await Promise.all([
                api.get('/sports'),
                api.get('/participants/me')
            ]);
            setSports(sportRes.data);
            setMyRegistrations(regRes.data.map(r => r.sport._id));
        } catch (err) {
            console.error('Error fetching student data');
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async (sportId) => {
        try {
            await api.post('/participants/register', { sportId });
            fetchData(); // refresh
        } catch (err) {
            alert(err.response?.data?.message || 'Error registering for sport');
        }
    };

    if (loading) return <div className="p-8 text-center text-gray-500">Loading your sports...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Student Dashboard</h1>
                <p className="text-gray-500 mt-2">Welcome back, <span className="font-semibold text-gray-700">{user.name}</span>. Browse available sports and represent your department.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Available Sports */}
                <div className="lg:col-span-2 space-y-6">
                    <h2 className="text-xl font-bold tracking-tight text-gray-900 flex items-center gap-2">
                        <PlayCircle className="w-5 h-5 text-blue-600" /> Available Sports
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {sports.map(sport => {
                            const isRegistered = myRegistrations.includes(sport._id);
                            return (
                                <div key={sport._id} className={`p-6 rounded-2xl border ${isRegistered ? 'border-green-200 bg-green-50/30' : 'border-gray-200 bg-white shadow-sm'} transition-all`}>
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="text-lg font-bold text-gray-900">{sport.name}</h3>
                                            <p className="text-sm text-gray-500 mt-1 capitalize">{sport.type} • {sport.maxPlayers} Players Max</p>
                                        </div>
                                        {isRegistered && <CheckCircle className="w-6 h-6 text-green-500" />}
                                    </div>

                                    {isRegistered ? (
                                        <div className="w-full py-2 bg-green-100/50 text-green-700 text-sm font-semibold rounded-lg text-center">
                                            Registered
                                        </div>
                                    ) : (
                                        <button
                                            onClick={() => handleRegister(sport._id)}
                                            className="w-full py-2 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-colors text-sm font-semibold rounded-lg"
                                        >
                                            Register Now
                                        </button>
                                    )}
                                </div>
                            );
                        })}
                        {sports.length === 0 && (
                            <div className="col-span-1 md:col-span-2 p-8 text-center text-gray-500 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
                                No sports have been created by the admin yet.
                            </div>
                        )}
                    </div>
                </div>

                {/* Status Panel */}
                <div className="space-y-6">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-lg font-bold tracking-tight text-gray-900 flex items-center gap-2 mb-4">
                            <Clock className="w-5 h-5 text-purple-600" /> My Registrations
                        </h2>
                        <div className="space-y-3">
                            {myRegistrations.length > 0 ? (
                                sports.filter(s => myRegistrations.includes(s._id)).map(s => (
                                    <div key={s._id} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100">
                                        <div className="w-2 h-2 rounded-full bg-green-500" />
                                        <span className="font-medium text-gray-800">{s.name}</span>
                                    </div>
                                ))
                            ) : (
                                <p className="text-sm text-gray-500">You haven't registered for any sports yet.</p>
                            )}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default StudentDashboard;
