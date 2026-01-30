document.addEventListener('DOMContentLoaded', () => {
    // Bottom Navigation Logic
    const navItems = document.querySelectorAll('.nav-item');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            // Remove active class from all items
            navItems.forEach(nav => nav.classList.remove('active'));

            // Add active class to clicked item
            // Handle click on icon or text by finding the closest button
            const clickedButton = e.target.closest('.nav-item');
            clickedButton.classList.add('active');
        });
    });

    // Button Interactions (Demo)
    const editBtn = document.querySelector('.edit-btn');
    if (editBtn) {
        editBtn.addEventListener('click', () => {
            console.log('Edit Profile clicked');
            // Visual feedback
            editBtn.style.transform = 'scale(0.95)';
            setTimeout(() => editBtn.style.transform = 'scale(1)', 100);
        });
    }

    const shareBtn = document.querySelector('.share-btn');
    if (shareBtn) {
        shareBtn.addEventListener('click', () => {
            console.log('Share clicked');
            shareBtn.style.transform = 'scale(0.95)';
            setTimeout(() => shareBtn.style.transform = 'scale(1)', 100);
        });
    }

    const closePersonaBtn = document.querySelector('.close-btn');
    if (closePersonaBtn) {
        closePersonaBtn.addEventListener('click', () => {
            const card = document.querySelector('.persona-card');
            card.style.opacity = '0';
            setTimeout(() => card.style.display = 'none', 300);
        });
    }

    // Horizontal Scroll Snap/Smoothness (Optional enhancement)
    const scrollContainers = document.querySelectorAll('.scroll-container');
    scrollContainers.forEach(container => {
        container.addEventListener('wheel', (evt) => {
            evt.preventDefault();
            container.scrollLeft += evt.deltaY;
        });
    });

    // Visual Changelog Injection
    const changelogBtn = document.createElement('button');
    changelogBtn.id = 'changelog-btn';
    changelogBtn.textContent = 'Changelog';
    document.body.appendChild(changelogBtn);

    const changelogList = document.createElement('div');
    changelogList.id = 'changelog-list';
    changelogList.innerHTML = `
        <div class="changelog-title">Prototype Updates</div>
        <div class="changelog-item"><strong>Initial Setup:</strong> Created core pages (Index, Explore, Create, Leaderboard, Character, Dashboard).</div>
        <div class="changelog-item"><strong>Chat Interface:</strong> Refined layout, added settings menu, and simulated conversation.</div>
        <div class="changelog-item"><strong>Stories Page:</strong> Designed feed with large images, interactions, and "Created by" section.</div>
        <div class="changelog-item"><strong>Profile:</strong> Added "Creators Mode" unlock checklist with objectives.</div>
        <div class="changelog-item"><strong>Stories:</strong> Linked creator name (@Alice) to new Creator Profile view.</div>
        <div class="changelog-item"><strong>Creator Profile:</strong> Created new view with "Follow" button and stats.</div>
        <div class="changelog-item"><strong>Creator Profile:</strong> Removed "Chat Personas" and "My Cards".</div>
        <div class="changelog-item"><strong>Creator Profile:</strong> Added "Featured Character" (Eragon) and "Featured Story" (Levi).</div>
        <div class="changelog-item"><strong>Profile:</strong> Added "Featured Character" and "Featured Story" sections with "Add" placeholders.</div>
    `;
    document.body.appendChild(changelogList);

    changelogBtn.addEventListener('click', () => {
        changelogList.classList.toggle('visible');
    });

    // --- REWARD POPUP LOGIC ---

    // 1. Create Trigger Button
    const rewardTriggerBtn = document.createElement('button');
    rewardTriggerBtn.id = 'reward-trigger-btn';
    rewardTriggerBtn.textContent = '🎁 Test Reward';
    document.body.appendChild(rewardTriggerBtn);

    // 2. Create Modal HTML
    const rewardOverlay = document.createElement('div');
    rewardOverlay.className = 'reward-overlay';
    rewardOverlay.innerHTML = `
        <div class="reward-card">
            <div class="reward-glow"></div>
            <div class="reward-header">
                <span class="reward-subtitle">SPECIAL GIFT</span>
                <h2 class="reward-title">Daily Bonus!</h2>
            </div>
            
            <div class="reward-icon-container">
                <div class="coin-halo"></div>
                <div class="reward-icon">💎</div>
            </div>
            
            <div class="reward-amount">
                <span class="cross">x</span>500
                <span class="currency-label">CREDITS</span>
            </div>
            
            <p class="reward-desc">Here's a little boost to help you create more amazing characters!</p>
            
            <button class="claim-btn">
                <span class="btn-shine"></span>
                CLAIM REWARD
            </button>
        </div>
        <div class="confetti-container"></div>
    `;
    document.body.appendChild(rewardOverlay);

    // 3. Logic
    const claimBtn = rewardOverlay.querySelector('.claim-btn');

    rewardTriggerBtn.addEventListener('click', () => {
        rewardOverlay.classList.add('active');
        createConfetti();
    });

    claimBtn.addEventListener('click', () => {
        // Animation for claiming
        claimBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            rewardOverlay.classList.remove('active');
            claimBtn.style.transform = '';
            // Optional: simulate balance update toast
            showToast('Added 500 Credits!', 'success');
        }, 200);
    });

    // Close on background click
    rewardOverlay.addEventListener('click', (e) => {
        if (e.target === rewardOverlay) {
            rewardOverlay.classList.remove('active');
        }
    });

    // Confetti Effect (Simple CSS/JS implementation)
    function createConfetti() {
        const colors = ['#e94560', '#ffd700', '#667eea', '#ffffff'];
        const container = rewardOverlay.querySelector('.confetti-container');
        container.innerHTML = ''; // Clear previous

        for (let i = 0; i < 30; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.animationDelay = Math.random() * 2 + 's';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            container.appendChild(confetti);
        }
    }

    // Helper for Toast (reusing from chat.html if global, or defining simple one here)
    function showToast(message) {
        // Check if toast container exists (it might not on index.html)
        let container = document.getElementById('toast-container-global');
        if (!container) {
            container = document.createElement('div');
            container.id = 'toast-container-global';
            container.style.cssText = `
                position: fixed;
                bottom: 100px;
                left: 50%;
                transform: translateX(-50%);
                z-index: 10000;
                pointer-events: none;
            `;
            document.body.appendChild(container); // Append to body, not mobile-container, to be on top
        }

        const toast = document.createElement('div');
        toast.textContent = message;
        toast.style.cssText = `
            background: rgba(40, 40, 60, 0.95);
            color: white;
            padding: 12px 24px;
            border-radius: 30px;
            border: 1px solid rgba(255,255,255,0.1);
            margin-top: 10px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 8px;
            animation: fadeUp 0.3s ease-out forwards;
        `;

        container.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
});
// Creator Mode Unlock Logic
let unlockedItems = 0;

function toggleUnlockItem(element) {
    const checkbox = element.querySelector('.checkbox-circle');

    // Toggle checked state
    if (checkbox.classList.contains('checked')) {
        checkbox.classList.remove('checked');
        unlockedItems--;
    } else {
        checkbox.classList.add('checked');
        unlockedItems++;

        // Trigger confetti for satisfaction
        // simplified confetti just for the checkbox? Maybe overkill.
    }

    // Check if all unlocked
    if (unlockedItems === 3) {
        setTimeout(() => {
            showUnlockCelebration();
        }, 500);
    }
}

function showUnlockCelebration() {
    const modal = document.getElementById('celebrationModal');
    modal.classList.add('active');

    // Fire confetti
    createGlobalConfetti();

    // Update UI state permanently (simulated)
    document.getElementById('creatorBadge').classList.add('visible');
    document.getElementById('dashboardLink').classList.add('visible');

    // Hide the unlock section
    const unlockSection = document.querySelector('.creators-mode-unlock');
    if (unlockSection) {
        unlockSection.style.display = 'none';
        // Add a nice fade out ideally, but display none is fine for wireframe
    }
}

function openCreatorDashboard() {
    window.location.href = 'creator_dashboard.html';
}

function closeCelebrationModal() {
    const modal = document.getElementById('celebrationModal');
    modal.classList.remove('active');
}

function createGlobalConfetti() {
    // Reusing the confetti logic or creating new if needed
    // Simple robust version
    const colors = ['#e94560', '#ffd700', '#667eea', '#ffffff'];
    const container = document.getElementById('celebrationModal');

    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'absolute';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.opacity = '1';
        confetti.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';

        // Animation
        const duration = Math.random() * 2 + 1; // 1-3s
        confetti.style.transition = `top ${duration}s ease-in, opacity ${duration}s ease-in`;

        container.appendChild(confetti);

        // Trigger animation
        setTimeout(() => {
            confetti.style.top = '100%';
            confetti.style.opacity = '0';
        }, 10);

        // Cleanup
        setTimeout(() => {
            confetti.remove();
        }, duration * 1000);
    }
}

// Make functions global for inline onclicks
window.toggleUnlockItem = toggleUnlockItem;
window.openCreatorDashboard = openCreatorDashboard;
window.closeCelebrationModal = closeCelebrationModal;
