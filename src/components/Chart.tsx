import React from 'react'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

interface ChartProps {
  data: any[]
  variant: 'line' | 'bar' | 'pie'
}

const Chart: React.FC<ChartProps> = ({ data, variant }) => {
  const colors = ['hsl(210 70% 55%)', 'hsl(320 60% 55%)', 'hsl(160 60% 45%)', 'hsl(45 90% 60%)', 'hsl(270 60% 55%)']

  if (variant === 'line') {
    return (
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(210 20% 20%)" />
            <XAxis 
              dataKey="name" 
              stroke="hsl(210 10% 70%)"
              fontSize={12}
            />
            <YAxis 
              stroke="hsl(210 10% 70%)"
              fontSize={12}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'hsl(210 25% 16%)',
                border: '1px solid hsl(210 20% 20%)',
                borderRadius: '8px',
                color: 'hsl(210 15% 90%)'
              }}
            />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="hsl(210 70% 55%)" 
              strokeWidth={2}
              dot={{ fill: 'hsl(210 70% 55%)', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, fill: 'hsl(320 60% 55%)' }}
            />
            {data[0]?.streams && (
              <Line 
                type="monotone" 
                dataKey="streams" 
                stroke="hsl(320 60% 55%)" 
                strokeWidth={2}
                dot={{ fill: 'hsl(320 60% 55%)', strokeWidth: 2, r: 4 }}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    )
  }

  if (variant === 'bar') {
    return (
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(210 20% 20%)" />
            <XAxis 
              dataKey="name" 
              stroke="hsl(210 10% 70%)"
              fontSize={12}
            />
            <YAxis 
              stroke="hsl(210 10% 70%)"
              fontSize={12}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'hsl(210 25% 16%)',
                border: '1px solid hsl(210 20% 20%)',
                borderRadius: '8px',
                color: 'hsl(210 15% 90%)'
              }}
            />
            <Bar 
              dataKey="value" 
              fill="hsl(210 70% 55%)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    )
  }

  if (variant === 'pie') {
    return (
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={colors[index % colors.length]} 
                />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{
                backgroundColor: 'hsl(210 25% 16%)',
                border: '1px solid hsl(210 20% 20%)',
                borderRadius: '8px',
                color: 'hsl(210 15% 90%)'
              }}
            />
            <Legend 
              wrapperStyle={{ color: 'hsl(210 15% 90%)' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    )
  }

  return null
}

export default Chart