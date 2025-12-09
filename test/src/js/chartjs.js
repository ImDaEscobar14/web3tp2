import Chart from "chart.js";

/* le chart de temperature*/
const tempCtx = document.getElementById("tempChart").getContext("2d");

/*pour creer le graphique*/
const tempChart = new Chart(tempCtx, {
    type: 'line',
    data: {
        labels: ['Alien1', 'Alien2', 'Alien3', 'Alien4', 'Alien5'],
        datasets: [{
            label: 'Température (°C)',
            data: [36, 42, 28, 50, 38],
            borderColor: 'rgba(255,0,0,0.9)',
            backgroundColor: 'rgba(255,0,0,0.3)',
            fill: true,
            tension: 0.4
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: true,
                labels: {
                    color: 'white',
                    font: { size: 12 }
                }
            }
        },
        scales: {
            x: { ticks: { color: 'white' }, grid: { color: 'rgba(255,255,255,0.1)' } },
            y: { ticks: { color: 'white' }, grid: { color: 'rgba(255,255,255,0.1)' } }
        }
    }
});

/* chart de distance */
const distanceCtx = document.getElementById("distanceChart").getContext("2d");

/* le graphique en barre*/
const distanceChart = new Chart(distanceCtx, {
    type: 'bar',
    data: {
        labels: ['Alien1', 'Alien2', 'Alien3', 'Alien4', 'Alien5'],
        datasets: [{
            label: 'Distance (m)',
            data: [50, 180, 300, 90, 220],
            backgroundColor: 'rgba(0,234,255,0.7)',
            borderColor: 'rgba(0,234,255,1)',
            borderWidth: 1
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: true,
                labels: {
                    color: 'white',
                    font: { size: 12 }
                }
            }
        },
        scales: {
            x: { ticks: { color: 'white' }, grid: { color: 'rgba(255,255,255,0.1)' } },
            y: { ticks: { color: 'white' }, grid: { color: 'rgba(255,255,255,0.1)' } }
        }
    }
});

/* quand on redimensionne la fenetre*/
window.addEventListener("resize", () => {
    tempChart.resize();
    tempChart.update();
    distanceChart.resize();
    distanceChart.update();
});
