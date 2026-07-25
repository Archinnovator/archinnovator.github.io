(function () {
  var EMAIL = "nike.amondi@gmail.com";
  var GITHUB = "https://github.com/archinnovator";

  var quickReplies = [
    { label: "About Nike", topic: "about" },
    { label: "Featured work", topic: "featured work" },
    { label: "Skills & tools", topic: "skills" },
    { label: "Experience", topic: "experience" },
    { label: "Contact Nike", topic: "contact" },
  ];

  var responses = [
    {
      id: "greeting",
      keywords: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening"],
      answer:
        "Hello! Welcome to Nike Amondi's portfolio. I'm here to help you explore her background, work, and how to connect. Choose a topic below or ask a question in your own words.",
    },
    {
      id: "help",
      keywords: ["help", "what can you", "what do you do", "options", "menu"],
      answer:
        "I can share information about Nike's role, skills, design approach, featured projects, portfolio samples, experience, education, and contact details. Try asking something like \"What is her experience at IBM?\" or tap one of the quick topics below.",
    },
    {
      id: "about",
      keywords: ["about", "who is", "background", "introduce", "tell me about nike"],
      answer:
        "Nike Amondi is a Learning Product Owner and Learning Experience Designer who creates practical, scalable, and data-informed development experiences aligned with business priorities. Her work spans learning strategy, product ownership, instructional design, technology, and employee experience. <a href=\"#about\">Read more in About</a>.",
    },
    {
      id: "role",
      keywords: ["role", "what does she do", "job", "title", "learning product owner", "lxd", "learning experience designer"],
      answer:
        "Nike partners with business leaders, HR stakeholders, subject matter experts, designers, and technical teams to identify skill gaps, translate business needs into learning solutions, and manage the full product lifecycle—from discovery and design through deployment, measurement, and continuous improvement.",
    },
    {
      id: "skills",
      keywords: ["skill", "expertise", "strength", "capabilities", "what is she good"],
      answer:
        "Nike's core strengths include learning product strategy, instructional and learning experience design, stakeholder consulting, needs analysis, AI-enabled learning solutions, LMS implementation, data-informed decision-making, change enablement, accessibility, and agile project management. <a href=\"#skills\">View full skills list</a>.",
    },
    {
      id: "tools",
      keywords: ["tool", "technology", "tech stack", "software", "platform", "articulate", "captivate", "lms", "authoring"],
      answer:
        "Nike works with tools including Articulate Storyline 360, Rise 360, Adobe Captivate, ChatGPT, Gemini, NotebookLM, Synthesia, Cursor, Seertech LMS, Sana, Udemy Business, Miro, Monday.com, Google Workspace, and Looker Studio. <a href=\"#skills\">See the full tools list</a>.",
    },
    {
      id: "approach",
      keywords: ["approach", "process", "method", "framework", "addie", "design thinking", "how does she work"],
      answer:
        "Nike uses instructional design, product management, and UX practices to build learning that is relevant, intuitive, and measurable. Her process includes discovery, defining learner and business goals, prototyping, user testing, deployment, and continuous improvement. She draws on ADDIE, SAM, Bloom's Taxonomy, backward design, agile, and design thinking. <a href=\"#approach\">Learn more about her approach</a>.",
    },
    {
      id: "featured",
      keywords: ["featured", "case study", "case studies", "highlight", "major project"],
      answer:
        "Nike's featured work includes:<br><br><strong>New Hire Orientation Experience</strong> — a redesigned end-to-end onboarding journey across LMS and employee resources.<br><br><strong>Global AI Business Acumen Learning Event</strong> — a flexible virtual expo for a global audience across time zones.<br><br><strong>AI-Enabled Learning and Workflow Prototypes</strong> — concepts exploring AI for content, knowledge access, and team workflows.<br><br><a href=\"#featured\">Explore featured work</a>.",
    },
    {
      id: "onboarding",
      keywords: ["onboarding", "new hire", "orientation"],
      answer:
        "Nike co-led a new hire orientation redesign that connected mandatory learning, culture, employee resources, and ongoing development. She mapped the learner journey, clarified requirements, supported accessibility and launch readiness, and integrated an internal AI virtual assistant. <a href=\"#featured\">See this project</a>.",
    },
    {
      id: "ai-event",
      keywords: ["global event", "business acumen", "virtual expo", "learning event"],
      answer:
        "Nike led a global virtual learning event to strengthen AI and business acumen across roles, regions, and time zones. She designed a flexible expo-style experience, coordinated presenters and communications, and created role-based planning resources for employees and managers. <a href=\"#featured\">Read the case study</a>.",
    },
    {
      id: "ai-prototypes",
      keywords: ["ai prototype", "workflow automation", "ai learning", "chatgpt", "synthesia", "emerging tech"],
      answer:
        "Nike researched and built AI-supported learning concepts using tools like ChatGPT, Gemini, NotebookLM, Synthesia, and Cursor. The prototypes explored personalized resources, role-based pathways, content creation, and performance support for both learners and internal teams. <a href=\"#featured\">View featured AI work</a>.",
    },
    {
      id: "design-work",
      keywords: ["portfolio", "design work", "samples", "demos", "wellness", "scorm", "video"],
      answer:
        "Selected design and development work includes a <strong>Wellness Learning Experience</strong> (interactive module), a <strong>SCORM Explainer Video</strong>, and an <strong>AI Video Integration</strong> prototype using Synthesia—with live samples you can view. <a href=\"#design-work\">See portfolio samples</a>.",
    },
    {
      id: "wellness",
      keywords: ["wellness", "covid", "interactive module"],
      answer:
        "During the COVID-19 pandemic, Nike conducted learner research and helped design an interactive wellness learning experience using ADDIE, interviews, and needs analysis. <a href=\"https://storage.googleapis.com/bryantrises/wellness-during-covid-19-raw-1_GNyCWl/content/index.html#/\" target=\"_blank\" rel=\"noopener noreferrer\">View the experience</a> or <a href=\"#design-work\">read the summary</a>.",
    },
    {
      id: "scorm",
      keywords: ["scorm"],
      answer:
        "Nike designed a short SCORM explainer video that simplifies technical terminology using visual storytelling and learner-centered structure. <a href=\"https://www.youtube.com/watch?v=aCKh8EGZP_0\" target=\"_blank\" rel=\"noopener noreferrer\">Watch on YouTube</a>.",
    },
    {
      id: "experience",
      keywords: ["experience", "work history", "career", "ibm", "red hat", "employer", "resume", "cv"],
      answer:
        "Nike's experience includes:<br><br><strong>IBM</strong> — Learning Product Owner<br><strong>Red Hat</strong> — Skills Experience Manager, Learning Experience Designer, Skills Development, and Employee Enablement<br><strong>Independent Contractor</strong> — Instructional Design and Learning Development<br><strong>Educator</strong> — Adult Learning and K-8 Instruction<br><br><a href=\"#experience\">View experience section</a>.",
    },
    {
      id: "education",
      keywords: ["education", "degree", "school", "university", "georgia state"],
      answer:
        "Nike holds an <strong>M.S. in Instructional Design and Technology</strong> and a <strong>B.S. in Psychology</strong>, both from Georgia State University. <a href=\"#experience\">See education details</a>.",
    },
    {
      id: "interests",
      keywords: ["interest", "focus area", "passion", "specialize"],
      answer:
        "Nike is especially interested in AI-enabled learning, learning product management, skills-based organizations, business-aligned learning strategy, learning analytics, performance support, and accessible and inclusive learning experiences.",
    },
    {
      id: "contact",
      keywords: ["contact", "email", "reach", "connect", "hire", "collaborate", "get in touch", "linkedin"],
      answer:
        "You can connect with Nike at <a href=\"mailto:" + EMAIL + "\">" + EMAIL + "</a> or visit her <a href=\"" + GITHUB + "\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub profile</a>. <a href=\"#connect\">Go to Connect</a>.",
    },
    {
      id: "thanks",
      keywords: ["thank", "thanks", "appreciate"],
      answer:
        "You're welcome! If you have more questions, I'm happy to help—or feel free to reach Nike directly at <a href=\"mailto:" + EMAIL + "\">" + EMAIL + "</a>.",
    },
  ];

  var fallback =
    "I'm not sure I have the answer to that one, but Nike would be happy to help. You can reach her at <a href=\"mailto:" +
    EMAIL +
    "\">" +
    EMAIL +
    "</a>.";

  var welcomeMessage =
    "Hi there! I'm Nike's portfolio assistant. I can help you learn about her background, featured work, skills, and how to get in touch. What would you like to explore?";

  var chatToggle = document.getElementById("chat-toggle");
  var chatPanel = document.getElementById("chat-panel");
  var chatClose = document.getElementById("chat-close");
  var chatMessages = document.getElementById("chat-messages");
  var chatForm = document.getElementById("chat-form");
  var chatInput = document.getElementById("chat-input");
  var chatQuickReplies = document.getElementById("chat-quick-replies");

  if (!chatToggle || !chatPanel || !chatMessages) {
    return;
  }

  function normalize(text) {
    return text.toLowerCase().trim().replace(/[^\w\s]/g, " ");
  }

  function findResponse(input) {
    var query = normalize(input);
    if (!query) {
      return null;
    }

    var bestMatch = null;
    var bestScore = 0;

    responses.forEach(function (item) {
      item.keywords.forEach(function (keyword) {
        var normalizedKeyword = normalize(keyword);
        if (query.indexOf(normalizedKeyword) !== -1) {
          var score = normalizedKeyword.length;
          if (score > bestScore) {
            bestScore = score;
            bestMatch = item;
          }
        }
      });
    });

    return bestMatch;
  }

  function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function createMessage(text, type) {
    var message = document.createElement("div");
    message.className = "chat-message chat-message-" + type;
    message.setAttribute("role", type === "bot" ? "status" : "log");

    var bubble = document.createElement("div");
    bubble.className = "chat-bubble";
    bubble.innerHTML = text;
    message.appendChild(bubble);

    chatMessages.appendChild(message);
    scrollToBottom();
    return message;
  }

  function renderQuickReplies() {
    chatQuickReplies.innerHTML = "";

    quickReplies.forEach(function (reply) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "chat-quick-reply";
      button.textContent = reply.label;
      button.addEventListener("click", function () {
        handleUserMessage(reply.topic, reply.label);
      });
      chatQuickReplies.appendChild(button);
    });
  }

  function handleUserMessage(message, displayText) {
    createMessage(displayText || message, "user");
    chatInput.value = "";

    window.setTimeout(function () {
      var match = findResponse(message);
      createMessage(match ? match.answer : fallback, "bot");
      renderQuickReplies();
    }, 350);
  }

  function openChat() {
    chatPanel.hidden = false;
    chatToggle.setAttribute("aria-expanded", "true");
    chatInput.focus();
  }

  function closeChat() {
    chatPanel.hidden = true;
    chatToggle.setAttribute("aria-expanded", "false");
    chatToggle.focus();
  }

  chatToggle.addEventListener("click", function () {
    if (chatPanel.hidden) {
      openChat();
    } else {
      closeChat();
    }
  });

  chatClose.addEventListener("click", closeChat);

  chatForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var message = chatInput.value.trim();
    if (!message) {
      return;
    }
    handleUserMessage(message);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !chatPanel.hidden) {
      closeChat();
    }
  });

  createMessage(welcomeMessage, "bot");
  renderQuickReplies();
})();
