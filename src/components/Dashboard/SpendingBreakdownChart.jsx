import React, { useEffect, useRef } from 'react';
import { spendingByCategory, categoryColors } from '../../data/mockData';
import '../../styles/Charts.css';

export const SpendingBreakdownChart = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2 - 20;
    const radius = 100;

    // Calculate total spending
    const total = Object.values(spendingByCategory).reduce((a, b) => a + b, 0);
    const categories = Object.keys(spendingByCategory);

    // Clear canvas
    ctx.fillStyle = '#f5f5f5';
    ctx.fillRect(0, 0, width, height);

    // Draw pie chart
    let currentAngle = -Math.PI / 2;

    categories.forEach((category, index) => {
      const amount = spendingByCategory[category];
      const sliceAngle = (amount / total) * 2 * Math.PI;

      // Draw slice
      ctx.fillStyle = categoryColors[category];
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
      ctx.closePath();
      ctx.fill();

      // Draw border
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw label
      const labelAngle = currentAngle + sliceAngle / 2;
      const labelX = centerX + Math.cos(labelAngle) * (radius + 30);
      const labelY = centerY + Math.sin(labelAngle) * (radius + 30);

      ctx.fillStyle = '#333';
      ctx.font = 'bold 11px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(category, labelX, labelY - 5);
      ctx.font = '10px Arial';
      ctx.fillText(`$${amount.toFixed(0)}`, labelX, labelY + 8);

      currentAngle += sliceAngle;
    });

    // Draw center circle for donut effect
    ctx.fillStyle = '#f5f5f5';
    ctx.beginPath();
    ctx.arc(centerX, centerY, 50, 0, 2 * Math.PI);
    ctx.fill();

    // Draw total in center
    ctx.fillStyle = '#333';
    ctx.font = 'bold 16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Total', centerX, centerY - 8);
    ctx.fillText(`$${total.toFixed(0)}`, centerX, centerY + 12);
  }, []);

  return <canvas ref={canvasRef} width={600} height={350} className="chart-canvas" />;
};
