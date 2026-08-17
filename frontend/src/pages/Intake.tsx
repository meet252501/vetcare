import React, { useState, useEffect, useRef, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { PawPrint, Send, AlertTriangle, Activity, Stethoscope, Paperclip, RotateCcw, FileText, CheckCircle2, Mic, X, Image as ImageIcon, Download, Loader2, ChevronRight } from "lucide-react";
import { symptoms, severities, durations } from "../lib/data";
import { usePets } from "../contexts/PetsContext";
import { toast } from "sonner";

type Message = {
  id: string;
  sender: 'ai' | 'user';
  text: string | React.ReactNode;
  options?: readonly any[];
  type?: 'pet-select' | 'symptom-select' | 'duration-select' | 'severity-select' | 'analyzing' | 'result';
};

export function Intake() {
  const navigate = useNavigate();
  const { pets } = usePets();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'ai',
      text: "Hi there! I'm your VetCare Triage Assistant. I'll help evaluate your pet's symptoms and guide you to the right care. Who needs help today?",
      type: 'pet-select',
      options: pets,
    }
  ]);
  const [petId, setPetId] = useState("");
  const [pickedSymptoms, setPickedSymptoms] = useState<string[]>([]);
  const [duration, setDuration] = useState("");
  const [severity, setSeverity] = useState("");
  const [inputText, setInputText] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [stagedFiles, setStagedFiles] = useState<{file: File, url: string}[]>([]);
  const [step, setStep] = useState(1); // 1: Patient, 2: Symptoms, 3: Details, 4: Triage
  const [isTyping, setIsTyping] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-complete suggestions
  const suggestions = useMemo(() => {
    if (!inputText.trim()) return [];
    return symptoms.filter(s => s.toLowerCase().includes(inputText.toLowerCase())).slice(0, 3);
  }, [inputText]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const addMessage = (msg: Message) => setMessages(prev => [...prev, msg]);
  const removeLastOptions = () => {
    setMessages(prev => {
      const newMsgs = [...prev];
      if (newMsgs.length > 0) {
        newMsgs[newMsgs.length - 1].options = undefined;
        newMsgs[newMsgs.length - 1].type = undefined;
      }
      return newMsgs;
    });
  };

  const handleRestart = () => {
    setMessages([
      {
        id: Date.now().toString(),
        sender: 'ai',
        text: "Hi there! I'm your VetCare Triage Assistant. I'll help evaluate your pet's symptoms and guide you to the right care. Who needs help today?",
        type: 'pet-select',
        options: pets,
      }
    ]);
    setPetId("");
    setPickedSymptoms([]);
    setDuration("");
    setSeverity("");
    setInputText("");
    setStep(1);
    setStagedFiles([]);
  };

  const handleVoiceInput = () => {
    if (isListening) {
      setIsListening(false);
    } else {
      setIsListening(true);
      toast("Listening...", { icon: <Mic size={16} className="text-brand animate-pulse" />, duration: 2000 });
      setTimeout(() => {
        setIsListening(false);
        setInputText(prev => prev + (prev ? " " : "") + "Vomiting and lethargic");
        toast.success("Voice transcribed");
      }, 2000);
    }
  };

  const handleStagedFileRemove = (index: number) => {
    setStagedFiles(prev => {
      const newFiles = [...prev];
      URL.revokeObjectURL(newFiles[index].url);
      newFiles.splice(index, 1);
      return newFiles;
    });
  };

  const handleDownloadReport = () => {
    toast.success("Triage report downloaded securely.");
  };

  const handleTextInput = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputText.trim() && stagedFiles.length === 0) return;
    
    const text = inputText.trim();
    const currentFiles = [...stagedFiles];
    setInputText("");
    setStagedFiles([]);
    
    const lastMsg = messages[messages.length - 1];
    const waitingFor = lastMsg?.type;
    
    removeLastOptions();

    // Render message content with optional files
    const messageContent = (
      <div className="space-y-2">
        {currentFiles.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-2">
            {currentFiles.map((f, i) => (
              <img key={i} src={f.url} alt="Attached" className="max-w-[150px] rounded-lg border border-white/20 shadow-sm cursor-pointer hover:opacity-90" onClick={() => setLightboxImage(f.url)} />
            ))}
          </div>
        )}
        {text && <p className="text-[15px] leading-relaxed">{text}</p>}
      </div>
    );

    addMessage({ id: Date.now().toString(), sender: 'user', text: messageContent });
    
    setIsTyping(true);
    // Typing indicator simulation
    setTimeout(() => {
      setIsTyping(false);
      if (waitingFor === 'pet-select') {
        setPetId(pets[0]?.id || '1');
        setStep(2);
        addMessage({
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: `Got it. What seems to be the issue? Select all that apply or type it below.`,
          type: 'symptom-select',
          options: symptoms,
        });
      } else if (waitingFor === 'symptom-select') {
        if (text) setPickedSymptoms(prev => [...prev, text]);
        setStep(3);
        addMessage({
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: "How long has this been going on?",
          type: 'duration-select',
          options: durations,
        });
      } else if (waitingFor === 'duration-select') {
        setDuration(text);
        addMessage({
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: "How is their overall energy and behavior right now?",
          type: 'severity-select',
          options: severities,
        });
      } else if (waitingFor === 'severity-select') {
        setSeverity('moderate');
        setStep(4);
        addMessage({
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: "Analyzing symptoms to determine the best course of action...",
          type: 'analyzing',
        });
        setTimeout(() => {
          analyzeUrgency('moderate', [...pickedSymptoms, text]);
        }, 2500);
      } else {
        addMessage({
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: "I've noted that down. Our veterinary team will review this during your consultation.",
        });
      }
    }, 800);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    
    const newStaged = files.map(file => ({
      file,
      url: URL.createObjectURL(file)
    }));
    
    setStagedFiles(prev => [...prev, ...newStaged]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handlePetSelect = (pet: any) => {
    setPetId(pet.id);
    removeLastOptions();
    addMessage({ id: Date.now().toString(), sender: 'user', text: pet.name });
    
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setStep(2);
      addMessage({
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: `Got it. I see ${pet.name} has a history of allergies. Do you think this is related? Or what seems to be the main issue today?`,
        type: 'symptom-select',
        options: symptoms,
      });
    }, 800);
  };

  const handleSymptomsSubmit = () => {
    if (pickedSymptoms.length === 0) return;
    removeLastOptions();
    addMessage({ id: Date.now().toString(), sender: 'user', text: pickedSymptoms.join(", ") });
    
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setStep(3);
      addMessage({
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: "How long has this been going on?",
        type: 'duration-select',
        options: durations,
      });
    }, 800);
  };

  const handleDurationSelect = (dur: string) => {
    setDuration(dur);
    removeLastOptions();
    addMessage({ id: Date.now().toString(), sender: 'user', text: dur });
    
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      addMessage({
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: "How is their overall energy and behavior right now?",
        type: 'severity-select',
        options: severities,
      });
    }, 600);
  };

  const handleSeveritySelect = (sev: any) => {
    setSeverity(sev.value);
    removeLastOptions();
    addMessage({ id: Date.now().toString(), sender: 'user', text: sev.label });
    
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      addMessage({
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: "Analyzing symptoms to determine the best course of action...",
        type: 'analyzing',
      });
      
      // Simulate AI analysis delay
      setTimeout(() => {
        analyzeUrgency(sev.value, pickedSymptoms);
      }, 2500);
    }, 600);
  };

  const analyzeUrgency = (sev: string, symps: string[]) => {
    let urgency = "routine";
    
    // Simple logic for triage
    if (sev === "severe" || symps.includes("Breathing issue") || symps.includes("Trauma / bleeding")) {
      urgency = "emergency";
    } else if (sev === "moderate" || symps.includes("Vomiting / diarrhea") || symps.includes("Eye issue")) {
      urgency = "urgent";
    }

    setMessages(prev => prev.filter(m => m.type !== 'analyzing'));
    
    const selectedPetName = pets.find(p => p.id === petId)?.name || "your pet";
    
    const SummaryCard = ({ isUrgent }: { isUrgent: boolean }) => (
      <div className="bg-white rounded-2xl border border-line overflow-hidden w-full max-w-md mt-2 shadow-sm">
        <div className={`p-4 ${isUrgent ? 'bg-gradient-to-r from-yellow-soft/80 to-yellow-soft/30' : 'bg-gradient-to-r from-mint-soft/80 to-mint-soft/30'} border-b border-line flex items-center justify-between`}>
          <h4 className={`font-bold flex items-center gap-2 ${isUrgent ? 'text-yellow-dark' : 'text-mint-dark'}`}>
            <FileText size={18} /> Triage Summary
          </h4>
          <span className={`text-xs font-bold px-2 py-1 rounded-full bg-white/50 backdrop-blur-sm ${isUrgent ? 'text-yellow-dark' : 'text-mint-dark'}`}>
            {isUrgent ? 'Urgent Priority' : 'Routine Priority'}
          </span>
        </div>
        <div className="p-5 space-y-4 text-sm text-ink">
          {/* Natural Language Summary Simulation */}
          <div className="bg-canvas/50 p-3 rounded-lg border border-line text-[13px] leading-relaxed italic text-muted">
            "{selectedPetName} presents with {symps.join(' and ') || 'unspecified symptoms'} ongoing for {duration || 'an unspecified duration'}. The symptoms indicate a {isUrgent ? 'potentially urgent' : 'routine'} issue that requires veterinary evaluation. Based on the provided information, {selectedPetName} is stable enough for a telehealth consultation to further assess the condition."
          </div>

          <div className="space-y-2 pt-2 border-t border-line border-dashed">
            <div className="flex justify-between items-center">
              <span className="text-muted flex items-center gap-1.5"><PawPrint size={14}/> Patient:</span>
              <span className="font-semibold">{selectedPetName}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted flex items-center gap-1.5"><Activity size={14}/> Symptoms:</span>
              <span className="font-semibold text-right max-w-[60%]">{symps.join(', ') || 'Not specified'}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted flex items-center gap-1.5"><RotateCcw size={14}/> Duration:</span>
              <span className="font-semibold">{duration || 'Not specified'}</span>
            </div>
          </div>
        </div>
      </div>
    );

    if (urgency === "emergency") {
      addMessage({
        id: Date.now().toString(),
        sender: 'ai',
        type: 'result',
        text: (
          <div className="bg-coral-soft p-5 rounded-xl border border-coral-dark/20 text-coral-dark">
            <h4 className="font-bold flex items-center gap-2 mb-2 text-lg"><AlertTriangle size={20} /> Immediate Care Required</h4>
            <p className="text-sm leading-relaxed mb-4">Based on these symptoms, please take {selectedPetName} to the nearest emergency clinic immediately. Do not wait for a telehealth consult.</p>
            <div className="bg-white/50 p-3 rounded-lg mb-4 text-xs font-semibold">
              Symptoms flagged: {symps.filter(s => s.includes('Breathing') || s.includes('Trauma') || sev === 'severe').join(', ') || 'Severe distress'}
            </div>
            <button className="w-full bg-coral-dark text-white font-bold py-3 rounded-lg hover:bg-coral-dark/90 transition-colors shadow-md">Find Nearest ER</button>
          </div>
        )
      });
    } else {
      const isUrgent = urgency === "urgent";
      addMessage({
        id: Date.now().toString(),
        sender: 'ai',
        type: 'result',
        text: (
          <div className="space-y-4">
            <p className="text-[15px]">I've completed the triage assessment. We can handle this safely via a video consultation.</p>
            <SummaryCard isUrgent={isUrgent} />
            <div className="flex gap-2 mt-4">
              <button 
                onClick={handleDownloadReport}
                className="flex items-center justify-center gap-1 bg-white border border-line text-ink hover:bg-canvas font-bold py-3 px-4 rounded-lg transition-colors shadow-sm"
                title="Download PDF Report"
              >
                <Download size={18} />
              </button>
              <button 
                onClick={() => navigate(`/app/booking?urgency=${urgency}`)}
                className={`flex-1 flex items-center justify-center gap-2 ${isUrgent ? 'bg-yellow-dark hover:bg-yellow-dark/90' : 'bg-mint-dark hover:bg-mint-dark/90'} text-white font-bold py-3 rounded-lg transition-colors shadow-md`}
              >
                <CheckCircle2 size={18} /> Proceed to Booking
              </button>
            </div>
          </div>
        )
      });
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-70px)] bg-paper">
      {/* Header */}
      <div className="bg-white border-b border-line p-4 flex flex-col gap-3 shrink-0 relative overflow-hidden">
        {/* Emergency Disclaimer Banner */}
        <div className="bg-coral-soft/50 border border-coral-dark/20 text-coral-dark px-4 py-2 rounded-lg text-xs font-semibold flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2">
            <AlertTriangle size={14} className="animate-pulse" />
            <span>If your pet is experiencing a life-threatening emergency (e.g., severe bleeding, unconsciousness), please go to an ER immediately.</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-mint to-mint-dark flex items-center justify-center text-white shadow-md shadow-mint/20">
              <PawPrint size={20} />
            </div>
            <div>
              <h2 className="font-bold text-ink">VetCare Assistant</h2>
              <p className="text-xs text-mint-dark font-semibold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-mint-dark animate-pulse"></span> AI Triage Active
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {/* Progress Indicator */}
            <div className="hidden sm:flex items-center mr-4">
              {[1, 2, 3, 4].map((s, idx) => (
                <React.Fragment key={s}>
                  <div className={`flex flex-col items-center justify-center w-6 h-6 rounded-full text-xs font-bold transition-all duration-300 ${step >= s ? 'bg-gradient-to-r from-brand to-brand-dark text-white shadow-md shadow-brand/20' : 'bg-canvas text-muted border border-line'}`}>
                    {s}
                  </div>
                  {idx < 3 && (
                    <div className={`w-8 h-0.5 mx-1 transition-all duration-300 ${step > s ? 'bg-brand' : 'bg-line'}`} />
                  )}
                </React.Fragment>
              ))}
            </div>
            <button 
              onClick={handleRestart}
              className="text-muted hover:text-ink p-2 rounded-full hover:bg-canvas transition-colors"
              title="Restart Triage"
            >
              <RotateCcw size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div 
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[85%] sm:max-w-[70%] ${msg.sender === 'user' ? 'bg-mint-dark text-white rounded-l-2xl rounded-tr-2xl' : 'bg-white border border-line text-ink rounded-r-2xl rounded-tl-2xl'} p-4 shadow-sm`}>
                {typeof msg.text === 'string' ? <p className="text-[15px] leading-relaxed">{msg.text}</p> : msg.text}

                {/* Pet Select Options */}
                {msg.type === 'pet-select' && msg.options && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {msg.options.map(pet => (
                      <button 
                        key={pet.id} 
                        onClick={() => handlePetSelect(pet)}
                        className="flex items-center gap-2 bg-canvas hover:bg-mint-soft border border-line rounded-full px-4 py-2 transition-colors font-semibold text-sm"
                      >
                        <img src={pet.photo} alt="" className="w-6 h-6 rounded-full object-cover" />
                        {pet.name}
                      </button>
                    ))}
                  </div>
                )}

                {/* Symptom Select Options */}
                {msg.type === 'symptom-select' && msg.options && (
                  <div className="mt-4">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {msg.options.map(symp => {
                        const isSelected = pickedSymptoms.includes(symp);
                        return (
                          <button 
                            key={symp} 
                            onClick={() => setPickedSymptoms(prev => isSelected ? prev.filter(s => s !== symp) : [...prev, symp])}
                            className={`border rounded-full px-4 py-2 transition-colors font-semibold text-sm ${isSelected ? 'bg-mint-dark text-white border-mint-dark' : 'bg-canvas hover:bg-mint-soft border-line text-ink'}`}
                          >
                            {symp}
                          </button>
                        );
                      })}
                    </div>
                    <button 
                      onClick={handleSymptomsSubmit}
                      disabled={pickedSymptoms.length === 0}
                      className="w-full bg-ink text-white rounded-lg py-2 font-bold disabled:opacity-50 transition-opacity"
                    >
                      Continue
                    </button>
                  </div>
                )}

                {/* Duration Select Options */}
                {msg.type === 'duration-select' && msg.options && (
                  <div className="mt-4 flex flex-col gap-2">
                    {msg.options.map(dur => (
                      <button 
                        key={dur} 
                        onClick={() => handleDurationSelect(dur)}
                        className="bg-canvas hover:bg-mint-soft border border-line rounded-lg px-4 py-3 text-left transition-colors font-semibold text-sm"
                      >
                        {dur}
                      </button>
                    ))}
                  </div>
                )}

                {/* Severity Select Options */}
                {msg.type === 'severity-select' && msg.options && (
                  <div className="mt-4 flex flex-col gap-2">
                    {msg.options.map(sev => (
                      <button 
                        key={sev.id} 
                        onClick={() => handleSeveritySelect(sev)}
                        className={`bg-white border rounded-lg px-4 py-3 text-left transition-colors font-semibold text-sm flex items-center justify-between ${
                          sev.value === 'mild' ? 'border-mint text-mint-dark hover:bg-mint-soft' :
                          sev.value === 'moderate' ? 'border-yellow text-yellow-dark hover:bg-yellow-soft' :
                          sev.value === 'severe' ? 'border-coral text-coral-dark hover:bg-coral-soft' : 'border-line text-ink hover:bg-canvas'
                        }`}
                      >
                        {sev.label}
                        <span className="text-muted font-normal text-xs">{sev.hint}</span>
                      </button>
                    ))}
                  </div>
                )}
                
                {/* Analyzing State */}
                {msg.type === 'analyzing' && (
                  <div className="mt-4 flex gap-1">
                    <span className="w-2 h-2 rounded-full bg-mint-dark animate-bounce"></span>
                    <span className="w-2 h-2 rounded-full bg-mint-dark animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                    <span className="w-2 h-2 rounded-full bg-mint-dark animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex justify-start"
            >
              <div className="bg-white border border-line text-ink rounded-r-2xl rounded-tl-2xl p-4 shadow-sm">
                <div className="flex gap-1 items-center h-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-mint-dark animate-bounce"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-mint-dark animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-mint-dark animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={bottomRef} />
      </div>

      {/* Input Area */}
      <div className="bg-white border-t border-line p-4 shrink-0 relative">
        {/* Auto-complete Suggestions */}
        <AnimatePresence>
          {suggestions.length > 0 && messages[messages.length - 1]?.type === 'symptom-select' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute bottom-full left-4 mb-2 bg-white border border-line rounded-xl shadow-lg overflow-hidden z-10"
            >
              {suggestions.map((s, i) => (
                <button 
                  key={i}
                  onClick={() => {
                    setInputText(s);
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-ink hover:bg-mint-soft/50 hover:text-brand transition-colors border-b border-line last:border-0"
                >
                  {s}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Media Staging Area */}
        <AnimatePresence>
          {stagedFiles.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="flex gap-3 mb-3 overflow-x-auto hide-scrollbar pb-1"
            >
              {stagedFiles.map((f, i) => (
                <div key={i} className="relative shrink-0 group">
                  <img src={f.url} alt="staged" className="h-16 w-16 object-cover rounded-lg border border-line" />
                  <button 
                    onClick={() => handleStagedFileRemove(i)}
                    className="absolute -top-2 -right-2 bg-ink text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleTextInput} className="relative flex items-center gap-2">
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handlePhotoUpload}
            accept="image/*,video/*"
            multiple
            className="hidden" 
          />
          <button 
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="p-3 text-muted hover:text-ink bg-canvas hover:bg-line/50 rounded-full transition-colors shrink-0"
            title="Upload photo or video"
          >
            <ImageIcon size={20} />
          </button>
          
          <button 
            type="button"
            onClick={handleVoiceInput}
            className={`p-3 rounded-full transition-colors shrink-0 ${isListening ? 'bg-rose/10 text-rose animate-pulse' : 'text-muted hover:text-ink bg-canvas hover:bg-line/50'}`}
            title="Voice input"
          >
            {isListening ? <Loader2 size={20} className="animate-spin" /> : <Mic size={20} />}
          </button>

          <div className="relative flex-1">
            <input 
              type="text" 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={isListening ? "Listening..." : "Type your message or select above..."}
              disabled={isListening}
              className="w-full bg-canvas border border-line rounded-full pl-4 pr-12 py-3 text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all disabled:opacity-50"
            />
            <button 
              type="submit" 
              disabled={!inputText.trim() && stagedFiles.length === 0}
              className={`absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full transition-colors ${(inputText.trim() || stagedFiles.length > 0) ? 'text-brand hover:bg-mint-soft' : 'text-muted'}`}
            >
              <Send size={18} />
            </button>
          </div>
        </form>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 backdrop-blur-sm p-4"
          >
            <motion.img 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={lightboxImage} 
              alt="Lightbox" 
              className="max-w-full max-h-full rounded-2xl shadow-2xl object-contain cursor-zoom-out" 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
