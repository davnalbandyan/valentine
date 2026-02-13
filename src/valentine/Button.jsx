import  { useState } from 'react';

function Button() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isMoved, setIsMoved] = useState(false);
  const [isAccepted, setIsAccepted] = useState(false);

  const moveButton = () => {
    const x = Math.random() * 205
    const y = Math.random() * 502
    setPosition({ x, y });
    setIsMoved(true);
    console.log(position)
  };


  const handleYesClick = () => {
    setIsAccepted(true);
  };

  return (
    <div className="valentine-container">
      {isAccepted ? (
       
        <div className="success-message">
          <h1 className="valentine-text">Happy Valentine's Day! ❤️</h1>
          <p className='valentine-text'>Ես էլ քեզ կասեի YES Իմ Լույսիկ</p>
          
        </div>
      ) : (
      
        <div className="button-container">
          <button className="val-btn yes-btn" onClick={handleYesClick}>
            Yes
          </button>
          
          <button
            className="val-btn no-btn"
            onMouseEnter={moveButton}
            style={isMoved ? { 
              position: 'fixed', 
              left: `${position.x}px`, 
              top: `${position.y}px`,
              transition: 'all 0.2s ease' 
            } : {}}
          >
            No
          </button>
        </div>
      )}
    </div>
  );
}

export default Button;