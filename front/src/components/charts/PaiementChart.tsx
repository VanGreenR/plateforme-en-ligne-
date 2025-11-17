import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";

interface PaiementChartProps {
  type: "revenus" | "methodes" | "commissions" | "flux";
  data?: any[];
}

export const PaiementChart: React.FC<PaiementChartProps> = ({ type, data }) => {
  const revenusData = [
    { date: "15/12", revenus: 89000, commissions: 13350, net: 75650 },
    { date: "16/12", revenus: 125000, commissions: 18750, net: 106250 },
  ];

  const methodesData = [{ methode: "Stripe", valeur: 100, couleur: "#3B82F6" }];

  switch (type) {
    case "revenus":
      return (
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={revenusData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip
              formatter={(value) => [`${value.toLocaleString()} MGA`, ""]}
            />
            <Area
              type="monotone"
              dataKey="revenus"
              stroke="#3B82F6"
              fill="#3B82F6"
              fillOpacity={0.3}
              name="Revenus bruts"
            />
            <Area
              type="monotone"
              dataKey="net"
              stroke="#10B981"
              fill="#10B981"
              fillOpacity={0.3}
              name="Revenus nets"
            />
          </AreaChart>
        </ResponsiveContainer>
      );

    case "methodes":
      return (
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={methodesData}
              cx="50%"
              cy="50%"
              outerRadius={100}
              dataKey="valeur"
              label={({ methode, valeur }) => `${methode}: ${valeur}%`}
            >
              {methodesData.map((entry, index) => (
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
