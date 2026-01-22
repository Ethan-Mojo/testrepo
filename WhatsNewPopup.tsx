import React from 'react';

// Image asset URLs from Figma
const imgImage332 = "https://www.figma.com/api/mcp/asset/bc60701e-8e5a-48bd-8104-e000b3e87be6";
const imgTypeFullColorGreenThemeLight = "https://www.figma.com/api/mcp/asset/5b479823-cccc-47c5-9dfc-15677926dba4";
const imgCloseIcon = "https://www.figma.com/api/mcp/asset/5adf23aa-65aa-4e43-b4e1-d1e68fb4a61e";
const imgCloseIcon2 = "https://www.figma.com/api/mcp/asset/67a51136-c5a4-4d95-b24a-fd40c45effaf";
const imgArrowRightUp = "https://www.figma.com/api/mcp/asset/4f797a3f-4b49-4c33-82ea-76b1f0f94ddc";

// Icon components (simplified - you may want to replace with actual icon components)
const CloseIcon = () => (
  <div style={{ position: 'relative', width: '16px', height: '16px', overflow: 'hidden' }}>
    <img src={imgCloseIcon} alt="" style={{ width: '100%', height: '100%' }} />
    <img src={imgCloseIcon2} alt="" style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }} />
  </div>
);

const ArrowRightUpIcon = () => (
  <div style={{ position: 'relative', width: '16px', height: '16px', overflow: 'hidden' }}>
    <img src={imgArrowRightUp} alt="" style={{ width: '100%', height: '100%' }} />
  </div>
);

type LogoMojoCxProps = {
  className?: string;
  type?: "Full";
  color?: "Green";
  theme?: "Light";
};

const LogoMojoCx: React.FC<LogoMojoCxProps> = ({ className, type = "Full", color = "Green", theme = "Light" }) => {
  return (
    <div className={className} style={{ width: '130px', height: '32px' }}>
      <img 
        src={imgTypeFullColorGreenThemeLight} 
        alt="Mojo CX Logo" 
        style={{ width: '100%', height: '100%', objectFit: 'contain' }} 
      />
    </div>
  );
};

interface FeatureItemProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const FeatureItem: React.FC<FeatureItemProps> = ({ title, description, icon }) => {
  return (
    <div style={{
      backgroundColor: 'white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px',
      borderRadius: '16px',
      width: '100%'
    }}>
      <div style={{ display: 'flex', flex: 1, gap: '16px', alignItems: 'center' }}>
        <div style={{
          backgroundColor: '#7ae6a6',
          borderRadius: '12px',
          width: '64px',
          height: '64px',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(224, 250, 233, 0.64)',
            mixBlendMode: 'multiply'
          }} />
          {icon}
        </div>
        <div style={{ display: 'flex', flex: 1, flexDirection: 'column', gap: '4px' }}>
          <p style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 500,
            fontSize: '16px',
            lineHeight: 1.5,
            color: '#0f1110',
            margin: 0
          }}>
            {title}
          </p>
          <p style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 500,
            fontSize: '14px',
            lineHeight: 1.5,
            color: '#4d4d4d',
            margin: 0,
            whiteSpace: 'pre-wrap'
          }}>
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

interface WhatsNewPopupProps {
  onClose?: () => void;
  onLearnMore?: () => void;
}

const WhatsNewPopup: React.FC<WhatsNewPopupProps> = ({ onClose, onLearnMore }) => {
  return (
    <div style={{
      backgroundColor: 'white',
      overflow: 'hidden',
      position: 'relative',
      borderRadius: '32px',
      width: '100%',
      height: '100%',
      display: 'flex'
    }}>
      {/* Left Sidebar with Background Image */}
      <div style={{
        backgroundColor: '#eef8f4',
        width: '424px',
        height: '727px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          left: '-78px',
          top: '-220px',
          width: '908px',
          height: '1211px'
        }}>
          <img 
            src={imgImage332} 
            alt="" 
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              pointerEvents: 'none'
            }} 
          />
        </div>
        <LogoMojoCx style={{
          position: 'absolute',
          left: '32px',
          top: '32px',
          zIndex: 1
        }} />
        <div style={{
          position: 'absolute',
          backgroundColor: '#00dc82',
          mixBlendMode: 'color',
          opacity: 0.48,
          inset: 0
        }} />
        <div style={{
          position: 'absolute',
          backgroundColor: 'white',
          mixBlendMode: 'soft-light',
          opacity: 0.64,
          inset: 0
        }} />
      </div>

      {/* Right Content Area */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        padding: '0 424px 0 0'
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '24px 24px 20px 48px',
          height: '88px'
        }}>
          <h2 style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 500,
            fontSize: '24px',
            lineHeight: 1.5,
            color: 'black',
            margin: 0
          }}>
            What's New in Mojo 2.0
          </h2>
          <button
            onClick={onClose}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '32px',
              height: '32px',
              borderRadius: '32px',
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              padding: '6px'
            }}
          >
            <CloseIcon />
          </button>
        </div>

        {/* Body */}
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          padding: '0 88px 20px 48px',
          overflowY: 'auto'
        }}>
          <p style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 500,
            fontSize: '16px',
            lineHeight: 1.5,
            color: '#0f1110',
            margin: 0
          }}>
            We've rolled out updates to make your experience even smoother:
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '100%' }}>
            <FeatureItem
              title="Smarter AI Suggestions in Coaching"
              description="Get more accurate, context-aware recommendations to improve coaching sessions faster."
              icon={
                <div style={{ width: '40px', height: '40px', position: 'relative', zIndex: 1 }}>
                  {/* Placeholder for icon - replace with actual icon component */}
                  <div style={{
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '20px'
                  }}>
                    💡
                  </div>
                </div>
              }
            />

            <FeatureItem
              title="Improved Scorecard Filters"
              description="Quickly find the insights you need with enhanced filtering and clearer data organization."
              icon={
                <div style={{ width: '32px', height: '32px', position: 'relative', zIndex: 1 }}>
                  <div style={{
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    borderRadius: '5px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '16px'
                  }}>
                    ⚡
                  </div>
                </div>
              }
            />

            <FeatureItem
              title="New Performance Dashboard"
              description="See key metrics at a glance with a refreshed, more visual overview of your team's progress."
              icon={
                <div style={{ width: '32px', height: '32px', position: 'relative', zIndex: 1 }}>
                  <div style={{
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    borderRadius: '5px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '16px'
                  }}>
                    📊
                  </div>
                </div>
              }
            />
          </div>
        </div>

        {/* Footer */}
        <div style={{
          borderTop: '1px solid #ebebeb',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px 24px',
          height: '88px',
          backgroundColor: 'white'
        }}>
          <div style={{
            display: 'flex',
            flex: 1,
            gap: '10px',
            justifyContent: 'flex-end'
          }}>
            <button
              onClick={onClose}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '12px 20px',
                height: '44px',
                borderRadius: '32px',
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600,
                fontSize: '14px',
                lineHeight: 1.5,
                color: '#0f1110'
              }}
            >
              Got it
            </button>
            <button
              onClick={onLearnMore}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                justifyContent: 'center',
                padding: '6px 20px',
                height: '44px',
                borderRadius: '32px',
                border: 'none',
                background: '#00dc82',
                cursor: 'pointer',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600,
                fontSize: '14px',
                lineHeight: 1.5,
                color: '#0f1110'
              }}
            >
              Learn More
              <ArrowRightUpIcon />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatsNewPopup;
