import React from 'react';

export default function NotificationModal({ isOpen, onClose, announcements, onClearAll }) {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-md overflow-y-auto animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-md bg-surface-container-lowest border border-surface-container-high/80 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[88vh] animate-scaleUp text-on-surface my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="bg-surface-container-low p-4 sm:p-5 border-b border-surface-container flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-primary/15 text-primary flex items-center justify-center shadow-xs">
              <span className="material-symbols-outlined text-xl">campaign</span>
            </div>
            <div>
              <h3 className="font-headline font-bold text-sm sm:text-base text-on-surface">Campus Notification Center</h3>
              <p className="text-[11px] text-secondary font-medium">Direct announcements from University Admin</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-surface-container text-secondary hover:text-on-surface transition-colors"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        {/* List of Announcements */}
        <div className="p-4 sm:p-5 space-y-2.5 overflow-y-auto flex-1">
          {announcements.length === 0 ? (
            <div className="text-center py-10 text-secondary space-y-2">
              <span className="material-symbols-outlined text-4xl opacity-40">notifications_off</span>
              <p className="text-xs font-bold text-on-surface">No announcements right now</p>
              <p className="text-[11px] text-secondary max-w-xs mx-auto">Campus alerts and administrative notices will appear here in real time.</p>
            </div>
          ) : (
            announcements.map(ann => (
              <div
                key={ann.id}
                className="p-3.5 bg-surface-container-low rounded-2xl border border-surface-container space-y-1.5 text-xs shadow-xs hover:border-primary/30 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className={`font-headline font-bold text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-md flex items-center gap-1 ${
                    ann.target === 'Drivers' 
                      ? 'bg-amber-100 text-amber-900 border border-amber-300' 
                      : ann.target === 'Passengers' 
                      ? 'bg-blue-100 text-blue-900 border border-blue-200' 
                      : 'bg-primary-container/30 text-on-primary-container'
                  }`}>
                    <span className="material-symbols-outlined text-[11px]">
                      {ann.target === 'Drivers' ? 'directions_car' : ann.target === 'Passengers' ? 'person' : 'campaign'}
                    </span>
                    <span>{ann.target || 'All Campus'}</span>
                  </span>
                  <span className="text-[10px] text-secondary font-mono font-medium">{ann.date}</span>
                </div>
                <h4 className="font-headline font-bold text-xs text-on-surface pt-0.5 leading-snug">{ann.title}</h4>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-3.5 bg-surface-container-low border-t border-surface-container flex items-center justify-between">
          <button
            onClick={onClearAll}
            className="text-[11px] text-secondary hover:text-error font-medium transition-colors"
          >
            Clear All
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-primary text-on-primary font-headline font-bold text-xs rounded-xl hover:bg-primary-fixed-dim transition-all active:scale-98 shadow-sm"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
