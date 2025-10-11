import React, { useState, useRef, useEffect } from 'react';

/**
 * 3D 변환 효과가 적용된 프리미엄 카드
 */
export const Card3D = ({ 
  children, 
  className = "", 
  intensity = "normal", 
  glowColor = "blue",
  holographic = false,
  interactive = true 
}) => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);

  const intensityClasses = {
    subtle: "card-3d",
    normal: "card-3d",
    deep: "card-3d-deep"
  };

  const glowClasses = {
    blue: "shadow-glow-blue",
    purple: "shadow-glow-purple", 
    green: "shadow-glow-green",
    fire: "fire-glow",
    neon: "box-neon-glow"
  };

  const handleMouseMove = (e) => {
    if (!interactive || !cardRef.current) return;

    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const rotateX = (e.clientY - centerY) / 10;
    const rotateY = (centerX - e.clientX) / 10;
    
    setRotation({ x: rotateX, y: rotateY });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotation({ x: 0, y: 0 });
  };

  const cardStyle = interactive ? {
    transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) translateZ(${isHovered ? '20px' : '0px'})`,
    transition: isHovered ? 'none' : 'transform 0.5s ease-out'
  } : {};

  return (
    <div
      ref={cardRef}
      className={`
        ${intensityClasses[intensity]}
        ${glowClasses[glowColor]}
        ${holographic ? 'holographic' : ''}
        ${interactive ? 'micro-bounce' : ''}
        glass-morphism rounded-2xl p-6 cursor-pointer
        ${className}
      `}
      style={cardStyle}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
};

/**
 * 액체 형태의 블롭 컴포넌트
 */
export const LiquidBlob = ({ 
  size = "w-32 h-32", 
  color = "primary",
  className = "",
  children 
}) => {
  const colorClasses = {
    primary: "from-blue-500 to-purple-600",
    secondary: "from-purple-500 to-pink-600", 
    success: "from-green-500 to-emerald-600",
    warning: "from-orange-500 to-red-600",
    rainbow: "from-pink-500 via-purple-500 to-blue-500"
  };

  return (
    <div className={`
      liquid-blob ${size} bg-gradient-to-br ${colorClasses[color]}
      flex items-center justify-center text-white font-bold
      ${className}
    `}>
      {children}
    </div>
  );
};

/**
 * 네온 글로우 텍스트
 */
export const NeonText = ({ 
  children, 
  color = "blue", 
  className = "",
  rainbow = false 
}) => {
  const colorClasses = {
    blue: "text-blue-400",
    purple: "text-purple-400",
    green: "text-green-400",
    pink: "text-pink-400",
    yellow: "text-yellow-400"
  };

  return (
    <span className={`
      ${rainbow ? 'rainbow-text' : colorClasses[color]}
      neon-glow font-bold
      ${className}
    `}>
      {children}
    </span>
  );
};

/**
 * 홀로그래피 버튼
 */
export const HolographicButton = ({ 
  children, 
  onClick, 
  className = "",
  size = "md",
  variant = "primary"
}) => {
  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base", 
    lg: "px-8 py-4 text-lg"
  };

  const variantClasses = {
    primary: "holographic text-white",
    glass: "glass-morphism text-gray-800 dark:text-white",
    neon: "box-neon-glow bg-black text-blue-400"
  };

  return (
    <button
      onClick={onClick}
      className={`
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        morph-button rounded-xl font-semibold
        transition-all duration-300 hover:scale-105
        focus:outline-none focus:ring-4 focus:ring-blue-500/50
        ${className}
      `}
    >
      {children}
    </button>
  );
};

/**
 * 스타더스트 컨테이너
 */
export const StardustContainer = ({ children, className = "" }) => {
  return (
    <div className={`stardust ${className}`}>
      {children}
    </div>
  );
};

/**
 * 컬러 시프팅 배경
 */
export const ColorShiftBackground = ({ children, className = "" }) => {
  return (
    <div className={`color-shift rounded-2xl p-8 ${className}`}>
      {children}
    </div>
  );
};

/**
 * 자기 효과 (Magnetic) 버튼
 */
export const MagneticButton = ({ 
  children, 
  onClick, 
  className = "",
  strength = 0.2 
}) => {
  const buttonRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!buttonRef.current) return;

    const button = buttonRef.current;
    const rect = button.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const deltaX = (e.clientX - centerX) * strength;
    const deltaY = (e.clientY - centerY) * strength;
    
    button.style.setProperty('--mouse-x', `${deltaX}px`);
    button.style.setProperty('--mouse-y', `${deltaY}px`);
  };

  const handleMouseLeave = () => {
    if (!buttonRef.current) return;
    
    buttonRef.current.style.setProperty('--mouse-x', '0px');
    buttonRef.current.style.setProperty('--mouse-y', '0px');
  };

  return (
    <button
      ref={buttonRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`magnetic-hover ${className}`}
    >
      {children}
    </button>
  );
};

/**
 * 파티클 시스템
 */
export const ParticleSystem = ({ particleCount = 50, type = "default" }) => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const generateParticles = () => {
      const newParticles = Array.from({ length: particleCount }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        animationDelay: Math.random() * 20,
        size: Math.random() * 3 + 1
      }));
      setParticles(newParticles);
    };

    generateParticles();
  }, [particleCount]);

  if (type === "sakura") {
    return (
      <div className="sakura-container">
        {particles.map(particle => (
          <div
            key={particle.id}
            className="sakura-petal"
            style={{
              left: `${particle.left}%`,
              animationDelay: `${particle.animationDelay}s`,
              width: `${particle.size * 2}px`,
              height: `${particle.size * 2}px`
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="particles-container">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="particle"
          style={{
            left: `${particle.left}%`,
            animationDelay: `${particle.animationDelay}s`,
            width: `${particle.size}px`,
            height: `${particle.size}px`
          }}
        />
      ))}
    </div>
  );
};

/**
 * 컨스텔레이션 효과
 */
export const ConstellationBackground = ({ className = "" }) => {
  return (
    <div className={`constellation ${className}`} />
  );
};

/**
 * 3D 카드 스택
 */
export const CardStack = ({ cards, className = "" }) => {
  return (
    <div className={`card-stack ${className}`}>
      {cards.map((card, index) => (
        <div key={index} className="card absolute inset-0">
          {card}
        </div>
      ))}
    </div>
  );
};

export default {
  Card3D,
  LiquidBlob,
  NeonText,
  HolographicButton,
  StardustContainer,
  ColorShiftBackground,
  MagneticButton,
  ParticleSystem,
  ConstellationBackground,
  CardStack
};