document.addEventListener('DOMContentLoaded', () => {
    // Chart Configuration Defaults
    Chart.defaults.color = '#a0a0a0';
    Chart.defaults.font.family = "'Inter', sans-serif";

    // 1. Daily Chats Chart (Line)
    const chatsCtx = document.getElementById('chatsChart').getContext('2d');

    // Gradient for the line
    const chatsGradient = chatsCtx.createLinearGradient(0, 0, 0, 400);
    chatsGradient.addColorStop(0, 'rgba(102, 126, 234, 0.5)');
    chatsGradient.addColorStop(1, 'rgba(102, 126, 234, 0)');

    new Chart(chatsCtx, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'New Chats',
                data: [12, 19, 15, 25, 22, 30, 45],
                borderColor: '#667eea',
                backgroundColor: chatsGradient,
                borderWidth: 3,
                tension: 0.4,
                fill: true,
                pointBackgroundColor: '#fff',
                pointBorderColor: '#667eea',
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
                    backgroundColor: '#16213e',
                    titleColor: '#fff',
                    bodyColor: '#a0a0a0',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderWidth: 1,
                    padding: 10,
                    displayColors: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });

    // 2. Rank History Chart (Line - Inverse)
    const rankCtx = document.getElementById('rankChart').getContext('2d');

    new Chart(rankCtx, {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            datasets: [{
                label: 'Rank',
                data: [150000, 145000, 132000, 127583], // Lower is better
                borderColor: '#e94560',
                borderWidth: 3,
                tension: 0.2,
                pointBackgroundColor: '#fff',
                pointBorderColor: '#e94560'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            return '#' + context.parsed.y;
                        }
                    }
                }
            },
            scales: {
                y: {
                    reverse: true, // Rank 1 is top
                    grid: { color: 'rgba(255, 255, 255, 0.05)' }
                },
                x: { grid: { display: false } }
            }
        }
    });

    // 3. Story Interactions (Bar)
    const interactionsCtx = document.getElementById('interactionsChart').getContext('2d');

    new Chart(interactionsCtx, {
        type: 'bar',
        data: {
            labels: ['Story 1', 'Story 2', 'Story 3', 'Story 4', 'Story 5'],
            datasets: [
                {
                    label: 'Likes',
                    data: [65, 59, 80, 81, 56],
                    backgroundColor: '#764ba2',
                    borderRadius: 4
                },
                {
                    label: 'Comments',
                    data: [28, 48, 40, 19, 86],
                    backgroundColor: '#a78bfa',
                    borderRadius: 4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: '#a0a0a0' }
                }
            },
            scales: {
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    stacked: true
                },
                x: {
                    grid: { display: false },
                    stacked: true
                }
            }
        }
    });

    // Tutorial Banner Logic
    const banner = document.getElementById('tutorialBanner');
    const closeBtn = document.getElementById('closeBanner');

    if (closeBtn && banner) {
        closeBtn.addEventListener('click', () => {
            banner.style.opacity = '0';
            banner.style.transform = 'translateY(-10px)';
            banner.style.transition = 'all 0.3s ease';
            setTimeout(() => {
                banner.style.display = 'none';
            }, 300);
        });
    }
});
