import React, { useState } from 'react';
import { X, CheckCircle2, ScanFace, ImagePlus, Check } from 'lucide-react';
import './VerificationModal.css';

const VerificationModal = ({ isOpen, onClose }) => {
  const [step, setStep] = useState('intro'); // intro, scanning, success, photos

  if (!isOpen) return null;

  const handleNext = () => {
    if (step === 'intro') setStep('scanning');
    else if (step === 'scanning') {
      setTimeout(() => setStep('success'), 1500); // simulate scan time
    }
    else if (step === 'success') setStep('photos');
    else if (step === 'photos') onClose();
  };

  const renderIntro = () => (
    <div className="modal-content intro-step">
      <div className="face-scan-visual">
        <div className="face-outline">
          <ScanFace size={60} color="#4F4F4F" />
        </div>
        <div className="floating-bubble">
          <ScanFace size={12} color="#4F4F4F" />
        </div>
      </div>
      
      <h2>You're one step away</h2>
      <p className="subtitle">Verify your profile to send this invite and connect with people around you.</p>
      
      <div className="benefits-row">
        <div className="benefit-item"><div className="icon-overlay"><Check size={12} color="white" /></div> Builds trust instantly</div>
        <div className="benefit-item"><div className="icon-overlay"><Check size={12} color="white" /></div> Better chances she accepts</div>
        <div className="benefit-item"><div className="icon-overlay"><Check size={12} color="white" /></div> Unlocks special invites</div>
      </div>
      
      <div className="action-area">
        <button className="btn-primary" onClick={handleNext}>Verify & Send Invite</button>
        <p className="time-text">Takes less than 30 seconds</p>
      </div>
    </div>
  );

  const renderScanning = () => {
    // auto trigger next
    if(step === 'scanning') {
      setTimeout(() => setStep('success'), 2000);
    }
    return (
      <div className="modal-content scanning-step">
        <div className="camera-preview">
           {/* Darkness Overlay */}
           <div className="darkness-overlay"></div>
           {/* Scan Area */}
           <div className="scan-frame">
              <div className="pulsing-oval">
                <div className="corner-indicator top"></div>
                <div className="corner-indicator bottom"></div>
              </div>
              <div className="feedback-text">Look straight</div>
           </div>
           
           <div className="scan-instructions">
             <h4>Keep your face within the frame</h4>
             <p>Center your face and wait for the scan to start</p>
           </div>
           
           <div className="privacy-footer">
             <div className="privacy-pill">
                <ShieldIcon /> Used only for verification
             </div>
             <div className="camera-controls">
                <button className="ctrl-btn"><ImagePlus size={20} /></button>
                <button className="capture-btn"><div className="capture-inner"></div></button>
                <button className="ctrl-btn"><SettingsIcon /></button>
             </div>
           </div>
        </div>
      </div>
    );
  };

  const renderSuccess = () => (
    <div className="modal-content success-step">
      <div className="success-visual">
         <div className="glow-circles"></div>
         <div className="shield-container">
            <img src="/image.png" alt="Verified User" className="verified-user-img" />
            <div className="verified-badge">
              <Check size={14} /> VERIFIED
            </div>
         </div>
      </div>
      
      <h2 className="success-title">You're verified</h2>
      <p className="success-subtitle">No fake vibes here. You're almost in</p>
      
      <div className="progress-meter">
        <div className="meter-bg">
          <div className="meter-fill" style={{width: '98.4%'}}></div>
        </div>
        <span className="meter-label">IDENTITY MATCH 98.4%</span>
      </div>
      
      <div className="action-area">
        <button className="btn-primary full-width" onClick={handleNext}>Go to Dashboard</button>
      </div>
    </div>
  );

  const renderPhotos = () => (
    <div className="modal-content photos-step">
      <div className="header-section">
        <h2>Show your vibe</h2>
        <p>Add up to 6 photos people will actually vibe with</p>
      </div>
      
      <div className="progress-nudge">
        <div className="progress-header">
           <span className="count">3/6 ADDED</span>
        </div>
        <div className="progress-bar-container">
           <div className="progress-bar-fill" style={{width: '50%'}}></div>
        </div>
        <div className="nudge-pill">
           <div className="nudge-icon"><ScanFace size={16}/></div>
           <span>Profiles with 4+ photos get 3x more invites</span>
        </div>
      </div>
      
      <div className="photo-grid">
         <div className="photo-slot active-upload">
            <div className="upload-btn">
              <div className="plus-icon">+</div>
            </div>
            <span>+ Add Photo</span>
         </div>
         <div className="photo-slot existing">
            <img src="/image1.png" alt="Photo 1" />
            <button className="delete-btn"><X size={12} /></button>
         </div>
         <div className="photo-slot existing">
            <img src="/image2.png" alt="Photo 2" />
            <button className="delete-btn"><X size={12} /></button>
         </div>
         <div className="photo-slot existing">
            <img src="/image3.png" alt="Photo 3" />
            <button className="delete-btn"><X size={12} /></button>
         </div>
         <div className="photo-slot hint">
            <div className="hint-icon"><ImagePlus size={16} /></div>
            <span className="hint-label">HINT</span>
            <span className="hint-text">With friends</span>
         </div>
         <div className="photo-slot hint">
            <div className="hint-icon"><ImagePlus size={16} /></div>
            <span className="hint-label">HINT</span>
            <span className="hint-text">Candid &gt; posed</span>
         </div>
      </div>
    </div>
  );

  return (
    <div className="modal-overlay">
      <div className="glass-modal main-modal">
        <button className="close-modal-btn" onClick={onClose}><X size={20} /></button>
        {step === 'intro' && renderIntro()}
        {step === 'scanning' && renderScanning()}
        {step === 'success' && renderSuccess()}
        {step === 'photos' && renderPhotos()}
      </div>
    </div>
  );
};

// Helper icons
const ShieldIcon = () => <svg width="14" height="17" viewBox="0 0 14 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 0L0 3V8C0 12.5 3 16.5 7 17C11 16.5 14 12.5 14 8V3L7 0Z" fill="white"/></svg>;
const SettingsIcon = () => <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="11" cy="11" r="5" stroke="white" strokeWidth="2"/><path d="M11 2V4M11 18V20M2 11H4M18 11H20M4.6 4.6L6 6M16 16L17.4 17.4M17.4 4.6L16 6M6 16L4.6 17.4" stroke="white" strokeWidth="2" strokeLinecap="round"/></svg>;

export default VerificationModal;
