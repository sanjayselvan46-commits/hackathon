# AI Room Design Assistant

A modern web application that uses Google Gemini AI to analyze room photos and provide intelligent furniture placement suggestions, combined with an interactive chatbot for design assistance.

## Features

✨ **Room Analysis**
- Upload room photos (PNG, JPG, GIF, WebP)
- Get AI-powered suggestions for furniture placement
- Receive recommendations based on room characteristics
- Optional: Describe your room for more personalized suggestions

💬 **Interactive Chatbot**
- Ask questions about interior design
- Get real-time responses from Google Gemini AI
- Share images for analysis during chat
- Mobile-friendly chat interface

📱 **Responsive Design**
- Fully responsive UI that works on desktop, tablet, and mobile
- Touch-friendly buttons and inputs
- Optimized image preview and chat experience

🚀 **Direct API Integration**
- Direct connection to Google Gemini API
- No local AI models needed
- Instant responses from cloud-based AI

## Project Structure

```
room-design-ai/
├── app.py                 # Flask application with API routes
├── requirements.txt       # Python dependencies
├── templates/
│   └── index.html        # Main HTML template
├── static/
│   ├── styles.css        # Responsive CSS styling
│   └── script.js         # Frontend JavaScript functionality
└── uploads/              # Temporary image storage
```

## Installation

### Prerequisites
- Python 3.8 or higher
- Google Gemini API key
- Modern web browser

### Setup Steps

1. **Clone or navigate to project directory**
```bash
cd c:\Users\user\Documents\v2
```

2. **Create a virtual environment** (optional but recommended)
```bash
python -m venv venv
venv\Scripts\activate
```

3. **Install dependencies**
```bash
pip install -r requirements.txt
```

4. **Run the application**
```bash
python app.py
```

5. **Access the application**
Open your web browser and go to:
```
http://localhost:5000
```

## Usage

### Room Analysis Tab

1. **Upload a room image**
   - Click the upload area or drag & drop an image
   - Supported formats: PNG, JPG, GIF, WebP (max 50MB)

2. **Add room description** (optional)
   - Describe your room's budget, style, or specific issues
   - Example: "Small bedroom with low budget, need storage solutions"

3. **Get AI suggestions**
   - Click "Get AI Suggestions" button
   - Wait for Gemini AI to analyze your room
   - View detailed recommendations for furniture placement

### Chat Bot Tab

1. **Ask questions**
   - Type any question about interior design
   - Press Enter or click send button

2. **Share images** (optional)
   - Click paperclip icon to attach an image
   - Ask questions about the image
   - AI will analyze and respond

3. **Get responses**
   - Receive instant replies from Gemini AI
   - Ask follow-up questions for clarification

## API Endpoints

### POST `/api/analyze-room`
Analyzes a room image and provides furniture suggestions.

**Parameters:**
- `image` (file): Room image file
- `description` (text, optional): Room description

**Response:**
```json
{
  "success": true,
  "analysis": "Detailed room analysis and suggestions...",
  "image_name": "room.jpg"
}
```

### POST `/api/chat`
General chatbot for design questions.

**Parameters:**
- `message` (string): User message

**Response:**
```json
{
  "success": true,
  "response": "AI response text..."
}
```

### POST `/api/chat-with-image`
Chat endpoint that accepts optional image attachment.

**Parameters:**
- `message` (string): User message
- `image` (file, optional): Image file

**Response:**
```json
{
  "success": true,
  "response": "AI response analyzing the image..."
}
```

## Technology Stack

- **Backend:** Flask (Python web framework)
- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **AI Model:** Google Gemini 1.5 Flash
- **File Handling:** Werkzeug
- **Image Processing:** Pillow (PIL)

## Configuration

### API Key
The Google Gemini API key is configured in `app.py`:
```python
API_KEY = "AIzaSyBW9rfwO0XZr5VfjqioyBWj4SIQgoZhMi0"
genai.configure(api_key=API_KEY)
```

### Upload Settings
- **Max file size:** 50MB
- **Allowed formats:** PNG, JPG, JPEG, GIF, WebP
- **Upload directory:** `./uploads/`

## Responsive Design Breakpoints

- **Desktop:** 1024px+ (full layout with side-by-side sections)
- **Tablet:** 768px-1023px (single column layout)
- **Mobile:** Below 768px (optimized touch interface)

## Troubleshooting

### Port Already in Use
If port 5000 is already in use, modify the port in `app.py`:
```python
if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5001)  # Use 5001 instead
```

### API Key Issues
- Verify the API key is valid and active
- Check if API quotas are not exceeded
- Ensure internet connection is stable

### Image Upload Errors
- Verify file format is supported
- Check file size is under 50MB
- Ensure upload permissions in the `uploads/` directory

### CORS Issues
If accessing from a different domain, add CORS headers:
```python
from flask_cors import CORS
CORS(app)
```

## Future Enhancements

- User authentication and history
- Saved room designs
- Multiple room analysis
- 3D room visualization
- Before/after comparison
- Export design suggestions as PDF
- Voice input for chat

## License

This project uses Google Generative AI API. Please review Google's terms of service.

## Support

For issues or questions, check:
1. API key validity
2. Internet connection
3. File format and size
4. Browser console for error messages

---

**Version:** 1.0  
**Created:** December 2024  
**Framework:** Flask + Gemini AI
