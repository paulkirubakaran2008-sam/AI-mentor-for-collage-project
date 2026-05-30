// AI College Project Mentor - Application Controller

// Global App State
const state = {
  currentStep: 1,
  studentProfile: {
    major: "cse",
    complexity: "advanced",
    skills: new Set(["Python", "C++", "Embedded Systems"]),
    interest: "smart_city",
    budget: 6000
  },
  recommendedProjects: [],
  selectedProject: null,
  activeTab: "overview",
  selectedCodeFileIdx: 0,
  ownedBomItems: new Set(),
  timelineStartDate: ""
};

// Skill Database for tag cloud
const CORE_SKILLS = [
  "Python", "C++", "React", "ESP32", "IoT", "OpenCV", "TensorFlow", 
  "Arduino", "Signal Processing", "SolidWorks / CAD", "3D Printing", 
  "Circuit Design", "LoRa", "Pneumatics", "BLE", "Gossip Protocol", 
  "MySQL", "Embedded Systems", "Analog Filter"
];

// Document Ready Handler
document.addEventListener("DOMContentLoaded", () => {
  initSkillsCloud();
  updateProgressBar();
  
  // Set default timeline date to today
  const today = new Date().toISOString().split('T')[0];
  const dateInput = document.getElementById("timeline-start-date");
  if (dateInput) {
    dateInput.value = today;
    state.timelineStartDate = today;
  }
  
  // Bind Major Options
  const majorCards = document.querySelectorAll("#major-options .option-card");
  majorCards.forEach(card => {
    card.addEventListener("click", () => {
      majorCards.forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      state.studentProfile.major = card.getAttribute("data-value");
    });
  });

  // Bind Interest Options
  const interestCards = document.querySelectorAll("#interest-options .option-card");
  interestCards.forEach(card => {
    card.addEventListener("click", () => {
      interestCards.forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      state.studentProfile.interest = card.getAttribute("data-value");
    });
  });
});

// UI Navigation Helpers
function scrollToWizard() {
  const wizard = document.getElementById("wizard-section");
  if (wizard) {
    wizard.scrollIntoView({ behavior: "smooth" });
  }
}

// Initialize Tag Cloud
function initSkillsCloud() {
  const container = document.getElementById("skills-tag-cloud");
  if (!container) return;
  
  container.innerHTML = "";
  CORE_SKILLS.forEach(skill => {
    const isSelected = state.studentProfile.skills.has(skill);
    const tag = document.createElement("span");
    tag.className = `skill-tag ${isSelected ? "selected" : ""}`;
    tag.textContent = skill;
    tag.id = `skill-tag-${skill.replace(/\s+/g, '-').toLowerCase()}`;
    tag.addEventListener("click", () => toggleSkill(skill, tag));
    container.appendChild(tag);
  });
}

// Toggle Skill
function toggleSkill(skill, tagEl) {
  if (state.studentProfile.skills.has(skill)) {
    state.studentProfile.skills.delete(skill);
    tagEl.classList.remove("selected");
  } else {
    state.studentProfile.skills.add(skill);
    tagEl.classList.add("selected");
  }
}

// Add Custom Skill
function addCustomSkill() {
  const input = document.getElementById("custom-skill-input");
  if (!input) return;
  const value = input.value.trim();
  if (value === "") return;
  
  if (!state.studentProfile.skills.has(value)) {
    state.studentProfile.skills.add(value);
    
    // Add to HTML Cloud
    const container = document.getElementById("skills-tag-cloud");
    const tag = document.createElement("span");
    tag.className = "skill-tag selected";
    tag.textContent = value;
    tag.addEventListener("click", () => toggleSkill(value, tag));
    container.appendChild(tag);
  }
  
  input.value = "";
  input.focus();
}

function handleSkillKeyDown(e) {
  if (e.key === "Enter") {
    addCustomSkill();
  }
}

// Update Budget Slider Text
function updateBudgetVal(val) {
  const budgetValueText = document.getElementById("budget-value");
  if (budgetValueText) {
    budgetValueText.textContent = Number(val).toLocaleString();
    state.studentProfile.budget = Number(val);
  }
}

// Step-by-Step wizard controller
function navigateWizard(direction) {
  const nextStep = state.currentStep + direction;
  
  if (nextStep < 1 || nextStep > 4) return;
  
  // Save steps
  const currentStepEl = document.getElementById(`wizard-step-${state.currentStep}`);
  
  if (direction > 0) {
    // Basic verification validation if needed
    if (state.currentStep === 1) {
      // Validate major
      if (!state.studentProfile.major) {
        alert("Please select your academic stream to proceed.");
        return;
      }
      state.studentProfile.complexity = document.getElementById("complexity-level").value;
    }
  }

  // Handle Synthesis Trigger
  if (nextStep === 4) {
    triggerAISimulation();
    return;
  }

  // Update step visual state
  currentStepEl.classList.remove("active");
  const nextStepEl = document.getElementById(`wizard-step-${nextStep}`);
  nextStepEl.classList.add("active");
  
  // Update wizard progress dot
  const prevDot = document.getElementById(`step-dot-${state.currentStep}`);
  const nextDot = document.getElementById(`step-dot-${nextStep}`);
  
  if (direction > 0) {
    prevDot.classList.add("completed");
    prevDot.classList.remove("active");
    nextDot.classList.add("active");
  } else {
    prevDot.classList.remove("active");
    nextDot.classList.remove("completed");
    nextDot.classList.add("active");
  }
  
  state.currentStep = nextStep;
  updateProgressBar();
  
  // Show / Hide Back Button
  const backBtn = document.getElementById("btn-wizard-prev");
  if (backBtn) {
    backBtn.style.visibility = state.currentStep > 1 ? "visible" : "hidden";
  }
  
  // Update Next Button Text on Step 3
  const nextBtn = document.getElementById("btn-wizard-next");
  if (nextBtn) {
    nextBtn.textContent = state.currentStep === 3 ? "Synthesize Capstone" : "Next Step";
  }
}

function updateProgressBar() {
  const fill = document.getElementById("progress-bar");
  if (fill) {
    const percent = ((state.currentStep - 1) / 2) * 100;
    fill.style.width = `${percent}%`;
  }
}

// Simulated AI Processing Screen
function triggerAISimulation() {
  const wizard = document.getElementById("wizard-section");
  const loader = document.getElementById("loader-section");
  
  wizard.style.display = "none";
  loader.style.display = "block";
  loader.scrollIntoView({ behavior: "smooth" });
  
  const statusLogs = [
    "Initializing simulated neural mesh parameters...",
    "Scanning selected skill profiles: " + Array.from(state.studentProfile.skills).slice(0, 3).join(", ") + "...",
    "Cross-referencing core major constraints for stream: " + state.studentProfile.major.toUpperCase(),
    "Mapping interdisciplinary overlaps with theme: " + state.studentProfile.interest.replace('_',' ').toUpperCase(),
    "Synthesizing unique system topologies and calculating component nodes...",
    "Generating Bill of Materials (BOM) with regional pricing databases...",
    "Drafting customized code boilerplate modules & Gantt schedules...",
    "Proposals generated successfully! Syncing dashboard..."
  ];
  
  const statusEl = document.getElementById("loader-status-text");
  let logIdx = 0;
  
  const interval = setInterval(() => {
    if (logIdx < statusLogs.length) {
      statusEl.innerHTML = `<span>${statusLogs[logIdx]}</span>`;
      logIdx++;
    } else {
      clearInterval(interval);
      // Process matching calculations and launch dashboard
      computeProjectMatches();
      displayDashboard();
    }
  }, 450);
}

// Weighted Matching Engine
function computeProjectMatches() {
  const stream = state.studentProfile.major; // e.g. 'cse', 'ece', 'eee', 'mech', 'biotech'
  const interest = state.studentProfile.interest;
  const userSkills = state.studentProfile.skills;
  const budget = state.studentProfile.budget;
  const level = state.studentProfile.complexity;
  
  const matches = PROJECTS_DATABASE.map(project => {
    let score = 50; // base value
    
    // 1. Major Alignment Check
    const domainText = project.domain.toLowerCase();
    if (stream === "cse" && (domainText.includes("computer") || domainText.includes("ai") || domainText.includes("software"))) score += 15;
    if (stream === "ece" && (domainText.includes("electronics") || domainText.includes("iot") || domainText.includes("communication"))) score += 15;
    if (stream === "eee" && (domainText.includes("electrical") || domainText.includes("energy") || domainText.includes("grid"))) score += 15;
    if (stream === "mech" && (domainText.includes("robotics") || domainText.includes("mechanical") || domainText.includes("biomimetic"))) score += 15;
    if (stream === "biotech" && (domainText.includes("biotech") || domainText.includes("biomedical") || domainText.includes("wearable"))) score += 15;
    
    // 2. Theme Focus Check
    const tagsText = project.tags.join(" ").toLowerCase();
    if (interest === "smart_city" && (tagsText.includes("city") || tagsText.includes("infrastructure") || tagsText.includes("lora"))) score += 20;
    if (interest === "biotech_health" && (tagsText.includes("health") || tagsText.includes("wearable") || tagsText.includes("haptic"))) score += 20;
    if (interest === "agritech" && (tagsText.includes("agri") || tagsText.includes("robot") || tagsText.includes("vision"))) score += 20;
    if (interest === "smart_energy" && (tagsText.includes("grid") || tagsText.includes("energy") || tagsText.includes("relay"))) score += 20;

    // 3. User Skills Tag Matching
    let matchedSkillsCount = 0;
    project.tags.forEach(tag => {
      if (userSkills.has(tag)) matchedSkillsCount++;
    });
    score += matchedSkillsCount * 10;
    
    // 4. Budget Constraint Factor
    const totalBOMCost = project.bom.reduce((acc, item) => acc + item.estPriceINR, 0);
    if (totalBOMCost <= budget) {
      score += 10;
    } else {
      score -= 10; // Slightly penalize if it exceeds budget
    }
    
    // 5. Complexity Target Calibration
    if (project.difficulty.toLowerCase() === level) {
      score += 8;
    }
    
    // Scale final score bounded between 65% and 98%
    const finalScore = Math.min(98, Math.max(65, score));
    
    return {
      ...project,
      matchScore: finalScore,
      totalBOMCost
    };
  });
  
  // Sort descending by score
  matches.sort((a, b) => b.matchScore - a.matchScore);
  
  // Take top 3 recommendations
  state.recommendedProjects = matches.slice(0, 3);
  state.selectedProject = state.recommendedProjects[0];
  state.ownedBomItems.clear(); // Reset owned stock checkboxes
}

// Display Recommendation Dashboard
function displayDashboard() {
  document.getElementById("loader-section").style.display = "none";
  const dashboard = document.getElementById("dashboard-section");
  dashboard.style.display = "block";
  dashboard.scrollIntoView({ behavior: "smooth" });
  
  renderProposalSidebar();
  renderProjectDetails();
}

// Render Sidebar List of proposals
function renderProposalSidebar() {
  const container = document.getElementById("proposals-list");
  if (!container) return;
  container.innerHTML = "";
  
  state.recommendedProjects.forEach(proj => {
    const isActive = state.selectedProject && state.selectedProject.id === proj.id;
    const card = document.createElement("div");
    card.className = `project-card glass-panel ${isActive ? "active" : ""}`;
    card.id = `sidebar-card-${proj.id}`;
    
    card.innerHTML = `
      <div class="card-header-row">
        <span class="match-badge">${proj.matchScore}% Match</span>
      </div>
      <h3>${proj.title}</h3>
      <div class="meta">
        <span>⚙️ ${proj.difficulty}</span>
        <span>⏱️ ${proj.durationWeeks} Wks</span>
      </div>
    `;
    
    card.addEventListener("click", () => {
      // Toggle active states
      document.querySelectorAll(".project-card").forEach(c => c.classList.remove("active"));
      card.classList.add("active");
      
      state.selectedProject = proj;
      state.selectedCodeFileIdx = 0;
      state.ownedBomItems.clear(); // Reset checkboxes for new selection
      renderProjectDetails();
    });
    
    container.appendChild(card);
  });
}

// Main Workspace Tab switcher
function switchTab(tabId) {
  state.activeTab = tabId;
  
  // Update Tab buttons styling
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.classList.remove("active");
  });
  const activeBtn = document.getElementById(`tab-${tabId}`);
  if (activeBtn) activeBtn.classList.add("active");
  
  // Toggle panel displays
  document.querySelectorAll(".tab-panel").forEach(panel => {
    panel.classList.remove("active");
  });
  const activePanel = document.getElementById(`panel-${tabId}`);
  if (activePanel) activePanel.classList.add("active");
  
  // Handle specific dynamic loads per tab
  if (tabId === "diagram") {
    renderSVGDiagram();
  }
}

// Render current project details across workspace panels
function renderProjectDetails() {
  const proj = state.selectedProject;
  if (!proj) return;
  
  // Overview Tab Fields
  document.getElementById("view-title").textContent = proj.title;
  document.getElementById("view-domain").textContent = proj.domain;
  document.getElementById("view-difficulty").textContent = proj.difficulty;
  document.getElementById("view-duration").textContent = `${proj.durationWeeks} Weeks`;
  document.getElementById("view-summary").textContent = proj.summary;
  document.getElementById("view-novelty").innerHTML = `<strong>Why it's unique:</strong> ${proj.clicheAvoided}`;
  
  // Bill of Materials (BOM) fields
  renderBOMTable();
  
  // Mapped dynamic code files
  renderCodeFileTabs();
  
  // Gantt week nodes
  renderTimelineList();
  
  // Skills Gap Analyzer mapping
  renderSkillsGapPanel();
  
  // Printable Pitch Deck parameters
  renderPitchDeckSheet();
  
  // Reset tabs to overview focus
  switchTab("overview");
}

// Skills Gap Panel Sidebar Renderer
function renderSkillsGapPanel() {
  const container = document.getElementById("skills-gap-container");
  if (!container) return;
  container.innerHTML = "";
  
  const acquiredList = state.selectedProject.skillsAcquired;
  const colors = ["cyan", "violet", "emerald"];
  
  acquiredList.forEach((skill, idx) => {
    const color = colors[idx % colors.length];
    const skillEl = document.createElement("div");
    skillEl.className = "gap-skill-item";
    
    // Mappings: If user already has the skill, mock high expertise. Else, display target acquisition bar
    const userHasSkill = state.studentProfile.skills.has(skill.name.split(" ")[0]);
    const barPercent = userHasSkill ? 95 : 20;
    
    skillEl.innerHTML = `
      <div class="gap-skill-header">
        <span class="gap-skill-name">${skill.name}</span>
        <span class="gap-skill-level">${userHasSkill ? "Mastered" : "Needs Acquisition"}</span>
      </div>
      <div class="gap-skill-bar">
        <div class="gap-skill-bar-fill ${color}" style="width: ${barPercent}%"></div>
      </div>
    `;
    container.appendChild(skillEl);
  });
}

// Dynamic SVG Diagram Generator
function renderSVGDiagram() {
  const proj = state.selectedProject;
  const svg = document.getElementById("diagram-svg");
  if (!proj || !proj.diagram || !svg) return;
  
  svg.innerHTML = ""; // Wipe previous entries
  
  const nodes = proj.diagram.nodes;
  const edges = proj.diagram.connections;
  
  // 1. Group nodes by column hierarchy (x positioning)
  const columns = {
    left: [],    // Inputs / Sensors
    middle: [],  // Controllers / Software algorithms
    right: []    // Actuators / Network lanes / Displays
  };
  
  nodes.forEach(node => {
    if (node.type === "sensor") {
      columns.left.push(node);
    } else if (node.type === "controller" || node.type === "software") {
      columns.middle.push(node);
    } else {
      columns.right.push(node);
    }
  });
  
  // Coordinate Constants for 700x360 SVG canvas
  const xCoords = { left: 90, middle: 350, right: 610 };
  const yCenter = 180;
  
  const nodePositions = {};
  
  // Render and map nodes positioning
  Object.keys(columns).forEach(colName => {
    const colNodes = columns[colName];
    const spacing = 360 / (colNodes.length + 1);
    
    colNodes.forEach((node, idx) => {
      const x = xCoords[colName];
      const y = spacing * (idx + 1);
      nodePositions[node.id] = { x, y };
    });
  });
  
  // 2. Draw Connection Lines (Edges) with animated arrows
  edges.forEach((edge, edgeIdx) => {
    const start = nodePositions[edge.from];
    const end = nodePositions[edge.to];
    
    if (start && end) {
      // Define path curve (Slight cubic-bezier offsets for styling)
      const dx = end.x - start.x;
      const controlX1 = start.x + dx * 0.4;
      const controlX2 = start.x + dx * 0.6;
      
      const pathData = `M ${start.x} ${start.y} C ${controlX1} ${start.y}, ${controlX2} ${end.y}, ${end.x} ${end.y}`;
      
      // Connection Line
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", pathData);
      path.setAttribute("class", "svg-edge");
      path.setAttribute("id", `svg-edge-${edgeIdx}`);
      svg.appendChild(path);
      
      // Animated Data Dot (Particle Flowing)
      const animateDot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      animateDot.setAttribute("r", "3");
      animateDot.setAttribute("fill", "#00f2fe");
      
      const animateMotion = document.createElementNS("http://www.w3.org/2000/svg", "animateMotion");
      animateMotion.setAttribute("dur", "2.8s");
      animateMotion.setAttribute("repeatCount", "indefinite");
      animateMotion.setAttribute("path", pathData);
      // Shift offsets so packets stagger their flow
      animateMotion.setAttribute("begin", `${edgeIdx * 0.5}s`);
      
      animateDot.appendChild(animateMotion);
      svg.appendChild(animateDot);
    }
  });

  // 3. Draw Nodes (Glassmorphic Styled Rectangles)
  nodes.forEach(node => {
    const pos = nodePositions[node.id];
    if (!pos) return;
    
    const nodeGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
    nodeGroup.setAttribute("class", "svg-node");
    nodeGroup.setAttribute("data-type", node.type);
    
    const width = 140;
    const height = 45;
    const rx = pos.x - width / 2;
    const ry = pos.y - height / 2;
    
    // Background Rect
    const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    rect.setAttribute("x", rx);
    rect.setAttribute("y", ry);
    rect.setAttribute("width", width);
    rect.setAttribute("height", height);
    rect.setAttribute("rx", "6");
    nodeGroup.appendChild(rect);
    
    // Text Label
    const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
    text.setAttribute("x", pos.x);
    text.setAttribute("y", pos.y);
    text.textContent = node.label;
    nodeGroup.appendChild(text);
    
    // Hover Interaction: Update descriptions at bottom
    nodeGroup.addEventListener("mouseenter", () => {
      document.getElementById("diagram-node-name").textContent = `${node.label} (${node.type.toUpperCase()})`;
      document.getElementById("diagram-node-desc").textContent = node.desc;
      
      // Brighten specific lanes matching node IDs
      edges.forEach((edge, idx) => {
        const line = document.getElementById(`svg-edge-${idx}`);
        if (edge.from === node.id || edge.to === node.id) {
          line.classList.add("active");
        } else {
          line.style.opacity = "0.25";
        }
      });
    });
    
    nodeGroup.addEventListener("mouseleave", () => {
      document.getElementById("diagram-node-name").textContent = "System Topology Map";
      document.getElementById("diagram-node-desc").textContent = "Hover over any node in the SVG diagram to inspect data transmission paths, signal protocols, and operating mechanics.";
      
      edges.forEach((edge, idx) => {
        const line = document.getElementById(`svg-edge-${idx}`);
        line.classList.remove("active");
        line.style.opacity = "1";
      });
    });
    
    svg.appendChild(nodeGroup);
  });
}

// Render Bill of Materials
function renderBOMTable() {
  const proj = state.selectedProject;
  const tbody = document.getElementById("bom-tbody");
  if (!proj || !tbody) return;
  tbody.innerHTML = "";
  
  proj.bom.forEach((item, idx) => {
    const tr = document.createElement("tr");
    const isChecked = state.ownedBomItems.has(idx);
    
    tr.innerHTML = `
      <td class="check-col">
        <input type="checkbox" class="bom-checkbox" ${isChecked ? "checked" : ""} onchange="toggleBOMItem(${idx}, this)">
      </td>
      <td><strong>${item.item}</strong></td>
      <td>${item.quantity}</td>
      <td style="font-size:0.85rem; color:var(--text-secondary);">${item.purpose}</td>
      <td>₹${item.estPriceINR}</td>
      <td>
        <a href="https://www.google.com/search?tbm=shop&q=buy+${encodeURIComponent(item.query)}" target="_blank" class="item-link">
          <span>Search</span>
          <svg style="width:12px;height:12px;" viewBox="0 0 24 24"><path fill="currentColor" d="M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z" /></svg>
        </a>
      </td>
    `;
    tbody.appendChild(tr);
  });
  
  recalculateBOMTotals();
}

function toggleBOMItem(idx, checkbox) {
  if (checkbox.checked) {
    state.ownedBomItems.add(idx);
  } else {
    state.ownedBomItems.delete(idx);
  }
  recalculateBOMTotals();
}

function recalculateBOMTotals() {
  const proj = state.selectedProject;
  if (!proj) return;
  
  let savedTotal = 0;
  let remainingTotal = 0;
  
  proj.bom.forEach((item, idx) => {
    if (state.ownedBomItems.has(idx)) {
      savedTotal += item.estPriceINR;
    } else {
      remainingTotal += item.estPriceINR;
    }
  });
  
  document.getElementById("bom-saved").textContent = savedTotal.toLocaleString();
  document.getElementById("bom-total").textContent = remainingTotal.toLocaleString();
}

// Render Boilerplate code files sidebar tabs & code blocks
function renderCodeFileTabs() {
  const proj = state.selectedProject;
  const sidebar = document.getElementById("code-file-list");
  if (!proj || !sidebar) return;
  sidebar.innerHTML = "";
  
  proj.codeFiles.forEach((file, idx) => {
    const btn = document.createElement("button");
    btn.className = `code-file-btn ${idx === state.selectedCodeFileIdx ? "active" : ""}`;
    btn.innerHTML = `
      <svg style="width:14px;height:14px;fill:currentColor" viewBox="0 0 24 24"><path d="M13,9H18.5L13,3.5V9M6,2H14L20,8V20A2,2 0 0,1 18,22H6C4.89,22 4,21.1 4,20V4C4,2.89 4.89,2 6,2M11,15V13H9V15H11M13,15V13H15V15H13M11,17V19H9V17H11M13,17V19H15V17H13Z" /></svg>
      <span>${file.filename}</span>
    `;
    
    btn.addEventListener("click", () => {
      document.querySelectorAll(".code-file-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.selectedCodeFileIdx = idx;
      displayCodeBlock();
    });
    
    sidebar.appendChild(btn);
  });
  
  displayCodeBlock();
}

function displayCodeBlock() {
  const proj = state.selectedProject;
  if (!proj || !proj.codeFiles[state.selectedCodeFileIdx]) return;
  
  const file = proj.codeFiles[state.selectedCodeFileIdx];
  const block = document.getElementById("code-block");
  const tag = document.getElementById("code-lang-tag");
  
  block.textContent = file.content;
  tag.textContent = file.language.toUpperCase();
}

// Copy Code Clipboard Utility
function copyBoilerplate() {
  const proj = state.selectedProject;
  if (!proj || !proj.codeFiles[state.selectedCodeFileIdx]) return;
  
  const codeText = proj.codeFiles[state.selectedCodeFileIdx].content;
  navigator.clipboard.writeText(codeText)
    .then(() => alert("Boilerplate code copied to clipboard successfully!"))
    .catch(err => console.error("Clipboard copy failed:", err));
}

// Render gantt milestones timeline list
function renderTimelineList() {
  const proj = state.selectedProject;
  const container = document.getElementById("timeline-nodes-container");
  if (!proj || !container) return;
  container.innerHTML = "";
  
  proj.timeline.forEach((node, idx) => {
    const li = document.createElement("div");
    // Mark first item as active
    li.className = `timeline-node ${idx === 0 ? "active" : ""}`;
    
    // Date Calculations
    let dateStr = "";
    if (state.timelineStartDate) {
      const startDate = new Date(state.timelineStartDate);
      const weekOffset = idx * 2; // Offset in weeks (e.g. Weeks 1-2 is offset 0, Weeks 3-5 is offset 2)
      startDate.setDate(startDate.getDate() + (weekOffset * 7));
      dateStr = startDate.toLocaleDateString("en-US", { month: 'short', day: 'numeric', year: 'numeric' });
    }
    
    li.innerHTML = `
      <div class="timeline-week">
        <span>${node.week}</span>
        ${dateStr ? `<span style="display:block; font-size:0.75rem; color:var(--text-muted); font-weight:500; margin-top:2px;">Target: ${dateStr}</span>` : ""}
      </div>
      <div class="timeline-content">
        <h3>${node.task}</h3>
        <p>${node.desc}</p>
      </div>
    `;
    container.appendChild(li);
  });
}

function recalculateMilestones() {
  const input = document.getElementById("timeline-start-date");
  if (input) {
    state.timelineStartDate = input.value;
    renderTimelineList();
  }
}

// Render Printable Proposal Pitch Deck
function renderPitchDeckSheet() {
  const proj = state.selectedProject;
  if (!proj) return;
  
  document.getElementById("pitch-project-name").textContent = `Academic Capstone Proposal: ${proj.title}`;
  document.getElementById("pitch-meta-title").textContent = proj.title;
  document.getElementById("pitch-meta-domain").textContent = proj.domain;
  document.getElementById("pitch-meta-difficulty").textContent = proj.difficulty;
  document.getElementById("pitch-meta-duration").textContent = `${proj.durationWeeks} Weeks`;
  
  document.getElementById("pitch-problem").textContent = proj.summary;
  document.getElementById("pitch-novelty").textContent = proj.clicheAvoided;
  
  // Format dynamic list of BOM parts for paper outline
  const bomTextList = proj.bom.map(item => `- ${item.item} (Qty: ${item.quantity}) - ₹${item.estPriceINR}`).join("<br>");
  document.getElementById("pitch-bom-summary").innerHTML = bomTextList;
}

// Export Pitch Deck Proposal as formatted Markdown file
function copyMarkdownPitch() {
  const proj = state.selectedProject;
  if (!proj) return;
  
  const markdownText = `
# Academic Capstone Proposal: ${proj.title}
**Domain:** ${proj.domain}
**Difficulty Index:** ${proj.difficulty}
**Duration Frame:** ${proj.durationWeeks} Weeks

---

## 1. Abstract & Problem Scope
${proj.summary}

## 2. Technical Novelty & Panel Defense Strategy
${proj.clicheAvoided}

## 3. Recommended Bill of Materials (BOM)
${proj.bom.map(i => `- ${i.item} (Qty: ${i.quantity}) - Est. Price: ₹${i.estPriceINR}`).join("\n")}

## 4. Week-by-Week Implementation Gantt
${proj.timeline.map(t => `- **${t.week}:** ${t.task} - ${t.desc}`).join("\n")}

---
*Generated by Antigravity AI Project Mentor System*
  `.trim();
  
  navigator.clipboard.writeText(markdownText)
    .then(() => alert("Proposal markdown copied to clipboard successfully! Paste into your project coordinator report."))
    .catch(err => console.error("Markdown copy failed:", err));
}

// Trigger Print/PDF exporter for the pitch deck element
function printProposal() {
  window.print();
}
