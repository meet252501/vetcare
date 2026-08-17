import { motion } from 'framer-motion';

interface PetAvatarProps {
  photo?: string;
  species?: string;
  name?: string;
  className?: string;
}

const ANIMATED_URLS: Record<string, string> = {
  dog: 'https://cdn.jsdelivr.net/gh/googlefonts/noto-emoji@main/svg/emoji_u1f436.svg',
  cat: 'https://cdn.jsdelivr.net/gh/googlefonts/noto-emoji@main/svg/emoji_u1f431.svg',
  rabbit: 'https://cdn.jsdelivr.net/gh/googlefonts/noto-emoji@main/svg/emoji_u1f430.svg',
  hamster: 'https://cdn.jsdelivr.net/gh/googlefonts/noto-emoji@main/svg/emoji_u1f439.svg',
  bird: 'https://cdn.jsdelivr.net/gh/googlefonts/noto-emoji@main/svg/emoji_u1f426.svg',
  reptile: 'https://cdn.jsdelivr.net/gh/googlefonts/noto-emoji@main/svg/emoji_u1f40d.svg',
  fish: 'https://cdn.jsdelivr.net/gh/googlefonts/noto-emoji@main/svg/emoji_u1f41f.svg',
  turtle: 'https://cdn.jsdelivr.net/gh/googlefonts/noto-emoji@main/svg/emoji_u1f422.svg',
  exotic: 'https://cdn.jsdelivr.net/gh/googlefonts/noto-emoji@main/svg/emoji_u1f430.svg',
};

export function PetAvatar({ photo, species = 'dog', name = 'Pet', className = '' }: PetAvatarProps) {
  const key = species.toLowerCase();
  const animatedUrl = ANIMATED_URLS[key] || ANIMATED_URLS.dog;

  if (photo) {
    return (
      <img 
        src={photo} 
        alt={name} 
        className={`object-cover ${className}`} 
      />
    );
  }

  return (
    <div className={`flex items-center justify-center bg-brand/10 overflow-hidden ${className}`}>
      <motion.img 
        src={animatedUrl} 
        alt={`${species} animation`} 
        className="w-[70%] h-[70%] object-contain drop-shadow-md" 
        animate={{ 
          y: [0, -6, 0],
          rotate: [-2, 2, -2]
        }}
        transition={{ 
          repeat: Infinity, 
          duration: 3, 
          ease: "easeInOut" 
        }}
      />
    </div>
  );
}
