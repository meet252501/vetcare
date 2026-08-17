import React, { useState, useMemo, useEffect } from 'react';
import { CalendarClock, Video, CheckCircle, Clock, X, FileText, ChevronRight, Stethoscope, CalendarPlus, Settings2, AlertTriangle, ArrowRight, Loader2, Search, Download, Upload, Info } from 'lucide-react';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { ButtonLink, Button } from '../../components/Button';
import { appointments, Appointment, doctors } from '../../lib/data';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 400, damping: 30 } }
};

export const AppointmentsList: React.FC = () => {
  const [localAppointments, setLocalAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem('petCareAppointments');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved appointments', e);
      }
    }
    return appointments;
  });
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [modalType, setModalType] = useState<'details' | 'notes' | 'cancel' | 'reschedule' | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedRescheduleDate, setSelectedRescheduleDate] = useState<string>('tomorrow');
  const [isTestingAudio, setIsTestingAudio] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    localStorage.setItem('petCareAppointments', JSON.stringify(localAppointments));
  }, [localAppointments]);

  const handleTestAudio = () => {
    setIsTestingAudio(true);
    setTimeout(() => {
      setIsTestingAudio(false);
      toast.success("Device check passed! Your camera and microphone are working.");
    }, 1500);
  };

  const handleDownloadCalendar = () => {
    if (!selectedAppointment) return;
    
    const now = new Date();
    const startTime = now.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    const end = new Date(now.getTime() + 30 * 60000);
    const endTime = end.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    
    const content = `BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nSUMMARY:Vet Appointment for ${selectedAppointment.pet}\nDESCRIPTION:Consultation with ${selectedAppointment.doctor}\nDTSTART:${startTime}\nDTEND:${endTime}\nEND:VEVENT\nEND:VCALENDAR`;

    const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `appointment-${selectedAppointment.pet.toLowerCase()}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    toast.success("Event downloaded. Check your downloads folder.");
  };

  const handleExportHistory = () => {
    if (pastFiltered.length === 0) {
      toast.error("No history to export.");
      return;
    }
    const csvContent = "Date,Patient,Doctor,Type,Notes,Outcome\n" + 
      pastFiltered.map(a => `"${a.date || 'Unknown'}","${a.pet}","${a.doctor}","${a.type}","${a.notes || ''}","${a.outcome || ''}"`).join("\n");
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.setAttribute("download", "medical_history.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success("Medical history exported successfully.");
  };

  const handleUploadDocument = () => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      toast.success("Document uploaded securely to the patient record.");
    }, 2000);
  };

  const handleDoctorClick = (doctorName: string) => {
    const doc = doctors.find(d => d.name === doctorName);
    if (doc) {
      toast(
        <div className="flex flex-col gap-1">
          <p className="font-bold text-ink">{doc.name} <span className="text-muted text-xs font-normal">({doc.credentials})</span></p>
          <p className="text-sm text-brand">{doc.specialty}</p>
          <p className="text-xs text-body mt-1">{doc.bio}</p>
        </div>,
        { duration: 5000 }
      );
    }
  };

  // Extract unique pet names for the filter
  const petNames = useMemo(() => {
    const names = Array.from(new Set(localAppointments.map(a => a.pet)));
    return ['All', ...names];
  }, [localAppointments]);

  // Filtered lists
  const upcomingFiltered = useMemo(() => {
    return localAppointments.filter(a => 
      (a.status === 'upcoming' || a.status === 'in-progress') && 
      (activeFilter === 'All' || a.pet === activeFilter) &&
      (a.doctor.toLowerCase().includes(searchQuery.toLowerCase()) || 
       a.type.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [localAppointments, activeFilter, searchQuery]);

  const pastFiltered = useMemo(() => {
    return localAppointments.filter(a => 
      a.status === 'complete' && 
      (activeFilter === 'All' || a.pet === activeFilter) &&
      (a.doctor.toLowerCase().includes(searchQuery.toLowerCase()) || 
       a.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
       (a.notes && a.notes.toLowerCase().includes(searchQuery.toLowerCase())))
    );
  }, [localAppointments, activeFilter, searchQuery]);

  const openModal = (apt: Appointment, type: 'details' | 'notes') => {
    setSelectedAppointment(apt);
    setModalType(type);
  };

  const closeModal = () => {
    setSelectedAppointment(null);
    setModalType(null);
  };

  const handleCancel = () => {
    if (selectedAppointment) {
      setLocalAppointments(prev => prev.filter(a => a.id !== selectedAppointment.id));
      toast.success("Appointment cancelled successfully");
      closeModal();
    }
  };

  const handleReschedule = () => {
    if (selectedAppointment) {
      setLocalAppointments(prev => prev.map(a => {
        if (a.id === selectedAppointment.id) {
          return { ...a, time: '16:00', end: '16:20', date: 'Tomorrow' };
        }
        return a;
      }));
      toast.success("Appointment rescheduled to Tomorrow, 16:00");
      closeModal();
    }
  };

  return (
    <motion.div 
      className="appointments"
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink">Appointments</h1>
          <p className="text-muted">View upcoming visits and past consultation history.</p>
        </div>
        <ButtonLink to="/app/intake" variant="primary" icon>
          Book Consultation
        </ButtonLink>
      </motion.div>

      {/* Search & Filters */}
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 mb-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
          <input 
            type="text" 
            placeholder="Search by doctor, type, or notes..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-line rounded-xl text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
          {petNames.map(name => (
            <button
              key={name}
              onClick={() => setActiveFilter(name)}
              className={`relative z-0 px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${
                activeFilter === name 
                  ? 'text-white' 
                  : 'bg-white border border-line text-muted hover:bg-canvas'
              }`}
            >
              {activeFilter === name && (
                <motion.div
                  layoutId="activeAppointmentFilter"
                  className="absolute inset-0 bg-brand rounded-full shadow-md z-[-1]"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              {name === 'All' ? 'All Pets' : name}
            </button>
          ))}
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="bg-white rounded-2xl border border-line overflow-hidden shadow-sm">
        <div className="p-6 border-b border-line bg-canvas/30 flex justify-between items-center">
          <h2 className="text-lg font-bold text-ink">Upcoming</h2>
          <span className="bg-brand/10 text-brand px-3 py-1 rounded-full text-xs font-bold">{upcomingFiltered.length}</span>
        </div>
        <div className="divide-y divide-line">
          {upcomingFiltered.map(apt => {
            const isLive = apt.status === 'in-progress';
            return (
              <motion.div 
                key={apt.id} 
                variants={itemVariants}
                whileHover={{ backgroundColor: "var(--canvas)", transition: { duration: 0.2 } }}
                className={`p-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center transition-all ${isLive ? 'bg-coral-soft/20 relative overflow-hidden' : ''}`}
              >
                {isLive && (
                  <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-gradient-to-b from-coral to-coral-dark shadow-[0_0_12px_var(--coral)] animate-pulse" />
                )}
                <div className={`flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center ${isLive ? 'bg-gradient-to-br from-coral to-coral-dark text-white shadow-lg shadow-coral/30' : 'bg-gradient-to-br from-mint-soft to-mint/30 text-mint-dark border border-mint/20'}`}>
                  {isLive ? <Video size={26} /> : <CalendarClock size={26} />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1.5">
                    <h3 className="text-[19px] font-bold text-ink">{apt.type === 'video' ? 'Virtual Consultation' : 'In-Clinic Visit'}</h3>
                    {isLive && (
                      <span className="px-2.5 py-1 bg-coral-soft text-coral-dark text-[10px] font-extrabold rounded-full uppercase tracking-wider relative flex items-center gap-1.5 border border-coral/20">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-coral opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-coral"></span>
                        </span>
                        Happening Now
                      </span>
                    )}
                  </div>
                  <p className="text-muted text-[15px] flex items-center gap-1.5">
                    <Clock size={14}/> {apt.time} - {apt.end} <span className="opacity-50">·</span> 
                    <Stethoscope size={14}/> <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleDoctorClick(apt.doctor); }} className="hover:text-brand underline decoration-transparent hover:decoration-brand transition-all font-medium text-ink">{apt.doctor}</button>
                  </p>
                </div>
                <div>
                  {isLive ? (
                    <ButtonLink to={`/app/consult/${apt.id}`} variant="urgent" className="shadow-lg shadow-coral/20 hover:scale-105 transition-transform">
                      <Video size={16} className="mr-2" />
                      Join Call
                    </ButtonLink>
                  ) : (
                    <Button onClick={() => openModal(apt, 'details')} variant="outline" className="bg-white hover:bg-canvas">
                      View Details
                    </Button>
                  )}
                </div>
              </motion.div>
            );
          })}
          {upcomingFiltered.length === 0 && (
            <div className="p-16 flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-canvas to-line/30 rounded-full flex items-center justify-center mb-5 border border-line">
                <CalendarClock size={32} className="text-muted opacity-50" />
              </div>
              <p className="text-ink font-display font-bold text-xl mb-2">No upcoming appointments</p>
              <p className="text-muted text-[15px] max-w-sm">You're all caught up for now. Book a new consultation when you need one.</p>
            </div>
          )}
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="bg-white rounded-2xl border border-line overflow-hidden mt-8 shadow-sm">
        <div className="p-6 border-b border-line bg-canvas/30 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-bold text-ink">Past History</h2>
            <span className="bg-canvas text-muted px-3 py-1 rounded-full text-xs font-bold">{pastFiltered.length}</span>
          </div>
          <button 
            onClick={handleExportHistory}
            className="flex items-center gap-1.5 text-sm font-bold text-brand hover:text-brand-hover transition-colors"
          >
            <Download size={16} /> <span className="hidden sm:inline">Export CSV</span>
          </button>
        </div>
        <div className="divide-y divide-line">
          {pastFiltered.map(apt => (
            <motion.div 
              key={apt.id} 
              variants={itemVariants}
              className="p-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center opacity-75 hover:opacity-100 transition-opacity hover:bg-canvas/30"
            >
              <div className="flex-shrink-0 w-12 h-12 bg-canvas text-muted rounded-xl flex items-center justify-center">
                <CheckCircle size={24} />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-ink mb-1">{apt.type === 'video' ? 'Virtual Consultation' : 'In-Clinic Visit'}</h3>
                <p className="text-muted text-sm flex items-center flex-wrap gap-1">
                  {apt.time} - {apt.end} · <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleDoctorClick(apt.doctor); }} className="hover:text-brand underline decoration-transparent hover:decoration-brand transition-all">{apt.doctor}</button>
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button 
                  onClick={() => openModal(apt, 'notes')}
                  className="px-4 py-2 text-sm font-bold text-ink border border-line rounded-lg hover:bg-canvas transition-colors"
                >
                  View Notes
                </button>
                <ButtonLink to="/app/intake" variant="primary" className="py-2 text-sm">
                  Book Follow-up
                </ButtonLink>
              </div>
            </motion.div>
          ))}
          {pastFiltered.length === 0 && (
            <div className="p-12 text-center text-muted">
              No past history found for {activeFilter === 'All' ? 'any pets' : activeFilter}.
            </div>
          )}
        </div>
      </motion.div>

      {/* Dynamic Modal for Details or Notes */}
      <BottomSheet 
        isOpen={!!selectedAppointment} 
        onClose={closeModal}
        title={
          modalType === 'notes' ? 'Consultation Notes' : 
          modalType === 'cancel' ? 'Cancel Appointment' :
          modalType === 'reschedule' ? 'Reschedule Appointment' :
          'Appointment Details'
        }
      >
        {selectedAppointment && (
          <div className="pt-2">
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-hairline">
              <div className="flex-1">
                <p className="text-sm font-bold text-muted uppercase tracking-wider mb-1">Patient</p>
                <p className="text-lg font-bold text-ink">{selectedAppointment.pet}</p>
                <p className="text-sm text-body">{selectedAppointment.species}</p>
              </div>
              <div className="w-px h-12 bg-hairline" />
              <div className="flex-1">
                <p className="text-sm font-bold text-muted uppercase tracking-wider mb-1">Veterinarian</p>
                <button onClick={() => handleDoctorClick(selectedAppointment.doctor)} className="flex items-center gap-1 text-lg font-bold text-ink hover:text-brand transition-colors text-left group">
                  {selectedAppointment.doctor} <Info size={14} className="text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
                <p className="text-sm text-body">{selectedAppointment.type}</p>
              </div>
            </div>

            {modalType === 'cancel' ? (
              <div className="space-y-6">
                <p className="text-body leading-relaxed">
                  Are you sure you want to cancel your appointment for <strong>{selectedAppointment.pet}</strong> with <strong>{selectedAppointment.doctor}</strong>? 
                </p>
                <div className="bg-rose/5 p-4 rounded-xl border border-rose/10">
                  <p className="text-sm text-rose-dark">This action cannot be undone. If you cancel, you will need to book a new appointment to see a veterinarian.</p>
                </div>
                <div className="flex gap-3 pt-2">
                  <Button variant="outline" className="flex-1 justify-center active:scale-95" onClick={() => setModalType('details')}>
                    Keep Appointment
                  </Button>
                  <Button variant="primary" className="flex-1 justify-center bg-rose hover:bg-rose-dark text-white active:scale-95" onClick={handleCancel}>
                    Yes, Cancel
                  </Button>
                </div>
              </div>
            ) : modalType === 'reschedule' ? (
              <div className="space-y-6">
                <p className="text-body leading-relaxed">
                  Select a new time to see <strong>{selectedAppointment.doctor}</strong> for <strong>{selectedAppointment.pet}</strong>.
                </p>
                
                {/* Mock Date Picker UI */}
                <div className="space-y-3">
                  <button 
                    onClick={() => setSelectedRescheduleDate('tomorrow')}
                    className={`w-full flex items-center justify-between p-4 rounded-xl border transition-colors text-left group active:scale-[0.98] ${
                      selectedRescheduleDate === 'tomorrow' ? 'border-brand bg-brand/5' : 'border-line hover:border-brand'
                    }`}
                  >
                    <div>
                      <p className={`font-bold transition-colors ${selectedRescheduleDate === 'tomorrow' ? 'text-brand' : 'text-ink group-hover:text-brand'}`}>Tomorrow</p>
                      <p className="text-sm text-muted">16:00 - 16:20</p>
                    </div>
                    <CheckCircle size={20} className={`transition-colors ${selectedRescheduleDate === 'tomorrow' ? 'text-brand opacity-100' : 'text-muted opacity-0 group-hover:opacity-50 group-hover:text-brand'}`} />
                  </button>
                  <button 
                    onClick={() => setSelectedRescheduleDate('friday')}
                    className={`w-full flex items-center justify-between p-4 rounded-xl border transition-colors text-left group active:scale-[0.98] ${
                      selectedRescheduleDate === 'friday' ? 'border-brand bg-brand/5' : 'border-line hover:border-brand'
                    }`}
                  >
                    <div>
                      <p className={`font-bold transition-colors ${selectedRescheduleDate === 'friday' ? 'text-brand' : 'text-ink group-hover:text-brand'}`}>Friday, Aug 20</p>
                      <p className="text-sm text-muted">09:00 - 09:20</p>
                    </div>
                    <CheckCircle size={20} className={`transition-colors ${selectedRescheduleDate === 'friday' ? 'text-brand opacity-100' : 'text-muted opacity-0 group-hover:opacity-50 group-hover:text-brand'}`} />
                  </button>
                </div>

                <div className="flex gap-3 pt-2">
                  <Button variant="outline" className="w-full justify-center active:scale-95" onClick={() => setModalType('details')}>
                    Go Back
                  </Button>
                  <Button variant="primary" className="w-full justify-center active:scale-95" onClick={handleReschedule}>
                    Confirm Reschedule
                  </Button>
                </div>
              </div>
            ) : modalType === 'notes' ? (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-bold text-ink flex items-center gap-2 mb-2">
                    <Stethoscope size={16} className="text-muted" /> Medical Summary
                  </h3>
                  <div className="bg-canvas/50 p-4 rounded-2xl border border-hairline text-body text-sm leading-relaxed">
                    {selectedAppointment.notes || "No additional notes provided for this consultation."}
                  </div>
                </div>
                {selectedAppointment.prescription && (
                  <div>
                    <h3 className="text-sm font-bold text-ink flex items-center gap-2 mb-2">
                      <CheckCircle size={16} className="text-brand" /> Prescriptions & Outcomes
                    </h3>
                    <div className="bg-mint-soft/30 p-4 rounded-2xl border border-mint/20">
                      <p className="text-sm font-bold text-brand">{selectedAppointment.outcome}</p>
                      <p className="text-sm text-brand-hover mt-1">{selectedAppointment.prescription}</p>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-6">
                <div className="bg-canvas/50 p-5 rounded-2xl border border-hairline">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-white border border-hairline flex items-center justify-center shrink-0">
                      <Upload size={18} className="text-ink" />
                    </div>
                    <div>
                      <h4 className="font-bold text-ink text-sm">Pre-Consultation Files</h4>
                      <p className="text-sm text-body mt-1 leading-relaxed">
                        Upload photos of your pet's condition or past medical records for the veterinarian to review before the call.
                      </p>
                      <button 
                        onClick={handleUploadDocument}
                        disabled={isUploading}
                        className={`mt-3 px-4 py-2 bg-white border border-line rounded-lg text-sm font-bold flex items-center gap-2 transition-colors active:scale-95 ${isUploading ? 'text-muted cursor-not-allowed' : 'text-ink hover:bg-canvas'}`}
                      >
                        {isUploading ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
                        {isUploading ? 'Uploading...' : 'Upload File'}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-canvas/50 p-5 rounded-2xl border border-hairline">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-white border border-hairline flex items-center justify-center shrink-0">
                      <Video size={18} className="text-ink" />
                    </div>
                    <div>
                      <h4 className="font-bold text-ink text-sm">Virtual Consultation</h4>
                      <p className="text-sm text-body mt-1 leading-relaxed">
                        A secure link to your video consultation will activate 5 minutes before your scheduled time. You'll receive a reminder notification.
                      </p>
                      <button 
                        onClick={handleTestAudio}
                        disabled={isTestingAudio}
                        className={`mt-3 text-sm font-bold flex items-center gap-1 transition-colors active:scale-95 ${isTestingAudio ? 'text-muted cursor-not-allowed' : 'text-brand hover:text-brand-hover'}`}
                      >
                        {isTestingAudio ? <Loader2 size={16} className="animate-spin" /> : <Settings2 size={16} />}
                        {isTestingAudio ? 'Testing...' : 'Test Audio & Video'}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-canvas/50 p-5 rounded-2xl border border-hairline">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-white border border-hairline flex items-center justify-center shrink-0">
                      <CalendarPlus size={18} className="text-ink" />
                    </div>
                    <div>
                      <h4 className="font-bold text-ink text-sm">Calendar Sync</h4>
                      <p className="text-sm text-body mt-1 leading-relaxed">
                        Add this appointment to your personal calendar.
                      </p>
                      <button 
                        onClick={handleDownloadCalendar}
                        className="mt-3 px-4 py-2 bg-white border border-line rounded-lg text-sm font-bold text-ink hover:bg-canvas transition-colors active:scale-95"
                      >
                        Add to Calendar
                      </button>
                    </div>
                  </div>
                </div>
                
                {selectedAppointment.status === 'upcoming' && (
                  <div className="flex gap-3 pt-2 border-t border-hairline">
                    <Button variant="outline" className="flex-1 justify-center active:scale-95" onClick={() => setModalType('cancel')}>
                      Cancel
                    </Button>
                    <Button variant="outline" className="flex-1 justify-center active:scale-95" onClick={() => setModalType('reschedule')}>
                      Reschedule
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </BottomSheet>
    </motion.div>
  );
};
