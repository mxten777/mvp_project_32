import React, { memo, useMemo } from 'react';
import PremiumBadge from './PremiumBadge';
import PremiumButton from './PremiumButton';
import PremiumCard from './PremiumCard';

const ProductCard = memo(({ 
  item, 
  index, 
  onSelect,
  className = ''
}) => {
  const badgeVariant = useMemo(() => 
    item.available ? 'success' : 'neutral',
    [item.available]
  );
  
  const badgeText = useMemo(() => 
    item.available ? '대여 가능' : '대여 중',
    [item.available]
  );
  
  const buttonVariant = useMemo(() => 
    item.available ? 'primary' : 'outline',
    [item.available]
  );
  
  const buttonText = useMemo(() => 
    item.available ? '대여 신청하기' : '대여 불가',
    [item.available]
  );
  
  const animationStyle = useMemo(() => ({
    animationDelay: `${index * 0.1}s`
  }), [index]);
  
  const handleClick = useMemo(() => 
    () => onSelect(item),
    [item, onSelect]
  );
  
  return (
    <PremiumCard 
      variant="default" 
      className={`animate-slide-in-up group ${!item.available ? 'opacity-75' : ''} ${className}`}
      style={animationStyle}
    >
      <PremiumCard.Header>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-neutral-800 group-hover:text-primary-600 transition-colors">
            {item.name}
          </h3>
          <PremiumBadge 
            variant={badgeVariant}
            size="sm"
          >
            {badgeText}
          </PremiumBadge>
        </div>
        <p className="text-neutral-600 leading-relaxed">
          {item.desc}
        </p>
      </PremiumCard.Header>
      
      <PremiumCard.Footer>
        <PremiumButton
          variant={buttonVariant}
          size="md"
          className="w-full"
          disabled={!item.available}
          onClick={handleClick}
        >
          {buttonText}
        </PremiumButton>
      </PremiumCard.Footer>
    </PremiumCard>
  );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;