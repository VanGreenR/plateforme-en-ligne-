import React from 'react';
import { useClientAuth } from '../../contexts/ClientAuthContext';
import { Button } from '../common/Button';
import { 
  UserIcon, 
  ShoppingCartIcon, 
  ChatBubbleLeftRightIcon,
  CreditCardIcon,
  LockClosedIcon
} from '@heroicons/react/24/outline';

interface AuthGuardProps {
  children: React.ReactNode;
  action: 'cart' | 'chat' | 'order' | 'wishlist';
  fallbackMessage?: string;
}

export const AuthGuard: React.FC<AuthGuardProps> = ({ 
  children, 
  action, 
  fallbackMessage 
}) => {
  const { visitor } = useClientAuth();

  if (visitor) {
    return <>{children}</>;
  }

  const getActionInfo = () => {
    switch (action) {
      case 'cart':
        return {
          icon: ShoppingCartIcon,
          title: 'Panier',
          message: 'Vous devez créer un compte pour ajouter des produits au panier.'
        };
      case 'chat':
        return {
          icon: ChatBubbleLeftRightIcon,
          title: 'Chat',
          message: 'Vous devez créer un compte pour discuter avec les boutiques.'
        };
      case 'order':
        return {
          icon: CreditCardIcon,
          title: 'Commande',
          message: 'Vous devez créer un compte pour passer commande.'
        };
      case 'wishlist':
        return {
          icon: UserIcon,
          title: 'Favoris',
          message: 'Vous devez créer un compte pour gérer vos favoris.'
        };
      default:
        return {
          icon: LockClosedIcon,
          title: 'Accès restreint',
          message: 'Vous devez créer un compte pour continuer.'
        };
    }
  };

  const actionInfo = getActionInfo();
  const Icon = actionInfo.icon;

  return (
    <div className="text-center p-6 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
      <Icon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
        {actionInfo.title} - Connexion requise
      </h3>
      <p className="text-gray-600 dark:text-gray-400 mb-4">
        {fallbackMessage || actionInfo.message}
      </p>
      <div className="flex space-x-3 justify-center">
        <Button
          variant="primary"
          size="sm"
          onClick={() => {
            alert('Veuillez vous connecter ou vous inscrire pour continuer');
            window.location.href = '/client/login';
          }}
        >
          Se connecter
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => window.location.href = '/client/signup'}
        >
          S'inscrire
        </Button>
      </div>
    </div>
  );
};