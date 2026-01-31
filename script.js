const { useState } = React;

// SVG Icons
const Icon = ({ d, size = 24 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {Array.isArray(d) ? d.map((path, i) => <path key={i} d={path} />) : <path d={d} />}
    </svg>
);

const Activity = ({size}) => <Icon d="M22 12h-4l-3 9L9 3l-3 9H2" size={size} />;
const Users = ({size}) => <Icon d={["M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "M22 21v-2a4 4 0 0 0-3-3.87", "M16 3.13a4 4 0 0 1 0 7.75"]} size={size} />;
const FileText = ({size}) => <Icon d={["M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z", "M14 2v6h6", "M16 13H8", "M16 17H8", "M10 9H8"]} size={size} />;
const Shield = ({size}) => <Icon d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" size={size} />;
const LogOut = ({size}) => <Icon d={["M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", "M16 17l5-5-5-5", "M21 12H9"]} size={size} />;
const Menu = ({size}) => <Icon d={["M3 12h18", "M3 6h18", "M3 18h18"]} size={size} />;
const X = ({size}) => <Icon d={["M18 6L6 18", "M6 6l12 12"]} size={size} />;
const Search = ({size}) => <Icon d={["M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z", "M21 21l-4.35-4.35"]} size={size} />;
const Plus = ({size}) => <Icon d={["M12 5v14", "M5 12h14"]} size={size} />;
const Edit = ({size}) => <Icon d={["M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"]} size={size} />;
const Trash2 = ({size}) => <Icon d={["M3 6h18", "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", "M10 11v6", "M14 11v6"]} size={size} />;
const Eye = ({size}) => <Icon d={["M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z", "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"]} size={size} />;
const Calendar = ({size}) => <Icon d={["M16 2v4", "M8 2v4", "M3 10h18", "M3 6h18v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6z"]} size={size} />;
const Stethoscope = ({size}) => <Icon d={["M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3", "M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4", "M20 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"]} size={size} />;

// Initial Data
const INITIAL_DATA = {
    users: [
        { id: 1, username: 'admin', password: 'admin123', name: 'Administrator', role: 'admin', email: 'admin@hospital.com' },
        { id: 2, username: 'dr.john', password: 'doc123', name: 'Dr. John Smith', role: 'doctor', email: 'john@hospital.com', specialization: 'Kardiologi' },
        { id: 3, username: 'rekammedis1', password: 'rm123', name: 'Sarah Johnson', role: 'medical_records', email: 'sarah@hospital.com' }
    ],
    patients: [
        { id: 1, name: 'Ahmad Wijaya', dob: '1985-05-15', gender: 'Laki-laki', address: 'Jl. Merdeka No. 10, Jakarta', phone: '081234567890', bloodType: 'O+' },
        { id: 2, name: 'Siti Nurhaliza', dob: '1990-08-22', gender: 'Perempuan', address: 'Jl. Sudirman No. 45, Bandung', phone: '082345678901', bloodType: 'A+' }
    ],
    medicalRecords: [
        { id: 1, patientId: 1, doctorId: 2, date: '2026-01-28', diagnosis: 'Hipertensi Stage 1', treatment: 'Amlodipine 5mg 1x1', notes: 'Kontrol rutin setiap bulan' }
    ]
};

const PERMISSIONS = {
    admin: { users: ['create', 'read', 'update', 'delete'], patients: ['create', 'read', 'update', 'delete'], medicalRecords: ['read'] },
    doctor: { patients: ['read'], medicalRecords: ['create', 'read', 'update'] },
    medical_records: { patients: ['create', 'read', 'update', 'delete'], medicalRecords: ['create', 'read', 'update'] }
};

const hasPermission = (role, resource, action) => PERMISSIONS[role]?.[resource]?.includes(action) || false;

const SIMRSApp = () => {
    const [currentUser, setCurrentUser] = useState(null);
    const [activeMenu, setActiveMenu] = useState('dashboard');
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [modalType, setModalType] = useState('');
    const [selectedItem, setSelectedItem] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    
    const [users, setUsers] = useState(INITIAL_DATA.users);
    const [patients, setPatients] = useState(INITIAL_DATA.patients);
    const [medicalRecords, setMedicalRecords] = useState(INITIAL_DATA.medicalRecords);

    const [loginForm, setLoginForm] = useState({ username: '', password: '' });
    const [userForm, setUserForm] = useState({ username: '', password: '', name: '', role: 'doctor', email: '', specialization: '' });
    const [patientForm, setPatientForm] = useState({ name: '', dob: '', gender: 'Laki-laki', address: '', phone: '', bloodType: '' });
    const [medicalRecordForm, setMedicalRecordForm] = useState({ patientId: '', doctorId: '', date: '', diagnosis: '', treatment: '', notes: '' });

    const handleLogin = (e) => {
        e.preventDefault();
        const user = users.find(u => u.username === loginForm.username && u.password === loginForm.password);
        if (user) {
            setCurrentUser(user);
            setLoginForm({ username: '', password: '' });
        } else {
            alert('Username atau password salah!');
        }
    };

    const handleLogout = () => {
        setCurrentUser(null);
        setActiveMenu('dashboard');
        setSearchTerm('');
    };

    const openModal = (type, item = null) => {
        setModalType(type);
        setSelectedItem(item);
        if (type === 'user' && item) setUserForm(item);
        else if (type === 'patient' && item) setPatientForm(item);
        else if (type === 'medicalRecord' && item) setMedicalRecordForm(item);
        else if (type === 'medicalRecord' && !item) setMedicalRecordForm({ ...medicalRecordForm, doctorId: currentUser.id, date: new Date().toISOString().split('T')[0] });
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setSelectedItem(null);
        setUserForm({ username: '', password: '', name: '', role: 'doctor', email: '', specialization: '' });
        setPatientForm({ name: '', dob: '', gender: 'Laki-laki', address: '', phone: '', bloodType: '' });
        setMedicalRecordForm({ patientId: '', doctorId: '', date: '', diagnosis: '', treatment: '', notes: '' });
    };

    const handleSaveUser = (e) => {
        e.preventDefault();
        if (selectedItem) {
            setUsers(users.map(u => u.id === selectedItem.id ? { ...userForm, id: selectedItem.id } : u));
        } else {
            setUsers([...users, { ...userForm, id: Date.now() }]);
        }
        closeModal();
    };

    const handleDeleteUser = (id) => {
        if (window.confirm('Yakin ingin menghapus user ini?')) {
            setUsers(users.filter(u => u.id !== id));
        }
    };

    const handleSavePatient = (e) => {
        e.preventDefault();
        if (selectedItem) {
            setPatients(patients.map(p => p.id === selectedItem.id ? { ...patientForm, id: selectedItem.id } : p));
        } else {
            setPatients([...patients, { ...patientForm, id: Date.now() }]);
        }
        closeModal();
    };

    const handleDeletePatient = (id) => {
        if (window.confirm('Yakin ingin menghapus data pasien ini?')) {
            setPatients(patients.filter(p => p.id !== id));
        }
    };

    const handleSaveMedicalRecord = (e) => {
        e.preventDefault();
        if (selectedItem) {
            setMedicalRecords(medicalRecords.map(mr => mr.id === selectedItem.id ? { ...medicalRecordForm, id: selectedItem.id } : mr));
        } else {
            setMedicalRecords([...medicalRecords, { ...medicalRecordForm, id: Date.now() }]);
        }
        closeModal();
    };

    const getRoleLabel = (role) => {
        const labels = { admin: 'Administrator', doctor: 'Dokter', medical_records: 'Petugas Rekam Medis' };
        return labels[role] || role;
    };

    const filteredPatients = patients.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.phone.includes(searchTerm));
    const filteredUsers = users.filter(u => u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.username.toLowerCase().includes(searchTerm.toLowerCase()));

    // LOGIN SCREEN
    if (!currentUser) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-4">
                <div className="w-full max-w-md">
                    <div className="text-center mb-8 animate-fade-in">
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl shadow-lg mb-4">
                            <Activity size={40} />
                        </div>
                        <h1 className="text-4xl font-bold text-gray-800 mb-2" style={{fontFamily: "'Playfair Display', serif"}}>SIMRS</h1>
                        <p className="text-gray-600 text-sm">Sistem Informasi Manajemen Rumah Sakit</p>
                    </div>

                    <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
                        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center" style={{fontFamily: "'Playfair Display', serif"}}>Masuk ke Sistem</h2>
                        
                        <form onSubmit={handleLogin} className="space-y-5">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
                                <input type="text" value={loginForm.username} onChange={(e) => setLoginForm({...loginForm, username: e.target.value})}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none" placeholder="Masukkan username" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                                <input type="password" value={loginForm.password} onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none" placeholder="Masukkan password" required />
                            </div>
                            <button type="submit" className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-3 rounded-xl font-semibold hover:from-emerald-600 hover:to-teal-700 shadow-lg">
                                Masuk
                            </button>
                        </form>

                        <div className="mt-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
                            <p className="text-xs font-semibold text-gray-700 mb-2">Demo Credentials:</p>
                            <div className="text-xs text-gray-600 space-y-1">
                                <p>👨‍💼 Admin: admin / admin123</p>
                                <p>👨‍⚕️ Dokter: dr.john / doc123</p>
                                <p>📋 Rekam Medis: rekammedis1 / rm123</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // DASHBOARD CONTENT
    const DashboardContent = () => (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-800" style={{fontFamily: "'Playfair Display', serif"}}>Dashboard</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-all">
                    <div className="flex items-center justify-between mb-4">
                        <Users size={32} />
                        <span className="text-3xl font-bold">{patients.length}</span>
                    </div>
                    <p className="text-emerald-100 text-sm font-medium">Total Pasien</p>
                </div>

                <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-all">
                    <div className="flex items-center justify-between mb-4">
                        <FileText size={32} />
                        <span className="text-3xl font-bold">{medicalRecords.length}</span>
                    </div>
                    <p className="text-blue-100 text-sm font-medium">Rekam Medis</p>
                </div>

                {hasPermission(currentUser.role, 'users', 'read') && (
                    <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-all">
                        <div className="flex items-center justify-between mb-4">
                            <Shield size={32} />
                            <span className="text-3xl font-bold">{users.length}</span>
                        </div>
                        <p className="text-purple-100 text-sm font-medium">Pengguna Sistem</p>
                    </div>
                )}
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <h3 className="text-2xl font-bold text-gray-800 mb-3" style={{fontFamily: "'Playfair Display', serif"}}>Selamat Datang, {currentUser.name}</h3>
                <p className="text-gray-600 mb-4">Anda login sebagai <span className="font-semibold text-emerald-600">{getRoleLabel(currentUser.role)}</span></p>
                <div className="flex flex-wrap gap-3">
                    {hasPermission(currentUser.role, 'patients', 'create') && (
                        <button onClick={() => openModal('patient')} className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600">
                            <Plus size={18} /> Tambah Pasien
                        </button>
                    )}
                    {hasPermission(currentUser.role, 'medicalRecords', 'create') && (
                        <button onClick={() => openModal('medicalRecord')} className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                            <Plus size={18} /> Buat Rekam Medis
                        </button>
                    )}
                </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <h3 className="text-xl font-bold text-gray-800 mb-4" style={{fontFamily: "'Playfair Display', serif"}}>Rekam Medis Terbaru</h3>
                <div className="space-y-3">
                    {medicalRecords.slice(-5).reverse().map(record => {
                        const patient = patients.find(p => p.id === record.patientId);
                        const doctor = users.find(u => u.id === record.doctorId);
                        return (
                            <div key={record.id} className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <p className="font-semibold text-gray-800">{patient?.name || 'Unknown'}</p>
                                        <p className="text-sm text-gray-600 mt-1">{record.diagnosis}</p>
                                        <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                                            <span className="flex items-center gap-1"><Calendar size={14} /> {record.date}</span>
                                            <span className="flex items-center gap-1"><Stethoscope size={14} /> {doctor?.name || 'Unknown'}</span>
                                        </div>
                                    </div>
                                    <button onClick={() => openModal('viewMedicalRecord', record)} className="text-emerald-600 hover:text-emerald-700">
                                        <Eye size={20} />
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );

    // USERS CONTENT
    const UsersContent = () => {
        if (!hasPermission(currentUser.role, 'users', 'read')) {
            return (
                <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
                    <Shield size={48} className="mx-auto mb-4 text-red-500" />
                    <h3 className="text-xl font-bold text-red-800 mb-2">Akses Ditolak</h3>
                    <p className="text-red-600">Anda tidak memiliki izin untuk mengakses halaman ini.</p>
                </div>
            );
        }

        return (
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-bold text-gray-800" style={{fontFamily: "'Playfair Display', serif"}}>Manajemen Pengguna</h2>
                    {hasPermission(currentUser.role, 'users', 'create') && (
                        <button onClick={() => openModal('user')} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl hover:from-emerald-600 hover:to-teal-700 shadow-lg">
                            <Plus size={20} /> Tambah Pengguna
                        </button>
                    )}
                </div>

                <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
                    <div className="relative">
                        <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input type="text" placeholder="Cari pengguna..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none" />
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white">
                                <tr>
                                    <th className="px-6 py-4 text-left text-sm font-semibold">Nama</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold">Username</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold">Email</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold">Role</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filteredUsers.map(user => (
                                    <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-semibold">
                                                    {user.name.charAt(0)}
                                                </div>
                                                <span className="font-medium text-gray-800">{user.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-gray-600">{user.username}</td>
                                        <td className="px-6 py-4 text-gray-600">{user.email}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                                user.role === 'admin' ? 'bg-purple-100 text-purple-700' :
                                                user.role === 'doctor' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
                                            }`}>
                                                {getRoleLabel(user.role)}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex gap-2">
                                                {hasPermission(currentUser.role, 'users', 'update') && (
                                                    <button onClick={() => openModal('user', user)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                                                        <Edit size={18} />
                                                    </button>
                                                )}
                                                {hasPermission(currentUser.role, 'users', 'delete') && user.id !== currentUser.id && (
                                                    <button onClick={() => handleDeleteUser(user.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                                                        <Trash2 size={18} />
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        );
    };

    // PATIENTS CONTENT
    const PatientsContent = () => {
        if (!hasPermission(currentUser.role, 'patients', 'read')) {
            return (
                <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
                    <Shield size={48} className="mx-auto mb-4 text-red-500" />
                    <h3 className="text-xl font-bold text-red-800 mb-2">Akses Ditolak</h3>
                    <p className="text-red-600">Anda tidak memiliki izin untuk mengakses halaman ini.</p>
                </div>
            );
        }

        return (
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-bold text-gray-800" style={{fontFamily: "'Playfair Display', serif"}}>Data Pasien</h2>
                    {hasPermission(currentUser.role, 'patients', 'create') && (
                        <button onClick={() => openModal('patient')} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl hover:from-emerald-600 hover:to-teal-700 shadow-lg">
                            <Plus size={20} /> Tambah Pasien
                        </button>
                    )}
                </div>

                <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
                    <div className="relative">
                        <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input type="text" placeholder="Cari pasien berdasarkan nama atau telepon..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none" />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredPatients.map(patient => (
                        <div key={patient.id} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-bold text-lg">
                                        {patient.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-800">{patient.name}</h3>
                                        <p className="text-sm text-gray-500">{patient.gender}</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="space-y-2 text-sm text-gray-600 mb-4">
                                <p><span className="font-semibold">Lahir:</span> {patient.dob}</p>
                                <p><span className="font-semibold">Telepon:</span> {patient.phone}</p>
                                <p><span className="font-semibold">Gol. Darah:</span> {patient.bloodType}</p>
                                <p><span className="font-semibold">Alamat:</span> {patient.address}</p>
                            </div>

                            <div className="flex gap-2 pt-4 border-t border-gray-100">
                                {hasPermission(currentUser.role, 'patients', 'update') && (
                                    <button onClick={() => openModal('patient', patient)} className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100">
                                        <Edit size={16} /> Edit
                                    </button>
                                )}
                                {hasPermission(currentUser.role, 'patients', 'delete') && (
                                    <button onClick={() => handleDeletePatient(patient.id)} className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100">
                                        <Trash2 size={16} /> Hapus
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    // MEDICAL RECORDS CONTENT
    const MedicalRecordsContent = () => {
        if (!hasPermission(currentUser.role, 'medicalRecords', 'read')) {
            return (
                <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
                    <Shield size={48} className="mx-auto mb-4 text-red-500" />
                    <h3 className="text-xl font-bold text-red-800 mb-2">Akses Ditolak</h3>
                    <p className="text-red-600">Anda tidak memiliki izin untuk mengakses halaman ini.</p>
                </div>
            );
        }

        return (
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-bold text-gray-800" style={{fontFamily: "'Playfair Display', serif"}}>Rekam Medis</h2>
                    {hasPermission(currentUser.role, 'medicalRecords', 'create') && (
                        <button onClick={() => openModal('medicalRecord')} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl hover:from-emerald-600 hover:to-teal-700 shadow-lg">
                            <Plus size={20} /> Tambah Rekam Medis
                        </button>
                    )}
                </div>

                <div className="space-y-4">
                    {medicalRecords.map(record => {
                        const patient = patients.find(p => p.id === record.patientId);
                        const doctor = users.find(u => u.id === record.doctorId);
                        
                        return (
                            <div key={record.id} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white font-bold">
                                                {patient?.name.charAt(0) || 'P'}
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-gray-800 text-lg">{patient?.name || 'Unknown Patient'}</h3>
                                                <p className="text-sm text-gray-500">Rekam Medis #{record.id}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-semibold">{record.date}</span>
                                </div>

                                <div className="grid md:grid-cols-2 gap-4 mb-4">
                                    <div>
                                        <p className="text-sm font-semibold text-gray-700 mb-1">Dokter Pemeriksa</p>
                                        <p className="text-gray-600 flex items-center gap-2"><Stethoscope size={16} /> {doctor?.name || 'Unknown'}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-gray-700 mb-1">Diagnosis</p>
                                        <p className="text-gray-600">{record.diagnosis}</p>
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <p className="text-sm font-semibold text-gray-700 mb-1">Tindakan/Pengobatan</p>
                                    <p className="text-gray-600">{record.treatment}</p>
                                </div>

                                {record.notes && (
                                    <div className="mb-4">
                                        <p className="text-sm font-semibold text-gray-700 mb-1">Catatan</p>
                                        <p className="text-gray-600 text-sm">{record.notes}</p>
                                    </div>
                                )}

                                <div className="flex gap-2 pt-4 border-t border-gray-100">
                                    <button onClick={() => openModal('viewMedicalRecord', record)} className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100">
                                        <Eye size={16} /> Lihat Detail
                                    </button>
                                    {hasPermission(currentUser.role, 'medicalRecords', 'update') && (
                                        <button onClick={() => openModal('medicalRecord', record)} className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100">
                                            <Edit size={16} /> Edit
                                        </button>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    };

    const renderContent = () => {
        switch (activeMenu) {
            case 'dashboard': return <DashboardContent />;
            case 'users': return <UsersContent />;
            case 'patients': return <PatientsContent />;
            case 'medicalRecords': return <MedicalRecordsContent />;
            default: return <DashboardContent />;
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            {/* SIDEBAR */}
            <aside className={`fixed top-0 left-0 h-full bg-gradient-to-b from-emerald-600 to-teal-700 text-white transition-all duration-300 z-50 ${sidebarOpen ? 'w-64' : 'w-20'}`}>
                <div className="p-6">
                    <div className="flex items-center justify-between mb-8">
                        {sidebarOpen ? (
                            <div className="flex items-center gap-3">
                                <Activity size={28} />
                                <span className="text-xl font-bold" style={{fontFamily: "'Playfair Display', serif"}}>SIMRS</span>
                            </div>
                        ) : <Activity size={28} className="mx-auto" />}
                        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-white/10 rounded-lg">
                            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>

                    <nav className="space-y-2">
                        <button onClick={() => { setActiveMenu('dashboard'); setSearchTerm(''); }}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeMenu === 'dashboard' ? 'bg-white/20 shadow-lg' : 'hover:bg-white/10'}`}>
                            <Activity size={20} />
                            {sidebarOpen && <span className="font-medium">Dashboard</span>}
                        </button>

                        {hasPermission(currentUser.role, 'users', 'read') && (
                            <button onClick={() => { setActiveMenu('users'); setSearchTerm(''); }}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeMenu === 'users' ? 'bg-white/20 shadow-lg' : 'hover:bg-white/10'}`}>
                                <Shield size={20} />
                                {sidebarOpen && <span className="font-medium">Pengguna</span>}
                            </button>
                        )}

                        {hasPermission(currentUser.role, 'patients', 'read') && (
                            <button onClick={() => { setActiveMenu('patients'); setSearchTerm(''); }}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeMenu === 'patients' ? 'bg-white/20 shadow-lg' : 'hover:bg-white/10'}`}>
                                <Users size={20} />
                                {sidebarOpen && <span className="font-medium">Pasien</span>}
                            </button>
                        )}

                        {hasPermission(currentUser.role, 'medicalRecords', 'read') && (
                            <button onClick={() => { setActiveMenu('medicalRecords'); setSearchTerm(''); }}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeMenu === 'medicalRecords' ? 'bg-white/20 shadow-lg' : 'hover:bg-white/10'}`}>
                                <FileText size={20} />
                                {sidebarOpen && <span className="font-medium">Rekam Medis</span>}
                            </button>
                        )}

                        <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-500/20 transition-all mt-8">
                            <LogOut size={20} />
                            {sidebarOpen && <span className="font-medium">Keluar</span>}
                        </button>
                    </nav>
                </div>

                {sidebarOpen && (
                    <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-white/10">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold">{currentUser.name.charAt(0)}</div>
                            <div className="flex-1 overflow-hidden">
                                <p className="font-semibold text-sm truncate">{currentUser.name}</p>
                                <p className="text-xs text-emerald-100 truncate">{getRoleLabel(currentUser.role)}</p>
                            </div>
                        </div>
                    </div>
                )}
            </aside>

            {/* MAIN CONTENT */}
            <main className={`transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-20'}`}>
                <div className="p-8">{renderContent()}</div>
            </main>

            {/* MODAL */}
            {showModal && (
                <div className="fixed inset-0 modal-backdrop flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="sticky top-0 bg-gradient-to-r from-emerald-500 to-teal-600 text-white p-6 rounded-t-2xl">
                            <div className="flex items-center justify-between">
                                <h3 className="text-2xl font-bold" style={{fontFamily: "'Playfair Display', serif"}}>
                                    {modalType === 'user' ? (selectedItem ? 'Edit Pengguna' : 'Tambah Pengguna') :
                                     modalType === 'patient' ? (selectedItem ? 'Edit Pasien' : 'Tambah Pasien') :
                                     modalType === 'medicalRecord' ? (selectedItem ? 'Edit Rekam Medis' : 'Tambah Rekam Medis') : 'Detail Rekam Medis'}
                                </h3>
                                <button onClick={closeModal} className="p-2 hover:bg-white/20 rounded-lg"><X size={24} /></button>
                            </div>
                        </div>

                        <div className="p-6">
                            {modalType === 'user' && (
                                <form onSubmit={handleSaveUser} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Nama Lengkap</label>
                                        <input type="text" value={userForm.name} onChange={(e) => setUserForm({...userForm, name: e.target.value})}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none" required />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Username</label>
                                        <input type="text" value={userForm.username} onChange={(e) => setUserForm({...userForm, username: e.target.value})}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none" required />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                                        <input type="email" value={userForm.email} onChange={(e) => setUserForm({...userForm, email: e.target.value})}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none" required />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                                        <input type="password" value={userForm.password} onChange={(e) => setUserForm({...userForm, password: e.target.value})}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none"
                                            required={!selectedItem} placeholder={selectedItem ? 'Kosongkan jika tidak ingin mengubah' : ''} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Role</label>
                                        <select value={userForm.role} onChange={(e) => setUserForm({...userForm, role: e.target.value})}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none" required>
                                            <option value="admin">Administrator</option>
                                            <option value="doctor">Dokter</option>
                                            <option value="medical_records">Petugas Rekam Medis</option>
                                        </select>
                                    </div>
                                    {userForm.role === 'doctor' && (
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Spesialisasi</label>
                                            <input type="text" value={userForm.specialization || ''} onChange={(e) => setUserForm({...userForm, specialization: e.target.value})}
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none" placeholder="Contoh: Kardiologi" />
                                        </div>
                                    )}
                                    <div className="flex gap-3 pt-4">
                                        <button type="button" onClick={closeModal} className="flex-1 px-4 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 font-semibold">Batal</button>
                                        <button type="submit" className="flex-1 px-4 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl hover:from-emerald-600 hover:to-teal-700 font-semibold shadow-lg">Simpan</button>
                                    </div>
                                </form>
                            )}

                            {modalType === 'patient' && (
                                <form onSubmit={handleSavePatient} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Nama Lengkap</label>
                                        <input type="text" value={patientForm.name} onChange={(e) => setPatientForm({...patientForm, name: e.target.value})}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none" required />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Tanggal Lahir</label>
                                            <input type="date" value={patientForm.dob} onChange={(e) => setPatientForm({...patientForm, dob: e.target.value})}
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none" required />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Jenis Kelamin</label>
                                            <select value={patientForm.gender} onChange={(e) => setPatientForm({...patientForm, gender: e.target.value})}
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none" required>
                                                <option value="Laki-laki">Laki-laki</option>
                                                <option value="Perempuan">Perempuan</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Telepon</label>
                                            <input type="tel" value={patientForm.phone} onChange={(e) => setPatientForm({...patientForm, phone: e.target.value})}
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none" required />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Golongan Darah</label>
                                            <select value={patientForm.bloodType} onChange={(e) => setPatientForm({...patientForm, bloodType: e.target.value})}
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none" required>
                                                <option value="">Pilih</option>
                                                <option value="A+">A+</option>
                                                <option value="A-">A-</option>
                                                <option value="B+">B+</option>
                                                <option value="B-">B-</option>
                                                <option value="AB+">AB+</option>
                                                <option value="AB-">AB-</option>
                                                <option value="O+">O+</option>
                                                <option value="O-">O-</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Alamat</label>
                                        <textarea value={patientForm.address} onChange={(e) => setPatientForm({...patientForm, address: e.target.value})}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none" rows="3" required />
                                    </div>
                                    <div className="flex gap-3 pt-4">
                                        <button type="button" onClick={closeModal} className="flex-1 px-4 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 font-semibold">Batal</button>
                                        <button type="submit" className="flex-1 px-4 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl hover:from-emerald-600 hover:to-teal-700 font-semibold shadow-lg">Simpan</button>
                                    </div>
                                </form>
                            )}

                            {modalType === 'medicalRecord' && (
                                <form onSubmit={handleSaveMedicalRecord} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Pasien</label>
                                        <select value={medicalRecordForm.patientId} onChange={(e) => setMedicalRecordForm({...medicalRecordForm, patientId: parseInt(e.target.value)})}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none" required>
                                            <option value="">Pilih Pasien</option>
                                            {patients.map(patient => <option key={patient.id} value={patient.id}>{patient.name}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Tanggal Pemeriksaan</label>
                                        <input type="date" value={medicalRecordForm.date} onChange={(e) => setMedicalRecordForm({...medicalRecordForm, date: e.target.value})}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none" required />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Diagnosis</label>
                                        <textarea value={medicalRecordForm.diagnosis} onChange={(e) => setMedicalRecordForm({...medicalRecordForm, diagnosis: e.target.value})}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none" rows="3" required />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Tindakan/Pengobatan</label>
                                        <textarea value={medicalRecordForm.treatment} onChange={(e) => setMedicalRecordForm({...medicalRecordForm, treatment: e.target.value})}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none" rows="3" required />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Catatan (Opsional)</label>
                                        <textarea value={medicalRecordForm.notes} onChange={(e) => setMedicalRecordForm({...medicalRecordForm, notes: e.target.value})}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none" rows="2" />
                                    </div>
                                    <div className="flex gap-3 pt-4">
                                        <button type="button" onClick={closeModal} className="flex-1 px-4 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 font-semibold">Batal</button>
                                        <button type="submit" className="flex-1 px-4 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl hover:from-emerald-600 hover:to-teal-700 font-semibold shadow-lg">Simpan</button>
                                    </div>
                                </form>
                            )}

                            {modalType === 'viewMedicalRecord' && selectedItem && (
                                <div className="space-y-6">
                                    <div className="bg-gray-50 rounded-xl p-4">
                                        <h4 className="font-bold text-gray-800 mb-3">Informasi Pasien</h4>
                                        <div className="space-y-2">
                                            {(() => {
                                                const patient = patients.find(p => p.id === selectedItem.patientId);
                                                return (
                                                    <>
                                                        <p><span className="font-semibold">Nama:</span> {patient?.name}</p>
                                                        <p><span className="font-semibold">Tanggal Lahir:</span> {patient?.dob}</p>
                                                        <p><span className="font-semibold">Jenis Kelamin:</span> {patient?.gender}</p>
                                                        <p><span className="font-semibold">Golongan Darah:</span> {patient?.bloodType}</p>
                                                    </>
                                                );
                                            })()}
                                        </div>
                                    </div>

                                    <div className="bg-gray-50 rounded-xl p-4">
                                        <h4 className="font-bold text-gray-800 mb-3">Detail Pemeriksaan</h4>
                                        <div className="space-y-2">
                                            <p><span className="font-semibold">Tanggal:</span> {selectedItem.date}</p>
                                            <p><span className="font-semibold">Dokter:</span> {users.find(u => u.id === selectedItem.doctorId)?.name}</p>
                                            <p><span className="font-semibold">Diagnosis:</span> {selectedItem.diagnosis}</p>
                                            <p><span className="font-semibold">Tindakan/Pengobatan:</span> {selectedItem.treatment}</p>
                                            {selectedItem.notes && <p><span className="font-semibold">Catatan:</span> {selectedItem.notes}</p>}
                                        </div>
                                    </div>

                                    <button onClick={closeModal} className="w-full px-4 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl hover:from-emerald-600 hover:to-teal-700 font-semibold shadow-lg">Tutup</button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

ReactDOM.render(<SIMRSApp />, document.getElementById('root'));
