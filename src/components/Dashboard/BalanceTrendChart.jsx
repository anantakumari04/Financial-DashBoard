import React, { useEffect, useRef } from 'react';
import { monthlyBalanceTrend } from '../../data/mockData';
import '../../styles/Charts.css';

export const BalanceTrendChart = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const padding = 40;
    const chartWidth = width - 2 * padding;
    const chartHeight = height - 2 * padding;

    // Clear canvas
    ctx.fillStyle = '#f5f5f5';
    ctx.fillRect(0, 0, width, height);

    // Calculate scales
    const maxBalance = Math.max(...monthlyBalanceTrend.map((d) => d.balance));
    const minBalance = Math.min(...monthlyBalanceTrend.map((d) => d.balance));
    const range = maxBalance - minBalance || 1;
    const xStep = chartWidth / (monthlyBalanceTrend.length - 1);
    const yScale = chartHeight / range;

    // Draw grid lines
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
      const y = padding + (chartHeight / 5) * i;
      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(width - padding, y);
      ctx.stroke();
    }

    // Draw axes
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.stroke();

    // Draw line chart
    ctx.strokeStyle = '#2196F3';
    ctx.lineWidth = 3;
    ctx.beginPath();

    monthlyBalanceTrend.forEach((point, index) => {
      const x = padding + xStep * index;
      const y = height - padding - (point.balance - minBalance) * yScale;

      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    ctx.stroke();

    // Draw points
    ctx.fillStyle = '#2196F3';
    monthlyBalanceTrend.forEach((point, index) => {
      const x = padding + xStep * index;
      const y = height - padding - (point.balance - minBalance) * yScale;

      ctx.beginPath();
      ctx.arc(x, y, 4, 0, 2 * Math.PI);
      ctx.fill();
    });

    // Draw labels
    ctx.fillStyle = '#666';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';

    monthlyBalanceTrend.forEach((point, index) => {
      const x = padding + xStep * index;
      ctx.fillText(point.month, x, height - 15);
    });

    // Draw Y-axis labels
    ctx.textAlign = 'right';
    for (let i = 0; i <= 5; i++) {
      const value = minBalance + (range / 5) * i;
      const y = height - padding - (chartHeight / 5) * i;
      ctx.fillText(`$${Math.round(value / 1000)}k`, padding - 10, y + 5);
    }
  }, []);

  return <canvas ref={canvasRef} width={600} height={300} className="chart-canvas" />;
};
