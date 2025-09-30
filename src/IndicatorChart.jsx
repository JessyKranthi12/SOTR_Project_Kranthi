import React, { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import { fetchSeriesData } from './fredService';

const IndicatorChart = ({ seriesId, title }) => {
  const [dataPoints, setDataPoints] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      const data = await fetchSeriesData(seriesId);
      setDataPoints(data);
    };
    loadData();
  }, [seriesId]);

  const chartData = {
    labels: dataPoints.map(d => d.date),
    datasets: [{
      label: title,
      data: dataPoints.map(d => parseFloat(d.value)),
      borderColor: 'blue',
      fill: false
    }]
  };

  return (
    <div>
      <h3>{title}</h3>
      <Line data={chartData} />
    </div>
  );
};

export default IndicatorChart;
