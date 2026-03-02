import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

const BloodPressureChart = ({ data }) => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (!chartRef.current || !data || !Array.isArray(data) || data.length === 0) return;
    
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    const ctx = chartRef.current.getContext('2d');
    
    // Sort data by year and month to ensure correct order
    const sortedData = [...data].sort((a, b) => {
      const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                     'July', 'August', 'September', 'October', 'November', 'December'];
      return months.indexOf(a.month) - months.indexOf(b.month);
    });

    const months = sortedData.map(d => `${d.month || ''} ${d.year || ''}`).filter(Boolean);
    const systolicData = sortedData.map(d => d.blood_pressure?.systolic?.value || 0);
    const diastolicData = sortedData.map(d => d.blood_pressure?.diastolic?.value || 0);
    
    chartInstance.current = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: months,
        datasets: [
          {
            label: 'Systolic',
            data: systolicData,
            backgroundColor: '#c7423f',
            borderRadius: 6,
            barPercentage: 0.6,
            categoryPercentage: 0.8
          },
          {
            label: 'Diastolic',
            data: diastolicData,
            backgroundColor: '#2f74b8',
            borderRadius: 6,
            barPercentage: 0.6,
            categoryPercentage: 0.8
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            display: true,
            position: 'top',
            align: 'end',
            labels: {
              usePointStyle: true,
              pointStyle: 'rectRounded',
              padding: 20,
              font: { size: 12, weight: '500' },
              color: '#2b4b6e'
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 200,
            grid: {
              color: '#d0ddee',
              borderDash: [5, 3]
            },
            title: {
              display: true,
              text: 'Blood Pressure (mmHg)',
              color: '#4a6f8f',
              font: { size: 12, weight: '500' }
            },
            ticks: {
              stepSize: 40,
              color: '#4a6f8f'
            }
          },
          x: {
            grid: { display: false },
            ticks: {
              color: '#4a6f8f',
              font: { size: 12, weight: '500' }
            }
          }
        }
      }
    });

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [data]);

  // Safe check for data
  if (!data || !Array.isArray(data) || data.length === 0) {
    return (
      <div className="graph-card">
        <div className="graph-header">
          <span className="graph-title">Blood Pressure trend (6 months)</span>
          <span className="graph-badge">No data available</span>
        </div>
        <div className="chart-container">
          <p style={{ textAlign: 'center', padding: '50px' }}>No diagnosis history available</p>
        </div>
      </div>
    );
  }

  // Get last 6 months for summary with safe access
  const lastSixMonths = data.slice(-6).map(item => ({
    month: item.month || '',
    systolic: item.blood_pressure?.systolic?.value || 0,
    diastolic: item.blood_pressure?.diastolic?.value || 0
  }));

  // Get first and last month for badge
  const firstMonth = data[0]?.month || '';
  const firstYear = data[0]?.year || '';
  const lastMonth = data[data.length-1]?.month || '';
  const lastYear = data[data.length-1]?.year || '';

  return (
    <div className="graph-card">
      <div className="graph-header">
        <span className="graph-title">Blood Pressure trend (6 months)</span>
        <span className="graph-badge">
          {firstMonth} {firstYear} – {lastMonth} {lastYear}
        </span>
      </div>
      <div className="chart-container">
        <canvas 
          ref={chartRef} 
          width="700" 
          height="280"
          style={{ width: '100%', height: 'auto', maxHeight: '280px' }}
        />
      </div>
      <div className="graph-data-summary">
        {lastSixMonths.map((item, idx) => (
          <span key={`summary-${idx}`}>
            {item.month ? item.month.substring(0,3) : 'N/A'}: {item.systolic}/{item.diastolic}
          </span>
        ))}
      </div>
    </div>
  );
};

export default BloodPressureChart;