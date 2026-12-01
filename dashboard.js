document.addEventListener("DOMContentLoaded", () => {
    // 1. Monthly Scan Activity Chart (Line Chart)
    const lineCanvas = document.getElementById("monthlyTimelineChart");
    if (lineCanvas) {
        const labels = monthlyChartData.length > 0 ? monthlyChartData.map(item => item.month) : ['No Data'];
        const values = monthlyChartData.length > 0 ? monthlyChartData.map(item => item.count) : [0];

        const ctx = lineCanvas.getContext("2d");
        
        // Create subtle gradient for chart fill
        const gradient = ctx.createLinearGradient(0, 0, 0, 300);
        gradient.addColorStop(0, 'rgba(0, 217, 255, 0.25)');
        gradient.addColorStop(1, 'rgba(0, 217, 255, 0.0)');

        new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Scan Frequency',
                    data: values,
                    borderColor: '#00d9ff',
                    borderWidth: 2,
                    backgroundColor: gradient,
                    fill: true,
                    tension: 0.35,
                    pointBackgroundColor: '#00ffcc',
                    pointBorderColor: '#0b0e14',
                    pointHoverBackgroundColor: '#ffffff',
                    pointHoverBorderColor: '#00d9ff',
                    pointRadius: 4,
                    pointHoverRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: '#111622',
                        titleColor: '#00ffcc',
                        titleFont: { family: 'Share Tech Mono' },
                        bodyColor: '#f1f5f9',
                        bodyFont: { family: 'Outfit' },
                        borderColor: 'rgba(0, 255, 204, 0.2)',
                        borderWidth: 1,
                        padding: 12
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.03)',
                            drawBorder: false
                        },
                        ticks: {
                            color: '#94a3b8',
                            font: {
                                family: 'Share Tech Mono',
                                size: 11
                            }
                        }
                    },
                    y: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.03)',
                            drawBorder: false
                        },
                        ticks: {
                            color: '#94a3b8',
                            font: {
                                family: 'Share Tech Mono',
                                size: 11
                            },
                            stepSize: 1,
                            beginAtZero: true
                        }
                    }
                }
            }
        });
    }

    // 2. Type Distribution Chart (Doughnut Chart)
    const donutCanvas = document.getElementById("typeDistributionChart");
    if (donutCanvas) {
        const types = Object.keys(typeChartData);
        const values = Object.values(typeChartData);

        // Fallback if no scans are present
        const chartLabels = types.length > 0 ? types : ['No Scans'];
        const chartValues = values.length > 0 ? values : [1];
        const chartColors = types.length > 0 ? 
            types.map(type => {
                if (type === 'URL') return '#00d9ff'; // Cyan
                if (type === 'IP') return '#bd5eff';  // Purple
                return '#00ffcc';                     // Green/Cyan-green
            }) : ['rgba(255,255,255,0.08)'];

        new Chart(donutCanvas, {
            type: 'doughnut',
            data: {
                labels: chartLabels,
                datasets: [{
                    data: chartValues,
                    backgroundColor: chartColors,
                    borderWidth: 2,
                    borderColor: '#111622',
                    hoverOffset: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#94a3b8',
                            font: {
                                family: 'Share Tech Mono',
                                size: 11
                            },
                            padding: 15
                        }
                    },
                    tooltip: {
                        backgroundColor: '#111622',
                        bodyColor: '#f1f5f9',
                        bodyFont: { family: 'Outfit' },
                        borderColor: 'rgba(0, 255, 204, 0.2)',
                        borderWidth: 1,
                        padding: 10
                    }
                }
            }
        });
    }
});
