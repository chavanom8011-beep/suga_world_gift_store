import {
  Heart,
  Sparkles,
  Home,
  Watch,
  Gem,
  Gift,
  Star,
  Package,
  Crown,
  ShoppingBag,
} from 'lucide-react';

const ICON_MAP = {
  Heart,
  Sparkles,
  Home,
  Watch,
  Gem,
  Gift,
  Star,
  Package,
  Crown,
  ShoppingBag,
};

export default function CategoryIcon({ name, className = 'w-5 h-5' }) {
  const IconComponent = ICON_MAP[name] || Gift;
  return <IconComponent className={className} aria-hidden="true" />;
}
