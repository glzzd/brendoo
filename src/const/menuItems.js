import { useLanguage } from '@/contexts/LanguageContext';
import {
  Home,
  Store,
  Package,
  Database,
  Headset
} from 'lucide-react';

export const useMenuItems = () => {
  const { t } = useLanguage();

  return [
    {
      icon: Home,
      label: t('home') || 'Ana Sayfa',
      path: '/home',
    },
    {
      icon: Store,
      label: t('stores') || 'Mağazalar',
      path: '/stores',
    },
    {
      icon: Package,
      label: t('products') || 'Ürünler',
      path: '/products',
    },
    {
      icon: Database,
      label: t('stock') || 'Stok',
      path: '/stock',
    },
    {
      icon: Headset,
      label: t('support') || 'Destek',
      path: '/help',
    }
  ];
};
