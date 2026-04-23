import React from 'react';
import { ResponsiveContainer } from 'recharts';

export const ChartContainer = ({ config, children, className = '' }) => {
  const style = {};
  Object.entries(config).forEach(([key, value]) => {
    if (value.color) {
      style[`--color-${key}`] = value.color;
    }
  });

  return (
    <div className={`relative h-full w-full ${className}`} style={style}>
      <ResponsiveContainer width="100%" height="100%">
        {children}
      </ResponsiveContainer>
    </div>
  );
};

export const ChartTooltip = ({ children, ...props }) => (
  <div {...props}>{children}</div>
);

export const ChartTooltipContent = ({ indicator = 'dot', ...props }) => (
  <div className="bg-slate-900 border border-slate-800 p-2 rounded-md shadow-lg text-xs text-slate-200">
    {props.children || "Tooltip content"}
  </div>
);