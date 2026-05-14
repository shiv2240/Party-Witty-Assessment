import React, { useState } from 'react';
import { X, Heart, Eye, CheckCircle2 } from 'lucide-react';
import VerificationModal from '../components/VerificationModal';
import './FeedBids.css';

const FeedBids = () => {
  const [isVerificationOpen, setIsVerificationOpen] = useState(false);

  return (
    <div className="feed-bids-page">
      <div className="feed-container">
        
        {/* Main Feed Card */}
        <div className="feed-card">
          <div className="card-header">
            <div className="status-pill">
              <span className="dot"></span> Matches Your Vibe
            </div>
            <div className="progress-bars">
              <div className="bar active"></div>
              <div className="bar"></div>
            </div>
          </div>
          
          <img src="/image.png" alt="Zoe Miller" className="profile-img" />
          
          <div className="card-overlay">
            <div className="profile-info">
              <div className="name-row">
                <h2 className="name">Zoe Miller, 22</h2>
                <CheckCircle2 size={16} color="#FFFFFF" fill="#000" />
                <button className="mate-btn">+ Mate</button>
              </div>
              <p className="mutual-mates">4 Mutual Mates</p>
              
              <div className="tags-row">
                <span className="tag">Bollywood Nights</span>
                <span className="tag">Chill Crowd</span>
                <span className="tag">Party Regular</span>
              </div>
            </div>
            
            <div className="action-buttons">
              <button className="action-btn circle-btn close-btn"><X size={20} /></button>
              <button className="action-btn primary-btn go-tonight">
                <span className="fire-icon">🔥</span> Go Tonight
              </button>
              <button className="action-btn circle-btn heart-btn"><Heart size={20} color="#C229C0" /></button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: How it works & Promo */}
      <div className="promo-sidebar">
        <div className="glass-panel promo-card">
          <div className="promo-header">
            <img src="/image.png" alt="User" className="promo-avatar" />
            <h3>Make Your First Move</h3>
            <p>Verify your profile to start sending invites and offering drinks.</p>
          </div>
          
          <div className="how-it-works">
            <h4>How It Works</h4>
            <div className="steps-list">
              <div className="step-item">
                <img src="/image1.png" alt="Spot" className="step-img" />
                <div className="step-content">
                  <div className="step-title">
                    <span className="step-badge">2</span>
                    <Eye size={14} /> Spot Your Person
                  </div>
                  <p>Pick someone you'd genuinely enjoy going out with.</p>
                </div>
              </div>
              
              <div className="step-item">
                <img src="/image2.png" alt="Drink" className="step-img" />
                <div className="step-content">
                  <div className="step-title">
                    <span className="step-badge">2</span>
                    <Eye size={14} /> Send a Drink
                  </div>
                  <p>Offer their first drink your way of saying let's go out.</p>
                </div>
              </div>
              
              <div className="step-item">
                <img src="/image3.png" alt="Accept" className="step-img" />
                <div className="step-content">
                  <div className="step-title">
                    <span className="step-badge">2</span>
                    <Eye size={14} /> They Accept → You're Set
                  </div>
                  <p>Once accepted, it's a confirmed plan. No endless chatting.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="benefits-list">
            <div className="benefit-item"><CheckCircle2 size={16} color="#3CBD53" /> Get noticed faster</div>
            <div className="benefit-item"><CheckCircle2 size={16} color="#3CBD53" /> Higher chances your invite gets accepted</div>
            <div className="benefit-item"><CheckCircle2 size={16} color="#3CBD53" /> Unlock drink invites & premium interactions</div>
            <div className="benefit-item"><CheckCircle2 size={16} color="#3CBD53" /> Build trust with every profile visit</div>
          </div>
          
          <div className="verification-action">
            <button className="btn-primary full-width" onClick={() => setIsVerificationOpen(true)}>Get Verified</button>
            <p className="time-text">Takes less than 60 seconds</p>
            <button className="text-btn">Maybe later</button>
            
            <div className="floating-badge cursor-badge">Shiv Singh</div>
          </div>
        </div>
      </div>

      <VerificationModal 
        isOpen={isVerificationOpen} 
        onClose={() => setIsVerificationOpen(false)} 
      />
    </div>
  );
};

export default FeedBids;
