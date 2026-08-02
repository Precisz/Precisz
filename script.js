document.addEventListener("DOMContentLoaded", () => {
    
// 1. Animated Counter Engine (Fixed for immediate load)
const statNums = document.querySelectorAll(".stat-num");
let counted = false;

function runCounters() {
    statNums.forEach(stat => {
        const target = parseFloat(stat.getAttribute("data-target"));
        let current = 0;
        const increment = target / 40;

        const updateCount = () => {
            current += increment;
            if (current < target) {
                stat.innerText = target % 1 === 0 ? Math.ceil(current) : current.toFixed(1);
                setTimeout(updateCount, 30);
            } else {
                stat.innerText = target;
            }
        };
        updateCount();
    });
}

function checkCounters() {
    const heroStats = document.querySelector(".hero-stats-grid");
    if (heroStats && !counted) {
        const pos = heroStats.getBoundingClientRect().top;
        if (pos < window.innerHeight) {
            runCounters();
            counted = true;
        }
    }
}

// Trigger immediately when page loads
checkCounters();

// Also trigger on scroll
window.addEventListener("scroll", checkCounters);


    // Smart Auto-Hide Header on Scroll Engine
let lastScrollY = window.scrollY;
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;

    // 1. Hide when scrolling DOWN (after passing 80px), Show when scrolling UP
    if (currentScrollY > lastScrollY && currentScrollY > 80) {
        navbar.classList.add("nav-hidden");
    } else {
        navbar.classList.remove("nav-hidden");
    }

    // 2. Add glass shadow effect when off the top
    if (currentScrollY > 20) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

    lastScrollY = currentScrollY;
});


    // 2. Connecting Particle Canvas Engine
    initConnectedParticles();

    // 3. Floating AI Assistant (Precisz AI) Engine
    initAIChatbot();

    // 4. Discovery Form Handler
    const discoveryForm = document.getElementById("discoveryForm");
    if (discoveryForm) {
        discoveryForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("cName").value.trim();
            const email = document.getElementById("cEmail").value.trim();
            const service = document.getElementById("cService").value;
            const notes = document.getElementById("cNotes").value.trim();

            const waText = `🚀 *NEW DISCOVERY CALL REQUEST*\n\n👤 *Name:* ${name}\n📧 *Email:* ${email}\n🎯 *Focus:* ${service}\n📝 *Notes:* ${notes}\n\nAttn: Founder & Chief Architect Yuvaraj.V\nLocation: Chennai, India`;
            window.open(`https://wa.me/919344857450?text=${encodeURIComponent(waText)}`, "_blank");
        });
    }
});

/* Connecting Particle Web Canvas */
function initConnectedParticles() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const particles = Array.from({ length: 40 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2 + 0.8,
        color: '#FF7A00',
        vx: Math.random() * 0.4 - 0.2,
        vy: Math.random() * 0.4 - 0.2
    }));

    function draw() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
            const p1 = particles[i];

            p1.x += p1.vx;
            p1.y += p1.vy;

            if (p1.x < 0 || p1.x > width) p1.vx *= -1;
            if (p1.y < 0 || p1.y > height) p1.vy *= -1;

            ctx.fillStyle = p1.color;
            ctx.beginPath();
            ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
            ctx.fill();

            for (let j = i + 1; j < particles.length; j++) {
                const p2 = particles[j];
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 110) {
                    ctx.save();
                    ctx.globalAlpha = 1 - (dist / 110);
                    ctx.strokeStyle = 'rgba(255, 122, 0, 0.12)';
                    ctx.lineWidth = 0.8;
                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();
                    ctx.restore();
                }
            }
        }

        requestAnimationFrame(draw);
    }

    draw();
}

/* Floating AI Assistant (Precisz AI) Logic */
function initAIChatbot() {
    const trigger = document.getElementById("chatTrigger");
    const chatWindow = document.getElementById("chatWindow");
    const closeBtn = document.getElementById("chatClose");
    const form = document.getElementById("chatForm");
    const input = document.getElementById("chatInput");
    const body = document.getElementById("chatBody");

    if (!trigger || !chatWindow) return;

    trigger.addEventListener("click", () => chatWindow.classList.toggle("active"));
    closeBtn.addEventListener("click", () => chatWindow.classList.remove("active"));

    const botKnowledge = {
        "yuvaraj": "Yuvaraj Vijayakumar is the Founder & Chief Transformation Architect at Precisz Analytics & Technology, leading AI enterprise modernization from Chennai, India.",
        "path": "Our P.A.T.H Methodology stands for Phase 1: Problem Discovery, Phase 2: Analyze & Blueprint, Phase 3: Transform & Build, and Phase 4: Handoff & Growth.",
        "ai": "We build custom AI workflow automations, autonomous LLM pipelines, predictive analytics dashboards, and enterprise AI assistants.",
        "contact": "You can reach us directly via WhatsApp at +91 93448 57450 or email us at preciszantech@gmail.com. Our HQ is located in Chennai, Tamil Nadu, India.",
        "services": "Precisz provides Custom Software, AI Automations, Real-Time Analytics Dashboards, Inventory Systems, ERP/CRM implementations, and Cloud Modernization.",
        "default": "I'd love to assist with that! Would you like to schedule a 15-minute discovery call with Lead Architect Yuvaraj.V?"
    };

    function appendMessage(text, isUser = false) {
        const msg = document.createElement("div");
        msg.className = `chat-msg ${isUser ? 'user-msg' : 'bot-msg'}`;
        msg.innerHTML = text;
        body.appendChild(msg);
        body.scrollTop = body.scrollHeight;
    }

    window.quickAsk = function(query) {
        input.value = query;
        handleChatSubmit();
    };

    function handleChatSubmit() {
        const query = input.value.trim().toLowerCase();
        if (!query) return;

        appendMessage(input.value, true);
        input.value = "";

        setTimeout(() => {
            let response = botKnowledge.default;
            if (query.includes("yuvaraj") || query.includes("founder") || query.includes("lead")) response = botKnowledge.yuvaraj;
            else if (query.includes("path") || query.includes("framework")) response = botKnowledge.path;
            else if (query.includes("ai") || query.includes("automation")) response = botKnowledge.ai;
            else if (query.includes("contact") || query.includes("email") || query.includes("phone") || query.includes("whatsapp") || query.includes("address") || query.includes("chennai")) response = botKnowledge.contact;
            else if (query.includes("service") || query.includes("offer")) response = botKnowledge.services;

            appendMessage(response, false);
        }, 500);
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        handleChatSubmit();
    });
}
