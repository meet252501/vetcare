import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { MessageSquare, Mic, MicOff, Phone, Video, VideoOff, ChevronRight, ChevronLeft, Paperclip } from "lucide-react";
import { Button } from "../components/Button";
import { PawDot, PawIcon } from "../components/PawIcon";
import { appointments } from "../lib/data";

const seedNotes = [
  { t: "14:02", line: "Presenting symptoms observed." },
  { t: "14:06", line: "Owner reports changes in behavior." },
  { t: "14:11", line: "No immediate red flags. Appetite intact." },
];

export function Consult() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  
  // Find the specific appointment, or fallback to the first in-progress one for demo purposes
  const appointment = appointments.find(a => a.id === id) || appointments.find(a => a.status === 'in-progress');
  
  const doctorName = appointment?.doctor || "Dr. Amara Singh";
  const petName = appointment?.pet || "Milo";
  const consultType = appointment?.type || "Dermatology";
  const [muted, setMuted] = useState(false);
  const [camOff, setCamOff] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(true);
  const [notes, setNotes] = useState(seedNotes);
  const [draft, setDraft] = useState("");
  const [chat, setChat] = useState([
    { who: "Dr. Singh", text: "I can see the pinnae clearly — hold him a little more to the window." },
    { who: "You", text: "He started last weekend after the new bedding." },
  ]);
  const [chatDraft, setChatDraft] = useState("");

  const addNote = () => {
    const text = draft.trim();
    if (!text) return;
    const now = new Date();
    const t = `${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`;
    setNotes((n) => [...n, { t, line: text }]);
    setDraft("");
  };

  const sendChat = () => {
    const text = chatDraft.trim();
    if (!text) return;
    setChat((c) => [...c, { who: "You", text }]);
    setChatDraft("");
  };

  return (
    <div className="flex h-screen flex-col bg-night text-white">
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-night-line px-4 sm:px-6">
        <button
          type="button"
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 text-[13px] font-medium text-white/70 hover:text-white"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand">
            <PawIcon size={13} />
          </span>
          VetCare
        </button>
        <div className="flex items-center gap-2 text-[13px]">
          <PawDot size={11} />
          <span className="font-medium">Live · {doctorName}</span>
          <span className="hidden text-white/45 sm:inline">· {petName} · {consultType}</span>
        </div>
        <span className="font-mono text-[12px] text-white/50">00:18:12</span>
      </header>

      <div className="flex min-h-0 flex-1">
        <div className="relative min-w-0 flex-1">
          <video
            src="/videos/doctor-feed.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-night/50 to-transparent" />
          <div className="absolute left-4 top-4 rounded-full bg-night/60 px-3 py-1 text-[12px] font-medium backdrop-blur">
            {doctorName}
          </div>

          <div className="absolute bottom-24 right-4 overflow-hidden rounded-[16px] border border-white/15 shadow-card sm:bottom-28 sm:right-6">
            {camOff ? (
              <div className="flex h-36 w-28 items-center justify-center bg-night-surface sm:h-40 sm:w-32">
                <VideoOff size={18} className="text-white/40" />
              </div>
            ) : (
              <video
                src="/videos/self-view.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="h-36 w-28 object-cover sm:h-40 sm:w-32"
              />
            )}
            <span className="absolute bottom-1.5 left-1.5 rounded-full bg-night/70 px-1.5 py-0.5 text-[10px]">
              You
            </span>
          </div>

          {chatOpen && (
            <div className="absolute bottom-24 left-4 right-4 max-h-56 overflow-hidden rounded-[16px] border border-night-line bg-night-surface/90 p-3 backdrop-blur sm:left-6 sm:right-auto sm:w-80">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">Chat</p>
              <div className="max-h-28 space-y-2 overflow-y-auto pr-1 text-[13px]">
                {chat.map((m, i) => (
                  <p key={i}>
                    <span className="font-semibold text-brand-hover">{m.who === "Dr. Singh" ? doctorName : m.who}: </span>
                    <span className="text-white/80">{m.text}</span>
                  </p>
                ))}
              </div>
              <div className="mt-2 flex gap-2">
                <input
                  value={chatDraft}
                  onChange={(e) => setChatDraft(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendChat()}
                  placeholder="Message"
                  className="min-w-0 flex-1 rounded-full border border-night-line bg-night px-3 py-1.5 text-[13px] text-white placeholder:text-white/35"
                />
                <button
                  type="button"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-night-line/50 text-white hover:bg-night-line transition-colors"
                  aria-label="Upload media"
                >
                  <Paperclip size={14} />
                </button>
                <Button onClick={sendChat} className="px-3 py-1.5 text-[12px]">
                  Send
                </Button>
              </div>
            </div>
          )}

          <div className="absolute inset-x-0 bottom-5 flex justify-center px-4">
            <div className="glass-bar flex items-center gap-2 rounded-full px-2.5 py-2">
              <button
                type="button"
                onClick={() => setMuted((v) => !v)}
                className={`paw-press flex h-11 w-11 items-center justify-center rounded-full ${
                  muted ? "bg-white text-night" : "bg-white/10 text-white hover:bg-white/15"
                }`}
                aria-label={muted ? "Unmute" : "Mute"}
              >
                {muted ? <MicOff size={17} /> : <Mic size={17} />}
              </button>
              <button
                type="button"
                onClick={() => setCamOff((v) => !v)}
                className={`paw-press flex h-11 w-11 items-center justify-center rounded-full ${
                  camOff ? "bg-white text-night" : "bg-white/10 text-white hover:bg-white/15"
                }`}
                aria-label={camOff ? "Camera on" : "Camera off"}
              >
                {camOff ? <VideoOff size={17} /> : <Video size={17} />}
              </button>
              <button
                type="button"
                onClick={() => setChatOpen((v) => !v)}
                className={`paw-press flex h-11 w-11 items-center justify-center rounded-full ${
                  chatOpen ? "bg-white text-night" : "bg-white/10 text-white hover:bg-white/15"
                }`}
                aria-label="Chat"
              >
                <MessageSquare size={17} />
              </button>
              <button
                type="button"
                onClick={() => navigate("/dashboard")}
                className="paw-press ml-1 flex h-11 items-center gap-2 rounded-full bg-rose px-4 text-[13px] font-semibold text-white"
                aria-label="End call"
              >
                <Phone size={16} className="rotate-[135deg]" />
                End
              </button>
            </div>
          </div>
        </div>

        {notesOpen ? (
          <aside className="hidden w-[340px] shrink-0 flex-col border-l border-night-line bg-canvas text-body md:flex">
            <div className="flex items-center justify-between border-b border-hairline bg-surface px-4 py-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Medical notes</p>
                <p className="text-sm font-bold tracking-tight text-ink">{petName} · live consult</p>
              </div>
              <button
                type="button"
                onClick={() => setNotesOpen(false)}
                className="paw-press flex h-8 w-8 items-center justify-center rounded-full border border-hairline text-body"
                aria-label="Collapse notes"
              >
                <ChevronRight size={16} />
              </button>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {notes.map((n, i) => (
                <div key={i} className="rounded-[16px] border border-hairline bg-surface p-3">
                  <p className="font-mono text-[11px] text-muted">{n.t}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-ink">{n.line}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-hairline bg-surface p-3">
              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                rows={3}
                placeholder="Add a clinical note"
                className="w-full resize-none rounded-[16px] border border-hairline bg-canvas px-3 py-2 text-[13px] text-ink placeholder:text-muted"
              />
              <div className="mt-2 flex justify-end">
                <Button onClick={addNote} className="px-4 py-2 text-[12px]">
                  Add note
                </Button>
              </div>
            </div>
          </aside>
        ) : (
          <button
            type="button"
            onClick={() => setNotesOpen(true)}
            className="hidden w-10 shrink-0 flex-col items-center border-l border-night-line bg-canvas pt-4 text-body md:flex"
            aria-label="Open notes"
          >
            <ChevronLeft size={16} />
            <span
              className="mt-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted"
              style={{ writingMode: "vertical-rl" }}
            >
              Notes
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
