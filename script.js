// Database of 40+ Real AI Tools across Categories
const aiToolsDatabase = [
    // Chatbots
    { name: "ChatGPT", category: "chatbots", desc: "Conversational AI assistant for research, writing, and coding.", tags: ["#chatbots", "#openai", "#general"], votes: 0, views: 0, icon: "fa-robot", bg: "bg-green", free: true, date: "2026-07-01" },
    { name: "Claude", category: "chatbots", desc: "Anthropic's helpful, precise, and creative AI assistant.", tags: ["#chatbots", "#anthropic", "#coding"], votes: 0, views: 0, icon: "fa-brain", bg: "bg-orange", free: true, date: "2026-07-15" },
    { name: "Google Gemini", category: "chatbots", desc: "Multimodal AI assistant connected with Google Ecosystem.", tags: ["#chatbots", "#google", "#multimodal"], votes: 0, views: 0, icon: "fa-wand-magic-sparkles", bg: "bg-blue", free: true, date: "2026-07-20" },
    { name: "Perplexity AI", category: "chatbots", desc: "AI search engine providing accurate answers with sources.", tags: ["#chatbots", "#search", "#research"], votes: 0, views: 0, icon: "fa-magnifying-glass-sparkles", bg: "bg-dark", free: true, date: "2026-07-25" },
    
    // Writing
    { name: "Copy.ai", category: "writing", desc: "AI copywriter for generating marketing emails and blogs.", tags: ["#writing", "#marketing", "#copy"], votes: 0, views: 0, icon: "fa-pen-nib", bg: "bg-indigo", free: true, date: "2026-07-28" },
    { name: "Jasper AI", category: "writing", desc: "Enterprise AI content platform for marketing teams.", tags: ["#writing", "#content", "#blogs"], votes: 0, views: 0, icon: "fa-file-lines", bg: "bg-purple", free: true, date: "2026-07-29" },
    { name: "Grammarly AI", category: "writing", desc: "Real-time AI writing assistant and grammar checker.", tags: ["#writing", "#editing", "#grammar"], votes: 0, views: 0, icon: "fa-check-double", bg: "bg-green", free: true, date: "2026-07-10" },
    { name: "Rytr", category: "writing", desc: "Free AI writing assistant for fast content creation.", tags: ["#writing", "#content", "#freemium"], votes: 0, views: 0, icon: "fa-feather", bg: "bg-coral", free: true, date: "2026-07-30" },

    // Image & Art
    { name: "Midjourney", category: "image", desc: "Generates realistic digital art from text prompts.", tags: ["#image", "#art", "#text-to-image"], votes: 0, views: 0, icon: "fa-image", bg: "bg-purple", free: true, date: "2026-07-05" },
    { name: "Leonardo AI", category: "image", desc: "Create production-ready AI artwork and game assets.", tags: ["#image", "#art", "#assets"], votes: 0, views: 0, icon: "fa-palette", bg: "bg-pink", free: true, date: "2026-07-27" },
    { name: "Canva Magic Studio", category: "image", desc: "AI-powered design suite for graphics and images.", tags: ["#image", "#design", "#graphics"], votes: 0, views: 0, icon: "fa-paint-brush", bg: "bg-blue", free: true, date: "2026-07-22" },
    { name: "Clipdrop", category: "image", desc: "Ecosystem of AI tools to relight, upscale, and clean images.", tags: ["#image", "#editing", "#upscale"], votes: 0, views: 0, icon: "fa-crop", bg: "bg-dark", free: true, date: "2026-07-31" },

    // Code Assistants
    { name: "GitHub Copilot", category: "code", desc: "AI pair programmer that suggests code lines in real-time.", tags: ["#code", "#developer", "#github"], votes: 0, views: 0, icon: "fa-code", bg: "bg-dark", free: true, date: "2026-07-02" },
    { name: "Cursor AI", category: "code", desc: "AI-first code editor designed for rapid software development.", tags: ["#code", "#editor", "#ide"], votes: 0, views: 0, icon: "fa-terminal", bg: "bg-indigo", free: true, date: "2026-07-30" },
    { name: "Replit Ghostwriter", category: "code", desc: "AI pair programming assistant right inside browser IDE.", tags: ["#code", "#replit", "#web"], votes: 0, views: 0, icon: "fa-laptop-code", bg: "bg-orange", free: true, date: "2026-07-12" },

    // Video
    { name: "Runway Gen-2", category: "video", desc: "Generate synthetic video clips from text and images.", tags: ["#video", "#generative", "#ai-video"], votes: 0, views: 0, icon: "fa-video", bg: "bg-coral", free: true, date: "2026-07-18" },
    { name: "CapCut AI", category: "video", desc: "Automated AI captioning, background removal, and editing.", tags: ["#video", "#editing", "#captions"], votes: 0, views: 0, icon: "fa-film", bg: "bg-dark", free: true, date: "2026-07-28" },
    { name: "Pika Labs", category: "video", desc: "Animate images and generate 3D videos from prompts.", tags: ["#video", "#animation", "#3d"], votes: 0, views: 0, icon: "fa-play", bg: "bg-purple", free: true, date: "2026-07-29" },

    // Automation & Business
    { name: "Zapier AI", category: "automation", desc: "Build automated workflows between web apps using AI.", tags: ["#automation", "#zapier", "#no-code"], votes: 0, views: 0, icon: "fa-diagram-project", bg: "bg-orange", free: true, date: "2026-07-08" },
    { name: "Make.com AI", category: "automation", desc: "Visual automation platform with native AI module support.", tags: ["#automation", "#workflows", "#business"], votes: 0, views: 0, icon: "fa-network-wired", bg: "bg-purple", free: true, date: "2026-07-21" },

    // Audio & Voice
    { name: "ElevenLabs", category: "audio", desc: "Hyper-realistic AI voice cloning and text-to-speech.", tags: ["#audio", "#voice", "#tts"], votes: 0, views: 0, icon: "fa-microphone", bg: "bg-dark", free: true, date: "2026-07-11" },
    { name: "Suno AI", category: "audio", desc: "Generate full songs with lyrics and vocals from text.", tags: ["#audio", "#music", "#songs"], votes: 0, views: 0, icon: "fa-music", bg: "bg-green", free: true, date: "2026-07-31" }
];

document.addEventListener("DOMContentLoaded", function () {
    
    const toolsListContainer = document.getElementById("toolsList");
    const categoryItems = document.querySelectorAll("#categoryList li");
    const tabButtons = document.querySelectorAll(".tab-btn");
    const searchInput = document.getElementById("toolSearchInput");
    const mobileToggle = document.getElementById("mobileToggle");
    const navLinks = document.getElementById("navLinks");

    let currentCategory = "all";
    let currentTab = "popular";

    // 1. Mobile Menu Toggle
    if (mobileToggle) {
        mobileToggle.addEventListener("click", function () {
            navLinks.classList.toggle("show");
        });
    }

    // 2. Render Tool Cards Function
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
                <div class="tool-stats">
                    <button class="stat-btn view-btn"><i class="fa-regular fa-eye"></i> ${tool.views}</button>
                    <button class="stat-btn vote-btn" data-index="${index}"><i class="fa-solid fa-chevron-up"></i> <span>${tool.votes}</span></button>
                </div>
            `;
            toolsListContainer.appendChild(card);
        });

        attachVoteListeners();
    }

    // 3. Filter Tools Logic
    function filterTools() {
        let filtered = aiToolsDatabase.filter(tool => {
            const matchesCat = currentCategory === "all" || tool.category === currentCategory;
            const searchVal = searchInput.value.toLowerCase().trim();
            const matchesSearch = tool.name.toLowerCase().includes(searchVal) || 
                                  tool.desc.toLowerCase().includes(searchVal) ||
                                  tool.tags.some(t => t.toLowerCase().includes(searchVal));
            return matchesCat && matchesSearch;
        });

        // Tab Sorting
        if (currentTab === "recent") {
            filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
        } else if (currentTab === "popular") {
            filtered.sort((a, b) => b.votes - a.votes);
        }

        renderTools(filtered);
    }

    // 4. Category Click Event
    categoryItems.forEach(item => {
        item.addEventListener("click", function () {
            categoryItems.forEach(cat => cat.classList.remove("active"));
            this.classList.add("active");
            currentCategory = this.getAttribute("data-cat");
            filterTools();
        });
    });

    // 5. Tabs Switcher Event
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

    // 6. Realtime Search Input Event
    if (searchInput) {
        searchInput.addEventListener("input", filterTools);
    }

    // 7. Interactive Upvote Logic
    function attachVoteListeners() {
        const voteBtns = document.querySelectorAll(".vote-btn");
        voteBtns.forEach(btn => {
            btn.addEventListener("click", function () {
                const countSpan = this.querySelector("span");
                let count = parseInt(countSpan.innerText);

                if (this.classList.contains("voted")) {
                    this.classList.remove("voted");
                    countSpan.innerText = count - 1;
                    this.style.color = "#16a34a";
                } else {
                    this.classList.add("voted");
                    countSpan.innerText = count + 1;
                    this.style.color = "#2563eb";
                }
            });
        });
    }

    // 8. Trending Pills & Category Grid Click Handlers
    document.querySelectorAll(".pill-item, .cat-card").forEach(element => {
        element.addEventListener("click", function () {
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

    // Initial Load
    filterTools();
});