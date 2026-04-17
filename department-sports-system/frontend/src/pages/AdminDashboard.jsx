import React, { useState, useEffect } from 'react';
import { PlusCircle, Building2, Activity, PlayCircle, Trophy, Users } from 'lucide-react';
import api from '../api';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [departments, setDepartments] = useState([]);
    const [sports, setSports] = useState([]);
    const [matches, setMatches] = useState([]);
    const [registrations, setRegistrations] = useState([]);
    const [loading, setLoading] = useState(true);

    // Form states
    const [newDept, setNewDept] = useState('');
    const [newSport, setNewSport] = useState({ name: '', maxPlayers: 1, type: 'team' });
    const [newMatch, setNewMatch] = useState({ sportId: '', winnerDepartmentId: '', runnerDepartmentId: '' });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [deptRes, sportRes, matchRes, regRes] = await Promise.all([
                api.get('/departments'),
                api.get('/sports'),
                api.get('/matches'),
                api.get('/participants/all')
            ]);
            setDepartments(deptRes.data);
            setSports(sportRes.data);
            setMatches(matchRes.data);
            setRegistrations(regRes.data);
        } catch (err) {
            console.error('Error fetching admin data');
        } finally {
            setLoading(false);
        }
    };

    const handleCreateDepartment = async (e) => {
        e.preventDefault();
        try {
            await api.post('/departments', { name: newDept });
            setNewDept('');
            fetchData();
        } catch (err) {
            alert(err.response?.data?.message || 'Error creating department');
        }
    };

    const handleCreateSport = async (e) => {
        e.preventDefault();
        try {
            await api.post('/sports', newSport);
            setNewSport({ name: '', maxPlayers: 1, type: 'team' });
            fetchData();
        } catch (err) {
            alert(err.response?.data?.message || 'Error creating sport');
        }
    };

    const handleRecordMatch = async (e) => {
        e.preventDefault();
        try {
            await api.post('/matches', newMatch);
            setNewMatch({ sportId: '', winnerDepartmentId: '', runnerDepartmentId: '' });
            fetchData();
        } catch (err) {
            alert(err.response?.data?.message || 'Error recording match');
        }
    };

    if (loading) return <div className="p-8 text-center text-gray-500">Loading admin data...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
            {/* Sidebar */}
            <div className="w-full md:w-64 space-y-2">
                <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-3">Management</h2>
                {[
                    { id: 'overview', name: 'Overview', icon: Activity },
                    { id: 'departments', name: 'Departments', icon: Building2 },
                    { id: 'sports', name: 'Sports', icon: PlayCircle },
                    { id: 'matches', name: 'Record Match', icon: Trophy },
                    { id: 'registrations', name: 'Registrations Report', icon: Users },
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === tab.id
                            ? 'bg-blue-50 text-blue-700'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                            }`}
                    >
                        <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-blue-600' : 'text-gray-400'}`} />
                        {tab.name}
                    </button>
                ))}
            </div>

            {/* Main Content */}
            <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 min-h-[600px] p-6">

                {activeTab === 'overview' && (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold tracking-tight text-gray-900">Dashboard Overview</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-blue-50/50 rounded-xl p-6 border border-blue-100">
                                <Building2 className="w-8 h-8 text-blue-600 mb-4" />
                                <div className="text-3xl font-bold text-gray-900">{departments.length}</div>
                                <div className="text-sm text-gray-600 font-medium">Total Departments</div>
                            </div>
                            <div className="bg-purple-50/50 rounded-xl p-6 border border-purple-100">
                                <PlayCircle className="w-8 h-8 text-purple-600 mb-4" />
                                <div className="text-3xl font-bold text-gray-900">{sports.length}</div>
                                <div className="text-sm text-gray-600 font-medium">Sports Events</div>
                            </div>
                            <div className="bg-amber-50/50 rounded-xl p-6 border border-amber-100">
                                <Trophy className="w-8 h-8 text-amber-600 mb-4" />
                                <div className="text-3xl font-bold text-gray-900">{matches.length}</div>
                                <div className="text-sm text-gray-600 font-medium">Matches Played</div>
                            </div>
                        </div>

                        <div className="mt-8">
                            <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Matches</h3>
                            <div className="divide-y divide-gray-100 border border-gray-100 rounded-xl overflow-hidden">
                                {matches.slice(0, 5).map(m => (
                                    <div key={m._id} className="p-4 flex justify-between items-center hover:bg-gray-50">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                                                {m.sport?.name?.charAt(0)}
                                            </div>
                                            <div>
                                                <div className="font-semibold text-gray-900">{m.sport?.name}</div>
                                                <div className="text-sm text-gray-500">
                                                    {m.winnerDepartment?.name} def. {m.runnerDepartment?.name}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-sm font-medium text-amber-600">
                                            +{m.winnerPoints} pts
                                        </div>
                                    </div>
                                ))}
                                {matches.length === 0 && <div className="p-4 text-center text-gray-500">No matches recorded yet.</div>}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'departments' && (
                    <div className="space-y-6">
                        <h2 className="text-xl font-bold tracking-tight text-gray-900 border-b pb-4">Manage Departments</h2>

                        <form onSubmit={handleCreateDepartment} className="flex gap-4 items-end bg-gray-50 p-6 rounded-xl border border-gray-100">
                            <div className="flex-1">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Department Name</label>
                                <input
                                    type="text" required
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="e.g. Computer Science"
                                    value={newDept} onChange={e => setNewDept(e.target.value)}
                                />
                            </div>
                            <button type="submit" className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 flex items-center gap-2">
                                <PlusCircle className="w-4 h-4" /> Add
                            </button>
                        </form>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
                            {departments.map(dept => (
                                <div key={dept._id} className="p-4 rounded-xl border border-gray-200 hover:border-blue-300 transition-colors flex justify-between items-center">
                                    <span className="font-medium text-gray-900">{dept.name}</span>
                                    <span className="text-sm font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">{dept.totalPoints} pts</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'sports' && (
                    <div className="space-y-6">
                        <h2 className="text-xl font-bold tracking-tight text-gray-900 border-b pb-4">Manage Sports</h2>

                        <form onSubmit={handleCreateSport} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end bg-gray-50 p-6 rounded-xl border border-gray-100">
                            <div className="col-span-1 md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Sport Name</label>
                                <input
                                    type="text" required
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    value={newSport.name} onChange={e => setNewSport({ ...newSport, name: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Max Players</label>
                                <input
                                    type="number" required min="1"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    value={newSport.maxPlayers} onChange={e => setNewSport({ ...newSport, maxPlayers: e.target.value })}
                                />
                            </div>
                            <button type="submit" className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2 h-[42px]">
                                <PlusCircle className="w-4 h-4" /> Add Sport
                            </button>
                        </form>

                        <div className="mt-8 overflow-hidden rounded-xl border border-gray-200">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sport Name</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Max Players</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {sports.map(sport => (
                                        <tr key={sport._id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{sport.name}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 flex items-center gap-1"><Users className="w-4 h-4 text-gray-400" /> {sport.maxPlayers}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 capitalize">{sport.type}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === 'matches' && (
                    <div className="space-y-6">
                        <h2 className="text-xl font-bold tracking-tight text-gray-900 border-b pb-4">Record Match Result</h2>

                        <form onSubmit={handleRecordMatch} className="space-y-6 bg-gray-50 p-6 rounded-xl border border-gray-100 max-w-2xl">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Select Sport</label>
                                <select required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    value={newMatch.sportId} onChange={e => setNewMatch({ ...newMatch, sportId: e.target.value })}>
                                    <option value="">-- Choose Sport --</option>
                                    {sports.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
                                </select>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 bg-white rounded-lg border-2 border-green-200">
                                    <label className="block text-sm font-bold text-green-700 mb-2">Winner (+10 pts)</label>
                                    <select required className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500"
                                        value={newMatch.winnerDepartmentId} onChange={e => setNewMatch({ ...newMatch, winnerDepartmentId: e.target.value })}>
                                        <option value="">-- Winner --</option>
                                        {departments.map(d => <option key={d._id} value={d._id}>{d.name}</option>)}
                                    </select>
                                </div>
                                <div className="p-4 bg-white rounded-lg border-2 border-gray-200">
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Runner Up (+5 pts)</label>
                                    <select required className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-gray-500"
                                        value={newMatch.runnerDepartmentId} onChange={e => setNewMatch({ ...newMatch, runnerDepartmentId: e.target.value })}>
                                        <option value="">-- Runner Up --</option>
                                        {departments.map(d => <option key={d._id} value={d._id}>{d.name}</option>)}
                                    </select>
                                </div>
                            </div>
                            <button type="submit" className="w-full py-3 bg-amber-500 text-white font-bold rounded-lg hover:bg-amber-600 transition-colors shadow-lg shadow-amber-500/30">
                                Confirm Match Result
                            </button>
                        </form>
                    </div>
                )}

                {activeTab === 'registrations' && (
                    <div className="space-y-6">
                        <h2 className="text-xl font-bold tracking-tight text-gray-900 border-b pb-4">Registrations Report</h2>

                        {departments.map(dept => {
                            // Find all registrations for this specific department
                            const deptRegistrations = registrations.filter(r => r.department && r.department._id === dept._id);

                            // Skip showing department if no one registered
                            if (deptRegistrations.length === 0) return null;

                            // Group these registrations by sport
                            const groupedBySport = {};
                            deptRegistrations.forEach(reg => {
                                const sportName = reg.sport ? reg.sport.name : 'Unknown Sport';
                                if (!groupedBySport[sportName]) {
                                    groupedBySport[sportName] = [];
                                }
                                groupedBySport[sportName].push(reg);
                            });

                            return (
                                <div key={dept._id} className="bg-gray-50 rounded-xl border border-gray-100 overflow-hidden mb-6">
                                    <div className="bg-blue-600 px-6 py-3 flex justify-between items-center">
                                        <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                            <Building2 className="w-5 h-5" /> {dept.name}
                                        </h3>
                                        <span className="bg-white/20 text-white px-3 py-1 rounded-full text-sm font-medium">
                                            {deptRegistrations.length} Total Students
                                        </span>
                                    </div>

                                    <div className="p-6 space-y-6">
                                        {Object.entries(groupedBySport).map(([sportName, students]) => (
                                            <div key={sportName} className="bg-white border text-left border-gray-200 rounded-lg overflow-hidden">
                                                <div className="bg-gray-100 px-4 py-3 font-semibold text-gray-800 border-b flex justify-between items-center">
                                                    <span>{sportName}</span>
                                                    <span className="text-sm font-normal text-gray-500">{students.length} Registered</span>
                                                </div>
                                                <ul className="divide-y divide-gray-100 p-2">
                                                    {students.map((reg, index) => (
                                                        <li key={reg._id} className="py-2 px-3 hover:bg-gray-50 flex items-center gap-3">
                                                            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-sm">
                                                                {index + 1}
                                                            </div>
                                                            <div>
                                                                <div className="text-sm font-medium text-gray-900">{reg.user?.name}</div>
                                                                <div className="text-xs text-gray-500">{reg.user?.email}</div>
                                                            </div>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}

                        {registrations.length === 0 && (
                            <div className="text-center py-12 text-gray-500 bg-gray-50 rounded-xl border border-gray-100">
                                <Users className="w-12 h-12 mx-auto text-gray-300 mb-3" />
                                <p>No students have registered for any sports yet.</p>
                            </div>
                        )}
                    </div>
                )}

            </div>
        </div>
    );
};

export default AdminDashboard;
