import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

interface PubliciteChartProps {
  type: 'impressions' | 'clics' | 'budget' | 'repartition';
  data?: any[];
}

export const PubliciteChart: React.FC<PubliciteChartProps> = ({ type, data }) => {
  const impressionsData = [
    { date: '15/12', impressions: 1250, clics: 45, ctr: 3.6 },
    { date: '16/12', impressions: 1890, clics: 67, ctr: 3.5 },
    { date: '17/12', impressions: 2100, clics: 89, ctr: 4.2 },
    { date: '18/12', impressions: 1756, clics: 78, ctr: 4.4 },
    { date: '19/12', impressions: 2340, clics: 102, ctr: 4.4 },
    { date: '20/12', impressions: 2890, clics: 134, ctr: 4.6 }
  ];

  const budgetData = [
    { campagne: 'Bannière homepage', budget: 50000, depense: 35000, performance: 70 },
    { campagne: 'Carrousel produits', budget: 30000, depense: 28000, performance: 93 },
    { campagne: 'Vidéo promo', budget: 75000, depense: 45000, performance: 60 },
    { campagne: 'Publicité mobile', budget: 25000, depense: 22000, performance: 88 }
  ];

  const repartitionData = [
    { type: 'Bannière', valeur: 40, couleur: '#3B82F6' },
    { type: 'Carrousel', valeur: 25, couleur: '#10B981' },
    { type: 'Vidéo', valeur: 20, couleur: '#F59E0B' },
    { type: 'Texte', valeur: 15, couleur: '#8B5CF6' }
  ];

  switch (type) {
    case 'impressions':
      return (
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={impressionsData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip formatter={(value, name) => [
              name === 'impressions' ? `${value} impressions` : `${value} clics`,
              name === 'impressions' ? 'Impressions' : 'Clics'
            ]} />
            <Area type="monotone" dataKey="impressions" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} />
            <Area type="monotone" dataKey="clics" stroke="#10B981" fill="#10B981" fillOpacity={0.3} />
          </AreaChart>
        </ResponsiveContainer>
      );

    case 'clics':
      return (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={impressionsData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="clics" fill="#10B981" name="Clics" />
          </BarChart>
        </ResponsiveContainer>
      );

    case 'budget':
      return (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={budgetData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="campagne" />
            <YAxis />
            <Tooltip formatter={(value) => [`${value.toLocaleString()} MGA`, '']} />
            <Bar dataKey="budget" fill="#94A3B8" name="Budget alloué" />
            <Bar dataKey="depense" fill="#3B82F6" name="Dépensé" />
          </BarChart>
        </ResponsiveContainer>
      );

    case 'repartition':
      return (
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={repartitionData}
              cx="50%"
              cy="50%"
              outerRadius={100}
              dataKey="valeur"
              label={({ type, valeur }) => `${type}: ${valeur}%`}
            >
              {repartitionData.map((entry, index) => (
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