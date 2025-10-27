// import React, { useState, useEffect } from 'react';
// import { Calendar, Clock, FileText, User, Users, ChevronDown, Home, UserCircle, Calendar as CalendarIcon, Eye, EyeOff, Hospital, Stethoscope } from 'lucide-react';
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

// export default function DoctorDashboard() {
//   const [showAppointments, setShowAppointments] = useState(false);
//   const [showPatients, setShowPatients] = useState(false);
//   const [activeTab, setActiveTab] = useState('Dashboard');
//   const [isEditing, setIsEditing] = useState(false);
//   const [doctorInfo, setDoctorInfo] = useState(null);
//   const [editedInfo, setEditedInfo] = useState(null);
//   const [patients, setPatients] = useState([]);
//   const [appointmentData, setAppointmentData] = useState({
//     patientId: '',
//     date: '',
//     time: '',
//     reason: '',
//     prescriptionId: '',
//     medication: '',
//     dosage: '',
//     frequency: ''
//   });
//   const [availableSlots, setAvailableSlots] = useState([]);
//   const [selectedAction, setSelectedAction] = useState('');
//   const [existingPrescriptions, setExistingPrescriptions] = useState([]);
//   const [appointments, setAppointments] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchDoctorProfile();
//     fetchPatientsWithAppointments();
//     fetchAppointments();
//   }, []);

//   useEffect(() => {
//     if (appointmentData.patientId) {
//       fetchExistingPrescriptions(appointmentData.patientId);
//     }
//   }, [appointmentData.patientId]);

//   const fetchExistingPrescriptions = async (patientId) => {
//     if (!patientId) return;
//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`http://localhost:5000/api/doctor/prescriptions/${patientId}`, {
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       });
//       if (response.ok) {
//         const prescriptions = await response.json();
//         setExistingPrescriptions(prescriptions);
//       } else {
//         console.error('Failed to fetch existing prescriptions');
//         setExistingPrescriptions([]);
//       }
//     } catch (error) {
//       console.error('Error fetching existing prescriptions:', error);
//       setExistingPrescriptions([]);
//     }
//   };

//   const fetchDoctorProfile = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) {
//         navigate('/login');
//         return;
//       }
//       const response = await fetch('http://localhost:5000/api/doctor/profile', {
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       });
//       if (response.ok) {
//         const data = await response.json();
//         setDoctorInfo(data);
//         setEditedInfo(data);
//       } else {
//         console.error('Failed to fetch doctor profile');
//       }
//     } catch (error) {
//       console.error('Error fetching doctor profile:', error);
//     }
//   };

//   const fetchPatientsWithAppointments = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) {
//         navigate('/login');
//         return;
//       }
//       const response = await fetch('http://localhost:5000/api/doctor/patients-with-appointments', {
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       });
//       if (response.ok) {
//         const data = await response.json();
//         console.log('Patients with appointments:', data); // Add this line for debugging
//         setPatients(data);
//       } else {
//         console.error('Failed to fetch patients with appointments');
//       }
//     } catch (error) {
//       console.error('Error fetching patients with appointments:', error);
//     }
//   };

//   const fetchAppointments = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) {
//         navigate('/login');
//         return;
//       }
//       const response = await fetch('http://localhost:5000/api/doctor/appointments', {
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       });
//       if (response.ok) {
//         const data = await response.json();
//         const now = new Date();
//         // Filter and sort appointments by date and time in ascending order
//         const sortedAppointments = data
//           .filter(appointment => new Date(appointment.date) > now || (new Date(appointment.date).toLocaleDateString() === now.toLocaleDateString() && appointment.time > now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })))
//           .sort((a, b) => new Date(a.date + ' ' + a.time) - new Date(b.date + ' ' + b.time));
//         setAppointments(sortedAppointments);
//       } else {
//         console.error('Failed to fetch appointments');
//       }
//     } catch (error) {
//       console.error('Error fetching appointments:', error);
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
//                 Next: {appointments[0].patientId.firstName} {appointments[0].patientId.lastName} at {appointments[0].time}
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
//                         {appointment.patientId.firstName} {appointment.patientId.lastName}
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
//           <CardHeader icon={Users}>
//             <CardTitle className="text-sm font-medium">Patients</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl font-bold">{patients.length}</div>
//             <p className="text-xs text-gray-500">Total patients under care</p>
//           </CardContent>
//           <CardFooter className="p-2">
//             <Button 
//               variant="ghost" 
//               className="w-full text-sm text-gray-500 hover:text-gray-900 transition-colors"
//               onClick={() => setShowPatients(!showPatients)}
//             >
//               {showPatients ? "Hide" : "View All"} Patients
//               <ChevronDown className={`h-4 w-4 ml-2 transition-transform ${showPatients ? "rotate-180" : ""}`} />
//             </Button>
//           </CardFooter>
//           {showPatients && (
//             <div className="px-4 pb-4">
//               {patients.map((patient, index) => (
//                 <div key={index} className="py-2 border-t">
//                   <p className="text-sm font-medium">
//                     {patient.firstName} {patient.lastName}
//                   </p>
//                   <p className="text-xs text-gray-500">
//                     Last visit: {patient.lastVisit ? new Date(patient.lastVisit).toLocaleDateString('en-GB') : 'N/A'} | Next: {patient.nextAppointment ? new Date(patient.nextAppointment).toLocaleDateString('en-GB') : 'N/A'}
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
//                 <span>Completed appointment with John Doe</span>
//               </li>
//               <li className="flex items-center space-x-2">
//                 <FileText className="h-4 w-4 text-blue-600" />
//                 <span>Updated medical records for Alice Johnson</span>
//               </li>
//               <li className="flex items-center space-x-2">
//                 <User className="h-4 w-4 text-blue-600" />
//                 <span>New patient registered: David Lee</span>
//               </li>
//             </ul>
//           </CardContent>
//         </Card>
//         <Card>
//           <CardHeader>
//             <CardTitle>Upcoming Schedule</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <ul className="space-y-2">
//               <li className="flex items-center space-x-2">
//                 <Calendar className="h-4 w-4 text-blue-600" />
//                 <span>Staff meeting - Tomorrow, 9:00 AM</span>
//               </li>
//               <li className="flex items-center space-x-2">
//                 <Stethoscope className="h-4 w-4 text-blue-600" />
//                 <span>Cardiology conference - 20th May</span>
//               </li>
//               <li className="flex items-center space-x-2">
//                 <Clock className="h-4 w-4 text-blue-600" />
//                 <span>On-call duty - 22nd May</span>
//               </li>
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
//         const response = await fetch('http://localhost:5000/api/doctor/profile', {
//           method: 'PUT',
//           headers: {
//             'Content-Type': 'application/json',
//             'Authorization': `Bearer ${token}`
//           },
//           body: JSON.stringify(editedInfo)
//         });
//         if (response.ok) {
//           const updatedProfile = await response.json();
//           setDoctorInfo(updatedProfile);
//           setIsEditing(false);
//         } else {
//           const errorData = await response.json();
//           alert(`Failed to update doctor profile: ${errorData.error}`);
//         }
//       } catch (error) {
//         alert('Error updating doctor profile. Please try again.');
//       }
//     };

//     return (
//       <Card className="w-full max-w-2xl mx-auto">
//         <CardHeader>
//           <CardTitle>Doctor Profile</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <form className="space-y-4">
//             <div className="grid grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label htmlFor="firstName">First Name</Label>
//                 <Input
//                   id="firstName"
//                   name="firstName"
//                   value={isEditing ? editedInfo.firstName : doctorInfo?.firstName}
//                   onChange={handleInputChange}
//                   readOnly={!isEditing}
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="lastName">Last Name</Label>
//                 <Input
//                   id="lastName"
//                   name="lastName"
//                   value={isEditing ? editedInfo.lastName : doctorInfo?.lastName}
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
//                 value={isEditing ? editedInfo.email : doctorInfo?.email}
//                 onChange={handleInputChange}
//                 readOnly={!isEditing}
//               />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="specialty">Specialty</Label>
//               <Input
//                 id="specialty"
//                 name="specialty"
//                 value={isEditing ? editedInfo.specialty : doctorInfo?.specialty}
//                 onChange={handleInputChange}
//                 readOnly={!isEditing}
//               />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="licenseNumber">License Number</Label>
//               <Input
//                 id="licenseNumber"
//                 name="licenseNumber"
//                 value={isEditing ? editedInfo.licenseNumber : doctorInfo?.licenseNumber}
//                 onChange={handleInputChange}
//                 readOnly={!isEditing}
//               />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="phoneNumber">Phone Number</Label>
//               <Input
//                 id="phoneNumber"
//                 name="phoneNumber"
//                 value={isEditing ? editedInfo.phoneNumber : doctorInfo?.phoneNumber}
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

//   const renderPatientManagement = () => {
//     const handleInputChange = (e) => {
//       const { name, value } = e.target;
//       setAppointmentData(prev => ({ ...prev, [name]: value }));

//       if (name === 'action') {
//         setSelectedAction(value);
//       }

//       if (name === 'patientId') {
//         fetchExistingPrescriptions(value);
//       }

//       if (name === 'date' || name === 'patientId') {
//         fetchAvailableSlots(appointmentData.patientId, value);
//       }
//     };

//     const fetchAvailableSlots = async (patientId, date) => {
//       if (!patientId || !date) return;
//       try {
//         const token = localStorage.getItem('token');
//         const response = await fetch(`http://localhost:5000/api/doctor/available-slots?patientId=${patientId}&date=${date}`, {
//           headers: {
//             'Authorization': `Bearer ${token}`
//           }
//         });
//         if (response.ok) {
//           const slots = await response.json();
//           setAvailableSlots(slots);
//         } else {
//           console.error('Failed to fetch available slots');
//           setAvailableSlots([]);
//         }
//       } catch (error) {
//         console.error('Error fetching available slots:', error);
//         setAvailableSlots([]);
//       }
//     };

//     const handleEditPrescription = (prescription) => {
//       setAppointmentData({
//         ...appointmentData,
//         prescriptionId: prescription._id,
//         medication: prescription.medication || '',
//         dosage: prescription.dosage || '',
//         frequency: prescription.frequency || ''
//       });
//       setSelectedAction('prescribe-medication');
//     };

//     const handleDeletePrescription = async (prescriptionId) => {
//       if (window.confirm('Are you sure you want to delete this prescription?')) {
//         try {
//           const token = localStorage.getItem('token');
//           const response = await fetch(`http://localhost:5000/api/doctor/prescriptions/${prescriptionId}`, {
//             method: 'DELETE',
//             headers: {
//               'Authorization': `Bearer ${token}`
//             }
//           });
//           if (response.ok) {
//             alert('Prescription deleted successfully');
//             fetchExistingPrescriptions(appointmentData.patientId);
//           } else {
//             const errorData = await response.json();
//             alert(`Failed to delete prescription: ${errorData.error}`);
//             console.error('Error details:', errorData.details);
//           }
//         } catch (error) {
//           alert('Error deleting prescription. Please try again.');
//           console.error('Error deleting prescription:', error);
//         }
//       }
//     };

//     const handleSubmit = async (e) => {
//       e.preventDefault();
//       if (selectedAction === 'prescribe-medication') {
//         try {
//           const token = localStorage.getItem('token');
//           const url = appointmentData.prescriptionId
//             ? `http://localhost:5000/api/doctor/prescriptions/${appointmentData.prescriptionId}`
//             : 'http://localhost:5000/api/doctor/prescribe-medication';
//           const method = appointmentData.prescriptionId ? 'PUT' : 'POST';
//           const response = await fetch(url, {
//             method,
//             headers: {
//               'Content-Type': 'application/json',
//               'Authorization': `Bearer ${token}`
//             },
//             body: JSON.stringify({
//               patientId: appointmentData.patientId,
//               medication: appointmentData.medication,
//               dosage: appointmentData.dosage,
//               frequency: appointmentData.frequency
//             })
//           });
//           if (response.ok) {
//             const result = await response.json();
//             alert(appointmentData.prescriptionId ? 'Medication updated successfully' : 'Medication prescribed successfully');
//             setAppointmentData({
//               ...appointmentData,
//               prescriptionId: '',
//               medication: '',
//               dosage: '',
//               frequency: ''
//             });
//             fetchExistingPrescriptions(appointmentData.patientId);
//             setSelectedAction('');
//           } else {
//             const errorData = await response.json();
//             alert(`Failed to ${appointmentData.prescriptionId ? 'update' : 'prescribe'} medication: ${errorData.error}`);
//           }
//         } catch (error) {
//           alert(`Error ${appointmentData.prescriptionId ? 'updating' : 'prescribing'} medication. Please try again.`);
//         }
//       } else if (selectedAction === 'schedule-appointment') {
//         try {
//           const token = localStorage.getItem('token');
//           const response = await fetch('http://localhost:5000/api/doctor/schedule-appointment', {
//             method: 'POST',
//             headers: {
//               'Content-Type': 'application/json',
//               'Authorization': `Bearer ${token}`
//             },
//             body: JSON.stringify({
//               patientId: appointmentData.patientId,
//               date: appointmentData.date,
//               time: appointmentData.time,
//               reason: appointmentData.reason
//             })
//           });
//           if (response.ok) {
//             alert('Appointment scheduled successfully');
//             setAppointmentData({
//               patientId: '',
//               date: '',
//               time: '',
//               reason: '',
//               prescriptionId: '',
//               medication: '',
//               dosage: '',
//               frequency: ''
//             });
//             setSelectedAction('');
//           } else {
//             const errorData = await response.json();
//             alert(`Failed to schedule appointment: ${errorData.error}`);
//           }
//         } catch (error) {
//           alert('Error scheduling appointment. Please try again.');
//         }
//       }
//     };

//     return (
//       <Card className="w-full max-w-2xl mx-auto">
//         <CardHeader>
//           <CardTitle>Patient Management</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <form onSubmit={handleSubmit} className="space-y-4">
//             <div className="space-y-2">
//               <Label htmlFor="patient">Select Patient</Label>
//               <Select id="patient" name="patientId" value={appointmentData.patientId} onChange={handleInputChange}>
//                 <option value="">Choose a patient</option>
//                 {patients.map((patient) => (
//                   <option key={patient._id} value={patient._id}>
//                     {patient.firstName} {patient.lastName}
//                   </option>
//                 ))}
//               </Select>
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="action">Action</Label>
//               <Select id="action" name="action" value={selectedAction} onChange={handleInputChange}>
//                 <option value="">Choose an action</option>
//                 <option value="schedule-appointment">Schedule Appointment</option>
//                 <option value="prescribe-medication">Prescribe Medication</option>
//               </Select>
//             </div>
//             {selectedAction === 'schedule-appointment' && (
//               <>
//                 <div className="space-y-2">
//                   <Label htmlFor="date">Appointment Date</Label>
//                   <Input id="date" name="date" type="date" value={appointmentData.date} onChange={handleInputChange} />
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="time">Preferred Time</Label>
//                   <Select id="time" name="time" value={appointmentData.time} onChange={handleInputChange} disabled={availableSlots.length === 0}>
//                     <option value="">Choose a time slot</option>
//                     {availableSlots.map((slot) => (
//                       <option key={slot} value={slot}>{slot}</option>
//                     ))}
//                   </Select>
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="reason">Reason for Visit</Label>
//                   <Input id="reason" name="reason" value={appointmentData.reason} onChange={handleInputChange} placeholder="Brief description of your concern" />
//                 </div>
//               </>
//             )}
//             {selectedAction === 'prescribe-medication' && (
//               <>
//                 {existingPrescriptions.length > 0 && (
//                   <div className="space-y-2 mb-4">
//                     <Label>Existing Prescriptions</Label>
//                     {existingPrescriptions.map((prescription) => (
//                       <div key={prescription._id} className="flex items-center justify-between bg-gray-100 p-2 rounded">
//                         <span>{prescription.medication} - {prescription.dosage} - {prescription.frequency}</span>
//                         <div>
//                           <Button type="button" onClick={() => handleEditPrescription(prescription)} variant="outline" size="sm" className="mr-2">Edit</Button>
//                           <Button onClick={() => handleDeletePrescription(prescription._id)} variant="outline" size="sm">Delete</Button>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//                 <div className="space-y-2">
//                   <Label htmlFor="medication">Medication</Label>
//                   <Input id="medication" name="medication" value={appointmentData.medication || ''} onChange={handleInputChange} placeholder="Medication name" />
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="dosage">Dosage</Label>
//                   <Input id="dosage" name="dosage" value={appointmentData.dosage || ''} onChange={handleInputChange} placeholder="Dosage" />
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="frequency">Frequency</Label>
//                   <Input id="frequency" name="frequency" value={appointmentData.frequency || ''} onChange={handleInputChange} placeholder="Frequency" />
//                 </div>
//               </>
//             )}
//             <Button type="submit" className="ml-auto">
//               {selectedAction === 'prescribe-medication' ? (appointmentData.prescriptionId ? 'Update Prescription' : 'Prescribe Medication') : 'Schedule Appointment'}
//             </Button>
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
//               variant={activeTab === 'Patient Management' ? "outline" : "ghost"}
//               className={`hover:bg-white hover:text-blue-600 ${activeTab === 'Patient Management' ? 'bg-white text-blue-600' : 'text-white'}`}
//               onClick={() => setActiveTab('Patient Management')}
//             >
//               <Users className="w-4 h-4 mr-2" />
//               Patient Management
//             </Button>
//           </li>
//         </ul>
//       </nav>
//       <main className="container mx-auto px-4 py-8">
//         <h1 className="text-4xl font-bold text-white mb-8">Welcome, Dr. {doctorInfo?.firstName} {doctorInfo?.lastName}</h1>
//         {activeTab === 'Dashboard' && renderDashboard()}
//         {activeTab === 'Profile' && renderProfile()}
//         {activeTab === 'Patient Management' && renderPatientManagement()}
//       </main>
//     </div>
//   );
// }
import React, { useState, useEffect } from 'react';
import { Calendar, Clock, FileText, User, Users, ChevronDown, Home, UserCircle, Leaf, Utensils, Droplet } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// --- Reusable Themed Components (Styled with Semantic CSS Classes) ---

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

// --- CSS Styles for the Specific Ayurveda Theme ---
const AyurvedaStyles = () => (
    <style>
        {`
        /* Defining the new colors from the image */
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
        .nav-list { display: flex; list-style: none; padding: 0; margin: 0; }
        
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
            background-color: var(--ayurveda-light-green);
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
        .transition-transform { transition-property: transform; }
        .rotate-180 { transform: rotate(180deg); }
        `}
    </style>
);
// ---------------------------------------------------------------------

export default function DoctorDashboard() {
  const [showAppointments, setShowAppointments] = useState(false);
  const [showPatients, setShowPatients] = useState(false);
  // Setting the initial tab to Dashboard based on the image's overall context, though 'Profile' is highlighted in the image
  const [activeTab, setActiveTab] = useState('Dashboard'); 
  const [isEditing, setIsEditing] = useState(false);
  const [doctorInfo, setDoctorInfo] = useState(null);
  const [editedInfo, setEditedInfo] = useState(null);
  const [patients, setPatients] = useState([]);
  const [ayurvedaData, setAyurvedaData] = useState({
    patientId: '',
    date: '',
    time: '',
    reason: '',
    prescriptionId: '',
    ayurvedicHerb: '',
    recommendedDiet: '',
    treatmentPlan: ''
  });
  const [availableSlots, setAvailableSlots] = useState([]);
  const [selectedAction, setSelectedAction] = useState('');
  const [existingPrescriptions, setExistingPrescriptions] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const navigate = useNavigate();

  const setAyurvedaDataState = setAyurvedaData;

  useEffect(() => {
    fetchDoctorProfile();
    fetchPatientsWithAppointments();
    fetchAppointments();
  }, []);

  useEffect(() => {
    if (ayurvedaData.patientId) {
      fetchExistingPrescriptions(ayurvedaData.patientId);
    }
  }, [ayurvedaData.patientId]);

  // --- API Functions (Unchanged as requested) ---

  const fetchExistingPrescriptions = async (patientId) => {
    if (!patientId) return;
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/doctor/prescriptions/${patientId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const prescriptions = await response.json();
        setExistingPrescriptions(prescriptions);
      } else {
        console.error('Failed to fetch existing prescriptions');
        setExistingPrescriptions([]);
      }
    } catch (error) {
      console.error('Error fetching existing prescriptions:', error);
      setExistingPrescriptions([]);
    }
  };

  const fetchDoctorProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }
      const response = await fetch('http://localhost:5000/api/doctor/profile', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setDoctorInfo(data);
        setEditedInfo(data);
      } else {
        console.error('Failed to fetch doctor profile');
      }
    } catch (error) {
      console.error('Error fetching doctor profile:', error);
    }
  };

  const fetchPatientsWithAppointments = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }
      const response = await fetch('http://localhost:5000/api/doctor/patients-with-appointments', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setPatients(data);
      } else {
        console.error('Failed to fetch patients with appointments');
      }
    } catch (error) {
      console.error('Error fetching patients with appointments:', error);
    }
  };

  const fetchAppointments = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }
      const response = await fetch('http://localhost:5000/api/doctor/appointments', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        const now = new Date();
        const sortedAppointments = data
          .filter(appointment => new Date(appointment.date) > now || (new Date(appointment.date).toLocaleDateString() === now.toLocaleDateString() && appointment.time > now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })))
          .sort((a, b) => new Date(a.date + ' ' + a.time) - new Date(b.date + ' ' + b.time));
        setAppointments(sortedAppointments);
      } else {
        console.error('Failed to fetch appointments');
      }
    } catch (error) {
      console.error('Error fetching appointments:', error);
    }
  };

  // --- Render Functions (Re-themed and Adjusted) ---

  const renderDashboard = () => {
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
                  Next: {todaysAppointments[0].patientId.firstName} {todaysAppointments[0].patientId.lastName} at {todaysAppointments[0].time}
                </p>
              ) : (
                <p className="text-xs text-gray-500">
                  No consultations scheduled for today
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
                          {appointment.patientId.firstName} {appointment.patientId.lastName}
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
                    No consultations scheduled for today
                  </p>
                )}
              </div>
            )}
          </Card>
          <Card>
            <CardHeader icon={Users}>
              <CardTitle className="text-sm font-medium">Patients Under Care</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-dark">{patients.length}</div>
              <p className="text-xs text-gray-500">Total patients receiving Ayurveda plans</p>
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
                {patients.map((patient, index) => (
                  <div key={index} className="py-2 border-t">
                    <p className="text-sm font-medium text-dark">
                      {patient.firstName} {patient.lastName}
                    </p>
                    <p className="text-xs text-gray-500">
                      Last visit: {patient.lastVisit ? new Date(patient.lastVisit).toLocaleDateString('en-GB') : 'N/A'} | Next: {patient.nextAppointment ? new Date(patient.nextAppointment).toLocaleDateString('en-GB') : 'N/A'}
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
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 card-icon" />
                  <span className="text-dark">Completed consultation with **John Doe**</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Leaf className="h-4 w-4 card-icon" />
                  <span className="text-dark">Updated diet plan for **Alice Johnson**</span>
                </li>
                <li className="flex items-center space-x-2">
                  <User className="h-4 w-4 card-icon" />
                  <span className="text-dark">New patient registered: **David Lee**</span>
                </li>
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Schedule</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 card-icon" />
                  <span className="text-dark">Doshic Balance Workshop - Tomorrow, 9:00 AM</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Utensils className="h-4 w-4 card-icon" />
                  <span className="text-dark">Prakriti Analysis Session - 20th May</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Droplet className="h-4 w-4 card-icon" />
                  <span className="text-dark">Herb Sourcing Review - 22nd May</span>
                </li>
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
        const response = await fetch('http://localhost:5000/api/doctor/profile', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(editedInfo)
        });
        if (response.ok) {
          const updatedProfile = await response.json();
          setDoctorInfo(updatedProfile);
          setIsEditing(false);
        } else {
          const errorData = await response.json();
          alert(`Failed to update doctor profile: ${errorData.error}`);
        }
      } catch (error) {
        alert('Error updating doctor profile. Please try again.');
      }
    };

    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Ayurveda Practitioner Profile</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"
                  name="firstName"
                  value={isEditing ? editedInfo.firstName : doctorInfo?.firstName}
                  onChange={handleInputChange}
                  readOnly={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName"
                  name="lastName"
                  value={isEditing ? editedInfo.lastName : doctorInfo?.lastName}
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
                value={isEditing ? editedInfo.email : doctorInfo?.email}
                onChange={handleInputChange}
                readOnly={!isEditing}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="specialty">Ayurveda Specialization (e.g., Panchakarma, Rasayana)</Label>
              <Input
                id="specialty"
                name="specialty"
                value={isEditing ? editedInfo.specialty : doctorInfo?.specialty}
                onChange={handleInputChange}
                readOnly={!isEditing}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="licenseNumber">Ayurveda License/Registration Number</Label>
              <Input
                id="licenseNumber"
                name="licenseNumber"
                value={isEditing ? editedInfo.licenseNumber : doctorInfo?.licenseNumber}
                onChange={handleInputChange}
                readOnly={!isEditing}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phoneNumber">Phone Number</Label>
              <Input
                id="phoneNumber"
                name="phoneNumber"
                value={isEditing ? editedInfo.phoneNumber : doctorInfo?.phoneNumber}
                onChange={handleInputChange}
                readOnly={!isEditing}
              />
            </div>
          </form>
        </CardContent>
        <CardFooter>
          {isEditing ? (
            <>
              <Button onClick={handleSave} className="mr-2">Save Changes</Button>
              <Button onClick={() => setIsEditing(false)} variant="outline">Cancel</Button>
            </>
          ) : (
            <Button onClick={() => setIsEditing(true)} className="ml-auto">Edit Profile</Button>
          )}
        </CardFooter>
      </Card>
    );
  };

  const renderPatientManagement = () => {
    // API fields: medication, dosage, frequency
    // Frontend fields: ayurvedicHerb, recommendedDiet, treatmentPlan
    
    const handleInputChange = (e) => {
      const { name, value } = e.target;
      setAyurvedaDataState(prev => ({ ...prev, [name]: value }));

      if (name === 'action') {
        setSelectedAction(value);
      }

      if (name === 'patientId') {
        fetchExistingPrescriptions(value);
      }

      if (name === 'date' || name === 'patientId') {
        fetchAvailableSlots(ayurvedaData.patientId, value);
      }
    };

    const fetchAvailableSlots = async (patientId, date) => {
      if (!patientId || !date) return;
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`http://localhost:5000/api/doctor/available-slots?patientId=${patientId}&date=${date}`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (response.ok) {
          const slots = await response.json();
          setAvailableSlots(slots);
        } else {
          console.error('Failed to fetch available slots');
          setAvailableSlots([]);
        }
      } catch (error) {
        console.error('Error fetching available slots:', error);
        setAvailableSlots([]);
      }
    };

    const handleEditPrescription = (prescription) => {
      setAyurvedaDataState({
        ...ayurvedaData,
        prescriptionId: prescription._id,
        ayurvedicHerb: prescription.medication || '',
        recommendedDiet: prescription.dosage || '',
        treatmentPlan: prescription.frequency || ''
      });
      setSelectedAction('prescribe-medication');
    };

    const handleDeletePrescription = async (prescriptionId) => {
      if (window.confirm('Are you sure you want to delete this Ayurveda plan?')) {
        try {
          const token = localStorage.getItem('token');
          const response = await fetch(`http://localhost:5000/api/doctor/prescriptions/${prescriptionId}`, {
            method: 'DELETE',
            headers: {
              'Authorization': `Bearer ${token}`
            }
          });
          if (response.ok) {
            alert('Ayurveda plan deleted successfully');
            fetchExistingPrescriptions(ayurvedaData.patientId);
          } else {
            const errorData = await response.json();
            alert(`Failed to delete plan: ${errorData.error}`);
            console.error('Error details:', errorData.details);
          }
        } catch (error) {
          alert('Error deleting Ayurveda plan. Please try again.');
          console.error('Error deleting prescription:', error);
        }
      }
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      if (selectedAction === 'prescribe-medication') {
        try {
          const token = localStorage.getItem('token');
          const url = ayurvedaData.prescriptionId
            ? `http://localhost:5000/api/doctor/prescriptions/${ayurvedaData.prescriptionId}`
            : 'http://localhost:5000/api/doctor/prescribe-medication';
          const method = ayurvedaData.prescriptionId ? 'PUT' : 'POST';
          const response = await fetch(url, {
            method,
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            // Mapping Ayurveda fields back to API fields
            body: JSON.stringify({
              patientId: ayurvedaData.patientId,
              medication: ayurvedaData.ayurvedicHerb,
              dosage: ayurvedaData.recommendedDiet,
              frequency: ayurvedaData.treatmentPlan
            })
          });
          if (response.ok) {
            alert(ayurvedaData.prescriptionId ? 'Ayurveda plan updated successfully' : 'Ayurveda plan created successfully');
            setAyurvedaDataState({
              ...ayurvedaData,
              prescriptionId: '',
              ayurvedicHerb: '',
              recommendedDiet: '',
              treatmentPlan: ''
            });
            fetchExistingPrescriptions(ayurvedaData.patientId);
            setSelectedAction('');
          } else {
            const errorData = await response.json();
            alert(`Failed to ${ayurvedaData.prescriptionId ? 'update' : 'create'} plan: ${errorData.error}`);
          }
        } catch (error) {
          alert(`Error ${ayurvedaData.prescriptionId ? 'updating' : 'creating'} plan. Please try again.`);
        }
      } else if (selectedAction === 'schedule-appointment') {
        try {
          const token = localStorage.getItem('token');
          const response = await fetch('http://localhost:5000/api/doctor/schedule-appointment', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
              patientId: ayurvedaData.patientId,
              date: ayurvedaData.date,
              time: ayurvedaData.time,
              reason: ayurvedaData.reason
            })
          });
          if (response.ok) {
            alert('Consultation scheduled successfully');
            setAyurvedaDataState({
              patientId: '',
              date: '',
              time: '',
              reason: '',
              prescriptionId: '',
              ayurvedicHerb: '',
              recommendedDiet: '',
              treatmentPlan: ''
            });
            setSelectedAction('');
          } else {
            const errorData = await response.json();
            alert(`Failed to schedule consultation: ${errorData.error}`);
          }
        } catch (error) {
          alert('Error scheduling consultation. Please try again.');
        }
      }
    };

    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Patient Doshic Plan Management</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="patient">Select Patient</Label>
              <Select id="patient" name="patientId" value={ayurvedaData.patientId} onChange={handleInputChange}>
                <option value="">Choose a patient</option>
                {patients.map((patient) => (
                  <option key={patient._id} value={patient._id}>
                    {patient.firstName} {patient.lastName}
                  </option>
                ))}
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="action">Action</Label>
              <Select id="action" name="action" value={selectedAction} onChange={handleInputChange}>
                <option value="">Choose an action</option>
                <option value="schedule-appointment">Schedule Follow-up Consultation</option>
                <option value="prescribe-medication">Create/Update Ayurveda Plan (Diet/Herb)</option>
              </Select>
            </div>
            
            {/* Schedule Appointment Section (Consultation) */}
            {selectedAction === 'schedule-appointment' && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="date">Consultation Date</Label>
                  <Input id="date" name="date" type="date" value={ayurvedaData.date} onChange={handleInputChange} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="time">Preferred Time Slot</Label>
                  <Select id="time" name="time" value={ayurvedaData.time} onChange={handleInputChange} disabled={availableSlots.length === 0}>
                    <option value="">Choose a time slot</option>
                    {availableSlots.map((slot) => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reason">Reason for Consultation</Label>
                  <Input id="reason" name="reason" value={ayurvedaData.reason} onChange={handleInputChange} placeholder="Doshic Imbalance, Follow-up, Specific Ailment" />
                </div>
              </>
            )}
            
            {/* Prescribe Medication Section (Ayurveda Plan) */}
            {selectedAction === 'prescribe-medication' && (
              <>
                {existingPrescriptions.length > 0 && (
                  <div className="space-y-2 mb-4">
                    <Label>Existing Ayurveda Plans</Label>
                    {existingPrescriptions.map((prescription) => (
                      <div key={prescription._id} className="flex items-center justify-between bg-gray-100 p-2 rounded">
                        <span>{prescription.medication} | Diet: {prescription.dosage} | Plan: {prescription.frequency}</span>
                        <div>
                          <Button type="button" onClick={() => handleEditPrescription(prescription)} variant="outline" className="button mr-2 text-sm">Edit</Button>
                          <Button type="button" onClick={() => handleDeletePrescription(prescription._id)} variant="outline" className="button text-sm">Delete</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                
                {/* Ayurveda Specific Fields - Mapped to existing API fields */}
                <div className="space-y-2">
                  <Label htmlFor="ayurvedicHerb">Ayurvedic Herb/Formulation (Maps to 'Medication' in API)</Label>
                  <Input 
                    id="ayurvedicHerb" 
                    name="ayurvedicHerb" 
                    value={ayurvedaData.ayurvedicHerb || ''} 
                    onChange={handleInputChange} 
                    placeholder="E.g., Triphala, Ashwagandha Churna" 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="recommendedDiet">Recommended Diet (Maps to 'Dosage' in API)</Label>
                  <Input 
                    id="recommendedDiet" 
                    name="recommendedDiet" 
                    value={ayurvedaData.recommendedDiet || ''} 
                    onChange={handleInputChange} 
                    placeholder="E.g., Vata-Pacifying Diet, Kapha-Reducing Foods" 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="treatmentPlan">Panchakarma/Lifestyle Plan (Maps to 'Frequency' in API)</Label>
                  <Input 
                    id="treatmentPlan" 
                    name="treatmentPlan" 
                    value={ayurvedaData.treatmentPlan || ''} 
                    onChange={handleInputChange} 
                    placeholder="E.g., Daily Abhyanga, Dinacharya Routine" 
                  />
                </div>
              </>
            )}
            
            <Button type="submit" className="ml-auto">
              {selectedAction === 'prescribe-medication' ? (ayurvedaData.prescriptionId ? 'Update Ayurveda Plan' : 'Create Ayurveda Plan') : 'Confirm Consultation'}
            </Button>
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
          <span className="header-title">Ayurveda Doctor Dashboard</span>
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
              variant={activeTab === 'Patient Management' ? "outline" : "ghost"}
              className={`nav-button ${activeTab === 'Patient Management' ? 'active' : ''}`}
              onClick={() => setActiveTab('Patient Management')}
            >
              <Users className="w-4 h-4 mr-2" />
              Ayurvedic Prescription
            </Button>
          </li>
        </ul>
      </nav>
      <main className="container py-8">
        <h1 className="text-4xl font-bold text-dark mb-8">Welcome, Dr. {doctorInfo?.firstName} {doctorInfo?.lastName}</h1>
        {activeTab === 'Dashboard' && renderDashboard()}
        {activeTab === 'Profile' && renderProfile()}
        {activeTab === 'Patient Management' && renderPatientManagement()}
      </main>
    </div>
  );
}