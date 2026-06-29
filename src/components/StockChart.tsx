import React, { useMemo } from 'react';

interface StockChartProps {
  data: number[];
  isInvest: boolean;
}

export default function StockChart({ data, isInvest }: StockChartProps) {
  // Return early if no data
  if (!data || data.length === 0) return null;

  const { pathData, gradientPathData, viewBox } = useMemo(() => {
    const width = 300;
    const height = 100;
    
    // Find min and max to scale the chart, adding some padding
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1; // prevent divide by 0
    const padding = range * 0.2; // 20% padding top and bottom

    const scaleY = (val: number) => {
      const paddedMin = min - padding;
      const paddedMax = max + padding;
      const paddedRange = paddedMax - paddedMin;
      // Invert Y axis because SVG 0,0 is top-left
      return height - ((val - paddedMin) / paddedRange) * height;
    };

    const scaleX = (index: number) => {
      return (index / (data.length - 1)) * width;
    };

    // Build the SVG path string
    let pathString = `M ${scaleX(0)} ${scaleY(data[0])}`;

    for (let i = 1; i < data.length; i++) {
      const prevX = scaleX(i - 1);
      const prevY = scaleY(data[i - 1]);
      const currX = scaleX(i);
      const currY = scaleY(data[i]);
      
      // Control points for smooth bezier curve (horizontal tangents)
      const cp1X = prevX + (currX - prevX) / 2;
      const cp1Y = prevY;
      const cp2X = prevX + (currX - prevX) / 2;
      const cp2Y = currY;

      pathString += ` C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, ${currX} ${currY}`;
    }

    // Path for the gradient fill underneath
    const gradientPathString = `${pathString} L ${width} ${height} L 0 ${height} Z`;

    return {
      pathData: pathString,
      gradientPathData: gradientPathString,
      viewBox: `0 0 ${width} ${height}`
    };
  }, [data]);

  const primaryColor = isInvest ? '#10b981' : '#e11d48'; // emerald-500 or rose-600
  const gradientId = isInvest ? 'gradient-invest' : 'gradient-pass';

  return (
    <div className="w-full h-full min-h-[100px] flex items-center justify-center pointer-events-none">
      <svg
        viewBox={viewBox}
        className="w-full h-full drop-shadow-md"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={primaryColor} stopOpacity="0.3" />
            <stop offset="100%" stopColor={primaryColor} stopOpacity="0.0" />
          </linearGradient>
        </defs>
        
        {/* Fill underneath */}
        <path d={gradientPathData} fill={`url(#${gradientId})`} />
        
        {/* Stroke path */}
        <path
          d={pathData}
          fill="none"
          stroke={primaryColor}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-fade-in"
        />
      </svg>
    </div>
  );
}
