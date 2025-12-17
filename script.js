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
});
