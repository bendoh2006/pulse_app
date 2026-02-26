// app.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Clone Bottom Nav to all necessary screens
    const bottomNavHtml = document.querySelector('#screen-home .bottom-nav').outerHTML;
    const screensWithNav = ['diagnosis', 'map', 'scan', 'chat'];
    screensWithNav.forEach(screen => {
        const placeholder = document.getElementById(`nav-clone-${screen}`);
        if(placeholder) {
            placeholder.outerHTML = bottomNavHtml;
        }
    });

    // 2. Initialize Splash Screen
    setTimeout(() => {
        navTo('screen-login');
    }, 2500);

    // 3. Add event listener for Symptom Input
    const sympInput = document.getElementById('symptom-input');
    if(sympInput) {
        sympInput.addEventListener('keypress', (e) => {
            if(e.key === 'Enter' && sympInput.value.trim() !== '') {
                addSymptom(sympInput.value.trim());
                sympInput.value = '';
            }
        });
    }
});

// History array for managing back navigation
let navHistory = ['screen-splash'];

/**
 * Navigate to a specific screen
 */
function navTo(screenId) {
    const currentScreen = document.querySelector('.app-screen.active');
    const targetScreen = document.getElementById(screenId);
    
    if(!targetScreen || (currentScreen && currentScreen.id === screenId)) return;

    // Manage history for back animations (simple implementation)
    navHistory.push(screenId);

    // Remove active from all
    document.querySelectorAll('.app-screen').forEach(el => {
        el.classList.remove('active');
        el.classList.remove('back');
    });

    // Add active to target
    targetScreen.classList.add('active');

    // Update bottom nav active states universally
    updateBottomNav(screenId);
}

/**
 * Updates the active tab in the bottom navigation
 */
function updateBottomNav(screenId) {
    const shortName = screenId.replace('screen-', '');
    
    document.querySelectorAll('.bottom-nav').forEach(nav => {
        const items = nav.querySelectorAll('.nav-item');
        items.forEach(item => {
            if(item.dataset.tab === shortName) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    });
}

/**
 * Mock function to add a symptom tag
 */
function addSymptom(name) {
    const list = document.getElementById('symptoms-list');
    if(!list) return;

    const tag = document.createElement('span');
    tag.className = 'symptom-tag';
    tag.innerHTML = `${name} <svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" onclick="this.parentElement.remove()"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
    
    // Add animation
    tag.style.opacity = '0';
    tag.style.transform = 'scale(0.8)';
    list.appendChild(tag);
    
    setTimeout(() => {
        tag.style.transition = 'all 0.3s ease';
        tag.style.opacity = '1';
        tag.style.transform = 'scale(1)';
    }, 10);
    
    // Hide results if we were showing them
    document.getElementById('diagnosis-result').style.display = 'none';
}

/**
 * Mock function for analyzing symptoms
 */
function analyzeSymptoms() {
    const btn = document.querySelector('#screen-diagnosis .btn-primary');
    const originalText = btn.innerText;
    
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="20" class="spin" style="stroke:white; fill:none; stroke-width:2; stroke-dasharray: 40; stroke-dashoffset: 0; animation: spin 1s linear infinite;"><circle cx="12" cy="12" r="10"></circle></svg> Analyzing...';
    btn.style.opacity = '0.8';
    btn.disabled = true;

    // Simulate network delay
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.opacity = '1';
        btn.disabled = false;
        
        const res = document.getElementById('diagnosis-result');
        res.style.display = 'block';
        res.style.animation = 'fadeIn 0.5s ease';
    }, 1500);
}

/**
 * Mock function for Camera Scan
 */
function simulateScan() {
    const btn = document.querySelector('#screen-scan .btn-primary');
    const originalHtml = btn.innerHTML;
    
    btn.innerHTML = 'Capturing...';
    
    setTimeout(() => {
        btn.innerHTML = 'Processing Image...';
        setTimeout(() => {
            btn.innerHTML = originalHtml;
            navTo('screen-home'); // Auto-return to home
        }, 1200);
    }, 800);
}

/**
 * Chat specific functions
 */
function sendChat() {
    const inp = document.getElementById('chat-inp');
    const val = inp.value.trim();
    if(!val) return;

    const cont = document.getElementById('chat-messages');

    // Add user message
    const msg = document.createElement('div');
    msg.className = 'message user';
    msg.innerText = val;
    cont.appendChild(msg);
    
    inp.value = '';
    cont.scrollTop = cont.scrollHeight;

    // Simulate AI typing delay
    setTimeout(() => {
        const aiMsg = document.createElement('div');
        aiMsg.className = 'message ai';
        
        // Simple mock responses
        if(val.toLowerCase().includes('fever') || val.toLowerCase().includes('headache')) {
            aiMsg.innerHTML = 'I notice you mentioned symptoms common to Malaria or Typhoid. Would you like to run a full diagnostic triage?';
        } else {
            aiMsg.innerHTML = 'I understand. I am logging this information to your profile. Do you need directions to the nearest clinic?';
        }
        
        cont.appendChild(aiMsg);
        cont.scrollTop = cont.scrollHeight;
    }, 1200);
}

// Global Keyframes for JS injected SVG
const style = document.createElement('style');
style.innerHTML = `
@keyframes spin { 100% { transform: rotate(360deg); } }
`;
document.head.appendChild(style);
