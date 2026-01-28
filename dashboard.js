
document.addEventListener('DOMContentLoaded', () => {

    // --- Navigation Logic ---
    const sidebarItems = document.querySelectorAll('.sidebarui-item[data-view]');
    const views = document.querySelectorAll('.view-section');
    const pageTitle = document.getElementById('page-title');
    const pageSubtitle = document.getElementById('page-subtitle');

    // Simulate New Report Injection
    const urlParamsNew = new URLSearchParams(window.location.search);
    if (urlParamsNew.get('new_report') === 'true') {
        setTimeout(() => {
            const tableBody = document.querySelector('tbody');
            if (tableBody) {
                const newRow = document.createElement('tr');
                newRow.style.borderBottom = '1px solid rgba(255, 255, 255, 0.03)';
                newRow.style.background = 'rgba(40, 200, 64, 0.05)'; // Highlight
                newRow.innerHTML = `
                    <td style="padding: 1rem 1.5rem; color: #fff; font-family: monospace;">#CASE-2026-99</td>
                    <td style="padding: 1rem 1.5rem;">
                        <div style="font-weight: 500; color: #fff;">Cyber Stalking</div>
                        <div style="font-size: 0.8rem; color: #777;">New Incident Report</div>
                    </td>
                    <td style="padding: 1rem 1.5rem;">
                        <span class="badge-pill" style="background: rgba(255, 45, 85, 0.15); color: #ff2d55; border: none;">Instagram</span>
                    </td>
                    <td style="padding: 1rem 1.5rem; color: #ccc; font-size: 0.9rem;">
                        Just Now <br> <span style="font-size: 0.8rem; color: #555;">Pending Review</span>
                    </td>
                    <td style="padding: 1rem 1.5rem;">
                        <span style="background: rgba(40, 200, 64, 0.2); color: #28c840; padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.8rem; border: 1px solid rgba(40, 200, 64, 0.3);">Submitted</span>
                    </td>
                    <td style="padding: 1rem 1.5rem; text-align: right;">
                        <button class="btn btn-outline" style="padding: 0.4rem 0.8rem; font-size: 0.8rem;">Processing...</button>
                    </td>
                `;
                tableBody.insertBefore(newRow, tableBody.firstChild);
            }
        }, 500);
    }

    const viewTitles = {
        'dashboard': { title: 'Welcome back, Ananya 👋', subtitle: 'Your digital safety perimeter is active.' },
        'reports': { title: 'My Reports', subtitle: 'Track status of your submitted complaints.' },
        'file-report': { title: 'File New Complaint', subtitle: 'Submit a secure report for investigation.' },
        'analytics': { title: 'Safety Analytics', subtitle: 'Real-time data visualization of your digital safety ecosystem.' },
        'she-guard': { title: 'SHE-guard Pro', subtitle: 'Advanced protection settings for high-risk accounts.' },
        'vault': { title: 'Evidence Vault', subtitle: 'Secure, tamper-proof storage for digital evidence.' },
        'legal': { title: 'Legal Assistance', subtitle: 'Tools to help you navigate cyber laws.' },
        'wellness': { title: 'Mental Wellness', subtitle: 'Resources to support your recovery.' },
        'sakhi': { title: 'Chat with Sakhi', subtitle: 'Your 24/7 AI Companion for safety & support.' },
        'settings': { title: 'Account Settings', subtitle: 'Manage your profile and preferences.' }
    };

    function switchView(viewId, updateHistory = true) {
        // Update Active State in Sidebar (if entry exists)
        sidebarItems.forEach(item => {
            if (item.getAttribute('data-view') === viewId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        // Switch View Sections
        views.forEach(view => {
            view.style.display = 'none';
            view.classList.remove('active');
        });

        const activeView = document.getElementById(`view-${viewId}`);
        if (activeView) {
            activeView.style.display = 'block';
            activeView.style.opacity = '0';
            setTimeout(() => activeView.style.opacity = '1', 50);

            // Update Header Text
            if (viewTitles[viewId]) {
                pageTitle.innerText = viewTitles[viewId].title;
                pageSubtitle.innerText = viewTitles[viewId].subtitle;
            }

            // Initialize special views
            if (viewId === 'analytics') {
                setTimeout(initAnalytics, 100);
            }
        }
    }

    sidebarItems.forEach(item => {
        item.addEventListener('click', () => {
            const viewId = item.getAttribute('data-view');
            switchView(viewId);
        });
    });

    // --- SHE-guard Toggle Logic ---
    const sheGuardToggles = document.querySelectorAll('.she-guard-toggle-btn');
    sheGuardToggles.forEach(toggle => {
        toggle.addEventListener('change', (e) => {
            const isEnabled = e.target.checked;
            const status = isEnabled ? 'Active' : 'Paused';

            // Synced toggles
            sheGuardToggles.forEach(t => t.checked = isEnabled);

            // Visual Feedback
            if (isEnabled) {
                document.documentElement.style.setProperty('--color-accent-primary', '#FF2D55');
                showToast('🛡️ SHE-guard Protection Activated');
            } else {
                showToast('⚠️ SHE-guard Protection Paused');
            }
        });
    });

    // --- Theme / Notification Mock ---
    window.toggleTheme = function () {
        const badge = document.getElementById('notif-badge');
        if (badge.style.display === 'none') {
            badge.style.display = 'block';
            showToast('🔔 New Alert: Suspicious login attempt blocked.');
        } else {
            badge.style.display = 'none';
            showToast('✅ All notifications cleared.');
        }
    };

    // --- Toast Notification Helper (Reused) ---
    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast-notification';
        toast.innerHTML = message;
        toast.style.position = 'fixed';
        toast.style.bottom = '2rem';
        toast.style.right = '2rem';
        toast.style.padding = '1rem 2rem';
        toast.style.borderRadius = '12px';
        toast.style.zIndex = '1000';
        toast.style.animation = 'fadeSlide 0.3s ease';

        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // --- Deep Linking Support (URL Params) ---
    const urlParams = new URLSearchParams(window.location.search);
    const targetView = urlParams.get('view');

    // --- Reporting Wizard Logic ---
    const wizardForm = document.getElementById('report-wizard-form');
    if (wizardForm) {
        let currentStep = 1;
        const totalSteps = 6;
        const nextBtn = document.getElementById('wiz-next-btn');
        const prevBtn = document.getElementById('wiz-prev-btn');
        const progress = document.getElementById('report-progress');
        const stepIndicator = document.getElementById('step-indicator');
        const footer = document.querySelector('.wizard-footer');

        // Initial State
        updateWizardUI();

        nextBtn.addEventListener('click', () => {
            // Basic Validation simulation
            if (currentStep === 4 && document.getElementById('incident-desc').value.trim() === '') {
                // allow for demo even if empty, but could show error
            }

            if (currentStep < totalSteps) {
                // Simulate processing for submission step
                if (currentStep === 5) {
                    submitWizardReport();
                } else {
                    currentStep++;
                    updateWizardUI();
                }
            }
        });

        prevBtn.addEventListener('click', () => {
            if (currentStep > 1) {
                currentStep--;
                updateWizardUI();
            }
        });

        function updateWizardUI() {
            // 1. Show/Hide Steps
            for (let i = 1; i <= totalSteps; i++) {
                const step = document.getElementById(`step-${i}`);
                if (step) {
                    step.style.display = (i === currentStep) ? 'block' : 'none';
                    if (i === currentStep) step.classList.add('active');
                }
            }

            // 2. Update Progress Bar
            const percentage = ((currentStep - 1) / (totalSteps - 1)) * 100;
            progress.style.width = Math.max(percentage, 10) + '%';

            // 3. Update Text
            if (currentStep === totalSteps) {
                stepIndicator.innerText = 'Complete';
            } else {
                stepIndicator.innerText = `Step ${currentStep} of ${totalSteps - 1}: ${getStepTitle(currentStep)}`;
            }

            // 4. Button States
            prevBtn.style.visibility = (currentStep === 1 || currentStep === totalSteps) ? 'hidden' : 'visible';

            if (currentStep === 5) {
                nextBtn.innerText = '🚀 Submit Secure Report';
                nextBtn.classList.add('active-glow');
            } else if (currentStep === totalSteps) {
                footer.style.display = 'none'; // Hide buttons on success
            } else {
                nextBtn.innerText = 'Next Step →';
                nextBtn.classList.remove('active-glow');
            }
        }

        function getStepTitle(step) {
            const titles = ['Incident Type', 'Platform', 'Evidence', 'Details', 'Safety Options', 'Complete'];
            return titles[step - 1] || '';
        }

        function submitWizardReport() {
            nextBtn.innerText = 'Encrypting & Submitting...';
            nextBtn.disabled = true;
            nextBtn.style.opacity = '0.7';

            // Simulate API Delays
            setTimeout(() => showToast('🛡️ Encrypting Evidence...'), 1000);
            setTimeout(() => showToast('📡 Connecting to Cyber Cell...'), 2500);

            setTimeout(() => {
                currentStep++; // Go to Step 6 (Success)
                updateWizardUI();
                showToast('✅ Report Submitted Successfully');

                // Add to history (Mock)
                const tableBody = document.querySelector('tbody');
                if (tableBody) {
                    const newRow = document.createElement('tr');
                    newRow.style.background = 'rgba(40, 200, 64, 0.05)';
                    newRow.innerHTML = `
                        <td style="padding: 1rem;">#CASE-2026-100</td>
                        <td style="padding: 1rem;">Cyber Stalking <div style="font-size:0.8rem; color:#777;">New Report</div></td>
                        <td style="padding: 1rem;"><span class="badge-pill">Instagram</span></td>
                        <td style="padding: 1rem;">Pending</td>
                        <td style="padding: 1rem;"><span style="color:#28c840;">Submitted</span></td>
                        <td></td>
                    `;
                    tableBody.insertBefore(newRow, tableBody.firstChild);
                }
            }, 4500);
        }
    }

    if (targetView) {
        switchView(targetView);
    }

    // --- Analytics Charts Initialization ---
    let charts = {};

    function initAnalytics() {
        const chartConfig = {
            color: '#fff',
            borderColor: 'rgba(255, 255, 255, 0.1)',
            font: { family: 'Inter', size: 12 }
        };

        Chart.defaults.color = '#888';
        Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.05)';

        // Helper to destroy old charts
        const destroyChart = (id) => {
            if (charts[id]) {
                charts[id].destroy();
            }
        };

        // 1. Abuse Trend (Line)
        destroyChart('abuseTrendChart');
        const ctx1 = document.getElementById('abuseTrendChart').getContext('2d');
        const gradient1 = ctx1.createLinearGradient(0, 0, 0, 300);
        gradient1.addColorStop(0, 'rgba(255, 45, 85, 0.5)');
        gradient1.addColorStop(1, 'rgba(255, 45, 85, 0)');

        charts['abuseTrendChart'] = new Chart(ctx1, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Incidents Reported',
                    data: [12, 19, 8, 15, 10, 5],
                    borderColor: '#FF2D55',
                    backgroundColor: gradient1,
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#FF2D55'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { grid: { color: 'rgba(255,255,255,0.05)' } },
                    x: { grid: { display: false } }
                }
            }
        });

        // 2. Threat Distribution (Doughnut)
        destroyChart('threatTypeChart');
        charts['threatTypeChart'] = new Chart(document.getElementById('threatTypeChart'), {
            type: 'doughnut',
            data: {
                labels: ['Stalking', 'Impersonation', 'Harassment', 'Scams', 'Other'],
                datasets: [{
                    data: [35, 25, 20, 15, 5],
                    backgroundColor: ['#FF2D55', '#AF52DE', '#FFD60A', '#32D74B', '#64D2FF'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'right', labels: { color: '#ccc' } } },
                cutout: '70%'
            }
        });

        // 3. Risk Gauge (Simulated with Doughnut)
        destroyChart('riskGaugeChart');
        charts['riskGaugeChart'] = new Chart(document.getElementById('riskGaugeChart'), {
            type: 'doughnut',
            data: {
                labels: ['Risk', 'Safe'],
                datasets: [{
                    data: [15, 85],
                    backgroundColor: ['#32D74B', 'rgba(255,255,255,0.05)'],
                    borderWidth: 0,
                    circumference: 180,
                    rotation: 270
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false }, tooltip: { enabled: false } },
                cutout: '80%'
            }
        });

        // 4. Case Status (Bar)
        destroyChart('caseStatusChart');
        charts['caseStatusChart'] = new Chart(document.getElementById('caseStatusChart'), {
            type: 'bar',
            data: {
                labels: ['Pending', 'Review', 'Escalated', 'Resolved'],
                datasets: [{
                    label: 'Cases',
                    data: [2, 5, 1, 12],
                    backgroundColor: ['#FFD60A', '#007AFF', '#FF453A', '#32D74B'],
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { x: { grid: { display: false } }, y: { display: false } }
            }
        });

        // 5. Digi SHE-ild Impact (Bar)
        destroyChart('impactChart');
        charts['impactChart'] = new Chart(document.getElementById('impactChart'), {
            type: 'bar',
            data: {
                labels: ['Before', 'After'],
                datasets: [{
                    label: 'Avg. Harassment/Month',
                    data: [45, 8],
                    backgroundColor: ['rgba(255, 255, 255, 0.2)', '#AF52DE'],
                    borderRadius: 8,
                    barThickness: 40
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: true } },
                scales: { y: { beginAtZero: true } }
            }
        });

        // 6. Mass Harassment Heatmap (Simulated with Bubble)
        destroyChart('massHarassmentChart');
        charts['massHarassmentChart'] = new Chart(document.getElementById('massHarassmentChart'), {
            type: 'bubble',
            data: {
                datasets: [{
                    label: 'Bot Clusters',
                    data: [
                        { x: 10, y: 20, r: 15 },
                        { x: 15, y: 10, r: 10 },
                        { x: 25, y: 25, r: 25 }, // Big cluster
                        { x: 30, y: 15, r: 5 }
                    ],
                    backgroundColor: 'rgba(255, 69, 58, 0.5)',
                    borderColor: '#FF453A'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { x: { display: false }, y: { display: false } }
            }
        });
    }
});
