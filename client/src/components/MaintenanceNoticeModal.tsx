import React, { useState } from 'react';
import { X, AlertCircle, Music, Github, ExternalLink, CheckCircle2, ShieldAlert } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import BrandLogo from './BrandLogo';

interface MaintenanceNoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
  isTriggeredBySignIn?: boolean;
}

export const MaintenanceNoticeModal: React.FC<MaintenanceNoticeModalProps> = ({
  isOpen,
  onClose,
  isTriggeredBySignIn = false,
}) => {
  const { isOcean } = useTheme();
  const [dontShowAgain, setDontShowAgain] = useState(false);

  if (!isOpen) return null;

  const handleDismiss = () => {
    try {
      if (dontShowAgain) {
        localStorage.setItem('slothify_maintenance_notice_ack', 'true');
      }
    } catch {}
    onClose();
  };

  const accentColor = isOcean ? '#3b82f6' : '#c87d46';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="maintenance-notice-title"
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div
        className="relative w-full max-w-lg rounded-2xl p-6 sm:p-7 shadow-2xl border text-white animate-in zoom-in-95 duration-200 overflow-hidden"
        style={{
          backgroundColor: '#121212',
          borderColor: 'rgba(255, 255, 255, 0.1)',
        }}
      >
        {/* Subtle Theme Ambient Glow */}
        <div
          className="absolute -top-20 -right-20 w-44 h-44 rounded-full blur-3xl pointer-events-none"
          style={{ backgroundColor: `${accentColor}1A` }}
        />

        {/* Close Button */}
        <button
          onClick={handleDismiss}
          aria-label="Close notification"
          className="absolute top-5 right-5 p-1.5 text-neutral-400 hover:text-white rounded-full hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X size={18} />
        </button>

        {/* Top Status Badge */}
        <div className="flex items-center space-x-2 mb-3">
          <span
            className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide border uppercase"
            style={{
              backgroundColor: isOcean ? 'rgba(59, 130, 246, 0.12)' : 'rgba(200, 125, 70, 0.15)',
              borderColor: isOcean ? 'rgba(59, 130, 246, 0.3)' : 'rgba(200, 125, 70, 0.35)',
              color: isOcean ? '#60a5fa' : '#fba46b',
            }}
          >
            <ShieldAlert size={12} />
            <span>Platform Notice</span>
          </span>
          {isTriggeredBySignIn && (
            <span className="text-[11px] text-neutral-400 font-medium">
              Authentication Notice
            </span>
          )}
        </div>

        {/* Header with Brand Logo */}
        <div className="flex items-center space-x-3 mb-4">
          <BrandLogo size="md" />
        </div>

        <h2 id="maintenance-notice-title" className="text-xl font-bold tracking-tight text-white font-display mb-1">
          Account System Under Maintenance
        </h2>
        <p className="text-xs text-neutral-400 leading-relaxed mb-4">
          We are currently updating our zero-knowledge authentication and account database infrastructure.
        </p>

        {/* Status Callout Cards */}
        <div className="space-y-3 mb-4">
          {/* Card 1: Account Features Status */}
          <div className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-3.5 space-y-2">
            <div className="flex items-center space-x-2">
              <AlertCircle size={15} className="text-amber-400 flex-shrink-0" />
              <h3 className="text-xs font-semibold text-neutral-200 uppercase tracking-wider font-display">
                Account Status
              </h3>
            </div>
            <ul className="text-xs text-neutral-300 space-y-1.5 pl-6 list-disc">
              <li>
                <strong className="text-white font-medium">New Account Creation:</strong> Currently under development and temporarily unavailable.
              </li>
              <li>
                <strong className="text-white font-medium">Existing Accounts:</strong> Sign-in is temporarily paused during maintenance.
              </li>
            </ul>
          </div>

          {/* Card 2: Music Streaming is Operational */}
          <div className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-3.5 space-y-1.5">
            <div className="flex items-center space-x-2">
              <CheckCircle2 size={15} className="text-emerald-400 flex-shrink-0" />
              <h3 className="text-xs font-semibold text-neutral-200 uppercase tracking-wider font-display">
                Music Streaming is 100% Operational
              </h3>
            </div>
            <p className="text-xs text-neutral-300 leading-relaxed pl-6">
              No account is required to listen. High-res audio streaming, global search, playlist playback, synchronized lyrics, and the vintage turntable are completely active and free.
            </p>
          </div>

          {/* Card 3: Neko Music Project Showcase */}
          <div className="bg-gradient-to-r from-white/[0.06] to-white/[0.02] border border-white/10 rounded-xl p-3.5 space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white flex-shrink-0 mt-0.5">
                <Github size={18} />
              </div>
              <div className="flex-1">
                <h3 className="text-xs font-semibold text-white font-display">
                  Enjoying Slothify? Discover Neko Music
                </h3>
                <p className="text-[11px] text-neutral-400 leading-relaxed mt-0.5">
                  Check out our companion open-source music application on GitHub with offline listening and zero telemetry.
                </p>
              </div>
            </div>

            <a
              href="https://github.com/PurveshShinde/Neko-Music"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/15 text-white transition-all border border-white/10 hover:border-white/20 active:scale-98"
            >
              <Github size={14} />
              <span>Explore Neko Music on GitHub</span>
              <ExternalLink size={12} className="opacity-70" />
            </a>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-white/[0.08]">
          <label className="flex items-center space-x-2 text-xs text-neutral-400 hover:text-neutral-300 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={dontShowAgain}
              onChange={(e) => setDontShowAgain(e.target.checked)}
              className="rounded border-white/20 bg-white/5 text-blue-500 focus:ring-0 focus:ring-offset-0 cursor-pointer"
            />
            <span>Don't show again on this device</span>
          </label>

          <button
            onClick={handleDismiss}
            className={`w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-semibold font-display tracking-wide transition-all active:scale-98 cursor-pointer ${
              isOcean
                ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-sm shadow-blue-600/20'
                : 'bg-[#c87d46] hover:bg-[#b56e3b] text-white shadow-sm shadow-[#c87d46]/20'
            }`}
          >
            Start Listening
          </button>
        </div>
      </div>
    </div>
  );
};

export default MaintenanceNoticeModal;
