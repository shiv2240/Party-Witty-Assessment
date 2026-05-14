import React from 'react';
import { Search, MapPin, ChevronDown, CheckCircle2 } from 'lucide-react';
import './EventListing.css';

const EventListing = () => {
  return (
    <div className="event-listing-page">
      <div className="event-container">
        
        {/* Top Header Section */}
        <div className="glass-panel booking-header">
          <div className="booking-title">
            <h2 className="pick-plan-text">Pick a plan you'd both enjoy</h2>
            <div className="couple-profiles">
              <div className="profile-badge">
                <img src="/image.png" alt="Alen" className="sm-avatar" />
                <span>Alen Markram</span>
              </div>
              <div className="profile-divider"></div>
              <div className="profile-badge">
                <img src="/image.png" alt="Zoe" className="sm-avatar" />
                <span>Zoe Miller, 22</span>
                <CheckCircle2 size={14} color="#7464E4" />
              </div>
            </div>
          </div>
          <div className="booking-action">
            <button className="btn-primary get-verified-btn">Get Verified</button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="search-section">
          <h2 className="upcoming-title">Upcoming</h2>
          <div className="search-bar">
            <Search size={18} color="#070707" />
            <input type="text" placeholder="Search..." className="search-input" />
            <div className="mic-icon">
               <svg width="14" height="18" viewBox="0 0 14 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 11.5C8.65685 11.5 10 10.1569 10 8.5V3.5C10 1.84315 8.65685 0.5 7 0.5C5.34315 0.5 4 1.84315 4 3.5V8.5C4 10.1569 5.34315 11.5 7 11.5Z" stroke="#070707" strokeLinecap="round" strokeLinejoin="round"/><path d="M13 8.5V9.5C13 12.8137 10.3137 15.5 7 15.5C3.68629 15.5 1 12.8137 1 9.5V8.5" stroke="#070707" strokeLinecap="round" strokeLinejoin="round"/><path d="M7 15.5V17.5" stroke="#070707" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          </div>
        </div>

        {/* Event Cards Grid */}
        <div className="events-grid">
          {/* Card 1 */}
          <div className="glass-panel event-card">
             <div className="event-image" style={{backgroundImage: "url('/image1.png')"}}>
                <div className="top-tags">
                   <div className="tag-happening">HAPPENING NOW</div>
                   <div className="tag-vibe">Vibe Matches</div>
                </div>
                <div className="event-title-overlay">
                   <p className="sub-title">PRISM NIGHTCLUB</p>
                   <div className="title-row">
                      <h3>F-Bar</h3>
                      <div className="rating-pill"><span className="star">★</span> 4.1</div>
                   </div>
                   <p className="time-text-white">Friday 10:00 PM onwards</p>
                </div>
             </div>
             
             <div className="event-details">
                <div className="location-row">
                   <MapPin size={18} color="#4F4F4F" />
                   <div className="location-info">
                      <h4>Nocturne Rooftop</h4>
                      <p>Sector 38, Entertainment City • 13 km</p>
                   </div>
                   <button className="chevron-btn"><ChevronDown size={18}/></button>
                </div>
                
                <div className="social-row">
                   <div className="avatar-stack">
                      <img src="/image.png" alt="user" className="stack-img" />
                      <img src="/image.png" alt="user" className="stack-img" />
                      <img src="/image.png" alt="user" className="stack-img" />
                      <div className="stack-more">2</div>
                   </div>
                   <span className="social-text">Your Circle</span>
                   <span className="offer-text">36% OFF F&B</span>
                </div>
                
                <div className="highlight-pill">
                   <img src="/image.png" alt="user" className="micro-avatar" />
                   <span>Zoya has been here twice</span>
                </div>
             </div>
          </div>

          {/* Card 2 */}
          <div className="glass-panel event-card">
             <div className="event-image" style={{backgroundImage: "url('/image2.png')"}}>
                <div className="top-tags">
                   <div className="tag-happening">HAPPENING NOW</div>
                   <div className="tag-vibe">Vibe Matches</div>
                </div>
                <div className="event-title-overlay">
                   <p className="sub-title">PRISM NIGHTCLUB</p>
                   <div className="title-row">
                      <h3>F-Bar</h3>
                      <div className="rating-pill"><span className="star">★</span> 4.1</div>
                   </div>
                   <p className="time-text-white">Friday 10:00 PM onwards</p>
                </div>
             </div>
             
             <div className="event-details">
                <div className="location-row">
                   <MapPin size={18} color="#4F4F4F" />
                   <div className="location-info">
                      <h4>Nocturne Rooftop</h4>
                      <p>Sector 38, Entertainment City • 13 km</p>
                   </div>
                   <button className="chevron-btn"><ChevronDown size={18}/></button>
                </div>
                
                <div className="social-row">
                   <div className="avatar-stack">
                      <img src="/image.png" alt="user" className="stack-img" />
                      <img src="/image.png" alt="user" className="stack-img" />
                      <img src="/image.png" alt="user" className="stack-img" />
                      <div className="stack-more">2</div>
                   </div>
                   <span className="social-text">Your Circle</span>
                   <span className="offer-text">36% OFF F&B</span>
                </div>
                
                <div className="highlight-pill">
                   <img src="/image.png" alt="user" className="micro-avatar" />
                   <span>Zoya has been here twice</span>
                </div>
             </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default EventListing;
