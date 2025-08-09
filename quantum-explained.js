// Quantum Explained Page Interactions
document.addEventListener('DOMContentLoaded', function() {
    // Initialize hotspot interactions
    initHotspotInteractions();
    
    // Initialize principle card animations
    initPrincipleAnimations();
    
    // Initialize comparison table interactions
    initComparisonInteractions();
    
    // Initialize scroll animations
    initScrollAnimations();
});

// Hotspot Interactions
function initHotspotInteractions() {
    const hotspots = document.querySelectorAll('.hotspot');
    const detailPanels = document.querySelectorAll('.detail-panel');
    
    hotspots.forEach(hotspot => {
        hotspot.addEventListener('click', () => {
            const component = hotspot.getAttribute('data-component');
            
            // Hide all detail panels
            detailPanels.forEach(panel => {
                panel.classList.remove('active');
            });
            
            // Show corresponding detail panel
            const targetPanel = document.getElementById(`${component}-panel`);
            if (targetPanel) {
                targetPanel.classList.add('active');
                
                // Add entrance animation
                targetPanel.style.animation = 'none';
                targetPanel.offsetHeight; // Trigger reflow
                targetPanel.style.animation = 'fadeInUp 0.6s ease';
            }
            
            // Add click effect to hotspot
            addHotspotClickEffect(hotspot);
        });
        
        // Add hover effects
        hotspot.addEventListener('mouseenter', () => {
            hotspot.style.transform = 'scale(1.1)';
        });
        
        hotspot.addEventListener('mouseleave', () => {
            hotspot.style.transform = 'scale(1)';
        });
    });
    
    // Show first panel by default
    if (detailPanels.length > 0) {
        detailPanels[0].classList.add('active');
    }
}

// Add Hotspot Click Effect
function addHotspotClickEffect(hotspot) {
    const ripple = document.createElement('div');
    ripple.className = 'hotspot-ripple';
    ripple.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        width: 40px;
        height: 40px;
        background: rgba(0, 212, 255, 0.3);
        border-radius: 50%;
        transform: translate(-50%, -50%) scale(0);
        animation: hotspotRipple 0.6s ease-out;
        pointer-events: none;
    `;
    
    hotspot.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes hotspotRipple {
        0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -50%) scale(3);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Principle Card Animations
function initPrincipleAnimations() {
    const principleCards = document.querySelectorAll('.principle-card');
    
    principleCards.forEach(card => {
        card.addEventListener('click', () => {
            // Add click animation
            card.style.animation = 'none';
            card.offsetHeight; // Trigger reflow
            card.style.animation = 'principleClick 0.3s ease';
            
            // Show detailed explanation
            showPrincipleDetails(card);
        });
        
        // Add hover effects
        card.addEventListener('mouseenter', () => {
            const icon = card.querySelector('.principle-icon i');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(10deg)';
                icon.style.transition = 'transform 0.3s ease';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            const icon = card.querySelector('.principle-icon i');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
}

// Show Principle Details
function showPrincipleDetails(card) {
    const principle = card.getAttribute('data-principle');
    const title = card.querySelector('h3').textContent;
    const description = card.querySelector('p').textContent;
    
    // Create modal for detailed explanation
    const modal = createPrincipleModal(principle, title, description);
    document.body.appendChild(modal);
    
    // Animate modal in
    setTimeout(() => {
        modal.classList.add('modal-visible');
    }, 10);
    
    // Close modal on click outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closePrincipleModal(modal);
        }
    });
}

// Create Principle Modal
function createPrincipleModal(principle, title, description) {
    const modal = document.createElement('div');
    modal.className = 'principle-modal';
    
    const principleContent = getPrincipleContent(principle);
    
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>${title}</h2>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <div class="principle-explanation">
                    <p>${description}</p>
                    ${principleContent}
                </div>
                <div class="principle-visualization">
                    <div class="visual-container ${principle}-visual">
                        ${getPrincipleVisualization(principle)}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add modal styles
    addPrincipleModalStyles();
    
    // Close button functionality
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', () => closePrincipleModal(modal));
    
    return modal;
}

// Get Principle Content
function getPrincipleContent(principle) {
    const content = {
        superposition: `
            <h3>Mathematical Representation</h3>
            <p>A qubit in superposition can be represented as:</p>
            <div class="math-formula">|ψ⟩ = α|0⟩ + β|1⟩</div>
            <p>Where |α|² + |β|² = 1</p>
            <ul>
                <li>α and β are complex numbers</li>
                <li>|α|² is the probability of measuring |0⟩</li>
                <li>|β|² is the probability of measuring |1⟩</li>
            </ul>
        `,
        entanglement: `
            <h3>Bell States</h3>
            <p>The most famous entangled states are the Bell states:</p>
            <div class="math-formula">|Φ⁺⟩ = (|00⟩ + |11⟩)/√2</div>
            <div class="math-formula">|Φ⁻⟩ = (|00⟩ - |11⟩)/√2</div>
            <div class="math-formula">|Ψ⁺⟩ = (|01⟩ + |10⟩)/√2</div>
            <div class="math-formula">|Ψ⁻⟩ = (|01⟩ - |10⟩)/√2</div>
        `,
        interference: `
            <h3>Quantum Interference</h3>
            <p>Quantum interference occurs when probability amplitudes add or subtract:</p>
            <div class="math-formula">P = |ψ₁ + ψ₂|²</div>
            <p>This can lead to:</p>
            <ul>
                <li>Constructive interference (amplification)</li>
                <li>Destructive interference (cancellation)</li>
            </ul>
        `,
        measurement: `
            <h3>Measurement Postulate</h3>
            <p>When measuring a quantum system:</p>
            <ol>
                <li>The superposition collapses to an eigenstate</li>
                <li>The result is probabilistic</li>
                <li>Repeated measurements give the same result</li>
            </ol>
            <div class="math-formula">P(|i⟩) = |⟨i|ψ⟩|²</div>
        `
    };
    
    return content[principle] || '';
}

// Get Principle Visualization
function getPrincipleVisualization(principle) {
    const visualizations = {
        superposition: `
            <div class="superposition-visual">
                <div class="qubit-sphere">
                    <div class="state-vector"></div>
                </div>
                <div class="probability-bars">
                    <div class="prob-bar prob-0"></div>
                    <div class="prob-bar prob-1"></div>
                </div>
            </div>
        `,
        entanglement: `
            <div class="entanglement-visual">
                <div class="qubit-pair-entangled">
                    <div class="qubit q1-entangled"></div>
                    <div class="qubit q2-entangled"></div>
                    <div class="entanglement-connection"></div>
                </div>
            </div>
        `,
        interference: `
            <div class="interference-visual">
                <div class="wave-pattern">
                    <div class="wave wave-constructive"></div>
                    <div class="wave wave-destructive"></div>
                </div>
            </div>
        `,
        measurement: `
            <div class="measurement-visual">
                <div class="measurement-process">
                    <div class="pre-measurement"></div>
                    <div class="measurement-arrow">→</div>
                    <div class="post-measurement"></div>
                </div>
            </div>
        `
    };
    
    return visualizations[principle] || '';
}

// Add Principle Modal Styles
function addPrincipleModalStyles() {
    if (document.getElementById('principle-modal-styles')) return;
    
    const styles = document.createElement('style');
    styles.id = 'principle-modal-styles';
    styles.textContent = `
        .principle-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            backdrop-filter: blur(10px);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        .principle-modal.modal-visible {
            opacity: 1;
        }
        
        .principle-modal .modal-content {
            background: var(--card-bg);
            border-radius: 20px;
            padding: 2rem;
            max-width: 800px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            border: 1px solid var(--border-color);
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
            transform: scale(0.8);
            transition: transform 0.3s ease;
        }
        
        .principle-modal.modal-visible .modal-content {
            transform: scale(1);
        }
        
        .math-formula {
            background: var(--darker-bg);
            padding: 1rem;
            border-radius: 10px;
            font-family: 'Courier New', monospace;
            font-size: 1.1rem;
            color: var(--primary-color);
            text-align: center;
            margin: 1rem 0;
            border: 1px solid var(--border-color);
        }
        
        .principle-visualization {
            margin-top: 2rem;
            padding: 2rem;
            background: var(--darker-bg);
            border-radius: 15px;
            border: 1px solid var(--border-color);
        }
        
        .visual-container {
            height: 200px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        /* Superposition Visual */
        .superposition-visual {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 2rem;
        }
        
        .qubit-sphere {
            width: 100px;
            height: 100px;
            border: 2px solid var(--primary-color);
            border-radius: 50%;
            position: relative;
            animation: sphereRotate 10s linear infinite;
        }
        
        .state-vector {
            position: absolute;
            top: 50%;
            left: 50%;
            width: 80px;
            height: 2px;
            background: var(--accent-color);
            transform-origin: left center;
            animation: vectorRotate 5s ease-in-out infinite;
        }
        
        .probability-bars {
            display: flex;
            gap: 1rem;
        }
        
        .prob-bar {
            width: 30px;
            height: 100px;
            background: var(--border-color);
            border-radius: 5px;
            position: relative;
            overflow: hidden;
        }
        
        .prob-0::before {
            content: '';
            position: absolute;
            bottom: 0;
            width: 100%;
            height: 60%;
            background: var(--primary-color);
            animation: probFill 3s ease-in-out infinite;
        }
        
        .prob-1::before {
            content: '';
            position: absolute;
            bottom: 0;
            width: 100%;
            height: 40%;
            background: var(--secondary-color);
            animation: probFill 3s ease-in-out infinite reverse;
        }
        
        @keyframes sphereRotate {
            0% { transform: rotateY(0deg); }
            100% { transform: rotateY(360deg); }
        }
        
        @keyframes vectorRotate {
            0%, 100% { transform: translate(-50%, -50%) rotate(0deg); }
            50% { transform: translate(-50%, -50%) rotate(180deg); }
        }
        
        @keyframes probFill {
            0%, 100% { height: 50%; }
            50% { height: 80%; }
        }
        
        /* Entanglement Visual */
        .qubit-pair-entangled {
            position: relative;
            display: flex;
            align-items: center;
            gap: 2rem;
        }
        
        .q1-entangled, .q2-entangled {
            width: 60px;
            height: 60px;
            background: var(--gradient-primary);
            border-radius: 50%;
            animation: entangledPulse 2s ease-in-out infinite;
        }
        
        .entanglement-connection {
            position: absolute;
            top: 50%;
            left: 50%;
            width: 120px;
            height: 2px;
            background: var(--primary-color);
            transform: translate(-50%, -50%);
            animation: connectionPulse 2s ease-in-out infinite;
        }
        
        @keyframes entangledPulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.2); }
        }
        
        @keyframes connectionPulse {
            0%, 100% { opacity: 0.5; }
            50% { opacity: 1; }
        }
        
        /* Interference Visual */
        .wave-pattern {
            position: relative;
            width: 300px;
            height: 100px;
        }
        
        .wave-constructive, .wave-destructive {
            position: absolute;
            width: 100%;
            height: 2px;
            background: var(--primary-color);
            border-radius: 1px;
            animation: wavePattern 4s ease-in-out infinite;
        }
        
        .wave-constructive {
            top: 30px;
            animation-delay: 0s;
        }
        
        .wave-destructive {
            top: 70px;
            animation-delay: 2s;
        }
        
        @keyframes wavePattern {
            0%, 100% { transform: scaleX(1); opacity: 0.8; }
            50% { transform: scaleX(2); opacity: 1; }
        }
        
        /* Measurement Visual */
        .measurement-process {
            display: flex;
            align-items: center;
            gap: 2rem;
        }
        
        .pre-measurement {
            width: 80px;
            height: 80px;
            background: var(--gradient-primary);
            border-radius: 50%;
            animation: preMeasure 4s ease-in-out infinite;
        }
        
        .measurement-arrow {
            font-size: 2rem;
            color: var(--primary-color);
            animation: arrowPulse 2s ease-in-out infinite;
        }
        
        .post-measurement {
            width: 80px;
            height: 80px;
            background: var(--secondary-color);
            border-radius: 50%;
            animation: postMeasure 4s ease-in-out infinite;
        }
        
        @keyframes preMeasure {
            0%, 70% { transform: scale(1); opacity: 1; }
            80%, 100% { transform: scale(0.8); opacity: 0.5; }
        }
        
        @keyframes arrowPulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.2); }
        }
        
        @keyframes postMeasure {
            0%, 70% { transform: scale(0.8); opacity: 0.5; }
            80%, 100% { transform: scale(1); opacity: 1; }
        }
    `;
    
    document.head.appendChild(styles);
}

// Close Principle Modal
function closePrincipleModal(modal) {
    modal.classList.remove('modal-visible');
    setTimeout(() => {
        if (modal.parentNode) {
            modal.parentNode.removeChild(modal);
        }
    }, 300);
}

// Comparison Table Interactions
function initComparisonInteractions() {
    const comparisonRows = document.querySelectorAll('.comparison-row');
    
    comparisonRows.forEach(row => {
        row.addEventListener('click', () => {
            // Add click effect
            row.style.animation = 'none';
            row.offsetHeight; // Trigger reflow
            row.style.animation = 'rowHighlight 0.3s ease';
            
            // Show detailed comparison
            showComparisonDetails(row);
        });
    });
}

// Show Comparison Details
function showComparisonDetails(row) {
    const cells = row.querySelectorAll('.comparison-cell');
    const feature = cells[0].textContent;
    const classical = cells[1].textContent;
    const quantum = cells[2].textContent;
    
    // Create comparison modal
    const modal = createComparisonModal(feature, classical, quantum);
    document.body.appendChild(modal);
    
    setTimeout(() => {
        modal.classList.add('modal-visible');
    }, 10);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeComparisonModal(modal);
        }
    });
}

// Create Comparison Modal
function createComparisonModal(feature, classical, quantum) {
    const modal = document.createElement('div');
    modal.className = 'comparison-modal';
    
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>${feature}</h2>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <div class="comparison-details">
                    <div class="classical-side">
                        <h3>Classical Computing</h3>
                        <div class="feature-detail">
                            <p>${classical}</p>
                        </div>
                    </div>
                    <div class="vs-divider">
                        <span>VS</span>
                    </div>
                    <div class="quantum-side">
                        <h3>Quantum Computing</h3>
                        <div class="feature-detail">
                            <p>${quantum}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add comparison modal styles
    addComparisonModalStyles();
    
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', () => closeComparisonModal(modal));
    
    return modal;
}

// Add Comparison Modal Styles
function addComparisonModalStyles() {
    if (document.getElementById('comparison-modal-styles')) return;
    
    const styles = document.createElement('style');
    styles.id = 'comparison-modal-styles';
    styles.textContent = `
        .comparison-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            backdrop-filter: blur(10px);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        .comparison-modal.modal-visible {
            opacity: 1;
        }
        
        .comparison-modal .modal-content {
            background: var(--card-bg);
            border-radius: 20px;
            padding: 2rem;
            max-width: 600px;
            width: 90%;
            border: 1px solid var(--border-color);
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
            transform: scale(0.8);
            transition: transform 0.3s ease;
        }
        
        .comparison-modal.modal-visible .modal-content {
            transform: scale(1);
        }
        
        .comparison-details {
            display: grid;
            grid-template-columns: 1fr auto 1fr;
            gap: 2rem;
            align-items: center;
        }
        
        .classical-side, .quantum-side {
            text-align: center;
            padding: 2rem;
            border-radius: 15px;
            border: 1px solid var(--border-color);
        }
        
        .classical-side {
            background: rgba(124, 58, 237, 0.1);
            border-color: var(--secondary-color);
        }
        
        .quantum-side {
            background: rgba(0, 212, 255, 0.1);
            border-color: var(--primary-color);
        }
        
        .vs-divider {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 60px;
            height: 60px;
            background: var(--accent-color);
            border-radius: 50%;
            color: var(--dark-bg);
            font-weight: bold;
            font-size: 1.2rem;
        }
        
        .feature-detail {
            margin-top: 1rem;
            padding: 1rem;
            background: var(--darker-bg);
            border-radius: 10px;
        }
        
        .feature-detail p {
            color: var(--text-secondary);
            line-height: 1.6;
        }
    `;
    
    document.head.appendChild(styles);
}

// Close Comparison Modal
function closeComparisonModal(modal) {
    modal.classList.remove('modal-visible');
    setTimeout(() => {
        if (modal.parentNode) {
            modal.parentNode.removeChild(modal);
        }
    }, 300);
}

// Scroll Animations
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe elements for animation
    const elementsToAnimate = document.querySelectorAll('.principle-card, .comparison-row');
    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });
}

// Add animation styles
const animationStyles = document.createElement('style');
animationStyles.textContent = `
    @keyframes principleClick {
        0% { transform: translateY(-10px) scale(1); }
        50% { transform: translateY(-15px) scale(1.05); }
        100% { transform: translateY(-10px) scale(1); }
    }
    
    @keyframes rowHighlight {
        0% { background: rgba(0, 212, 255, 0.1); }
        100% { background: transparent; }
    }
    
    .animate-in {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    .principle-card, .comparison-row {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }
    
    .principle-card.animate-in, .comparison-row.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
`;

document.head.appendChild(animationStyles);

// Quantum Computer Overlay Interaction
document.addEventListener('DOMContentLoaded', function() {
    const overlayPoints = document.querySelectorAll('.overlay-point');
    const componentCards = document.querySelectorAll('.component-card');
    
    // Add click event to overlay points
    overlayPoints.forEach(point => {
        point.addEventListener('click', function() {
            const componentType = this.getAttribute('data-component');
            const targetCard = document.querySelector(`[data-component="${componentType}"]`);
            
            if (targetCard) {
                // Scroll to the component card
                targetCard.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'center' 
                });
                
                // Add highlight effect
                targetCard.style.animation = 'highlight 2s ease-in-out';
                setTimeout(() => {
                    targetCard.style.animation = '';
                }, 2000);
            }
        });
    });
    
    // Add hover effects to component cards
    componentCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 25px 50px rgba(0, 212, 255, 0.3)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.1)';
        });
    });
    
    // Add pulse animation to overlay points
    overlayPoints.forEach(point => {
        setInterval(() => {
            point.style.transform = 'scale(1.1)';
            setTimeout(() => {
                point.style.transform = 'scale(1)';
            }, 500);
        }, 3000);
    });
});

// Add CSS animation for highlight effect
const style = document.createElement('style');
style.textContent = `
    @keyframes highlight {
        0% { 
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
            transform: scale(1);
        }
        50% { 
            box-shadow: 0 30px 60px rgba(0, 212, 255, 0.5);
            transform: scale(1.05);
        }
        100% { 
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
            transform: scale(1);
        }
    }
`;
document.head.appendChild(style);

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));
}

// Performance optimization
let ticking = false;

function updateAnimations() {
    ticking = false;
}

function requestAnimationTick() {
    if (!ticking) {
        requestAnimationFrame(updateAnimations);
        ticking = true;
    }
}

window.addEventListener('scroll', requestAnimationTick);
