document.addEventListener('DOMContentLoaded', function() {
    const chatbotButton = document.getElementById('chatbotButton');
    const chatbotWindow = document.getElementById('chatbotWindow');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotSend = document.getElementById('chatbotSend');
    const chatbotMessages = document.getElementById('chatbotMessages');
    
    // Toggle chatbot window
    chatbotButton.addEventListener('click', function() {
        chatbotWindow.style.display = chatbotWindow.style.display === 'flex' ? 'none' : 'flex';
        if (chatbotWindow.style.display === 'flex') {
            chatbotInput.focus();
        }
    });
    
    // Close chatbot window
    chatbotClose.addEventListener('click', function() {
        chatbotWindow.style.display = 'none';
    });
    
    // Send message
    function sendMessage() {
        const message = chatbotInput.value.trim();
        if (message) {
            // Add user message
            addMessage(message, 'user-message');
            chatbotInput.value = '';
            
            // Process the message and get a response
            setTimeout(() => {
                const response = getBotResponse(message, window.location.pathname);
                addMessage(response, 'bot-message');
            }, 500);
        }
    }
    
    chatbotSend.addEventListener('click', sendMessage);
    chatbotInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // Add message to chat
    function addMessage(text, className) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', className);
        messageDiv.textContent = text;
        chatbotMessages.appendChild(messageDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }
    
    // Get bot response based on user input and current page
    function getBotResponse(message, currentPath) {
        message = message.toLowerCase();
        
        // Common responses across all pages
        if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
            return 'Hello! How can I help you today?';
        } else if (message.includes('help')) {
            return 'I can help you navigate the platform, answer questions about features, and provide guidance. What would you like to know?';
        } else if (message.includes('thank')) {
            return "You're welcome! Is there anything else I can help you with?";
        }
        
        // Page-specific responses
        if (currentPath.includes('/security/')) {
            return getSecurityResponses(message);
        } else if (currentPath.includes('/social/')) {
            return getSocialMediaResponses(message);
        } else if (currentPath.includes('/automation/')) {
            return getAutomationResponses(message);
        } else if (currentPath.includes('/website/')) {
            return getWebsiteResponses(message);
        } else {
            // Home page or unknown page
            return getGeneralResponses(message);
        }
    }
    
    // Security-specific responses
    function getSecurityResponses(message) {
        if (message.includes('incident') && (message.includes('report') || message.includes('create'))) {
            return 'To report a new security incident, click on the "Report Incident" button at the top of the page. Make sure to include all relevant details about the incident.';
        } else if (message.includes('severity')) {
            return 'Incidents are classified by severity: Low, Medium, High, and Critical. Critical incidents require immediate attention and escalation.';
        } else if (message.includes('status')) {
            return 'Incident statuses include: Open, In Progress, Under Investigation, Resolved, and Closed. You can filter incidents by status using the dropdown menu.';
        } else if (message.includes('type')) {
            return 'Common incident types include: Data Breach, Malware, Phishing, DDoS Attack, Unauthorized Access, and Policy Violation.';
        } else if (message.includes('policy')) {
            return 'Security policies define the rules and procedures for maintaining security. You can view all policies in the Security Policies section.';
        } else if (message.includes('audit')) {
            return 'Security audits help ensure compliance with security policies and identify potential vulnerabilities. You can view audit reports in the Security Audits section.';
        } else if (message.includes('data protection')) {
            return 'Data protection measures help safeguard sensitive information. You can view data protection details in the Data Protection section.';
        } else {
            return 'I don\'t have specific information about that security topic. Try asking about incidents, policies, audits, or data protection.';
        }
    }
    
    // Social Media-specific responses
    function getSocialMediaResponses(message) {
        if (message.includes('platform')) {
            return 'You can manage your social media platforms in the Platforms section. Add new platforms, update existing ones, or view platform details.';
        } else if (message.includes('strategy') || message.includes('content')) {
            return 'Content strategies help plan and organize your social media content. You can create and manage strategies in the Content Strategies section.';
        } else if (message.includes('kpi')) {
            return 'Key Performance Indicators (KPIs) help measure the success of your social media efforts. Track metrics like engagement, reach, and conversions.';
        } else if (message.includes('schedule') || message.includes('post')) {
            return 'You can schedule posts and manage your content calendar in the Content Calendar section.';
        } else {
            return 'I don\'t have specific information about that social media topic. Try asking about platforms, content strategies, or KPIs.';
        }
    }
    
    // Industrial Automation-specific responses
    function getAutomationResponses(message) {
        if (message.includes('iot') || message.includes('device')) {
            return 'You can manage IoT devices in the IoT Devices section. Add new devices, monitor their status, and view collected data.';
        } else if (message.includes('plc') || message.includes('program')) {
            return 'PLC programs control industrial automation processes. You can manage PLC programs in the PLC Programs section.';
        } else if (message.includes('data') || message.includes('monitor')) {
            return 'Monitor real-time data from your IoT devices and PLCs in the Monitoring Dashboard.';
        } else {
            return 'I don\'t have specific information about that automation topic. Try asking about IoT devices, PLC programs, or data monitoring.';
        }
    }
    
    // Website Structure-specific responses
    function getWebsiteResponses(message) {
        if (message.includes('link')) {
            return 'You can manage website links in the Links section. Add new links, update existing ones, or view link details.';
        } else if (message.includes('url')) {
            return 'URL management helps organize and track your website URLs. You can manage URLs in the URLs section.';
        } else if (message.includes('sitemap')) {
            return 'Sitemaps help search engines index your website. You can manage sitemaps in the Sitemaps section.';
        } else {
            return 'I don\'t have specific information about that website topic. Try asking about links, URLs, or sitemaps.';
        }
    }
    
    // General responses for home page or unknown pages
    function getGeneralResponses(message) {
        if (message.includes('feature') || message.includes('section')) {
            return 'Our platform offers features for Website Structure, Industrial Automation, Social Media, and Security. Which area would you like to explore?';
        } else if (message.includes('website') || message.includes('structure')) {
            return 'The Website Structure section helps you manage links, URLs, and sitemaps. Click on "Website Structure" in the navigation menu to access it.';
        } else if (message.includes('automation') || message.includes('industrial')) {
            return 'The Industrial Automation section helps you manage IoT devices and PLC programs. Click on "Industrial Automation" in the navigation menu to access it.';
        } else if (message.includes('social') || message.includes('media')) {
            return 'The Social Media section helps you manage platforms, content strategies, and KPIs. Click on "Social Media" in the navigation menu to access it.';
        } else if (message.includes('security')) {
            return 'The Security section helps you manage incidents, policies, audits, and data protection. Click on "Security" in the navigation menu to access it.';
        } else {
            return 'I don\'t have specific information about that. Try asking about our platform features, website structure, industrial automation, social media, or security.';
        }
    }
});