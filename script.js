
const DEMO_USER = "user";
const DEMO_PASS = "1234";
const API_URL = "http://localhost:5002/api";

// Initialize data
let steps = Number(localStorage.getItem("steps")) || 0;
let calories = Number(localStorage.getItem("calories")) || 0;
let activeTime = Number(localStorage.getItem("activeTime")) || 0;
let workouts = JSON.parse(localStorage.getItem("workouts")) || [];
let currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;
let activityChart = null;
let caloriesChart = null;
// sparkline mini-charts
let sparkSteps = null;
let sparkCalories = null;
let sparkActive = null;
let sparkWorkouts = null;

// Switch between login and signup screens
function switchAuthMode(mode) {
    if(mode === 'signup') {
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('signupScreen').style.display = 'block';
    } else {
        document.getElementById('signupScreen').style.display = 'none';
        document.getElementById('loginScreen').style.display = 'block';
    }
}

// ========== NIELSEN'S 10 USABILITY HEURISTICS FUNCTIONS ==========

// 1. VISIBILITY OF SYSTEM STATUS - Status message display
function showLoginStatus(message, type = 'error') {
    const statusEl = document.getElementById('loginStatus');
    if (!statusEl) return;
    statusEl.className = `status-message ${type}`;
    statusEl.innerHTML = message;
    statusEl.style.display = 'block';
}

function showSignupStatus(message, type = 'error') {
    const statusEl = document.getElementById('signupStatus');
    if (!statusEl) return;
    statusEl.className = `status-message ${type}`;
    statusEl.innerHTML = message;
    statusEl.style.display = 'block';
}

function showWorkoutStatus(message, type = 'success') {
    const statusEl = document.getElementById('workoutStatus');
    if (!statusEl) return;
    statusEl.className = `status-message ${type}`;
    statusEl.innerHTML = message;
    statusEl.style.display = 'block';
    setTimeout(() => { statusEl.style.display = 'none'; }, 4000);
}

// 3. USER CONTROL & FREEDOM - Clear recovery options
function clearWorkoutForm() {
    document.getElementById("workoutType").value = "";
    document.getElementById("workoutDuration").value = "";
    document.getElementById("workoutIntensity").value = "";
    const notesEl = document.getElementById("workoutNotes");
    if (notesEl) notesEl.value = "";
    const charCount = document.getElementById("charCount");
    if (charCount) charCount.innerText = "0/200 characters";
    const statusEl = document.getElementById("workoutStatus");
    if (statusEl) statusEl.style.display = "none";
}

function confirmLogout() {
    if (confirm('Are you sure you want to log out?')) {
        logout();
    }
}

// 10. HELP & DOCUMENTATION
function openHelpModal() {
    document.getElementById('helpModal').style.display = 'flex';
}

function closeHelpModal() {
    document.getElementById('helpModal').style.display = 'none';
}

// 4. USER CONTROL & FEEDBACK - Feedback collection system
function openFeedbackModal() {
    document.getElementById('feedbackModal').style.display = 'flex';
    // Reset form
    document.getElementById('feedbackForm').reset();
    const statusEl = document.getElementById('feedbackStatus');
    if (statusEl) statusEl.style.display = 'none';
    // Reset rating
    selectedRating = 0;
    document.querySelectorAll('.rating-btn').forEach(btn => btn.classList.remove('active'));
}

function closeFeedbackModal() {
    document.getElementById('feedbackModal').style.display = 'none';
}

let selectedRating = 0;

function setRating(rating) {
    selectedRating = rating;
    document.getElementById('satisfactionRating').value = rating;
    const ratingError = document.getElementById('ratingError');
    if (ratingError) ratingError.style.display = 'none';
    
    // Update visual state
    document.querySelectorAll('.rating-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.rating == rating) {
            btn.classList.add('active');
        }
    });
}

function submitFeedback(event) {
    event.preventDefault();
    
    // Validate rating
    if (selectedRating === 0) {
        const ratingError = document.getElementById('ratingError');
        if (ratingError) ratingError.style.display = 'block';
        return;
    }
    
    const category = document.getElementById('feedbackCategory').value;
    const feedback = document.getElementById('feedbackText').value;
    const email = document.getElementById('feedbackEmail').value;
    
    // Validate category
    if (!category) {
        showFeedbackStatus('⚠️ Please select a feedback category', 'error');
        return;
    }
    
    // Validate feedback text
    if (!feedback.trim()) {
        showFeedbackStatus('⚠️ Please enter your feedback', 'error');
        return;
    }
    
    // Store feedback locally
    const feedbackData = {
        timestamp: new Date().toISOString(),
        satisfaction: selectedRating,
        category: category,
        feedback: feedback,
        email: email || 'anonymous',
        userAgent: navigator.userAgent
    };
    
    // Save to localStorage
    const allFeedback = JSON.parse(localStorage.getItem('userFeedback')) || [];
    allFeedback.push(feedbackData);
    localStorage.setItem('userFeedback', JSON.stringify(allFeedback));
    
    // Send to backend (if available)
    fetch(`${API_URL}/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(feedbackData)
    })
    .then(res => res.json())
    .then(data => {
        showFeedbackStatus('✓ Thank you! Your feedback has been sent.', 'success');
        setTimeout(() => {
            closeFeedbackModal();
        }, 2000);
    })
    .catch(err => {
        // Fallback - just save locally
        showFeedbackStatus('✓ Thank you! Your feedback has been saved locally.', 'success');
        setTimeout(() => {
            closeFeedbackModal();
        }, 2000);
    });
}

function showFeedbackStatus(message, type = 'error') {
    const statusEl = document.getElementById('feedbackStatus');
    if (!statusEl) return;
    statusEl.className = `status-message ${type}`;
    statusEl.innerHTML = message;
    statusEl.style.display = 'block';
}

// Authentication - Login
function login(event) {
    event.preventDefault();
    const u = document.getElementById("username").value.trim();
    const p = document.getElementById("password").value.trim();

    // Validation first
    if (!u) {
        showLoginStatus('⚠️ Please enter your username or email', 'error');
        document.getElementById("username").focus();
        return;
    }

    if (!p) {
        showLoginStatus('⚠️ Please enter your password', 'error');
        document.getElementById("password").focus();
        return;
    }

    // Check demo credentials first
    if(u === DEMO_USER && p === DEMO_PASS){
        localStorage.setItem("loggedIn", "true");
        currentUser = { email: DEMO_USER, name: 'Demo User' };
        localStorage.setItem("currentUser", JSON.stringify(currentUser));
        showLoginStatus('✓ Login successful! Redirecting...', 'success');
        setTimeout(() => {
            try { showApp(); } 
            catch (err) {
                console.error('Error calling showApp():', err);
                document.getElementById('loginScreen').style.display = 'none';
                document.getElementById('appScreen').style.display = 'block';
                try { initializeCharts(); } catch(e) { console.warn('Charts init failed:', e); }
                try { updateDashboard(); } catch(e) { console.warn('Dashboard update failed:', e); }
            }
        }, 300);
        return;
    }

    // Try backend
    showLoginStatus('⏳ Signing in...', 'info');
    fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: u, password: p })
    })
    .then(res => res.json())
    .then(data => {
        if(data.success) {
            localStorage.setItem("loggedIn", "true");
            localStorage.setItem("currentUser", JSON.stringify(data.user));
            currentUser = data.user;
            showLoginStatus('✓ Login successful! Redirecting...', 'success');
            setTimeout(() => {
                try { showApp(); } 
                catch (err) {
                    console.error('Error calling showApp():', err);
                    document.getElementById('loginScreen').style.display = 'none';
                    document.getElementById('appScreen').style.display = 'block';
                    try { initializeCharts(); } catch(e) { console.warn('Charts init failed:', e); }
                    try { updateDashboard(); } catch(e) { console.warn('Dashboard update failed:', e); }
                }
            }, 300);
        } else {
            showLoginStatus(`⚠️ ${data.message || "Invalid credentials"}`, 'error');
        }
    })
    .catch(err => {
        console.error('Backend error:', err);
        showLoginStatus('⚠️ Server unavailable. Try demo: user / 1234', 'error');
    });
}

// Authentication - Signup
function signup(event) {
    event.preventDefault();
    const fullName = document.getElementById("signupFullName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value.trim();
    const confirmPassword = document.getElementById("signupConfirm").value.trim();

    if(password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    if(password.length < 6) {
        alert("Password must be at least 6 characters!");
        return;
    }

    // Try to register via backend
    fetch(`${API_URL}/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: fullName, email, password })
    })
    .then(res => res.json())
    .then(data => {
        if(data.success) {
            alert("Account created successfully! Please log in.");
            localStorage.setItem("loggedIn", "true");
            localStorage.setItem("currentUser", JSON.stringify(data.user));
            currentUser = data.user;
            // Switch to app
            try { showApp(); } 
            catch (err) {
                document.getElementById('signupScreen').style.display = 'none';
                document.getElementById('appScreen').style.display = 'block';
                try { initializeCharts(); } catch(e) { }
                try { updateDashboard(); } catch(e) { }
            }
        } else {
            alert(data.message || "Signup failed");
        }
    })
    .catch(err => {
        console.warn('Backend unavailable for signup:', err);
        alert("Signup server not available. Please ensure backend is running on port 5000.");
    });
}

function logout(){
    localStorage.removeItem("loggedIn");
    location.reload();
}

// Reset data functions
function openResetModal() {
    document.getElementById('resetModal').style.display = 'flex';
}

function closeResetModal() {
    document.getElementById('resetModal').style.display = 'none';
}

function confirmReset() {
    // Clear all fitness data
    localStorage.removeItem('steps');
    localStorage.removeItem('calories');
    localStorage.removeItem('activeTime');
    localStorage.removeItem('workouts');
    
    // Reset global variables
    steps = 0;
    calories = 0;
    activeTime = 0;
    workouts = [];
    
    // Close modal
    closeResetModal();
    
    // Update UI
    updateDashboard();
    updateCharts();
    
    alert('All data has been reset successfully!');
}

function showApp(){
    document.getElementById("loginScreen").style.display = "none";
    document.getElementById("appScreen").style.display = "block";
    try {
        initializeCharts();
    } catch(e) {
        console.error('initializeCharts error', e);
        try { showErrorInPanel(e); } catch(err){ }
    }
    try {
        updateDashboard();
    } catch(e) {
        console.error('updateDashboard error', e);
        try { showErrorInPanel(e); } catch(err){ }
    }
    try {
        setTimeout(() => enhanceAnimations(), 100);
    } catch(e) {
        console.error('enhanceAnimations error', e);
    }
}

if(localStorage.getItem("loggedIn")){
    showApp();
}

// Tab Navigation
function switchTab(tabName, el) {
    try {
        console.log('switchTab called with:', tabName, el);
        
        // Hide all tabs
        const allTabs = document.querySelectorAll(".tab-content");
        console.log('Found tabs:', allTabs.length);
        
        allTabs.forEach(tab => {
            console.log('Hiding tab:', tab.id);
            tab.style.display = "none";
            tab.classList.remove("active");
        });
        
        // Remove active class from all nav links
        document.querySelectorAll(".nav-link").forEach(link => {
            link.classList.remove("active");
        });
        
        // Show selected tab
        const targetTab = document.getElementById(tabName);
        console.log('Target tab:', tabName, targetTab);
        
        if (targetTab) {
            console.log('Setting display to block for:', tabName);
            targetTab.style.display = "block";
            targetTab.classList.add("active");
        } else {
            console.warn(`Tab element not found: ${tabName}`);
            return;
        }
        
        // Add active class to clicked link (use passed element if available)
        if (el && el.classList) {
            el.classList.add("active");
        } else {
            // Fallback: try to find a nav-link whose onclick references this tab
            const fallback = Array.from(document.querySelectorAll('.nav-link')).find(link => {
                const handler = link.getAttribute('onclick') || '';
                return handler.includes(`'${tabName}'`) || handler.includes(`\"${tabName}\"`);
            });
            if (fallback) fallback.classList.add('active');
        }
        
        // Update charts if dashboard
        if(tabName === "dashboard") {
            setTimeout(() => {
                if(activityChart) activityChart.resize();
                if(caloriesChart) caloriesChart.resize();
            }, 100);
        }
        
        console.log('Tab switch complete for:', tabName);
    } catch (err) {
        console.error('Error switching tab:', err);
    }
}

// Data Management
function updateStats(){
    // Animate numbers
    animateNumber(document.getElementById("steps"), steps);
    animateNumber(document.getElementById("calories"), calories);
    animateNumber(document.getElementById("activeTime"), activeTime);
    animateNumber(document.getElementById("workoutCount"), workouts.length);
    
    localStorage.setItem("steps", steps);
    localStorage.setItem("calories", calories);
    localStorage.setItem("activeTime", activeTime);
    
    updateProgressTab();
}

// Animated number helper
function animateNumber(el, target, duration = 800) {
    if(!el) return;
    el.classList.add('animated');
    const start = Number(el.dataset.value) || Number(el.innerText.replace(/,/g,'')) || 0;
    const end = Number(target);
    const startTime = performance.now();

    function tick(now) {
        const t = Math.min((now - startTime) / duration, 1);
        const ease = t<0.5 ? 2*t*t : -1 + (4-2*t)*t; // simple ease
        const current = Math.round(start + (end - start) * ease);
        el.innerText = current.toLocaleString();
        el.dataset.value = current;
        if(t < 1) requestAnimationFrame(tick);
        else {
            el.innerText = end.toLocaleString();
            el.dataset.value = end;
            setTimeout(()=>el.classList.remove('animated'), 300);
        }
    }
    requestAnimationFrame(tick);
}

function updateProgressTab() {
    document.getElementById("weekSteps").innerText = steps.toLocaleString();
    document.getElementById("weekCalories").innerText = calories;
    
    const goalSteps = 10000;
    const percent = Math.min((steps / goalSteps) * 100, 100);
    document.getElementById("stepsGoal").style.width = percent + "%";
    document.getElementById("stepsPercent").innerText = Math.round(percent);
}

function updateDashboard() {
    updateStats();
    renderWorkouts();
    updateCharts();
}

function quickAddSteps() {
    steps += 500;
    calories += 25;
    activeTime += 5;
    updateStats();
    updateCharts();
}

function addSteps() {
    steps += 500;
    calories += 25;
    updateStats();
    updateCharts();
}

// Workout Management
function toggleAddWorkout() {
    switchTab("workouts");
    document.querySelector(".nav-link").click();
    document.querySelectorAll(".nav-link")[1].classList.add("active");
}

function addWorkout(){
    const type = document.getElementById("workoutType")?.value;
    const duration = document.getElementById("workoutDuration")?.value;
    const intensity = document.getElementById("workoutIntensity")?.value;
    const notes = document.getElementById("workoutNotes")?.value || "";

    // Validation
    if (!type) {
        showWorkoutStatus('⚠️ Please select a workout type', 'error');
        document.getElementById("workoutType").focus();
        return;
    }

    if (!duration || Number(duration) <= 0 || Number(duration) > 480) {
        showWorkoutStatus('⚠️ Duration must be between 1 and 480 minutes', 'error');
        document.getElementById("workoutDuration").focus();
        return;
    }

    if (!intensity) {
        showWorkoutStatus('⚠️ Please select an intensity level', 'error');
        document.getElementById("workoutIntensity").focus();
        return;
    }

    const workout = {
        id: Date.now(),
        type,
        duration: Number(duration),
        intensity,
        notes,
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString()
    };
    
    workouts.unshift(workout);
    activeTime += Number(duration);
    calories += Number(duration) * 5;
    
    localStorage.setItem("workouts", JSON.stringify(workouts));
    localStorage.setItem("activeTime", activeTime);
    localStorage.setItem("calories", calories);
    
    // Show success message
    showWorkoutStatus('✓ Workout saved successfully!', 'success');
    
    // Clear form
    clearWorkoutForm();
    document.getElementById("workoutType").value = "Running";
    document.getElementById("workoutIntensity").value = "Medium";
    
    updateDashboard();
}

function renderWorkouts(){
    const list = document.getElementById("workoutList");
    list.innerHTML = "";

    if(workouts.length === 0) {
        list.innerHTML = '<div style="text-align: center; color: #cbd5e1; padding: 30px;">No workouts yet. Start logging to see your progress! 💪</div>';
        return;
    }

    workouts.forEach((w) => {
        const item = document.createElement("div");
        item.className = "workout-item";
        
        const intensity_color = w.intensity === "High" ? "🔴" : w.intensity === "Medium" ? "🟡" : "🟢";
        
        item.innerHTML = `
            <div class="workout-info">
                <div class="workout-name">${w.type} <span style="font-size: 12px; opacity: 0.7;">${intensity_color}</span></div>
                <div class="workout-details">${w.duration} min • ${w.date} • ${w.time}</div>
            </div>
            <button class="delete-btn" onclick="deleteWorkout(${w.id})">🗑️</button>
        `;
        list.appendChild(item);
    });
}

function deleteWorkout(id){
    workouts = workouts.filter(w => w.id !== id);
    localStorage.setItem("workouts", JSON.stringify(workouts));
    updateDashboard();
}

// Charts
function initializeCharts() {
    // Destroy existing charts if they exist
    if(activityChart) activityChart.destroy();
    if(caloriesChart) caloriesChart.destroy();
    if(sparkSteps) sparkSteps.destroy();
    if(sparkCalories) sparkCalories.destroy();
    if(sparkActive) sparkActive.destroy();
    if(sparkWorkouts) sparkWorkouts.destroy();
    
    const activityCtx = document.getElementById("activityChart")?.getContext("2d");
    const caloriesCtx = document.getElementById("caloriesChart")?.getContext("2d");
    
    if(activityCtx) {
        activityChart = new Chart(activityCtx, {
            type: "line",
            data: {
                labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
                datasets: [{
                    label: "Steps",
                    data: [8000, 9000, 7500, 10000, 8500, 11000, steps],
                    borderColor: "#6366f1",
                    backgroundColor: "rgba(99, 102, 241, 0.1)",
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: { legend: { labels: { color: "#cbd5e1" } } },
                scales: {
                    y: { 
                        grid: { color: "#334155" },
                        ticks: { color: "#cbd5e1" }
                    },
                    x: { 
                        grid: { color: "#334155" },
                        ticks: { color: "#cbd5e1" }
                    }
                }
            }
        });
    }
    
    if(caloriesCtx) {
        caloriesChart = new Chart(caloriesCtx, {
            type: "doughnut",
            data: {
                labels: ["Burned", "Remaining"],
                datasets: [{
                    data: [calories, Math.max(2000 - calories, 0)],
                    backgroundColor: ["#ec4899", "#334155"],
                    borderColor: "#1e293b"
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: { legend: { labels: { color: "#cbd5e1" } } }
            }
        });
    }

    // Mini sparklines for stat cards
    const s1 = document.getElementById('spark-steps')?.getContext('2d');
    const s2 = document.getElementById('spark-calories')?.getContext('2d');
    const s3 = document.getElementById('spark-active')?.getContext('2d');
    const s4 = document.getElementById('spark-workouts')?.getContext('2d');

    const sparkOptions = {
        type: 'line',
        data: {
            labels: ['6d','5d','4d','3d','2d','1d','now'],
            datasets: [{ data: [0,0,0,0,0,0,0], borderColor: '#fff', borderWidth: 1.6, fill: false, pointRadius: 0 }]
        },
        options: { responsive: false, animation: false, plugins:{legend:{display:false}}, scales:{ x:{display:false}, y:{display:false} } }
    };

    try {
        if(s1) sparkSteps = new Chart(s1, JSON.parse(JSON.stringify(sparkOptions)));
        if(s2) sparkCalories = new Chart(s2, JSON.parse(JSON.stringify(sparkOptions)));
        if(s3) sparkActive = new Chart(s3, JSON.parse(JSON.stringify(sparkOptions)));
        if(s4) sparkWorkouts = new Chart(s4, JSON.parse(JSON.stringify(sparkOptions)));
    } catch(e){ console.warn('Sparkline init failed', e); }
}

function updateCharts() {
    if(activityChart?.data?.datasets[0]) {
        activityChart.data.datasets[0].data[6] = steps;
        activityChart.update();
    }
    
    if(caloriesChart?.data?.datasets[0]) {
        caloriesChart.data.datasets[0].data[0] = calories;
        caloriesChart.data.datasets[0].data[1] = Math.max(2000 - calories, 0);
        caloriesChart.update();
    }

    // update sparklines with rolling data
    try {
        const makeArray = (value) => {
            // create a small rolling array biased toward current value
            const base = Math.max(0, Math.round(value / 7));
            return [base*1.2, base*0.9, base*1.1, base*0.8, base*1.3, base*0.95, value];
        };
        if(sparkSteps) { sparkSteps.data.datasets[0].data = makeArray(steps); sparkSteps.update(); }
        if(sparkCalories) { sparkCalories.data.datasets[0].data = makeArray(calories); sparkCalories.update(); }
        if(sparkActive) { sparkActive.data.datasets[0].data = makeArray(activeTime); sparkActive.update(); }
        if(sparkWorkouts) { sparkWorkouts.data.datasets[0].data = makeArray(workouts.length); sparkWorkouts.update(); }
    } catch(e){ console.warn('Update sparklines failed', e); }
}

/* --- Advanced UI Animations & Interactions --- */
function enhanceAnimations() {
    // Respect reduced motion
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // SVG stroke animation loop (works for both login .logo and navbar .logo-small)
    const setupStrokeAnim = (selector, speed = 1.0) => {
        const svg = document.querySelector(selector);
        if(!svg) return;
        const line = svg.querySelector('.pulse, .pulse-line');
        const dot = svg.querySelector('.center-dot');
        const ring = svg.querySelector('.outer-ring');

        let start = null;

        function step(ts) {
            if (!start) start = ts;
            const t = (ts - start) / 1000 * speed;

            // Animate stroke dashoffset using a sine wave for organic motion
            if(line) {
                const dash = 240 + Math.sin(t * 2.1) * 60;
                const offset = Math.sin(t * 1.7) * 160;
                line.style.strokeDasharray = Math.abs(dash).toString();
                line.style.strokeDashoffset = Math.round(offset).toString();
            }

            // Pulse center dot
            if(dot) {
                const s = 1 + 0.25 * Math.sin(t * 2.8);
                dot.style.transform = `scale(${s})`;
                dot.style.opacity = (0.7 + 0.3 * (Math.sin(t * 2.8) + 1) / 2).toString();
            }

            // Slight ring wobble
            if(ring) {
                const rot = (t * 10) % 360;
                ring.style.transform = `rotate(${rot}deg)`;
            }

            requestAnimationFrame(step);
        }

        requestAnimationFrame(step);
    };

    // Apply to both login and nav logos
    setupStrokeAnim('#loginScreen svg.logo', 1.0);
    setupStrokeAnim('.navbar svg.logo-small', 1.2);

    // Parallax micro-interaction for navbar logo
    const nav = document.querySelector('.navbar');
    const navLogoGroup = document.querySelector('.navbar svg.logo-small .logo-group');
    if(nav && navLogoGroup) {
        nav.addEventListener('mousemove', (e) => {
            const rect = nav.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            const tx = x * 6; // small translation
            const ty = y * 4;
            navLogoGroup.style.transform = `translate(${tx}px, ${ty}px)`;
        });

        nav.addEventListener('mouseleave', () => {
            navLogoGroup.style.transform = '';
        });
    }

    // Button ripple effect for important buttons
    const rippleButtons = document.querySelectorAll('.action-btn, .login-btn, .submit-btn, .logout-btn');
    rippleButtons.forEach(btn => {
        // ensure container positioning
        btn.classList.add('ripple-container');
        btn.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const r = document.createElement('span');
            r.className = 'ripple';
            r.style.left = x + 'px';
            r.style.top = y + 'px';
            this.appendChild(r);
            setTimeout(() => r.remove(), 700);
        });
    });
}

/* Error reporting helpers */
function showErrorInPanel(err) {
    try {
        const panel = document.getElementById('errorPanel');
        const list = document.getElementById('errorList');
        if (!panel || !list) return;
        panel.style.display = 'block';
        const item = document.createElement('div');
        item.className = 'error-item';
        if (err && err.stack) item.innerText = err.stack;
        else item.innerText = typeof err === 'object' ? JSON.stringify(err) : String(err);
        list.prepend(item);
    } catch(e) {
        console.error('Failed to render error panel', e);
    }
}

function clearErrorPanel(){
    try { const list = document.getElementById('errorList'); if(list) list.innerHTML = ''; } catch(e){}
}

// Global handlers
window.addEventListener('error', function(e){
    try { showErrorInPanel(e.error || e.message || e); } catch(err){}
});

window.addEventListener('unhandledrejection', function(e){
    try { showErrorInPanel(e.reason || e); } catch(err){}
});

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Enhance animations
    enhanceAnimations();
    
    // Character counter for textarea
    const notesEl = document.getElementById("workoutNotes");
    if (notesEl) {
        notesEl.addEventListener('input', function() {
            const count = this.value.length;
            const charCount = document.getElementById("charCount");
            if (charCount) charCount.innerText = count + "/200 characters";
        });
    }

    // Keyboard shortcuts (? help, Escape to close, Enter to submit)
    document.addEventListener('keydown', function(event) {
        // Escape key closes modals
        if (event.key === 'Escape') {
            const helpModal = document.getElementById('helpModal');
            const resetModal = document.getElementById('resetModal');
            if (helpModal) helpModal.style.display = 'none';
            if (resetModal) resetModal.style.display = 'none';
        }
        // ? key opens help
        if (event.key === '?') {
            event.preventDefault();
            openHelpModal();
        }
        // Enter key submits forms (when input focused)
        if (event.key === 'Enter' && (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA')) {
            if (event.target.form) {
                event.target.form.dispatchEvent(new Event('submit'));
            }
        }
    });

    // Close modals when clicking outside
    const helpModal = document.getElementById('helpModal');
    if (helpModal) {
        helpModal.addEventListener('click', function(event) {
            if (event.target === this) {
                closeHelpModal();
            }
        });
    }

    const resetModal = document.getElementById('resetModal');
    if (resetModal) {
        window.addEventListener('click', function(event) {
            if (event.target === resetModal) {
                closeResetModal();
            }
        });
    }

    // Character counter for feedback textarea
    const feedbackText = document.getElementById('feedbackText');
    if (feedbackText) {
        feedbackText.addEventListener('input', function() {
            const count = this.value.length;
            const charCount = document.getElementById('feedbackCharCount');
            if (charCount) {
                charCount.innerText = count + '/500 characters';
                if (count > 500) {
                    charCount.style.color = '#ef4444';
                    this.value = this.value.substring(0, 500);
                } else if (count > 400) {
                    charCount.style.color = '#f59e0b';
                } else {
                    charCount.style.color = '#94a3b8';
                }
            }
        });
    }

    // Close feedback modal when clicking outside
    const feedbackModal = document.getElementById('feedbackModal');
    if (feedbackModal) {
        feedbackModal.addEventListener('click', function(event) {
            if (event.target === this) {
                closeFeedbackModal();
            }
        });
    }
});
