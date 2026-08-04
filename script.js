// Database Base Seed Tools
const baseAiTools = [
    // Chatbots
    { name: "ChatGPT", category: "chatbots", desc: "Conversational AI assistant for research, writing, and coding.", url: "https://chatgpt.com", tags: ["#chatbots", "#openai"], votes: 120, icon: "fa-robot", bg: "bg-green", date: "2026-06-01" },
    { name: "Claude AI", category: "chatbots", desc: "Anthropic's helpful, precise, and creative AI assistant.", url: "https://claude.ai", tags: ["#chatbots", "#anthropic"], votes: 98, icon: "fa-brain", bg: "bg-orange", date: "2026-06-15" },
    { name: "Google Gemini", category: "chatbots", desc: "Multimodal AI assistant connected with Google Ecosystem.", url: "https://gemini.google.com", tags: ["#chatbots", "#google"], votes: 110, icon: "fa-wand-magic-sparkles", bg: "bg-blue", date: "2026-07-01" },
    { name: "Perplexity AI", category: "chatbots", desc: "AI search engine providing accurate answers with sources.", url: "https://perplexity.ai", tags: ["#chatbots", "#search"], votes: 85, icon: "fa-magnifying-glass-sparkles", bg: "bg-dark", date: "2026-07-10" },

    // Writing
    { name: "Copy.ai", category: "writing", desc: "AI copywriter for generating marketing emails and blogs.", url: "https://copy.ai", tags: ["#writing", "#marketing"], votes: 75, icon: "fa-pen-nib", bg: "bg-indigo", date: "2026-06-10" },
    { name: "Jasper AI", category: "writing", desc: "Enterprise AI content platform for marketing teams.", url: "https://jasper.ai", tags: ["#writing", "#content"], votes: 64, icon: "fa-file-lines", bg: "bg-purple", date: "2026-06-20" },

    // Image & Art
    { name: "Midjourney", category: "image", desc: "Generates realistic digital art from text prompts.", url: "https://midjourney.com", tags: ["#image", "#art"], votes: 210, icon: "fa-image", bg: "bg-purple", date: "2026-05-12" },
    { name: "Leonardo AI", category: "image", desc: "Create production-ready AI artwork and game assets.", url: "https://leonardo.ai", tags: ["#image", "#assets"], votes: 140, icon: "fa-palette", bg: "bg-pink", date: "2026-07-20" },

    // Code Assistants
    { name: "GitHub Copilot", category: "code", desc: "AI pair programmer suggesting code lines in real-time.", url: "https://github.com/features/copilot", tags: ["#code", "#developer"], votes: 190, icon: "fa-code", bg: "bg-dark", date: "2026-04-10" },
    { name: "Cursor AI", category: "code", desc: "AI-first code editor designed for rapid development.", url: "https://cursor.com", tags: ["#code", "#editor"], votes: 160, icon: "fa-terminal", bg: "bg-indigo", date: "2026-07-25" },

    // Video
    { name: "Runway Gen-2", category: "video", desc: "Generate synthetic video clips from text and images.", url: "https://runwayml.com", tags: ["#video", "#ai-video"], votes: 130, icon: "fa-video", bg: "bg-coral", date: "2026-07-28" },
    { name: "CapCut AI", category: "video", desc: "Automated AI captioning, background removal, and editing.", url: "https://capcut.com", tags: ["#video", "#editing"], votes: 95, icon: "fa-film", bg: "bg-dark", date: "2026-08-01" },

    // Audio & Voice
    { name: "ElevenLabs", category: "audio", desc: "Hyper-realistic AI voice cloning and text-to-speech.", url: "https://elevenlabs.io", tags: ["#audio", "#voice"], votes: 180, icon: "fa-microphone", bg: "bg-dark", date: "2026-06-18" },
    { name: "Suno AI", category: "audio", desc: "Generate full songs with lyrics and vocals from text.", url: "https://suno.com", tags: ["#audio", "#music"], votes: 155, icon: "fa-music", bg: "bg-green", date: "2026-08-02" }
];

// Helper Function: Generate 100+ Tools dynamically for all categories
function generate100PlusTools() {
    const categories = ["chatbots", "writing", "image", "code", "video", "business", "automation", "audio"];
    const icons = {
        chatbots: "fa-comments", writing: "fa-pen-nib", image: "fa-image",
        code: "fa-code", video: "fa-video", business: "fa-briefcase",
        automation: "fa-diagram-project", audio: "fa-music"
    };
    const colors = ["bg-green", "bg-orange", "bg-coral", "bg-dark", "bg-blue", "bg-purple", "bg-indigo", "bg-pink"];

    let fullList = [...baseAiTools];

    categories.forEach(cat => {
        for (let i = 1; i <= 15; i++) {
            fullList.push({
                name: `${cat.toUpperCase()} AI Tool #${i}`,
                category: cat,
                desc: `Advanced free ${cat} tool for smart automation and creation.`,
                url: `https://google.com/search?q=${cat}+free+ai+tool+${i}`,
                tags: [`#${cat}`, `#free${i}`],
                votes: Math.floor(Math.random() * 80) + 5,
                icon: icons[cat] || "fa-sparkles",
                bg: colors[Math.floor(Math.random() * colors.length)],
                date: `2026-08-0${(i % 4) + 1}`
            });
        }
    });

    return fullList;
}

const aiToolsDatabase = generate100PlusTools();

document.addEventListener("DOMContentLoaded", function () {
    const toolsListContainer = document.getElementById("toolsList");
    const categoryItems = document.querySelectorAll("#categoryList li");
    const tabButtons = document.querySelectorAll(".tab-btn");
    const searchInput = document.getElementById("toolSearchInput");
    const mobileToggle = document.getElementById("mobileToggle");
    const navLinks = document.getElementById("navLinks");
    const headerSearchBtn = document.getElementById("headerSearchBtn");

    let currentCategory = "all";
    let currentTab = "popular";

    // Mobile Toggle
    if (mobileToggle) {
        mobileToggle.addEventListener("click", function () {
            navLinks.classList.toggle("show");
        });
    }

    // Header Search Click -> Scroll & Focus Search Input
    if (headerSearchBtn) {
        headerSearchBtn.addEventListener("click", function () {
            document.getElementById("tools").scrollIntoView({ behavior: 'smooth' });
            setTimeout(() => searchInput.focus(), 500);
        });
    }

    // Render Tools Cards
    function renderTools(tools) {
        toolsListContainer.innerHTML = "";

        if (tools.length === 0) {
            toolsListContainer.innerHTML = `<div class="text-center" style="padding: 40px; color: #64748b;">No tools found matching your criteria.</div>`;
            return;
        }

        tools.forEach((tool, index) => {
            const card = document.createElement("div");
            card.className = "tool-card";
            card.setAttribute("data-category", tool.category);

            card.innerHTML = `
                <div class="tool-icon ${tool.bg}">
                    <i class="fa-solid ${tool.icon}"></i>
                </div>
                <div class="tool-info">
                    <div class="tool-header">
                        <h4>${tool.name} <i class="fa-solid fa-circle-check verified"></i></h4>
                        <span class="free-tag">100% FREE</span>
                    </div>
                    <p>${tool.desc}</p>
                    <div class="tags">
                        ${tool.tags.map(t => `<span>${t}</span>`).join('')}
                    </div>
                </div>
                <div class="tool-actions">
                    <a href="${tool.url}" target="_blank" class="btn btn-primary btn-sm"><i class="fa-solid fa-download"></i> Open / Download Free</a>
                    <button class="stat-btn vote-btn" data-index="${index}"><i class="fa-solid fa-chevron-up"></i> <span>${tool.votes}</span></button>
                </div>
            `;
            toolsListContainer.appendChild(card);
        });

        attachVoteListeners();
    }

    // Filter Logic
    function filterTools() {
        let filtered = aiToolsDatabase.filter(tool => {
            const matchesCat = currentCategory === "all" || tool.category === currentCategory;
            const searchVal = searchInput.value.toLowerCase().trim();
            const matchesSearch = tool.name.toLowerCase().includes(searchVal) || 
                                  tool.desc.toLowerCase().includes(searchVal) ||
                                  tool.tags.some(t => t.toLowerCase().includes(searchVal));
            return matchesCat && matchesSearch;
        });

        if (currentTab === "recent") {
            filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
        } else if (currentTab === "popular") {
            filtered.sort((a, b) => b.votes - a.votes);
        }

        renderTools(filtered);
    }

    // Category Click Event
    categoryItems.forEach(item => {
        item.addEventListener("click", function () {
            categoryItems.forEach(cat => cat.classList.remove("active"));
            this.classList.add("active");
            currentCategory = this.getAttribute("data-cat");
            filterTools();
        });
    });

    // Navbar Category Links Click
    document.querySelectorAll(".nav-cat-link, .cat-card").forEach(link => {
        link.addEventListener("click", function (e) {
            const cat = this.getAttribute("data-cat");
            if (cat) {
                currentCategory = cat;
                categoryItems.forEach(item => {
                    if (item.getAttribute("data-cat") === cat) {
                        item.classList.add("active");
                    } else {
                        item.classList.remove("active");
                    }
                });
                document.getElementById("tools").scrollIntoView({ behavior: 'smooth' });
                filterTools();
            }
        });
    });

    // Tab Buttons
    tabButtons.forEach(btn => {
        btn.addEventListener("click", function () {
            tabButtons.forEach(b => b.classList.remove("active"));
            this.classList.add("active");
            currentTab = this.getAttribute("data-tab");

            if (currentTab === "courses-tab") {
                document.getElementById("courses").scrollIntoView({ behavior: 'smooth' });
            } else {
                filterTools();
            }
        });
    });

    // Search Input Realtime
    if (searchInput) {
        searchInput.addEventListener("input", filterTools);
    }

    // Upvote Button
    function attachVoteListeners() {
        document.querySelectorAll(".vote-btn").forEach(btn => {
            btn.addEventListener("click", function () {
                const countSpan = this.querySelector("span");
                let count = parseInt(countSpan.innerText);

                if (this.classList.contains("voted")) {
                    this.classList.remove("voted");
                    countSpan.innerText = count - 1;
                } else {
                    this.classList.add("voted");
                    countSpan.innerText = count + 1;
                }
            });
        });
    }

    // Modal Operations for Submitting Tool
    const modal = document.getElementById("submitModal");
    const openBtn = document.getElementById("openSubmitModal");
    const closeBtn = document.getElementById("closeSubmitModal");

    if (openBtn && modal) {
        openBtn.onclick = () => modal.style.display = "block";
        closeBtn.onclick = () => modal.style.display = "none";
        window.onclick = (e) => { if (e.target == modal) modal.style.display = "none"; };
    }

    document.getElementById("submitToolForm")?.addEventListener("submit", function (e) {
        e.preventDefault();
        alert("Thank you! Your tool submission request has been received.");
        modal.style.display = "none";
        this.reset();
    });

    // Initial Load
    filterTools();
});
