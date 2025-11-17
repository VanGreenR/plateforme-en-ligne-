import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

interface PromotionChartProps {
  type: 'performance' | 'utilisation' | 'conversion';
  data?: any[];
}

export const PromotionChart: React.FC<PromotionChartProps> = ({ type, data }) => {
  const performanceData = [
    { nom: 'Soldes été', vues: 1250, utilisations: 45, conversion: 3.6 },
    { nom: 'Livraison gratuite', vues: 890, utilisations: 23, conversion: 2.6 },
    { nom: 'Code VIP', vues: 456, utilisations: 20, conversion: 4.4 },
    { nom: 'Black Friday', vues: 2100, utilisations: 89, conversion: 4.2 }
  ];

   const utilisationData = [
  { mois: 'Oct', promotions: 12, utilisations: 156 },
  { mois: 'Nov', promotions: 15, utilisations: 203 }, // ✅ corrigé
  { mois: 'Déc', promotions: 18, utilisations: 267 }
];

  const conversionData = [
    { type: 'Pourcentage', valeur: 45, couleur: '#3B82F6' },
    { type: 'Fixe', valeur: 30, couleur: '#10B981' },
    { type: 'Livraison', valeur: 15, couleur: '#F59E0B' },
    { type: 'Code promo', valeur: 10, couleur: '#8B5CF6' }
  ];

  switch (type) {
    case 'performance':
      return (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="nom" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="vues" fill="#3B82F6" name="Vues" />
            <Bar dataKey="utilisations" fill="#10B981" name="Utilisations" />
          </BarChart>
        </ResponsiveContainer>
      );

    case 'utilisation':
      return (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={utilisationData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="mois" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="promotions" stroke="#F59E0B" strokeWidth={2} name="Promotions créées" />
            <Line type="monotone" dataKey="utilisations" stroke="#8B5CF6" strokeWidth={2} name="Utilisations" />
          </LineChart>
        </ResponsiveContainer>
      );

    case 'conversion':
      return (
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={conversionData}
              cx="50%"
              cy="50%"
              outerRadius={100}
              dataKey="valeur"
              label={({ type, valeur }) => `${type}: ${valeur}%`}
            >
              {conversionData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.couleur} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      );

    default:
      return null;
  }
};