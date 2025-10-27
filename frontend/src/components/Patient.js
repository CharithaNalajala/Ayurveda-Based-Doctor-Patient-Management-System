// import React, { useState, useEffect } from 'react';
// import { Calendar, Clock, FileText, User, Users, ChevronDown, Home, UserCircle, Calendar as CalendarIcon, Eye, EyeOff, Hospital } from 'lucide-react';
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

// export default function PatientDashboard() {
//   const [showAppointments, setShowAppointments] = useState(false);
//   const [showPrescriptions, setShowPrescriptions] = useState(false);
//   const [activeTab, setActiveTab] = useState('Dashboard');
//   const [isEditing, setIsEditing] = useState(false);
//   const [patientInfo, setPatientInfo] = useState(null);
//   const [editedInfo, setEditedInfo] = useState(null);
//   const [doctors, setDoctors] = useState([]);
//   const [appointmentData, setAppointmentData] = useState({
//     doctorId: '',
//     date: '',
//     time: '',
//     reason: ''
//   });
//   const [availableSlots, setAvailableSlots] = useState([]);
//   const [appointments, setAppointments] = useState([]);
//   const [careTeam, setCareTeam] = useState([]);
//   const [prescriptions, setPrescriptions] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchPatientProfile();
//     fetchDoctors();
//     fetchAppointments();
//     fetchCareTeam();
//     fetchPrescriptions();
//   }, []);

//   const fetchPatientProfile = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) {
//         navigate('/login');
//         return;
//       }
//       const response = await fetch('http://localhost:5000/api/patient/profile', {
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       });
//       if (response.ok) {
//         const data = await response.json();
//         setPatientInfo(data);
//         setEditedInfo(data);
//       } else {
//         console.error('Failed to fetch patient profile');
//       }
//     } catch (error) {
//       console.error('Error fetching patient profile:', error);
//     }
//   };

//   const fetchDoctors = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) {
//         navigate('/login');
//         return;
//       }
//       const response = await fetch('http://localhost:5000/api/doctor/all', {
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       });
//       if (response.ok) {
//         const data = await response.json();
//         setDoctors(data);
//       } else {
//         console.error('Failed to fetch doctors');
//       }
//     } catch (error) {
//       console.error('Error fetching doctors:', error);
//     }
//   };

//   const fetchAvailableSlots = async (doctorId, date) => {
//     if (!doctorId || !date) return;
//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`http://localhost:5000/api/patient/available-slots?doctorId=${doctorId}&date=${date}`, {
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       });
//       if (response.ok) {
//         const slots = await response.json();
//         setAvailableSlots(slots);
//       } else {
//         console.error('Failed to fetch available slots');
//       }
//     } catch (error) {
//       console.error('Error fetching available slots:', error);
//     }
//   };

//   const fetchAppointments = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) {
//         navigate('/login');
//         return;
//       }
//       const response = await fetch('http://localhost:5000/api/patient/appointments', {
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       });
//       if (response.ok) {
//         const data = await response.json();
//         console.log('Fetched appointments:', data); // Add this line for debugging
//         setAppointments(data);
//       } else {
//         console.error('Failed to fetch appointments');
//       }
//     } catch (error) {
//       console.error('Error fetching appointments:', error);
//     }
//   };

//   const fetchCareTeam = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) {
//         navigate('/login');
//         return;
//       }
//       const response = await fetch('http://localhost:5000/api/patient/care-team', {
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       });
//       if (response.ok) {
//         const data = await response.json();
//         setCareTeam(data);
//       } else {
//         console.error('Failed to fetch care team');
//       }
//     } catch (error) {
//       console.error('Error fetching care team:', error);
//     }
//   };

//   const fetchPrescriptions = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) {
//         navigate('/login');
//         return;
//       }
//       const response = await fetch('http://localhost:5000/api/patient/prescriptions', {
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       });
//       if (response.ok) {
//         const data = await response.json();
//         setPrescriptions(data);
//       } else {
//         console.error('Failed to fetch prescriptions');
//       }
//     } catch (error) {
//       console.error('Error fetching prescriptions:', error);
//     }
//   };

//   const renderDashboard = () => (
//     <>
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         <Card>
//           <CardHeader icon={Calendar}>
//             <CardTitle className="text-sm font-medium">Today's Appointments</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl font-bold">
//               {appointments.length}
//             </div>
//             {appointments.length > 0 ? (
//               <p className="text-xs text-gray-500">
//                 Next: Dr. {appointments[0].doctorId.firstName} {appointments[0].doctorId.lastName} at {appointments[0].time}
//               </p>
//             ) : (
//               <p className="text-xs text-gray-500">
//                 No appointments today
//               </p>
//             )}
//           </CardContent>
//           <CardFooter className="p-2">
//             <Button 
//               variant="ghost" 
//               className="w-full text-sm text-gray-500 hover:text-gray-900 transition-colors"
//               onClick={() => setShowAppointments(!showAppointments)}
//             >
//               {showAppointments ? "Hide" : "View"} Today's Appointments
//               <ChevronDown className={`h-4 w-4 ml-2 transition-transform ${showAppointments ? "rotate-180" : ""}`} />
//             </Button>
//           </CardFooter>
//           {showAppointments && (
//             <div className="px-4 pb-4">
//               {appointments.length > 0 ? (
//                 appointments.map((appointment, index) => (
//                   <div key={index} className="flex justify-between items-center py-2 border-t">
//                     <div>
//                       <p className="text-sm font-medium">
//                         Dr. {appointment.doctorId.firstName} {appointment.doctorId.lastName}
//                       </p>
//                       <p className="text-xs text-gray-500">
//                         {appointment.reason}
//                       </p>
//                     </div>
//                     <p className="text-sm">{appointment.time}</p>
//                   </div>
//                 ))
//               ) : (
//                 <p className="text-sm text-gray-500 text-center py-4">
//                   No appointments scheduled for today
//                 </p>
//               )}
//             </div>
//           )}
//         </Card>
//         <Card>
//           <CardHeader icon={FileText}>
//             <CardTitle className="text-sm font-medium">Prescriptions</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl font-bold">{prescriptions.length}</div>
//             <p className="text-xs text-gray-500">Active prescriptions</p>
//           </CardContent>
//           <CardFooter className="p-2">
//             <Button 
//               variant="ghost" 
//               className="w-full text-sm text-gray-500 hover:text-gray-900 transition-colors"
//               onClick={() => setShowPrescriptions(!showPrescriptions)}
//             >
//               {showPrescriptions ? "Hide" : "View All"} Prescriptions
//               <ChevronDown className={`h-4 w-4 ml-2 transition-transform ${showPrescriptions ? "rotate-180" : ""}`} />
//             </Button>
//           </CardFooter>
//           {showPrescriptions && (
//             <div className="px-4 pb-4">
//               {prescriptions.map((prescription, index) => (
//                 <div key={index} className="py-2 border-t">
//                   <p className="text-sm font-medium">{prescription.medication}</p>
//                   <p className="text-xs text-gray-500">
//                     {prescription.dosage} - {prescription.frequency}
//                   </p>
//                   <p className="text-xs text-gray-500">
//                     Prescribed by: Dr. {prescription.doctorId.firstName} {prescription.doctorId.lastName}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           )}
//         </Card>
//       </div>
//       <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
//         <Card>
//           <CardHeader>
//             <CardTitle>Recent Activity</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <ul className="space-y-2">
//               <li className="flex items-center space-x-2">
//                 <Clock className="h-4 w-4 text-blue-600" />
//                 <span>Blood test results collected</span>
//               </li>
//               <li className="flex items-center space-x-2">
//                 <User className="h-4 w-4 text-blue-600" />
//                 <span>Appointment with Dr. Johnson completed</span>
//               </li>
//               <li className="flex items-center space-x-2">
//                 <FileText className="h-4 w-4 text-blue-600" />
//                 <span>New prescription added</span>
//               </li>
//             </ul>
//           </CardContent>
//         </Card>
//         <Card>
//           <CardHeader>
//             <CardTitle>Your Care Team</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <ul className="space-y-2">
//               {careTeam.map((member, index) => (
//                 <li key={index} className="flex items-center space-x-2">
//                   <Users className="h-4 w-4 text-blue-600" />
//                   <span>Dr. {member.firstName} {member.lastName} - {member.specialty}</span>
//                 </li>
//               ))}
//             </ul>
//           </CardContent>
//         </Card>
//       </div>
//     </>
//   );

//   const renderProfile = () => {
//     const handleInputChange = (e) => {
//       const { name, value } = e.target;
//       setEditedInfo(prev => ({ ...prev, [name]: value }));
//     };

//     const handleSave = async () => {
//       try {
//         const token = localStorage.getItem('token');
//         const response = await fetch('http://localhost:5000/api/patient/profile', {
//           method: 'PUT',
//           headers: {
//             'Content-Type': 'application/json',
//             'Authorization': `Bearer ${token}`
//           },
//           body: JSON.stringify(editedInfo)
//         });
//         if (response.ok) {
//           const updatedProfile = await response.json();
//           setPatientInfo(updatedProfile);
//           setIsEditing(false);
//         } else {
//           const errorData = await response.json();
//           alert(`Failed to update patient profile: ${errorData.error}`);
//         }
//       } catch (error) {
//         alert('Error updating patient profile. Please try again.');
//       }
//     };

//     return (
//       <Card className="w-full max-w-2xl mx-auto">
//         <CardHeader>
//           <CardTitle>Profile</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <form className="space-y-4">
//             <div className="grid grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label htmlFor="firstName">First Name</Label>
//                 <Input
//                   id="firstName"
//                   name="firstName"
//                   value={isEditing ? editedInfo.firstName : patientInfo?.firstName}
//                   onChange={handleInputChange}
//                   readOnly={!isEditing}
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="lastName">Last Name</Label>
//                 <Input
//                   id="lastName"
//                   name="lastName"
//                   value={isEditing ? editedInfo.lastName : patientInfo?.lastName}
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
//                 value={isEditing ? editedInfo.email : patientInfo?.email}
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

//   const renderAppointmentBooking = () => {
//     const handleInputChange = (e) => {
//       const { name, value } = e.target;
//       setAppointmentData(prev => ({ ...prev, [name]: value }));

//       if (name === 'date' || name === 'doctorId') {
//         fetchAvailableSlots(appointmentData.doctorId, value);
//       }
//     };

//     const handleSubmit = async (e) => {
//       e.preventDefault();
//       try {
//         const token = localStorage.getItem('token');
//         const response = await fetch('http://localhost:5000/api/patient/book-appointment', {
//           method: 'POST',
//           headers: {
//             'Content-Type': 'application/json',
//             'Authorization': `Bearer ${token}`
//           },
//           body: JSON.stringify(appointmentData)
//         });
//         if (response.ok) {
//           const result = await response.json();
//           alert('Appointment booked successfully');
//           setAppointmentData({
//             doctorId: '',
//             date: '',
//             time: '',
//             reason: ''
//           });
//           setAvailableSlots([]);
//         } else {
//           const errorData = await response.json();
//           alert(`Failed to book appointment: ${errorData.error}`);
//         }
//       } catch (error) {
//         alert('Error booking appointment. Please try again.');
//       }
//     };

//     return (
//       <Card className="w-full max-w-2xl mx-auto">
//         <CardHeader>
//           <CardTitle>Book an Appointment</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <form onSubmit={handleSubmit} className="space-y-4">
//             <div className="space-y-2">
//               <Label htmlFor="doctorId">Select Doctor</Label>
//               <Select id="doctorId" name="doctorId" value={appointmentData.doctorId} onChange={handleInputChange}>
//                 <option value="">Choose a doctor</option>
//                 {doctors.map((doctor) => (
//                   <option key={doctor._id} value={doctor._id}>
//                     Dr. {doctor.firstName} {doctor.lastName} - {doctor.specialty}
//                   </option>
//                 ))}
//               </Select>
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="date">Appointment Date</Label>
//               <Input id="date" name="date" type="date" value={appointmentData.date} onChange={handleInputChange}/>
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="time">Preferred Time</Label>
//               <Select id="time" name="time" value={appointmentData.time} onChange={handleInputChange} disabled={availableSlots.length === 0}>
//                 <option value="">Choose a time slot</option>
//                 {availableSlots.map((slot) => (
//                   <option key={slot} value={slot}>{slot}</option>
//                 ))}
//               </Select>
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="reason">Reason for Visit</Label>
//               <Input id="reason" name="reason" value={appointmentData.reason} onChange={handleInputChange} placeholder="Brief description of your concern"/>
//             </div>
//             <Button type="submit" className="ml-auto">Book Appointment</Button>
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
//               variant={activeTab === 'Appointment Booking' ? "outline" : "ghost"}
//               className={`hover:bg-white hover:text-blue-600 ${activeTab === 'Appointment Booking' ? 'bg-white text-blue-600' : 'text-white'}`}
//               onClick={() => setActiveTab('Appointment Booking')}

//             >
//               <CalendarIcon className="w-4 h-4 mr-2" />
//               Appointment Booking
//             </Button>
//           </li>
//         </ul>
//       </nav>
//       <main className="container mx-auto px-4 py-8">
//         <h1 className="text-4xl font-bold text-white mb-8">Welcome, {patientInfo?.firstName} {patientInfo?.lastName}</h1>
//         {activeTab === 'Dashboard' && renderDashboard()}
//         {activeTab === 'Profile' && renderProfile()}
//         {activeTab === 'Appointment Booking' && renderAppointmentBooking()}
//       </main>
//     </div>
//   );
// }
import React, { useState, useEffect } from 'react';
import { Calendar, Clock, FileText, User, Users, ChevronDown, Home, UserCircle, Calendar as CalendarIcon, Leaf, Utensils, Droplet } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// --- CSS Styles for the Specific Ayurveda Theme ---
const AyurvedaStyles = () => (
    <style>
        {`
        /* Defining the new colors from the Doctor Dashboard image */
        :root {
            --ayurveda-dark-green: #388e3c; /* Dark Green Header */
            --ayurveda-light-green: #f1f8e9; /* Light Green Background */
            --ayurveda-accent: #689f38; /* A shade for buttons/accents */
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
        .gap-4 { gap: 1rem; }
        .gap-6 { gap: 1.5rem; }
        
        /* Header and Nav */
        .header { background-color: var(--ayurveda-dark-green); padding: 1rem; display: flex; justify-content: space-between; align-items: center; color: var(--text-light); }
        .header-title { font-weight: bold; font-size: 1.25rem; color: var(--text-light); }
        .nav { background-color: var(--ayurveda-light-green); border-bottom: 1px solid var(--border-color); padding: 0.5rem 1rem; }
        .nav-list { display: flex; justify-content: center; list-style: none; padding: 0; margin: 0; }
        
        /* Typography */
        .text-4xl { font-size: 2.25rem; }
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
        }

        .button.primary {
            color: var(--text-light);
            background-color: var(--ayurveda-dark-green);
            border-color: var(--ayurveda-dark-green);
        }

        .button.primary:hover {
            background-color: #2e7d32; /* slightly darker green */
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
        
        .nav-list .button.outline, .nav-list .button.active {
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
        
        .form-input, .form-select {
            margin-top: 0.25rem;
            display: block;
            width: 100%;
            font-size: 0.875rem;
            border: 1px solid #bdbdbd;
            border-radius: 0.375rem;
            padding: 0.25rem 0.5rem;
            height: 2rem; 
            transition: border-color 150ms ease-in-out, box-shadow 150ms ease-in-out;
            background-color: var(--ayurveda-light-green); /* Input background */
        }
        
        .form-select {
             height: 2.5rem;
             padding-right: 2.5rem;
             background-color: var(--text-light);
        }

        .form-input:focus, .form-select:focus {
            outline: none;
            border-color: var(--ayurveda-dark-green);
            box-shadow: 0 0 0 1px var(--ayurveda-dark-green);
        }
        
        .bg-gray-100 { background-color: #f5f5f5; }
        .p-2 { padding: 0.5rem; }
        .rounded { border-radius: 0.25rem; }
        .flex { display: flex; }
        .items-center { align-items: center; }
        .justify-between { justify-content: space-between; }
        .py-2 { padding-top: 0.5rem; padding-bottom: 0.5rem; }
        .border-t { border-top: 1px solid var(--border-color); }
        .ml-auto { margin-left: auto; }
        .mr-2 { margin-right: 0.5rem; }
        .w-full { width: 100%; }
        .w-4 { width: 1rem; }
        .h-4 { height: 1rem; }
        .h-6 { height: 1.5rem; }
        .w-6 { width: 1.5rem; }
        .ml-2 { margin-left: 0.5rem; }
        .transition-transform { transition-property: transform; }
        .transition-colors { transition-property: color; }
        .rotate-180 { transform: rotate(180deg); }
        .text-2xl { font-size: 1.5rem; }
        .px-4 { padding-left: 1rem; padding-right: 1rem; }
        .pb-4 { padding-bottom: 1rem; }
        .py-4 { padding-top: 1rem; padding-bottom: 1rem; }
        .font-medium { font-weight: 500; }
        `}
    </style>
);
// ---------------------------------------------------------------------

// --- Reusable Themed Components (Refactored to use Semantic CSS) ---

const Button = ({ children, variant = 'primary', className = '', ...props }) => (
    <button
      className={`button ${variant} ${className}`}
      {...props}
    >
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
    <input
      className="form-input"
      {...props}
    />
  );
  
  const Label = ({ children, htmlFor }) => (
    <label htmlFor={htmlFor} className="form-label">
      {children}
    </label>
  );
  
  const Select = ({ children, ...props }) => (
    <select
      className="form-select"
      {...props}
    >
      {children}
    </select>
  );

// ---------------------------------------------------------------------

export default function PatientDashboard() {
  const [showAppointments, setShowAppointments] = useState(false);
  const [showPrescriptions, setShowPrescriptions] = useState(false);
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [isEditing, setIsEditing] = useState(false);
  const [patientInfo, setPatientInfo] = useState(null);
  const [editedInfo, setEditedInfo] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [appointmentData, setAppointmentData] = useState({
    doctorId: '',
    date: '',
    time: '',
    reason: ''
  });
  const [availableSlots, setAvailableSlots] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [careTeam, setCareTeam] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPatientProfile();
    fetchDoctors();
    fetchAppointments();
    fetchCareTeam();
    fetchPrescriptions();
  }, []);

  // --- API Functions (Unchanged as requested) ---
  const fetchPatientProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }
      const response = await fetch('http://localhost:5000/api/patient/profile', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setPatientInfo(data);
        setEditedInfo(data);
      } else {
        console.error('Failed to fetch patient profile');
      }
    } catch (error) {
      console.error('Error fetching patient profile:', error);
    }
  };

  const fetchDoctors = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }
      const response = await fetch('http://localhost:5000/api/doctor/all', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setDoctors(data);
      } else {
        console.error('Failed to fetch doctors');
      }
    } catch (error) {
      console.error('Error fetching doctors:', error);
    }
  };

  const fetchAvailableSlots = async (doctorId, date) => {
    if (!doctorId || !date) return;
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/patient/available-slots?doctorId=${doctorId}&date=${date}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const slots = await response.json();
        setAvailableSlots(slots);
      } else {
        console.error('Failed to fetch available slots');
      }
    } catch (error) {
      console.error('Error fetching available slots:', error);
    }
  };

  const fetchAppointments = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }
      const response = await fetch('http://localhost:5000/api/patient/appointments', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setAppointments(data);
      } else {
        console.error('Failed to fetch appointments');
      }
    } catch (error) {
      console.error('Error fetching appointments:', error);
    }
  };

  const fetchCareTeam = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }
      const response = await fetch('http://localhost:5000/api/patient/care-team', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setCareTeam(data);
      } else {
        console.error('Failed to fetch care team');
      }
    } catch (error) {
      console.error('Error fetching care team:', error);
    }
  };

  const fetchPrescriptions = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }
      const response = await fetch('http://localhost:5000/api/patient/prescriptions', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setPrescriptions(data);
      } else {
        console.error('Failed to fetch prescriptions');
      }
    } catch (error) {
      console.error('Error fetching prescriptions:', error);
    }
  };

  // --- Render Functions (Themed) ---

  const renderDashboard = () => {
    // Determine the current date for filtering today's appointments
    const today = new Date().toLocaleDateString();
    const todaysAppointments = appointments.filter(
      (appointment) => new Date(appointment.date).toLocaleDateString() === today
    );

    return (
      <>
        <div className="grid-cols-2 gap-6">
          <Card>
            <CardHeader icon={Calendar}>
              <CardTitle className="text-sm font-medium">Today's Consultations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-dark">
                {todaysAppointments.length}
              </div>
              {todaysAppointments.length > 0 ? (
                <p className="text-xs text-gray-500">
                  Next: Dr. {todaysAppointments[0].doctorId.firstName} {todaysAppointments[0].doctorId.lastName} at {todaysAppointments[0].time}
                </p>
              ) : (
                <p className="text-xs text-gray-500">
                  No appointments today
                </p>
              )}
            </CardContent>
            <CardFooter className="p-2">
              <Button 
                variant="ghost" 
                className="w-full text-sm text-gray-500 hover:text-dark transition-colors"
                onClick={() => setShowAppointments(!showAppointments)}
              >
                {showAppointments ? "Hide" : "View"} Today's Consultations
                <ChevronDown className={`h-4 w-4 ml-2 transition-transform ${showAppointments ? "rotate-180" : ""}`} />
              </Button>
            </CardFooter>
            {showAppointments && (
              <div className="px-4 pb-4">
                {todaysAppointments.length > 0 ? (
                  todaysAppointments.map((appointment, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-t">
                      <div>
                        <p className="text-sm font-medium text-dark">
                          Dr. {appointment.doctorId.firstName} {appointment.doctorId.lastName}
                        </p>
                        <p className="text-xs text-gray-500">
                          {appointment.reason}
                        </p>
                      </div>
                      <p className="text-sm text-dark">{appointment.time}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-500 text-center py-4">
                    No appointments scheduled for today
                  </p>
                )}
              </div>
            )}
          </Card>
          <Card>
            <CardHeader icon={Leaf}>
              <CardTitle className="text-sm font-medium">Ayurveda Wellness Plans</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-dark">{prescriptions.length}</div>
              <p className="text-xs text-gray-500">Active Herb & Diet Plans</p>
            </CardContent>
            <CardFooter className="p-2">
              <Button 
                variant="ghost" 
                className="w-full text-sm text-gray-500 hover:text-dark transition-colors"
                onClick={() => setShowPrescriptions(!showPrescriptions)}
              >
                {showPrescriptions ? "Hide" : "View All"} Plans
                <ChevronDown className={`h-4 w-4 ml-2 transition-transform ${showPrescriptions ? "rotate-180" : ""}`} />
              </Button>
            </CardFooter>
            {showPrescriptions && (
              <div className="px-4 pb-4">
                {prescriptions.map((prescription, index) => (
                  <div key={index} className="py-2 border-t">
                    <p className="text-sm font-medium text-dark">{prescription.medication} (Herb/Formulation)</p>
                    <p className="text-xs text-gray-500">
                      Diet: {prescription.dosage} | Routine: {prescription.frequency}
                    </p>
                    <p className="text-xs text-gray-500">
                      Prescribed by: Dr. {prescription.doctorId.firstName} {prescription.doctorId.lastName}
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
              <CardTitle>Recent Wellness Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 card-icon" />
                  <span className="text-dark">Updated daily routine check-in</span>
                </li>
                <li className="flex items-center space-x-2">
                  <User className="h-4 w-4 card-icon" />
                  <span className="text-dark">Consultation with Dr. Johnson completed</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Leaf className="h-4 w-4 card-icon" />
                  <span className="text-dark">New wellness plan added</span>
                </li>
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Your Care Team</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {careTeam.map((member, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <Users className="h-4 w-4 card-icon" />
                    <span className="text-dark">Dr. {member.firstName} {member.lastName} - {member.specialty}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </>
    );
  };

  const renderProfile = () => {
    const handleInputChange = (e) => {
      const { name, value } = e.target;
      setEditedInfo(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:5000/api/patient/profile', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(editedInfo)
        });
        if (response.ok) {
          const updatedProfile = await response.json();
          setPatientInfo(updatedProfile);
          setIsEditing(false);
        } else {
          const errorData = await response.json();
          alert(`Failed to update patient profile: ${errorData.error}`);
        }
      } catch (error) {
        alert('Error updating patient profile. Please try again.');
      }
    };

    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Personal Profile</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"
                  name="firstName"
                  value={isEditing ? editedInfo.firstName : patientInfo?.firstName}
                  onChange={handleInputChange}
                  readOnly={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName"
                  name="lastName"
                  value={isEditing ? editedInfo.lastName : patientInfo?.lastName}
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
                value={isEditing ? editedInfo.email : patientInfo?.email}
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

  const renderAppointmentBooking = () => {
    const handleInputChange = (e) => {
      const { name, value } = e.target;
      setAppointmentData(prev => ({ ...prev, [name]: value }));

      if (name === 'date' || name === 'doctorId') {
        const doctorId = name === 'doctorId' ? value : appointmentData.doctorId;
        const date = name === 'date' ? value : appointmentData.date;
        fetchAvailableSlots(doctorId, date);
      }
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:5000/api/patient/book-appointment', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(appointmentData)
        });
        if (response.ok) {
          const result = await response.json();
          alert('Consultation booked successfully');
          setAppointmentData({
            doctorId: '',
            date: '',
            time: '',
            reason: ''
          });
          setAvailableSlots([]);
        } else {
          const errorData = await response.json();
          alert(`Failed to book consultation: ${errorData.error}`);
        }
      } catch (error) {
        alert('Error booking consultation. Please try again.');
      }
    };

    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Book a Wellness Consultation</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="doctorId">Select Ayurveda Practitioner</Label>
              <Select id="doctorId" name="doctorId" value={appointmentData.doctorId} onChange={handleInputChange}>
                <option value="">Choose a practitioner</option>
                {doctors.map((doctor) => (
                  <option key={doctor._id} value={doctor._id}>
                    Dr. {doctor.firstName} {doctor.lastName} - {doctor.specialty}
                  </option>
                ))}
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Consultation Date</Label>
              <Input id="date" name="date" type="date" value={appointmentData.date} onChange={handleInputChange}/>
            </div>
            <div className="space-y-2">
              <Label htmlFor="time">Preferred Time Slot</Label>
              <Select id="time" name="time" value={appointmentData.time} onChange={handleInputChange} disabled={availableSlots.length === 0}>
                <option value="">Choose a time slot</option>
                {availableSlots.map((slot) => (
                  <option key={slot} value={slot}>{slot}</option>
                ))}
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="reason">Reason for Visit (e.g., Doshic Imbalance, Diet Review)</Label>
              <Input id="reason" name="reason" value={appointmentData.reason} onChange={handleInputChange} placeholder="Brief description of your concern"/>
            </div>
            <Button type="submit" className="ml-auto">Book Consultation</Button>
          </form>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen ayurveda-bg">
      <AyurvedaStyles /> {/* Injecting the custom CSS */}
      <header className="header">
        <div className="flex items-center space-x-2">
          <Leaf className="h-6 w-6 text-light" />
          <span className="header-title">Ayurveda Patient Wellness Portal</span>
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
              Wellness Hub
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
              variant={activeTab === 'Appointment Booking' ? "outline" : "ghost"}
              className={`nav-button ${activeTab === 'Appointment Booking' ? 'active' : ''}`}
              onClick={() => setActiveTab('Appointment Booking')}
            >
              <CalendarIcon className="w-4 h-4 mr-2" />
              Book Consultation
            </Button>
          </li>
        </ul>
      </nav>
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-dark mb-8">Welcome, {patientInfo?.firstName} {patientInfo?.lastName}</h1>
        {activeTab === 'Dashboard' && renderDashboard()}
        {activeTab === 'Profile' && renderProfile()}
        {activeTab === 'Appointment Booking' && renderAppointmentBooking()}
      </main>
    </div>
  );
}