// Dummy donation data
const donationData = [
    { name: 'John Smith', amount: 500, date: '2025-12-29', status: 'Completed', method: 'Credit Card' },
    { name: 'Sarah Johnson', amount: 250, date: '2025-12-28', status: 'Completed', method: 'PayPal' },
    { name: 'Michael Brown', amount: 1000, date: '2025-12-28', status: 'Completed', method: 'Bank Transfer' },
    { name: 'Emily Davis', amount: 150, date: '2025-12-27', status: 'Completed', method: 'Credit Card' },
    { name: 'James Wilson', amount: 300, date: '2025-12-27', status: 'Completed', method: 'Debit Card' },
    { name: 'Lisa Anderson', amount: 750, date: '2025-12-26', status: 'Completed', method: 'Credit Card' },
    { name: 'Robert Martinez', amount: 200, date: '2025-12-26', status: 'Completed', method: 'PayPal' },
    { name: 'Jennifer Taylor', amount: 600, date: '2025-12-25', status: 'Completed', method: 'Bank Transfer' },
    { name: 'David White', amount: 400, date: '2025-12-25', status: 'Completed', method: 'Credit Card' },
    { name: 'Maria Garcia', amount: 550, date: '2025-12-24', status: 'Completed', method: 'Debit Card' }
];

// Monthly trend data (last 6 months)
const monthlyTrendData = {
    labels: ['July', 'August', 'September', 'October', 'November', 'December'],
    donations: [85000, 92000, 78000, 95000, 108000, 125450],
    donors: [420, 450, 390, 485, 620, 847]
};

// Donation amount ranges
const donationRanges = {
    labels: ['$0-100', '$100-500', '$500-1000', '$1000+'],
    data: [234, 389, 156, 68]
};

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    loadMetrics();
    loadDonationTable();
    createTrendChart();
    createDonationChart();
});

// Load metrics
function loadMetrics() {
    const totalDonations = monthlyTrendData.donations.reduce((a, b) => a + b, 0);
    const totalDonors = monthlyTrendData.donors[monthlyTrendData.donors.length - 1];
    const avgDonation = (totalDonations / totalDonors).toFixed(2);

    document.getElementById('totalDonations').textContent = '$' + totalDonations.toLocaleString();
    document.getElementById('totalDonors').textContent = totalDonors.toLocaleString();
    document.getElementById('avgDonation').textContent = '$' + avgDonation;
}

// Load donation table
function loadDonationTable() {
    const tableBody = document.getElementById('donationTableBody');
    tableBody.innerHTML = '';

    donationData.forEach(donation => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${donation.name}</td>
            <td>$${donation.amount.toLocaleString()}</td>
            <td>${formatDate(donation.date)}</td>
            <td><span class="status-badge ${donation.status.toLowerCase()}">${donation.status}</span></td>
            <td>${donation.method}</td>
        `;
        tableBody.appendChild(row);
    });
}

// Format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Create trend chart
function createTrendChart() {
    const ctx = document.getElementById('trendChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: monthlyTrendData.labels,
            datasets: [
                {
                    label: 'Monthly Donations ($)',
                    data: monthlyTrendData.donations,
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 6,
                    pointBackgroundColor: '#667eea',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointHoverRadius: 8
                },
                {
                    label: 'Number of Donors',
                    data: monthlyTrendData.donors,
                    borderColor: '#764ba2',
                    backgroundColor: 'rgba(118, 75, 162, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 6,
                    pointBackgroundColor: '#764ba2',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointHoverRadius: 8,
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    title: {
                        display: true,
                        text: 'Donations ($)'
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    title: {
                        display: true,
                        text: 'Donors'
                    },
                    grid: {
                        drawOnChartArea: false
                    }
                }
            }
        }
    });
}

// Create donation distribution chart
function createDonationChart() {
    const ctx = document.getElementById('donationChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: donationRanges.labels,
            datasets: [
                {
                    data: donationRanges.data,
                    backgroundColor: [
                        '#667eea',
                        '#764ba2',
                        '#f093fb',
                        '#4facfe'
                    ],
                    borderColor: '#fff',
                    borderWidth: 2
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom'
                }
            }
        }
    });
}
