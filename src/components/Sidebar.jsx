import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  ClipboardList, 
  Gavel, 
  RotateCcw, 
  Search, 
  MessageSquare, 
  Bell, 
  Bookmark, 
  Gift,
  Menu,
  Crown
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const menuItems = [
    { icon: <ClipboardList size={20} />, label: 'My Plan', path: '/plan' },
    { icon: <Gavel size={20} />, label: 'My Bids', path: '/' },
    { icon: <RotateCcw size={20} />, label: 'My Booking', path: '/events' },
    { icon: <Search size={20} />, label: 'Search', path: '/search' },
    { icon: <MessageSquare size={20} />, label: 'Chat Room', path: '/chat' },
    { icon: <Bell size={20} />, label: 'Notifications', path: '/notifications' },
    { icon: <Bookmark size={20} />, label: 'Save & Like', path: '/saved' },
    { icon: <Gift size={20} />, label: 'Rewards', path: '/rewards' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo-container">
          <img src="/image.png" alt="PartyWitty" className="logo-icon" />
          <span className="logo-text">partywitty</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item, index) => (
          <NavLink 
            key={index} 
            to={item.path} 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <div className="nav-icon">{item.icon}</div>
            <span className="nav-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="more-btn">
          <Menu size={20} />
          <span>More</span>
        </div>
        
        <div className="corporate-offer">
          <div className="offer-content">
            <Crown size={16} className="crown-icon" />
            <div className="offer-text">
              <div className="offer-title">Corporate Employee Offer</div>
              <div className="offer-subtitle">1 Month For ₹1</div>
            </div>
          </div>
        </div>
        
        <div className="user-profile-sm">
          <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="Zeeshan Ahmad" className="user-avatar-sm" />
          <div className="user-info-sm">
            <div className="user-name">Zeeshan Ahmad</div>
            <div className="user-role">Indus Global Pvt Ltd Admin</div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
