import { useState } from "react";
import { PawIcon } from "../components/PawIcon";
import { toast } from "sonner";
import { useAuth } from "../contexts/AuthContext";

export function Settings() {
  const { isAuthenticated, signOut } = useAuth();
  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [smsReminders, setSmsReminders] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [darkTheme, setDarkTheme] = useState(false);

  const handleSave = () => {
    toast.success("Settings saved successfully!");
  };

  const ToggleSwitch = ({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) => (
    <label className="relative inline-flex items-center cursor-pointer">
      <input 
        type="checkbox" 
        className="sr-only peer" 
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <div
        style={{
          width: '48px',
          height: '26px',
          borderRadius: '999px',
          background: checked ? 'var(--forest)' : 'var(--border)',
          position: 'relative',
          transition: 'background 0.3s',
          cursor: 'pointer',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '3px',
            left: checked ? '25px' : '3px',
            width: '20px',
            height: '20px',
            borderRadius: '50%',
            background: 'white',
            transition: 'left 0.3s ease',
            boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
          }}
        />
      </div>
    </label>
  );

  return (
    <div className="container" style={{ maxWidth: '720px', padding: '60px 0 120px' }}>
      {/* Header */}
      <div className="flex items-center gap-5 mb-12">
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50% 50% 50% 16px',
            background: 'var(--mint-light)',
            display: 'grid',
            placeItems: 'center',
            color: 'var(--forest)',
          }}
        >
          <PawIcon size={28} />
        </div>
        <div>
          <h1 className="section-title" style={{ fontSize: 'clamp(28px, 4vw, 40px)', marginTop: 0 }}>Settings</h1>
          <p className="section-copy" style={{ marginTop: '4px', fontSize: '15px' }}>Manage your profile and preferences.</p>
        </div>
      </div>

      <div className="space-y-8">
        {/* Profile Section */}
        <section
          style={{
            background: 'white',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border)',
            boxShadow: 'var(--shadow)',
            padding: '32px',
          }}
        >
          <h2 style={{ fontSize: '18px', fontFamily: '"Manrope", sans-serif', fontWeight: 800, color: 'var(--ink)', letterSpacing: '-0.03em', marginBottom: '24px' }}>Profile Information</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="block mb-2" style={{ fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--forest)' }}>Full Name</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full outline-none"
                style={{
                  borderRadius: 'var(--radius-md)',
                  border: '2px solid var(--border)',
                  background: 'var(--cream)',
                  padding: '14px 16px',
                  fontSize: '15px',
                  color: 'var(--ink)',
                  fontWeight: 600,
                  transition: 'border-color 0.2s',
                }}
                onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--forest)'; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; }}
              />
            </div>
            <div>
              <label className="block mb-2" style={{ fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--forest)' }}>Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full outline-none"
                style={{
                  borderRadius: 'var(--radius-md)',
                  border: '2px solid var(--border)',
                  background: 'var(--cream)',
                  padding: '14px 16px',
                  fontSize: '15px',
                  color: 'var(--ink)',
                  fontWeight: 600,
                  transition: 'border-color 0.2s',
                }}
                onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--forest)'; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; }}
              />
            </div>
          </div>
        </section>

        {/* Notifications Section */}
        <section
          style={{
            background: 'white',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border)',
            boxShadow: 'var(--shadow)',
            padding: '32px',
          }}
        >
          <h2 style={{ fontSize: '18px', fontFamily: '"Manrope", sans-serif', fontWeight: 800, color: 'var(--ink)', letterSpacing: '-0.03em', marginBottom: '24px' }}>Notifications</h2>
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 style={{ fontWeight: 700, color: 'var(--ink)', fontSize: '15px' }}>SMS Reminders</h3>
                <p style={{ fontSize: '14px', color: 'var(--muted)', marginTop: '2px', fontWeight: 500 }}>Receive text messages for upcoming appointments.</p>
              </div>
              <ToggleSwitch checked={smsReminders} onChange={setSmsReminders} />
            </div>
            
            <div style={{ height: '1px', background: 'var(--border)' }} />
            
            <div className="flex items-center justify-between">
              <div>
                <h3 style={{ fontWeight: 700, color: 'var(--ink)', fontSize: '15px' }}>Push Notifications</h3>
                <p style={{ fontSize: '14px', color: 'var(--muted)', marginTop: '2px', fontWeight: 500 }}>Get notified in-browser about prescription refills.</p>
              </div>
              <ToggleSwitch checked={pushNotifications} onChange={setPushNotifications} />
            </div>
          </div>
        </section>

        {/* Preferences Section */}
        <section
          style={{
            background: 'white',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border)',
            boxShadow: 'var(--shadow)',
            padding: '32px',
          }}
        >
          <h2 style={{ fontSize: '18px', fontFamily: '"Manrope", sans-serif', fontWeight: 800, color: 'var(--ink)', letterSpacing: '-0.03em', marginBottom: '24px' }}>App Preferences</h2>
          <div className="flex items-center justify-between">
            <div>
              <h3 style={{ fontWeight: 700, color: 'var(--ink)', fontSize: '15px' }}>Dark Theme</h3>
              <p style={{ fontSize: '14px', color: 'var(--muted)', marginTop: '2px', fontWeight: 500 }}>Switch between light and dark visual modes.</p>
            </div>
            <ToggleSwitch checked={darkTheme} onChange={setDarkTheme} />
          </div>
        </section>

        {/* Actions */}
        <div className="flex justify-between items-center pt-4">
          <button onClick={signOut} className="btn" style={{ background: 'transparent', border: '1px solid var(--coral)', color: 'var(--coral)', fontWeight: 700 }}>
            Sign out
          </button>
          <button onClick={handleSave} className="btn btn-primary">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
