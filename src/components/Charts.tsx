import React from 'react';

interface LinePoint {
  label: string;
  value: number;
}

export const SimpleLineChart: React.FC<{
  data: LinePoint[];
  unit?: string;
  color?: string;
  emptyText?: string;
}> = ({ data, unit = 'cm', color = '#24543A', emptyText = 'Belum ada data grafik' }) => {
  if (data.length === 0) {
    return (
      <div className="h-40 flex items-center justify-center rounded-xl bg-[#F4F1E7]/70 text-xs text-[#52685B]">
        {emptyText}
      </div>
    );
  }

  const width = 320;
  const height = 150;
  const padX = 28;
  const padY = 20;
  const maxVal = Math.max(...data.map((d) => d.value), 10);
  const minVal = 0;

  const points = data.map((d, idx) => {
    const x =
      data.length === 1
        ? width / 2
        : padX + (idx / (data.length - 1)) * (width - padX * 2);
    const y =
      height - padY - ((d.value - minVal) / (maxVal - minVal || 1)) * (height - padY * 2);
    return { x, y, ...d };
  });

  const polyline = points.map((p) => `${p.x},${p.y}`).join(' ');
  const area =
    points.length > 1
      ? `${points[0].x},${height - padY} ${polyline} ${points[points.length - 1].x},${height - padY}`
      : '';

  return (
    <div className="w-full">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-40 overflow-visible">
        <line x1={padX} y1={height - padY} x2={width - padX} y2={height - padY} stroke="#D8D3C4" strokeWidth="1" />
        <line x1={padX} y1={padY} x2={width - padX} y2={padY} stroke="#EAE5D8" strokeDasharray="3 3" strokeWidth="1" />
        <text x={4} y={padY + 4} fontSize="9" fill="#52685B">
          {Math.round(maxVal)}{unit}
        </text>
        <text x={4} y={height - padY} fontSize="9" fill="#52685B">
          0
        </text>
        {area && <polygon points={area} fill={color} fillOpacity="0.12" />}
        {points.length > 1 && (
          <polyline fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" points={polyline} />
        )}
        {points.map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r="4" fill="#FFFFFF" stroke={color} strokeWidth="2.5" />
            <text x={p.x} y={p.y - 8} textAnchor="middle" fontSize="9" fontWeight="600" fill="#1A2E22">
              {p.value}
            </text>
            <text x={p.x} y={height - 4} textAnchor="middle" fontSize="8.5" fill="#52685B">
              {p.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};

interface BarItem {
  label: string;
  value: number;
  color: string;
}

export const SimpleBarChart: React.FC<{
  data: BarItem[];
  unit?: string;
  emptyText?: string;
}> = ({ data, unit = 'kg', emptyText = 'Belum ada data panen' }) => {
  const hasAny = data.some((d) => d.value > 0);
  if (!hasAny) {
    return (
      <div className="h-36 flex items-center justify-center rounded-xl bg-[#F4F1E7]/70 text-xs text-[#52685B]">
        {emptyText}
      </div>
    );
  }

  const maxVal = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="space-y-2.5">
      {data.map((item) => {
        const pct = Math.round((item.value / maxVal) * 100);
        return (
          <div key={item.label} className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="font-medium text-[#1A2E22]">{item.label}</span>
              <span className="font-semibold text-[#24543A]">
                {item.value.toFixed(1)} {unit}
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-[#EAE5D8] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.max(pct, item.value > 0 ? 4 : 0)}%`, backgroundColor: item.color }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
