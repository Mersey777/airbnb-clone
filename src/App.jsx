import { useState } from 'react';
import './App.css';

const mockListings = [
  {
    id: 1,
    image: 'image-one.jpg', 
    title: 'Cozy Studio in Tomas Morato',
    details: '₱2,150 for 2 nights',
    rating: 4.95,
    isGuestFavorite: true, 
  },
  {
    id: 2,
    image: 'image-two.jpg', 
    title: 'High-rise Condo in BGC',
    details: '₱5,700 for 2 nights',
    rating: 4.91,
    isGuestFavorite: true,
  },
  {
    id: 3,
    image: 'image-three.jpg', 
    title: 'Student Loft in Sampaloc, Manila',
    details: '₱1,800 for 2 nights',
    rating: null, 
    isGuestFavorite: false, 
  },
  {
    id: 4,
    image: 'image-four.jpg', 
    title: 'Condo in Engineers Hill, Baguio',
    details: '₱4,170 for 2 nights',
    rating: 4.94,
    isGuestFavorite: true,
  },
  {
    id: 5,
    image: 'image-five.jpg', 
    title: 'Staycation Suite in Silang Junction South',
    details: '₱6,500 for 2 nights',
    rating: 4.98,
    isGuestFavorite: true,
  },
  {
    id: 6,
    image: 'image-six.jpg',
    title: 'Minimalist Room in Poblacion, Makati',
    details: '₱2,100 for 2 nights',
    rating: null,
    isGuestFavorite: false,
  },
  {
    id: 7,
    image: 'image-seven.jpg', 
    title: 'Historic Vibe Apartment in Intramuros',
    details: '₱3,800 for 2 nights',
    rating: 4.75,
    isGuestFavorite: false,
  },
  {
    id: 8,
    image: 'image-eight.jpg', 
    title: 'Modern Unit near Legarda',
    details: '₱3,200 for 2 nights',
    rating: 4.88,
    isGuestFavorite: true,
  },
  {
    id: 9,
    image: 'image-nine.jpg', 
    title: 'Penthouse overlooking Manila Bay',
    details: '₱8,900 for 2 nights',
    rating: null,
    isGuestFavorite: false,
  },
  {
    id: 10,
    image: 'image-ten.jpg', 
    title: 'Cool Suites Staycation in Tagaytay',
    details: '₱4,500 for 2 nights',
    rating: 4.99,
    isGuestFavorite: true,
  }
];

function Header() {
  return (
    <header className="app-header">
      <div className="top-nav">
        <div className="logo-container">
          <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" style={{display: 'block', height: '32px', width: '32px', fill: '#FF385C'}}>
            <path d="M16 1.983c-4.408 0-8.887 2.05-11.458 5.485-2.227 2.972-3.078 6.551-2.43 10.372 1.05 6.182 5.922 10.222 12.012 11.968 1.25.358 2.502.358 3.752 0 6.09-1.746 10.963-5.786 12.012-11.968.648-3.821-.203-7.4-2.43-10.372C24.887 4.033 20.408 1.983 16 1.983zm0 2.213c3.702 0 7.424 1.708 9.542 4.542 1.83 2.441 2.528 5.405 1.996 8.544-.881 5.187-4.99 8.594-10.021 10.038-.996.286-2.037.286-3.034 0-5.03-1.444-9.14-4.851-10.02-10.038-.532-3.139.166-6.103 1.995-8.544C8.576 5.904 12.298 4.196 16 4.196z"></path>
          </svg>
          <span className="brand-name">airbnb</span>
        </div>
        
        <div className="tab-container">
          <span className="tab active">Homes</span>
          <span className="tab">Experiences</span>
          <span className="tab">Services</span>
        </div>
        
        <div className="user-menu-container">
          <span className="host-link">Become a host</span>
          <div className="profile-pill">
             <div className="hamburger">☰</div>
             <div className="avatar"></div>
          </div>
        </div>
      </div>

      <div className="search-bar-container">
        <div className="search-bar">
          <div className="search-section">
            <span className="search-label">Where</span>
            <span className="search-placeholder">Search destinations</span>
          </div>
          <div className="search-divider"></div>
          <div className="search-section">
            <span className="search-label">When</span>
            <span className="search-placeholder">Add dates</span>
          </div>
          <div className="search-divider"></div>
          <div className="search-section">
            <span className="search-label">Who</span>
            <span className="search-placeholder">Add guests</span>
          </div>
          <div className="search-button">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width: '16px', height: '16px'}}>
              <path d="M16.6725 16.6412L21 21M19 11C19 15.4183 15.4183 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11Z" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
          </div>
        </div>
      </div>
    </header>
  );
}

function ListingCard({ data }) {
  // DYNAMIC STYLING STATE: Controls the heart icon
  const [isFavorited, setIsFavorited] = useState(false);

  return (
    <div className="listing-card">
      <div className="image-container">
        <img src={data.image} alt={data.title} className="card-image" />
        
        {/* CONDITIONAL RENDERING 1: Guest Favorite Badge */}
        {data.isGuestFavorite && (
          <div className="guest-badge">Guest favorite</div>
        )}

        {/* DYNAMIC STYLING: Heart button toggles color on click */}
        <div className="heart-icon" onClick={() => setIsFavorited(!isFavorited)}>
          <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" 
            style={{
              display: 'block', 
              fill: isFavorited ? '#FF5A5F' : 'rgba(0, 0, 0, 0.5)', 
              height: '24px', 
              width: '24px', 
              stroke: isFavorited ? '#FF5A5F' : 'white', 
              strokeWidth: '2',
              transition: '0.2s ease-in-out'
            }}>
            <path d="M16 28.27l-2.24-2.03C8.5 21.42 5 18.28 5 14.5 5 11.46 7.46 9 10.5 9c1.74 0 3.41.81 4.5 2.09C16.09 9.81 17.76 9 19.5 9 22.54 9 25 11.46 25 14.5c0 3.78-3.5 6.92-8.76 11.74L16 28.27z"></path>
          </svg>
        </div>
      </div>

      <div className="card-info">
        <div className="card-header">
          <h3 className="card-title">{data.title}</h3>
          
          {/* CONDITIONAL RENDERING 2: Star rating vs "New" */}
          <div className="card-rating">
            {data.rating ? (
              <><span>★</span> {data.rating}</>
            ) : (
              <span style={{fontWeight: 'bold'}}>New</span>
            )}
          </div>
        </div>
        
        <p className="card-details">{data.details}</p>
      </div>
    </div>
  );
}

function App() {
  // We create a dummy empty array to easily trigger the conditional logic
  const emptyListings = [];

  return (
    <div className="app-layout">
      <Header />
      
      <main className="main-content">
        {/* --- SCENARIO 1: ARRAY HAS DATA --- */}
        <div className="section-header">
          <h2>Popular homes in the Philippines</h2>
        </div>
        <div className="listings-grid">
          {mockListings.length > 0 ? (
            mockListings.map((listing) => (
              <ListingCard 
                key={listing.id} 
                data={listing} 
              />
            ))
          ) : (
            <div className="empty-state-container">
              <h3>No homes available right now</h3>
              <p>Try adjusting your search filters or dates to find more places to stay in this area.</p>
            </div>
          )}
        </div>

        {/* --- SCENARIO 2: ARRAY IS EMPTY (Showcasing the fallback logic) --- */}
        <div className="section-header" style={{ marginTop: '60px' }}>
          <h2>Popular homes in Singapore</h2>
        </div>
        <div className="listings-grid">
          {emptyListings.length > 0 ? (
            emptyListings.map((listing) => (
              <ListingCard 
                key={listing.id} 
                data={listing} 
              />
            ))
          ) : (
            <div className="empty-state-container">
              <h3>No homes available right now</h3>
              <p>Try adjusting your search filters or dates to find more places to stay in this area.</p>
            </div>
          )}
        </div>

      </main>
    </div>
  );
}

export default App;

