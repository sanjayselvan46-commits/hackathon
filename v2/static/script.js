// Global variables
let selectedImage = null;
let selectedChatImage = null;

// DOM Elements
const uploadArea = document.getElementById('uploadArea');
const imageInput = document.getElementById('imageInput');
const imagePreview = document.getElementById('imagePreview');
const previewImg = document.getElementById('previewImg');
const clearBtn = document.getElementById('clearBtn');
const descriptionInput = document.getElementById('description');
const analyzeBtn = document.getElementById('analyzeBtn');
const loadingSpinner = document.getElementById('loadingSpinner');
const analysisResults = document.getElementById('analysisResults');
const analysisText = document.getElementById('analysisText');
const newAnalysisBtn = document.getElementById('newAnalysisBtn');

const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');
const chatMessages = document.getElementById('chatMessages');
const attachImageBtn = document.getElementById('attachImageBtn');
const chatImageInput = document.getElementById('chatImageInput');
const chatImagePreview = document.getElementById('chatImagePreview');
const chatImg = document.getElementById('chatImg');
const removeChatImage = document.getElementById('removeChatImage');

const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

// ============================================
// TAB SWITCHING
// ============================================
tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const tabName = btn.dataset.tab;
        
        // Remove active class from all buttons and contents
        tabButtons.forEach(b => b.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        // Add active class to clicked button and corresponding content
        btn.classList.add('active');
        document.getElementById(tabName).classList.add('active');
    });
});

// ============================================
// ROOM ANALYZER FUNCTIONALITY
// ============================================

// Drag and drop for upload area
uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.style.background = 'rgba(99, 102, 241, 0.1)';
    uploadArea.style.borderColor = '#8b5cf6';
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.style.background = '#f9fafb';
    uploadArea.style.borderColor = '#6366f1';
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.style.background = '#f9fafb';
    uploadArea.style.borderColor = '#6366f1';
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleImageSelect(files[0]);
    }
});

// Click to upload
uploadArea.addEventListener('click', () => {
    imageInput.click();
});

imageInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        handleImageSelect(e.target.files[0]);
    }
});

function handleImageSelect(file) {
    // Validate file type
    if (!['image/png', 'image/jpeg', 'image/gif', 'image/webp'].includes(file.type)) {
        alert('Please select a valid image file (PNG, JPG, GIF, or WebP)');
        return;
    }
    
    // Validate file size (max 50MB)
    if (file.size > 50 * 1024 * 1024) {
        alert('File size must be less than 50MB');
        return;
    }
    
    selectedImage = file;
    
    // Show preview
    const reader = new FileReader();
    reader.onload = (e) => {
        previewImg.src = e.target.result;
        imagePreview.classList.remove('hidden');
        uploadArea.style.display = 'none';
    };
    reader.readAsDataURL(file);
}

// Clear image
clearBtn.addEventListener('click', () => {
    selectedImage = null;
    imageInput.value = '';
    imagePreview.classList.add('hidden');
    uploadArea.style.display = 'block';
});

// Analyze button
analyzeBtn.addEventListener('click', analyzeRoom);

async function analyzeRoom() {
    if (!selectedImage) {
        alert('Please select an image first');
        return;
    }
    
    // Create FormData
    const formData = new FormData();
    formData.append('image', selectedImage);
    
    const description = descriptionInput.value.trim();
    if (description) {
        formData.append('description', description);
    }
    
    try {
        // Show loading
        loadingSpinner.classList.remove('hidden');
        analysisResults.classList.add('hidden');
        
        const response = await fetch('/api/analyze-room', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || 'Failed to analyze room');
        }
        
        // Display results
        analysisText.innerHTML = formatAnalysisText(data.analysis);
        loadingSpinner.classList.add('hidden');
        analysisResults.classList.remove('hidden');
        
    } catch (error) {
        loadingSpinner.classList.add('hidden');
        alert('Error: ' + error.message);
    }
}

function formatAnalysisText(text) {
    // Convert markdown-like formatting to HTML
    return text
        .split('\n')
        .map(line => {
            line = line.trim();
            if (!line) return '<p></p>';
            
            // Bold text
            line = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
            line = line.replace(/__(.*?)__/g, '<strong>$1</strong>');
            
            // Numbers and bullet points
            if (line.match(/^\d+\./)) {
                return '<li>' + line + '</li>';
            }
            if (line.startsWith('- ') || line.startsWith('• ')) {
                return '<li>' + line.substring(2) + '</li>';
            }
            
            return '<p>' + line + '</p>';
        })
        .join('')
        .replace(/(<li>.*?<\/li>)/s, '<ul>$1</ul>')
        .replace(/<\/ul><ul>/g, '');
}

// New analysis button
newAnalysisBtn.addEventListener('click', () => {
    selectedImage = null;
    imageInput.value = '';
    descriptionInput.value = '';
    imagePreview.classList.add('hidden');
    uploadArea.style.display = 'block';
    analysisResults.classList.add('hidden');
    loadingSpinner.classList.add('hidden');
});

// ============================================
// CHAT BOT FUNCTIONALITY
// ============================================

// Chat input submission
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

sendBtn.addEventListener('click', sendMessage);

// Attach image for chat
attachImageBtn.addEventListener('click', () => {
    chatImageInput.click();
});

chatImageInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        handleChatImageSelect(e.target.files[0]);
    }
});

function handleChatImageSelect(file) {
    if (!['image/png', 'image/jpeg', 'image/gif', 'image/webp'].includes(file.type)) {
        alert('Please select a valid image file');
        return;
    }
    
    if (file.size > 50 * 1024 * 1024) {
        alert('File size must be less than 50MB');
        return;
    }
    
    selectedChatImage = file;
    
    // Show preview
    const reader = new FileReader();
    reader.onload = (e) => {
        chatImg.src = e.target.result;
        chatImagePreview.classList.add('active');
    };
    reader.readAsDataURL(file);
}

removeChatImage.addEventListener('click', () => {
    selectedChatImage = null;
    chatImageInput.value = '';
    chatImagePreview.classList.remove('active');
});

async function sendMessage() {
    const message = chatInput.value.trim();
    
    if (!message) {
        alert('Please type a message');
        return;
    }
    
    // Add user message to chat
    addChatMessage(message, 'user');
    chatInput.value = '';
    
    try {
        let response;
        
        if (selectedChatImage) {
            // Send message with image
            const formData = new FormData();
            formData.append('message', message);
            formData.append('image', selectedChatImage);
            
            response = await fetch('/api/chat-with-image', {
                method: 'POST',
                body: formData
            });
            
            selectedChatImage = null;
            chatImageInput.value = '';
            chatImagePreview.classList.remove('active');
        } else {
            // Send text-only message
            response = await fetch('/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ message })
            });
        }
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || 'Failed to send message');
        }
        
        // Add bot response to chat
        addChatMessage(data.response, 'bot');
        
    } catch (error) {
        addChatMessage('Sorry, I encountered an error: ' + error.message, 'bot');
    }
}

function addChatMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.innerHTML = formatChatText(text);
    
    messageDiv.appendChild(contentDiv);
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function formatChatText(text) {
    // Convert markdown-like formatting to HTML
    return text
        .split('\n')
        .map(line => {
            line = line.trim();
            if (!line) return '<br>';
            
            // Bold text
            line = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
            line = line.replace(/__(.*?)__/g, '<strong>$1</strong>');
            
            // Code
            line = line.replace(/`([^`]+)`/g, '<code>$1</code>');
            
            return line;
        })
        .join('<br>');
}

// Add welcome message if chat is empty
function initializeChat() {
    const messages = chatMessages.querySelectorAll('.message');
    if (messages.length === 0) {
        addChatMessage("Hello! I'm your AI design assistant. Ask me anything about interior design, furniture placement, or room improvement. I can also analyze photos if you share them!", 'bot');
    }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    initializeChat();
});

// Prevent form submission with Enter in description
descriptionInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
        analyzeRoom();
    }
});

console.log('Room Design AI loaded successfully!');
