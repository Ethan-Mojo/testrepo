import React from 'react';
import WhatsNewPopup from './WhatsNewPopup';

// Example usage of the WhatsNewPopup component
function App() {
  const handleClose = () => {
    console.log('Popup closed');
    // Add your close logic here
  };

  const handleLearnMore = () => {
    console.log('Learn more clicked');
    // Add your learn more logic here (e.g., navigate to a page)
  };

  return (
    <div style={{ 
      width: '1096px', 
      height: '727px', 
      margin: '50px auto',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <WhatsNewPopup 
        onClose={handleClose}
        onLearnMore={handleLearnMore}
      />
    </div>
  );
}

export default App;
