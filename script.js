// Sample data
const regions = ['North America', 'Europe', 'Asia', 'South America', 'Africa'];
const salesByRegionData = [120000, 90000, 75000, 30000, 15000];

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const monthlySalesData = [5000, 7000, 8000, 10000, 12000, 13000, 14000, 15000, 16000, 17000, 18000, 20000];

// create chart function
function createPieChart(ctx, labels, data, title) {
    new Chart(ctx, {
        type: 'pie',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: [
                    '#4e79a7', '#f28e2b', '#e15759', '#76b7b2', '#59a14f'
                ]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: title
                }
            }
        }
    });
}

function createBarChart(ctx, labels, data, title) {
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Sales',
                data: data,
                backgroundColor: '#4e79a7'
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            },
            plugins: {
                title: {
                    display: true,
                    text: title
                }
            }
        }
    });
}

// initialize charts when DOM is loaded
window.addEventListener('DOMContentLoaded', () => {
    const pieCtx = document.getElementById('salesByRegion').getContext('2d');
    createPieChart(pieCtx, regions, salesByRegionData, 'Sales by Region');

    const barCtx = document.getElementById('monthlySales').getContext('2d');
    createBarChart(barCtx, months, monthlySalesData, 'Monthly Sales');
});