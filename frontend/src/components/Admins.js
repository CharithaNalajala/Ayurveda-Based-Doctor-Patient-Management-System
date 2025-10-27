// import React, { useState, useEffect } from 'react';
// import { Calendar, Clock, FileText, User, Users, ChevronDown, Home, UserCircle, Calendar as CalendarIcon, Eye, EyeOff, Hospital, Stethoscope, Activity, DollarSign, UserPlus, ShieldCheck } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';

// const Button = ({ children, variant = 'primary', className = '', ...props }) => (
//   <button
//     className={`inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-md shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${
//       variant === 'primary'
//         ? 'text-white bg-blue-600 hover:bg-blue-700 focus:ring-blue-500'
//         : variant === 'outline'
//         ? 'text-blue-600 border-blue-600 hover:bg-blue-50 focus:ring-blue-500'
//         : 'text-blue-600 border-blue-600 hover:bg-blue-50 focus:ring-blue-500'
//     } ${className}`}
//     {...props}
//   >
//     {children}
//   </button>
// );

// const Card = ({ children, className = '' }) => (
//   <div className={`bg-white rounded-lg shadow-md ${className}`}>
//     {children}
//   </div>
// );

// const CardHeader = ({ children, icon: Icon }) => (
//   <div className="px-4 py-5 border-b border-gray-200 sm:px-6 flex items-center justify-between">
//     {children}
//     {Icon && <Icon className="h-5 w-5 text-blue-600 ml-2" />}
//   </div>
// );

// const CardTitle = ({ children }) => (
//   <h3 className="text-lg leading-6 font-medium text-gray-900">{children}</h3>
// );

// const CardContent = ({ children }) => (
//   <div className="px-4 py-5 sm:p-6">{children}</div>
// );

// const CardFooter = ({ children }) => (
//   <div className="px-4 py-4 sm:px-6">{children}</div>
// );

// const Input = ({ ...props }) => (
//   <input
//     className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md px-1 h-6"
//     {...props}
//   />
// );

// const Label = ({ children, htmlFor }) => (
//   <label htmlFor={htmlFor} className="block text-sm font-medium text-gray-700">
//     {children}
//   </label>
// );

// const Select = ({ children, ...props }) => (
//   <select
//     className="mt-1 block w-full pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
//     {...props}
//   >
//     {children}
//   </select>
// );

// export default function AdminDashboard() {
//   const [showDoctors, setShowDoctors] = useState(false);
//   const [showPatients, setShowPatients] = useState(false);
//   const [activeTab, setActiveTab] = useState('Dashboard');
//   const [isEditing, setIsEditing] = useState(false);
//   const [adminInfo, setAdminInfo] = useState(null);
//   const [editedInfo, setEditedInfo] = useState(null);
//   const [doctorData, setDoctorData] = useState({
//     firstName: '',
//     lastName: '',
//     email: '',
//     specialty: '',
//     licenseNumber: '',
//     phoneNumber: '',
//     password: ''
//   });
//   const [adminData, setAdminData] = useState({
//     firstName: '',
//     lastName: '',
//     email: '',
//     password: '',
//     confirmPassword: ''
//   });
//   const [showDoctorPassword, setShowDoctorPassword] = useState(false);
//   const [showAdminPassword, setShowAdminPassword] = useState(false);
//   const [totalDoctors, setTotalDoctors] = useState(0);
//   const [totalPatients, setTotalPatients] = useState(0);
//   const [doctorOverview, setDoctorOverview] = useState([]);
//   const [patientOverview, setPatientOverview] = useState([]);
//   const [hospitalCapacity] = useState(10000);
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchAdminProfile();
//     fetchTotalDoctors();
//     fetchTotalPatients();
//     fetchDoctorOverview();
//     fetchPatientOverview();
//   }, []);

//   const fetchAdminProfile = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) {
//         // Handle not authenticated case
//         return;
//       }
//       const response = await fetch('http://localhost:5000/api/admin/profile', {
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       });
//       if (response.ok) {
//         const data = await response.json();
//         setAdminInfo(data);
//         setEditedInfo(data);
//       } else {
//         // Handle error
//         console.error('Failed to fetch admin profile');
//       }
//     } catch (error) {
//       console.error('Error fetching admin profile:', error);
//     }
//   };

//   const fetchTotalDoctors = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) {
//         return;
//       }
//       const response = await fetch('http://localhost:5000/api/admin/total-doctors', {
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       });
//       if (response.ok) {
//         const data = await response.json();
//         setTotalDoctors(data.totalDoctors);
//       } else {
//         console.error('Failed to fetch total doctors');
//       }
//     } catch (error) {
//       console.error('Error fetching total doctors:', error);
//     }
//   };

//   const fetchTotalPatients = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) {
//         return;
//       }
//       const response = await fetch('http://localhost:5000/api/admin/total-patients', {
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       });
//       if (response.ok) {
//         const data = await response.json();
//         setTotalPatients(data.totalPatients);
//       } else {
//         console.error('Failed to fetch total patients');
//       }
//     } catch (error) {
//       console.error('Error fetching total patients:', error);
//     }
//   };

//   const fetchDoctorOverview = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) {
//         return;
//       }
//       const response = await fetch('http://localhost:5000/api/admin/doctor-overview', {
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       });
//       if (response.ok) {
//         const data = await response.json();
//         setDoctorOverview(data);
//       } else {
//         console.error('Failed to fetch doctor overview');
//       }
//     } catch (error) {
//       console.error('Error fetching doctor overview:', error);
//     }
//   };

//   const fetchPatientOverview = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) {
//         return;
//       }
//       const response = await fetch('http://localhost:5000/api/admin/patient-overview', {
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       });
//       if (response.ok) {
//         const data = await response.json();
//         setPatientOverview(data);
//       } else {
//         console.error('Failed to fetch patient overview');
//       }
//     } catch (error) {
//       console.error('Error fetching patient overview:', error);
//     }
//   };

//   const renderDashboard = () => {
//     const occupancyRate = ((totalPatients / hospitalCapacity) * 100).toFixed(2);
//     return (
//       <>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           <Card>
//             <CardHeader icon={Stethoscope}>
//               <CardTitle className="text-sm font-medium">Total Doctors</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold">{totalDoctors}</div>
//               <p className="text-xs text-gray-500">Active medical staff</p>
//             </CardContent>
//           </Card>
//           <Card>
//             <CardHeader icon={Users}>
//               <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold">{totalPatients}</div>
//               <p className="text-xs text-gray-500">Currently admitted</p>
//             </CardContent>
//           </Card>
//           <Card>
//             <CardHeader icon={Activity}>
//               <CardTitle className="text-sm font-medium">Hospital Occupancy</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold">{occupancyRate}%</div>
//               <p className="text-xs text-gray-500">Bed occupancy rate</p>
//             </CardContent>
//           </Card>
//         </div>
//         <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
//           <Card>
//             <CardHeader icon={Stethoscope}>
//               <CardTitle className="text-sm font-medium">Doctor Overview</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold">{doctorOverview.length}</div>
//               <p className="text-xs text-gray-500">Total doctors on staff</p>
//             </CardContent>
//             <CardFooter className="p-2">
//               <Button 
//                 variant="ghost" 
//                 className="w-full text-sm text-gray-500 hover:text-gray-900 transition-colors"
//                 onClick={() => setShowDoctors(!showDoctors)}
//               >
//                 {showDoctors ? "Hide" : "View All"} Doctors
//                 <ChevronDown className={`h-4 w-4 ml-2 transition-transform ${showDoctors ? "rotate-180" : ""}`} />
//               </Button>
//             </CardFooter>
//             {showDoctors && (
//               <div className="px-4 pb-4">
//                 {doctorOverview.map((doctor, index) => (
//                   <div key={index} className="flex justify-between items-center py-2 border-t">
//                     <div>
//                       <p className="text-sm font-medium">{doctor.name}</p>
//                       <p className="text-xs text-gray-500">{doctor.specialty}</p>
//                     </div>
//                     <p className="text-sm">{doctor.patients} patients</p>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </Card>
//           <Card>
//             <CardHeader icon={Users}>
//               <CardTitle className="text-sm font-medium">Patient Overview</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold">{patientOverview.length}</div>
//               <p className="text-xs text-gray-500">Total admitted patients</p>
//             </CardContent>
//             <CardFooter className="p-2">
//               <Button 
//                 variant="ghost" 
//                 className="w-full text-sm text-gray-500 hover:text-gray-900 transition-colors"
//                 onClick={() => setShowPatients(!showPatients)}
//               >
//                 {showPatients ? "Hide" : "View All"} Patients
//                 <ChevronDown className={`h-4 w-4 ml-2 transition-transform ${showPatients ? "rotate-180" : ""}`} />
//               </Button>
//             </CardFooter>
//             {showPatients && (
//               <div className="px-4 pb-4">
//                 {patientOverview.map((patient, index) => (
//                   <div key={index} className="py-2 border-t">
//                     <p className="text-sm font-medium">{patient.name}</p>
//                     <p className="text-xs text-gray-500">
//                       Total Appointments: {patient.appointments}
//                     </p>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </Card>
//         </div>
//         <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
//           <Card>
//             <CardHeader>
//               <CardTitle>Recent Activity</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <ul className="space-y-2">
//                 <li className="flex items-center space-x-2">
//                   <UserPlus className="h-4 w-4 text-blue-600" />
//                   <span>New doctor onboarded: Dr. Emily Taylor</span>
//                 </li>
//                 <li className="flex items-center space-x-2">
//                   <Activity className="h-4 w-4 text-blue-600" />
//                   <span>Emergency ward capacity increased by 10 beds</span>
//                 </li>
//                 <li className="flex items-center space-x-2">
//                   <DollarSign className="h-4 w-4 text-blue-600" />
//                   <span>Monthly budget report generated</span>
//                 </li>
//               </ul>
//             </CardContent>
//           </Card>
//           <Card>
//             <CardHeader>
//               <CardTitle>Upcoming Tasks</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <ul className="space-y-2">
//                 <li className="flex items-center space-x-2">
//                   <Calendar className="h-4 w-4 text-blue-600" />
//                   <span>Staff performance review - Next week</span>
//                 </li>
//                 <li className="flex items-center space-x-2">
//                   <FileText className="h-4 w-4 text-blue-600" />
//                   <span>Update hospital policies - Due in 3 days</span>
//                 </li>
//                 <li className="flex items-center space-x-2">
//                   <Users className="h-4 w-4 text-blue-600" />
//                   <span>Department heads meeting - Tomorrow, 10:00 AM</span>
//                 </li>
//               </ul>
//             </CardContent>
//           </Card>
//         </div>
//       </>
//     );
//   };

//   const renderProfile = () => {
//     if (!adminInfo) {
//       return <div>Loading profile...</div>;
//     }

//     const handleInputChange = (e) => {
//       const { name, value } = e.target;
//       setEditedInfo(prev => ({ ...prev, [name]: value }));
//     };

//     const handleSave = async () => {
//       try {
//         const token = localStorage.getItem('token');
//         if (!token) {
//           navigate('/login');
//           return;
//         }
//         const response = await fetch('http://localhost:5000/api/admin/profile', {
//           method: 'PUT',
//           headers: {
//             'Content-Type': 'application/json',
//             'Authorization': `Bearer ${token}`
//           },
//           body: JSON.stringify({
//             firstName: editedInfo.firstName,
//             lastName: editedInfo.lastName,
//             email: editedInfo.email
//           })
//         });
//         if (response.ok) {
//           const updatedAdmin = await response.json();
//           setAdminInfo(updatedAdmin.admin);
//           setIsEditing(false);
//         } else {
//           const errorData = await response.json();
//           alert(`Error: ${errorData.error}`);
//         }
//       } catch (error) {
//         alert('An error occurred. Please try again.');
//       }
//     };

//     return (
//       <Card className="w-full max-w-2xl mx-auto">
//         <CardHeader>
//           <CardTitle>Admin Profile</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <form className="space-y-4">
//             <div className="grid grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label htmlFor="firstName">First Name</Label>
//                 <Input
//                   id="firstName"
//                   name="firstName"
//                   value={isEditing ? editedInfo.firstName : adminInfo.firstName}
//                   onChange={handleInputChange}
//                   readOnly={!isEditing}
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="lastName">Last Name</Label>
//                 <Input
//                   id="lastName"
//                   name="lastName"
//                   value={isEditing ? editedInfo.lastName : adminInfo.lastName}
//                   onChange={handleInputChange}
//                   readOnly={!isEditing}
//                 />
//               </div>
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="email">Email</Label>
//               <Input
//                 id="email"
//                 name="email"
//                 type="email"
//                 value={isEditing ? editedInfo.email : adminInfo.email}
//                 onChange={handleInputChange}
//                 readOnly={!isEditing}
//               />
//             </div>
//           </form>
//         </CardContent>
//         <CardFooter>
//           {isEditing ? (
//             <>
//               <Button onClick={handleSave} className="mr-2">Save</Button>
//               <Button onClick={() => setIsEditing(false)} variant="outline">Cancel</Button>
//             </>
//           ) : (
//             <Button onClick={() => setIsEditing(true)} className="ml-auto">Edit Profile</Button>
//           )}
//         </CardFooter>
//       </Card>
//     );
//   };

//   const renderAddDoctor = () => {
//     const handleInputChange = (e) => {
//       const { name, value } = e.target;
//       setDoctorData(prev => ({ ...prev, [name]: value }));
//     };

//     const handleSubmit = async (e) => {
//       e.preventDefault();
//       try {
//         const token = localStorage.getItem('token');
//         if (!token) {
//           alert('You are not authenticated. Please log in.');
//           return;
//         }
//         const response = await fetch('http://localhost:5000/api/admin/add-doctor', {
//           method: 'POST',
//           headers: {
//             'Content-Type': 'application/json',
//             'Authorization': `Bearer ${token}`
//           },
//           body: JSON.stringify(doctorData)
//         });
//         if (response.ok) {
//           alert('Doctor added successfully');
//           setDoctorData({
//             firstName: '',
//             lastName: '',
//             email: '',
//             specialty: '',
//             licenseNumber: '',
//             phoneNumber: '',
//             password: ''
//           });
//         } else if (response.status === 401) {
//           alert('Your session has expired. Please log in again.');
//           // Redirect to login page or handle re-authentication
//         } else {
//           const errorData = await response.json();
//           alert(`Error: ${errorData.error}`);
//         }
//       } catch (error) {
//         alert('An error occurred. Please try again.');
//       }
//     };

//     return (
//       <Card className="w-full max-w-2xl mx-auto">
//         <CardHeader>
//           <CardTitle>Add New Doctor</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <form onSubmit={handleSubmit} className="space-y-4">
//             <div className="grid grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label htmlFor="firstName">First Name</Label>
//                 <Input id="firstName" name="firstName" value={doctorData.firstName} onChange={handleInputChange} required />
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="lastName">Last Name</Label>
//                 <Input id="lastName" name="lastName" value={doctorData.lastName} onChange={handleInputChange} required />
//               </div>
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="email">Email</Label>
//               <Input id="email" name="email" type="email" value={doctorData.email} onChange={handleInputChange} required />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="specialty">Specialty</Label>
//               <Select id="specialty" name="specialty" value={doctorData.specialty} onChange={handleInputChange} required>
//                 <option value="">Choose a specialty</option>
//                 <option value="cardiology">Cardiology</option>
//                 <option value="neurology">Neurology</option>
//                 <option value="pediatrics">Pediatrics</option>
//                 <option value="oncology">Oncology</option>
//                 <option value="orthopedics">Orthopedics</option>
//               </Select>
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="licenseNumber">License Number</Label>
//               <Input id="licenseNumber" name="licenseNumber" value={doctorData.licenseNumber} onChange={handleInputChange} required />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="phoneNumber">Phone Number</Label>
//               <Input id="phoneNumber" name="phoneNumber" type="tel" value={doctorData.phoneNumber} onChange={handleInputChange} required />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="password">Password</Label>
//               <div className="relative">
//                 <Input
//                   id="password"
//                   name="password"
//                   type={showDoctorPassword ? "text" : "password"}
//                   value={doctorData.password}
//                   onChange={handleInputChange}
//                   required
//                 />
//                 <Button
//                   type="button"
//                   variant="ghost"
//                   className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
//                   onClick={() => setShowDoctorPassword(!showDoctorPassword)}
//                 >
//                   {showDoctorPassword ? (
//                     <EyeOff className="h-4 w-4 text-gray-500" />
//                   ) : (
//                     <Eye className="h-4 w-4 text-gray-500" />
//                   )}
//                   <span className="sr-only">
//                     {showDoctorPassword ? "Hide password" : "Show password"}
//                   </span>
//                 </Button>
//               </div>
//             </div>
//             <Button type="submit" className="ml-auto">Add Doctor</Button>
//           </form>
//         </CardContent>
//       </Card>
//     );
//   };

//   const renderAddAdmin = () => {
//     const handleInputChange = (e) => {
//       const { name, value } = e.target;
//       setAdminData(prev => ({ ...prev, [name]: value }));
//     };

//     const handleSubmit = async (e) => {
//       e.preventDefault();
//       if (adminData.password !== adminData.confirmPassword) {
//         alert("Passwords don't match");
//         return;
//       }
//       try {
//         const token = localStorage.getItem('token');
//         if (!token) {
//           alert('You are not authenticated. Please log in.');
//           return;
//         }
//         const response = await fetch('http://localhost:5000/api/admin/add-admin', {
//           method: 'POST',
//           headers: {
//             'Content-Type': 'application/json',
//             'Authorization': `Bearer ${token}`
//           },
//           body: JSON.stringify(adminData)
//         });
//         if (response.ok) {
//           alert('Admin added successfully');
//           setAdminData({
//             firstName: '',
//             lastName: '',
//             email: '',
//             password: '',
//             confirmPassword: ''
//           });
//         } else if (response.status === 401) {
//           alert('Your session has expired. Please log in again.');
//           // Redirect to login page or handle re-authentication
//         } else {
//           const errorData = await response.json();
//           alert(`Error: ${errorData.error}`);
//         }
//       } catch (error) {
//         alert('An error occurred. Please try again.');
//       }
//     };

//     return (
//       <Card className="w-full max-w-2xl mx-auto">
//         <CardHeader>
//           <CardTitle>Add New Admin</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <form onSubmit={handleSubmit} className="space-y-4">
//             <div className="grid grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label htmlFor="firstName">First Name</Label>
//                 <Input id="firstName" name="firstName" value={adminData.firstName} onChange={handleInputChange} required />
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="lastName">Last Name</Label>
//                 <Input id="lastName" name="lastName" value={adminData.lastName} onChange={handleInputChange} required />
//               </div>
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="email">Email</Label>
//               <Input id="email" name="email" type="email" value={adminData.email} onChange={handleInputChange} required />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="password">Password</Label>
//               <div className="relative">
//                 <Input
//                   id="password"
//                   name="password"
//                   type={showAdminPassword ? "text" : "password"}
//                   value={adminData.password}
//                   onChange={handleInputChange}
//                   required
//                 />
//                 <Button
//                   type="button"
//                   variant="ghost"
//                   className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
//                   onClick={() => setShowAdminPassword(!showAdminPassword)}
//                 >
//                   {showAdminPassword ? (
//                     <EyeOff className="h-4 w-4 text-gray-500" />
//                   ) : (
//                     <Eye className="h-4 w-4 text-gray-500" />
//                   )}
//                   <span className="sr-only">
//                     {showAdminPassword ? "Hide password" : "Show password"}
//                   </span>
//                 </Button>
//               </div>
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="confirmPassword">Confirm Password</Label>
//               <div className="relative">
//                 <Input
//                   id="confirmPassword"
//                   name="confirmPassword"
//                   type={showAdminPassword ? "text" : "password"}
//                   value={adminData.confirmPassword}
//                   onChange={handleInputChange}
//                   required
//                 />
//               </div>
//             </div>
//             <Button type="submit" className="ml-auto">Add Admin</Button>
//           </form>
//         </CardContent>
//       </Card>
//     );
//   };

//   return (
//     <div className="min-h-screen bg-blue-600">
//       <header className="bg-white p-4 flex justify-between items-center">
//         <div className="flex items-center space-x-2">
//           <Hospital className="h-6 w-6 text-blue-600" />
//           <span className="font-bold text-xl">Hospital Management System</span>
//         </div>
//         <Button variant="outline" onClick={() => navigate('/')}>Sign Out</Button>
//       </header>
//       <nav className="bg-blue-700 text-white p-4">
//         <ul className="flex space-x-4 justify-center">
//           <li>
//             <Button
//               variant={activeTab === 'Dashboard' ? "outline" : "ghost"}
//               className={`hover:bg-white hover:text-blue-600 ${activeTab === 'Dashboard' ? 'bg-white text-blue-600' : 'text-white'}`}
//               onClick={() => setActiveTab('Dashboard')}
//             >
//               <Home className="w-4 h-4 mr-2" />
//               Dashboard
//             </Button>
//           </li>
//           <li>
//             <Button
//               variant={activeTab === 'Profile' ? "outline" : "ghost"}
//               className={`hover:bg-white hover:text-blue-600 ${activeTab === 'Profile' ? 'bg-white text-blue-600' : 'text-white'}`}
//               onClick={() => setActiveTab('Profile')}
//             >
//               <UserCircle className="w-4 h-4 mr-2" />
//               Profile
//             </Button>
//           </li>
//           <li>
//             <Button
//               variant={activeTab === 'Add Doctor' ? "outline" : "ghost"}
//               className={`hover:bg-white hover:text-blue-600 ${activeTab === 'Add Doctor' ? 'bg-white text-blue-600' : 'text-white'}`}
//               onClick={() => setActiveTab('Add Doctor')}
//             >
//               <UserPlus className="w-4 h-4 mr-2" />
//               Add Doctor
//             </Button>
//           </li>
//           <li>
//             <Button
//               variant={activeTab === 'Add Admin' ? "outline" : "ghost"}
//               className={`hover:bg-white hover:text-blue-600 ${activeTab === 'Add Admin' ? 'bg-white text-blue-600' : 'text-white'}`}
//               onClick={() => setActiveTab('Add Admin')}
//             >
//               <ShieldCheck className="w-4 h-4 mr-2" />
//               Add Admin
//             </Button>
//           </li>
//         </ul>
//       </nav>
//       <main className="container mx-auto px-4 py-8">
//         <h1 className="text-4xl font-bold text-white mb-8">Welcome, {adminInfo ? `${adminInfo.firstName} ${adminInfo.lastName}` : 'Admin'}</h1>
//         {activeTab === 'Dashboard' && renderDashboard()}
//         {activeTab === 'Profile' && renderProfile()}
//         {activeTab === 'Add Doctor' && renderAddDoctor()}
//         {activeTab === 'Add Admin' && renderAddAdmin()}
//       </main>
//     </div>
//   );
// }
import React, { useState, useEffect } from 'react';
import { Calendar, Clock, FileText, User, Users, ChevronDown, Home, UserCircle, Activity, DollarSign, UserPlus, ShieldCheck, Leaf, Stethoscope, Droplet, Utensils, Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// --- CSS Styles for the Ayurveda Admin Theme ---
const AyurvedaStyles = () => (
  <style>
    {`
    /* Defining the new colors from the Doctor Dashboard image */
    :root {
      --ayurveda-dark-green: #388e3c;
      --ayurveda-light-green: #f1f8e9;
      --ayurveda-accent: #689f38;
      --text-dark: #212121;
      --text-light: #ffffff;
      --shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      --border-color: #e0e0e0;
    }

    /* General Layout */
    .min-h-screen { min-height: 100vh; }
    .ayurveda-bg { background-color: var(--ayurveda-light-green); }
    .header-bg { background-color: var(--ayurveda-dark-green); }
    .container { max-width: 1200px; margin: 0 auto; padding: 0 1rem; }
    .py-8 { padding-top: 2rem; padding-bottom: 2rem; }
    .mb-8 { margin-bottom: 2rem; }
    .mt-8 { margin-top: 2rem; }
    .mx-auto { margin-left: auto; margin-right: auto; }
    .max-w-2xl { max-width: 42rem; }
    .space-y-4 > * + * { margin-top: 1rem; }
    .space-y-2 > * + * { margin-top: 0.5rem; }
    .space-x-4 > * + * { margin-left: 1rem; }
    .space-x-2 > * + * { margin-left: 0.5rem; }
    .grid-cols-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .grid-cols-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .gap-4 { gap: 1rem; }
    .gap-6 { gap: 1.5rem; }
    
    /* Header and Nav */
    .header { 
      background-color: var(--ayurveda-dark-green); 
      padding: 1rem; 
      display: flex; 
      justify-content: space-between; 
      align-items: center; 
      color: var(--text-light); 
    }
    .header-title { font-weight: bold; font-size: 1.25rem; color: var(--text-light); }
    .nav { 
      background-color: var(--ayurveda-light-green); 
      border-bottom: 1px solid var(--border-color); 
      padding: 0.5rem 1rem; 
    }
    .nav-list { display: flex; justify-content: center; list-style: none; padding: 0; margin: 0; }
    
    /* Typography */
    .text-4xl { font-size: 2.25rem; }
    .text-2xl { font-size: 1.5rem; }
    .font-bold { font-weight: 700; }
    .text-xl { font-size: 1.25rem; }
    .text-lg { font-size: 1.125rem; }
    .text-sm { font-size: 0.875rem; }
    .text-xs { font-size: 0.75rem; }
    .text-center { text-align: center; }
    .text-light { color: var(--text-light); }
    .text-dark { color: var(--text-dark); }
    .text-gray-700 { color: #4a5568; }
    .text-gray-500 { color: #757575; }
    .font-medium { font-weight: 500; }

    /* Buttons */
    .button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0.5rem 1rem;
      font-size: 0.875rem;
      font-weight: 500;
      border-radius: 0.25rem;
      box-shadow: var(--shadow);
      transition: all 150ms ease-in-out;
      cursor: pointer;
      border: 1px solid transparent;
      text-decoration: none;
      position: relative;
    }

    .button.primary {
      color: var(--text-light);
      background-color: var(--ayurveda-dark-green);
      border-color: var(--ayurveda-dark-green);
    }

    .button.primary:hover {
      background-color: #2e7d32;
    }
    
    .button.outline {
      color: var(--ayurveda-dark-green);
      background-color: var(--text-light);
      border-color: var(--ayurveda-dark-green);
    }

    .button.outline:hover {
      background-color: #e8f5e9;
    }

    .button.ghost {
      color: var(--ayurveda-dark-green);
      background-color: transparent;
      box-shadow: none;
    }

    .button.ghost:hover {
      background-color: #e8f5e9;
    }
    
    /* Nav Buttons Specific */
    .nav-list .button {
      border-radius: 0.5rem;
      box-shadow: none;
      padding: 0.5rem 1rem;
    }
    
    .nav-list .button.outline, 
    .nav-list .button.active {
      color: var(--text-light);
      background-color: var(--ayurveda-dark-green);
      border-color: var(--ayurveda-dark-green);
    }

    .nav-list .button.ghost {
      color: var(--ayurveda-dark-green);
    }

    .nav-list .button.ghost:hover {
      background-color: #c8e6c9; 
    }

    /* Cards */
    .card {
      background-color: var(--text-light);
      border-radius: 0.5rem;
      box-shadow: var(--shadow);
      border: 1px solid var(--border-color);
    }

    .card-header {
      padding: 1.25rem 1.5rem;
      border-bottom: 1px solid var(--border-color);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .card-title {
      font-size: 1.125rem;
      line-height: 1.5rem;
      font-weight: 500;
      color: var(--text-dark);
    }
    
    .card-icon {
      height: 1.25rem;
      width: 1.25rem;
      color: var(--ayurveda-dark-green);
      margin-left: 0.5rem;
    }

    .card-content {
      padding: 1.25rem 1.5rem;
    }
    
    .card-footer {
      padding: 1rem 1.5rem;
    }
    
    /* Forms */
    .form-label {
      display: block;
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--text-dark);
    }
    
    .form-input, 
    .form-select {
      margin-top: 0.25rem;
      display: block;
      width: 100%;
      font-size: 0.875rem;
      border: 1px solid #bdbdbd;
      border-radius: 0.375rem;
      padding: 0.5rem;
      height: 2.5rem; 
      transition: border-color 150ms ease-in-out, box-shadow 150ms ease-in-out;
      background-color: var(--text-light);
    }
    
    .form-select {
      padding-right: 2.5rem;
    }

    .form-input:focus, 
    .form-select:focus {
      outline: none;
      border-color: var(--ayurveda-dark-green);
      box-shadow: 0 0 0 1px var(--ayurveda-dark-green);
    }

    /* Utility Classes */
    .relative { position: relative; }
    .absolute { position: absolute; }
    .right-0 { right: 0; }
    .top-0 { top: 0; }
    .h-full { height: 100%; }
    .h-4 { height: 1rem; }
    .h-6 { height: 1.5rem; }
    .w-4 { width: 1rem; }
    .w-6 { width: 1.5rem; }
    .w-full { width: 100%; }
    .px-3 { padding-left: 0.75rem; padding-right: 0.75rem; }
    .px-4 { padding-left: 1rem; padding-right: 1rem; }
    .py-2 { padding-top: 0.5rem; padding-bottom: 0.5rem; }
    .pb-4 { padding-bottom: 1rem; }
    .ml-2 { margin-left: 0.5rem; }
    .mr-2 { margin-right: 0.5rem; }
    .ml-auto { margin-left: auto; }
    .p-2 { padding: 0.5rem; }
    
    .hover\\:bg-transparent:hover { background-color: transparent; }
    .hover\\:text-dark:hover { color: var(--text-dark); }
    .transition-colors { transition-property: color; }
    .transition-transform { transition-property: transform; }
    .rotate-180 { transform: rotate(180deg); }
    
    .sr-only { 
      border: 0; 
      clip: rect(0, 0, 0, 0); 
      height: 1px; 
      margin: -1px; 
      overflow: hidden; 
      padding: 0; 
      position: absolute; 
      width: 1px; 
    }

    .flex { display: flex; }
    .items-center { align-items: center; }
    .justify-between { justify-content: space-between; }
    .border-t { border-top: 1px solid var(--border-color); }
    `}
  </style>
);

// --- Reusable Themed Components ---
const Button = ({ children, variant = 'primary', className = '', ...props }) => (
  <button className={`button ${variant} ${className}`} {...props}>
    {children}
  </button>
);

const Card = ({ children, className = '' }) => (
  <div className={`card ${className}`}>
    {children}
  </div>
);

const CardHeader = ({ children, icon: Icon }) => (
  <div className="card-header">
    {children}
    {Icon && <Icon className="card-icon ml-2" />}
  </div>
);

const CardTitle = ({ children }) => (
  <h3 className="card-title">{children}</h3>
);

const CardContent = ({ children }) => (
  <div className="card-content">{children}</div>
);

const CardFooter = ({ children }) => (
  <div className="card-footer">{children}</div>
);

const Input = ({ ...props }) => (
  <input className="form-input" {...props} />
);

const Label = ({ children, htmlFor }) => (
  <label htmlFor={htmlFor} className="form-label">
    {children}
  </label>
);

const Select = ({ children, ...props }) => (
  <select className="form-select" {...props}>
    {children}
  </select>
);

// --- Main Component ---
export default function AdminDashboard() {
  const [showDoctors, setShowDoctors] = useState(false);
  const [showPatients, setShowPatients] = useState(false);
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [isEditing, setIsEditing] = useState(false);
  const [adminInfo, setAdminInfo] = useState(null);
  const [editedInfo, setEditedInfo] = useState(null);
  const [doctorData, setDoctorData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    specialty: '',
    licenseNumber: '',
    phoneNumber: '',
    password: ''
  });
  const [adminData, setAdminData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showDoctorPassword, setShowDoctorPassword] = useState(false);
  const [showAdminPassword, setShowAdminPassword] = useState(false);
  const [totalDoctors, setTotalDoctors] = useState(0);
  const [totalPatients, setTotalPatients] = useState(0);
  const [doctorOverview, setDoctorOverview] = useState([]);
  const [patientOverview, setPatientOverview] = useState([]);
  const [centerCapacity] = useState(1000);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAdminProfile();
    fetchTotalDoctors();
    fetchTotalPatients();
    fetchDoctorOverview();
    fetchPatientOverview();
  }, []);
  
  // --- API Functions ---
  const fetchAdminProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;
      
      const response = await fetch('http://localhost:5000/api/admin/profile', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (response.ok) {
        const data = await response.json();
        setAdminInfo(data);
        setEditedInfo(data);
      } else {
        console.error('Failed to fetch admin profile');
      }
    } catch (error) {
      console.error('Error fetching admin profile:', error);
    }
  };

  const fetchTotalDoctors = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;
      
      const response = await fetch('http://localhost:5000/api/admin/total-doctors', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (response.ok) {
        const data = await response.json();
        setTotalDoctors(data.totalDoctors);
      } else {
        console.error('Failed to fetch total doctors');
      }
    } catch (error) {
      console.error('Error fetching total doctors:', error);
    }
  };

  const fetchTotalPatients = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;
      
      const response = await fetch('http://localhost:5000/api/admin/total-patients', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (response.ok) {
        const data = await response.json();
        setTotalPatients(data.totalPatients);
      } else {
        console.error('Failed to fetch total patients');
      }
    } catch (error) {
      console.error('Error fetching total patients:', error);
    }
  };

  const fetchDoctorOverview = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;
      
      const response = await fetch('http://localhost:5000/api/admin/doctor-overview', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (response.ok) {
        const data = await response.json();
        setDoctorOverview(data);
      } else {
        console.error('Failed to fetch doctor overview');
      }
    } catch (error) {
      console.error('Error fetching doctor overview:', error);
    }
  };

  const fetchPatientOverview = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;
      
      const response = await fetch('http://localhost:5000/api/admin/patient-overview', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (response.ok) {
        const data = await response.json();
        setPatientOverview(data);
      } else {
        console.error('Failed to fetch patient overview');
      }
    } catch (error) {
      console.error('Error fetching patient overview:', error);
    }
  };

  // --- Render Functions ---
  const renderDashboard = () => {
    const occupancyRate = ((totalPatients / centerCapacity) * 100).toFixed(2);
    
    return (
      <>
        <div className="grid-cols-3 gap-6">
          <Card>
            <CardHeader icon={Stethoscope}>
              <CardTitle className="text-sm font-medium">Total Practitioners</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-dark">{totalDoctors}</div>
              <p className="text-xs text-gray-500">Active wellness staff</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader icon={Users}>
              <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-dark">{totalPatients}</div>
              <p className="text-xs text-gray-500">Currently receiving care</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader icon={Activity}>
              <CardTitle className="text-sm font-medium">Center Occupancy</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-dark">{occupancyRate}%</div>
              <p className="text-xs text-gray-500">Panchakarma bed occupancy</p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 grid-cols-2 gap-6">
          <Card>
            <CardHeader icon={Stethoscope}>
              <CardTitle className="text-sm font-medium">Practitioner Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-dark">{doctorOverview.length}</div>
              <p className="text-xs text-gray-500">Total Ayurvedic staff</p>
            </CardContent>
            <CardFooter className="p-2">
              <Button 
                variant="ghost" 
                className="w-full text-sm text-gray-500 hover:text-dark transition-colors"
                onClick={() => setShowDoctors(!showDoctors)}
              >
                {showDoctors ? "Hide" : "View All"} Practitioners
                <ChevronDown className={`h-4 w-4 ml-2 transition-transform ${showDoctors ? "rotate-180" : ""}`} />
              </Button>
            </CardFooter>
            {showDoctors && (
              <div className="px-4 pb-4">
                {doctorOverview.map((doctor, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-t">
                    <div>
                      <p className="text-sm font-medium text-dark">{doctor.name}</p>
                      <p className="text-xs text-gray-500">{doctor.specialty}</p>
                    </div>
                    <p className="text-sm text-dark">{doctor.patients} patients</p>
                  </div>
                ))}
              </div>
            )}
          </Card>
          
          <Card>
            <CardHeader icon={Users}>
              <CardTitle className="text-sm font-medium">Patient Wellness Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-dark">{patientOverview.length}</div>
              <p className="text-xs text-gray-500">Total active patient profiles</p>
            </CardContent>
            <CardFooter className="p-2">
              <Button 
                variant="ghost" 
                className="w-full text-sm text-gray-500 hover:text-dark transition-colors"
                onClick={() => setShowPatients(!showPatients)}
              >
                {showPatients ? "Hide" : "View All"} Patients
                <ChevronDown className={`h-4 w-4 ml-2 transition-transform ${showPatients ? "rotate-180" : ""}`} />
              </Button>
            </CardFooter>
            {showPatients && (
              <div className="px-4 pb-4">
                {patientOverview.map((patient, index) => (
                  <div key={index} className="py-2 border-t">
                    <p className="text-sm font-medium text-dark">{patient.name}</p>
                    <p className="text-xs text-gray-500">
                      Total Consultations: {patient.appointments}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        <div className="mt-8 grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Center Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li className="flex items-center space-x-2">
                  <UserPlus className="h-4 w-4 card-icon" />
                  <span className="text-dark">New practitioner onboarded: Dr. Emily Taylor</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Activity className="h-4 w-4 card-icon" />
                  <span className="text-dark">Panchakarma wing refurbished</span>
                </li>
                <li className="flex items-center space-x-2">
                  <DollarSign className="h-4 w-4 card-icon" />
                  <span className="text-dark">Monthly herb inventory cost finalized</span>
                </li>
              </ul>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Tasks</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 card-icon" />
                  <span className="text-dark">Staff dosha assessment - Next week</span>
                </li>
                <li className="flex items-center space-x-2">
                  <FileText className="h-4 w-4 card-icon" />
                  <span className="text-dark">Update wellness protocols - Due in 3 days</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Users className="h-4 w-4 card-icon" />
                  <span className="text-dark">Practitioner meeting - Tomorrow, 10:00 AM</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </>
    );
  };

  const renderProfile = () => {
    if (!adminInfo) {
      return <div className="text-dark text-center py-8">Loading profile...</div>;
    }

    const handleInputChange = (e) => {
      const { name, value } = e.target;
      setEditedInfo(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          alert('You are not authenticated. Please log in.');
          return;
        }
        
        const response = await fetch('http://localhost:5000/api/admin/profile', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            firstName: editedInfo.firstName,
            lastName: editedInfo.lastName,
            email: editedInfo.email
          })
        });
        
        if (response.ok) {
          const updatedAdmin = await response.json();
          setAdminInfo(updatedAdmin.admin);
          setIsEditing(false);
        } else {
          const errorData = await response.json();
          alert(`Error: ${errorData.error}`);
        }
      } catch (error) {
        alert('An error occurred. Please try again.');
      }
    };

    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Admin Profile</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"
                  name="firstName"
                  value={isEditing ? editedInfo.firstName : adminInfo.firstName}
                  onChange={handleInputChange}
                  readOnly={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName"
                  name="lastName"
                  value={isEditing ? editedInfo.lastName : adminInfo.lastName}
                  onChange={handleInputChange}
                  readOnly={!isEditing}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={isEditing ? editedInfo.email : adminInfo.email}
                onChange={handleInputChange}
                readOnly={!isEditing}
              />
            </div>
          </form>
        </CardContent>
        <CardFooter>
          {isEditing ? (
            <>
              <Button onClick={handleSave} className="mr-2">Save</Button>
              <Button onClick={() => setIsEditing(false)} variant="outline">Cancel</Button>
            </>
          ) : (
            <Button onClick={() => setIsEditing(true)} className="ml-auto">Edit Profile</Button>
          )}
        </CardFooter>
      </Card>
    );
  };

  const renderAddDoctor = () => {
    const handleInputChange = (e) => {
      const { name, value } = e.target;
      setDoctorData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          alert('You are not authenticated. Please log in.');
          return;
        }
        
        const response = await fetch('http://localhost:5000/api/admin/add-doctor', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(doctorData)
        });
        
        if (response.ok) {
          alert('Practitioner added successfully');
          setDoctorData({
            firstName: '',
            lastName: '',
            email: '',
            specialty: '',
            licenseNumber: '',
            phoneNumber: '',
            password: ''
          });
        } else if (response.status === 401) {
          alert('Your session has expired. Please log in again.');
        } else {
          const errorData = await response.json();
          alert(`Error: ${errorData.error}`);
        }
      } catch (error) {
        alert('An error occurred. Please try again.');
      }
    };

    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Onboard New Ayurveda Practitioner</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input 
                  id="firstName" 
                  name="firstName" 
                  value={doctorData.firstName} 
                  onChange={handleInputChange} 
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input 
                  id="lastName" 
                  name="lastName" 
                  value={doctorData.lastName} 
                  onChange={handleInputChange} 
                  required 
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                name="email" 
                type="email" 
                value={doctorData.email} 
                onChange={handleInputChange} 
                required 
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="specialty">Ayurvedic Specialization</Label>
              <Select 
                id="specialty" 
                name="specialty" 
                value={doctorData.specialty} 
                onChange={handleInputChange} 
                required
              >
                <option value="">Choose a specialization</option>
                <option value="Panchakarma">Panchakarma</option>
                <option value="Rasayana">Rasayana (Rejuvenation)</option>
                <option value="Dietetics">Ayurveda Dietetics</option>
                <option value="Herbal_Medicine">Herbal Medicine</option>
                <option value="Doshic_Consultation">Doshic Consultation</option>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="licenseNumber">Ayurveda License/Registration Number</Label>
              <Input 
                id="licenseNumber" 
                name="licenseNumber" 
                value={doctorData.licenseNumber} 
                onChange={handleInputChange} 
                required 
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="phoneNumber">Phone Number</Label>
              <Input 
                id="phoneNumber" 
                name="phoneNumber" 
                type="tel" 
                value={doctorData.phoneNumber} 
                onChange={handleInputChange} 
                required 
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password">Temporary Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  name="password"
                  type={showDoctorPassword ? "text" : "password"}
                  value={doctorData.password}
                  onChange={handleInputChange}
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover\:bg-transparent"
                  onClick={() => setShowDoctorPassword(!showDoctorPassword)}
                >
                  {showDoctorPassword ? (
                    <EyeOff className="h-4 w-4 text-gray-500" />
                  ) : (
                    <Eye className="h-4 w-4 text-gray-500" />
                  )}
                  <span className="sr-only">
                    {showDoctorPassword ? "Hide password" : "Show password"}
                  </span>
                </Button>
              </div>
            </div>
            
            <Button type="submit" className="ml-auto">Onboard Practitioner</Button>
          </form>
        </CardContent>
      </Card>
    );
  };

  const renderAddAdmin = () => {
    const handleInputChange = (e) => {
      const { name, value } = e.target;
      setAdminData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      
      if (adminData.password !== adminData.confirmPassword) {
        alert("Passwords don't match");
        return;
      }
      
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          alert('You are not authenticated. Please log in.');
          return;
        }
        
        const response = await fetch('http://localhost:5000/api/admin/add-admin', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(adminData)
        });
        
        if (response.ok) {
          alert('Admin added successfully');
          setAdminData({
            firstName: '',
            lastName: '',
            email: '',
            password: '',
            confirmPassword: ''
          });
        } else if (response.status === 401) {
          alert('Your session has expired. Please log in again.');
        } else {
          const errorData = await response.json();
          alert(`Error: ${errorData.error}`);
        }
      } catch (error) {
        alert('An error occurred. Please try again.');
      }
    };

    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Add New Administrator</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input 
                  id="firstName" 
                  name="firstName" 
                  value={adminData.firstName} 
                  onChange={handleInputChange} 
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input 
                  id="lastName" 
                  name="lastName" 
                  value={adminData.lastName} 
                  onChange={handleInputChange} 
                  required 
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                name="email" 
                type="email" 
                value={adminData.email} 
                onChange={handleInputChange} 
                required 
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  name="password"
                  type={showAdminPassword ? "text" : "password"}
                  value={adminData.password}
                  onChange={handleInputChange}
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover\:bg-transparent"
                  onClick={() => setShowAdminPassword(!showAdminPassword)}
                >
                  {showAdminPassword ? (
                    <EyeOff className="h-4 w-4 text-gray-500" />
                  ) : (
                    <Eye className="h-4 w-4 text-gray-500" />
                  )}
                  <span className="sr-only">
                    {showAdminPassword ? "Hide password" : "Show password"}
                  </span>
                </Button>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showAdminPassword ? "text" : "password"}
                  value={adminData.confirmPassword}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
            
            <Button type="submit" className="ml-auto">Add Admin</Button>
          </form>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen ayurveda-bg">
      <AyurvedaStyles />
      
      <header className="header">
        <div className="flex items-center space-x-2">
          <Leaf className="h-6 w-6 text-light" />
          <span className="header-title">Ayurveda Center Administration</span>
        </div>
        <Button variant="outline" onClick={() => navigate('/')}>Sign Out</Button>
      </header>
      
      <nav className="nav">
        <ul className="nav-list">
          <li>
            <Button
              variant={activeTab === 'Dashboard' ? "outline" : "ghost"}
              className={`nav-button ${activeTab === 'Dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('Dashboard')}
            >
              <Home className="w-4 h-4 mr-2" />
              Dashboard
            </Button>
          </li>
          <li>
            <Button
              variant={activeTab === 'Profile' ? "outline" : "ghost"}
              className={`nav-button ${activeTab === 'Profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('Profile')}
            >
              <UserCircle className="w-4 h-4 mr-2" />
              Profile
            </Button>
          </li>
          <li>
            <Button
              variant={activeTab === 'Add Doctor' ? "outline" : "ghost"}
              className={`nav-button ${activeTab === 'Add Doctor' ? 'active' : ''}`}
              onClick={() => setActiveTab('Add Doctor')}
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Add Practitioner
            </Button>
          </li>
          <li>
            <Button
              variant={activeTab === 'Add Admin' ? "outline" : "ghost"}
              className={`nav-button ${activeTab === 'Add Admin' ? 'active' : ''}`}
              onClick={() => setActiveTab('Add Admin')}
            >
              <ShieldCheck className="w-4 h-4 mr-2" />
              Add Admin
            </Button>
          </li>
        </ul>
      </nav>
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-dark mb-8">
          Welcome, {adminInfo ? `${adminInfo.firstName} ${adminInfo.lastName}` : 'Admin'}
        </h1>
        {activeTab === 'Dashboard' && renderDashboard()}
        {activeTab === 'Profile' && renderProfile()}
        {activeTab === 'Add Doctor' && renderAddDoctor()}
        {activeTab === 'Add Admin' && renderAddAdmin()}
      </main>
    </div>
  );
}