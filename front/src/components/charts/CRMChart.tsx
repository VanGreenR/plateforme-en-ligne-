import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area } from 'recharts';

interface CRMChartProps {
  type: 'segmentation' | 'acquisition' | 'retention' | 'valeur-vie';
  data?: any[];
}

export const CRMChart: React.FC<CRMChartProps> = ({ type, data }) => {
  const segmentationData = [
    { segment: 'Nouveaux', nombre: 15, valeur: 25, couleur: '#10B981' },
    { segment: 'Fidèles', nombre: 45, valeur: 40, couleur: '#3B82F6' },
    { segment: 'Dormants', nombre: 12, valeur: 20, couleur: '#EF4444' },
    { segment: 'VIP', nombre: 8, valeur: 15, couleur: '#8B5CF6' }
  ];

  const acquisitionData = [
    { mois: 'Oct', nouveaux: 12, convertis: 8, taux: 66.7 },
    { mois: 'Nov', nouveaux: 18, convertis: 14, taux: 77.8 },
    { mois: 'Déc', nouveaux: 15, convertis: 12, taux: 80.0 }
  ];

  const retentionData = [
    { periode: 'Semaine 1', retention: 85 },
    { periode: 'Semaine 2', retention: 72 },
    { periode: 'Mois 1', retention: 65 },
    { periode: 'Mois 2', retention: 58 },
    { periode: 'Mois 3', retention: 52 },
    { periode: 'Mois 6', retention: 45 }
  ];

  const valeurVieData = [
    { segment: 'Nouveaux', valeurMoyenne: 45000, frequence: 1.2 },
    { segment: 'Fidèles', valeurMoyenne: 125000, frequence: 3.8 },
    { segment: 'VIP', valeurMoyenne: 285000, frequence: 6.2 },
    { segment: 'Dormants', valeurMoyenne: 35000, frequence: 0.8 }
  ];

  switch (type) {
    case 'segmentation':
      return (
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={segmentationData}
              cx="50%"
              cy="50%"
              outerRadius={100}
              dataKey="nombre"
              label={({ segment, nombre }) => `${segment}: ${nombre}`}
            >
              {segmentationData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.couleur} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      );

    case 'acquisition':
      return (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={acquisitionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="mois" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="nouveaux" fill="#94A3B8" name="Nouveaux clients" />
            <Bar dataKey="convertis" fill="#10B981" name="Convertis" />
          </BarChart>
        </ResponsiveContainer>
      );

    case 'retention':
      return (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={retentionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="periode" />
            <YAxis />
            <Tooltip formatter={(value) => [`${value}%`, 'Taux de rétention']} />
            <Line type="monotone" dataKey="retention" stroke="#8B5CF6" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      );

    case 'valeur-vie':
      return (
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={valeurVieData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="segment" />
            <YAxis />
            <Tooltip formatter={(value, name) => [
              name === 'valeurMoyenne' ? `${value.toLocaleString()} MGA` : `${value} commandes`,
              name === 'valeurMoyenne' ? 'Valeur moyenne' : 'Fréquence'
            ]} />
            <Area type="monotone" dataKey="valeurMoyenne" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.3} />
          </AreaChart>
        </ResponsiveContainer>
      );

    default:
      return null;
  }
};