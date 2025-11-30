// Declare cy globally
var cy;

document.addEventListener('DOMContentLoaded', function () {
    // Check if graphData is loaded
    if (typeof graphData === 'undefined') {
        console.error('graphData is missing! Make sure data.js is loaded.');
        return;
    }

    // Determine layout
    // Check if cytoscape-dagre is registered
    let layoutName = 'dagre';
    try {
        if (!cytoscape('core', 'dagre')) {
            console.warn('Cytoscape Dagre extension not found. Falling back to breadthfirst.');
            layoutName = 'breadthfirst';
        }
    } catch (e) {
        console.warn('Error checking for dagre:', e);
        layoutName = 'breadthfirst';
    }

    const layoutOptions = layoutName === 'dagre' ? {
        name: 'dagre',
        rankDir: 'LR',
        spacingFactor: 1.2,
        nodeSep: 80,
        rankSep: 150
    } : {
        name: 'breadthfirst',
        directed: true,
        padding: 10,
        spacingFactor: 1.5,
        animate: true
    };

    // Initialize Cytoscape
    cy = cytoscape({
        container: document.getElementById('cy'),

        elements: graphData,

        style: [
            {
                selector: 'node',
                style: {
                    'background-color': '#161620',
                    'label': 'data(label)',
                    'color': '#fff',
                    'font-family': 'Outfit',
                    'font-size': '14px',
                    'text-valign': 'center',
                    'text-halign': 'center',
                    'width': '160px',
                    'height': '60px',
                    'shape': 'round-rectangle',
                    'border-width': 2,
                    'border-color': '#00f2ff',
                    'text-wrap': 'wrap',
                    'text-max-width': '140px',
                    'transition-property': 'background-color, border-color, border-width, width, height, font-size',
                    'transition-duration': '0.3s'
                }
            },
            {
                selector: 'node[difficulty="medium"]',
                style: {
                    'border-color': '#ffb400'
                }
            },
            {
                selector: 'node[difficulty="hard"]',
                style: {
                    'border-color': '#ff3c3c'
                }
            },
            {
                selector: 'edge',
                style: {
                    'width': 2,
                    'line-color': '#444',
                    'target-arrow-color': '#444',
                    'target-arrow-shape': 'triangle',
                    'curve-style': 'bezier',
                    'arrow-scale': 1.5
                }
            },
            {
                selector: 'node:selected',
                style: {
                    'background-color': '#2a2a35',
                    'border-width': 4,
                    'border-color': '#fff',
                    'width': '180px',
                    'height': '70px',
                    'font-size': '16px'
                }
            },
            {
                selector: '.hovered',
                style: {
                    'background-color': '#2a2a35',
                    'border-width': 3
                }
            }
        ],

        layout: layoutOptions,

        // Interaction options
        minZoom: 0.5,
        maxZoom: 2,
        zoomingEnabled: true,
        userZoomingEnabled: true,
        panningEnabled: true,
        userPanningEnabled: true,
        boxSelectionEnabled: false
    });

    // Ensure graph is visible
    cy.ready(function () {
        cy.fit(null, 50); // Fit to container with 50px padding
        cy.center();
    });

    // Handle Node Click
    cy.on('tap', 'node', function (evt) {
        const node = evt.target;
        const id = node.id();
        openModal(id);
    });

    // Handle Hover (Optional visual feedback)
    cy.on('mouseover', 'node', function (evt) {
        document.body.style.cursor = 'pointer';
        evt.target.addClass('hovered');
    });

    cy.on('mouseout', 'node', function (evt) {
        document.body.style.cursor = 'default';
        evt.target.removeClass('hovered');
    });

    // Modal Logic
    const modal = document.getElementById('info-modal');
    const closeBtn = document.querySelector('.close-btn');
    const modalTitle = document.getElementById('modal-title');
    const modalDiff = document.getElementById('modal-difficulty');
    const modalDesc = document.getElementById('modal-desc');
    const modalLinks = document.getElementById('modal-links');
    const modalCode = document.getElementById('modal-code');
    const tabBtns = document.querySelectorAll('.tab-btn');

    let currentCode = {};

    function openModal(id) {
        if (typeof contentData === 'undefined') return;
        const data = contentData[id];
        if (!data) return;

        modalTitle.textContent = data.title;
        modalDesc.innerHTML = data.details;

        // Set Difficulty
        const difficultyMap = {
            'easy': '簡單',
            'medium': '中等',
            'hard': '困難'
        };
        modalDiff.textContent = difficultyMap[data.difficulty] || data.difficulty;
        modalDiff.className = 'difficulty-badge difficulty-' + data.difficulty;

        // Set Code
        currentCode = data.code;
        // Reset to C++ by default
        updateCodeView('cpp');

        // Update active tab UI
        tabBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.lang === 'cpp') btn.classList.add('active');
        });

        // Set Links
        modalLinks.innerHTML = '';
        data.links.forEach(link => {
            const a = document.createElement('a');
            a.href = link.url;
            a.target = '_blank';
            a.className = 'leetcode-link';
            a.innerHTML = `${link.text} <span>↗</span>`;
            modalLinks.appendChild(a);
        });

        modal.classList.add('active');
    }

    function updateCodeView(lang) {
        if (!currentCode || !currentCode[lang]) {
            modalCode.textContent = '// 此語言尚無程式碼';
        } else {
            modalCode.textContent = currentCode[lang];
        }

        // Update Prism class
        modalCode.className = `language-${lang}`;

        // Trigger highlight
        if (window.Prism) {
            Prism.highlightElement(modalCode);
        }
    }

    // Tab Click Handlers
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            tabBtns.forEach(b => b.classList.remove('active'));
            // Add to clicked
            btn.classList.add('active');

            // Update code
            updateCodeView(btn.dataset.lang);
        });
    });

    function closeModal() {
        modal.classList.remove('active');
    }

    closeBtn.addEventListener('click', closeModal);

    // Close on outside click
    window.addEventListener('click', function (e) {
        if (e.target === modal) {
            closeModal();
        }
    });
});