# 🎯 Quick Reference Guide

## File Locations
```
c:\Users\user\Documents\v2\
├── app.py                    ← Main application
├── config.py                 ← Settings & API key
├── requirements.txt          ← Dependencies
├── templates/index.html      ← Web interface
├── static/styles.css         ← Styling
├── static/script.js          ← Frontend code
└── uploads/                  ← Temporary files
```

## Installation (30 seconds)
```bash
cd c:\Users\user\Documents\v2
pip install -r requirements.txt
python app.py
```

## Access URL
```
http://localhost:5000
```

## Features
| Feature | How to Use |
|---------|-----------|
| **Analyze Room** | Tab 1 → Upload image → Get suggestions |
| **Chat** | Tab 2 → Type message → Get response |
| **Image in Chat** | Paperclip icon → Select image → Chat |

## API Key
```
Already configured: AIzaSyBW9rfwO0XZr5VfjqioyBWj4SIQgoZhMi0
Location: config.py
```

## If Something Goes Wrong

**Can't run Python?**
- Install Python from python.org
- Add to PATH during installation

**ModuleNotFoundError?**
- Run: `pip install -r requirements.txt`

**Port 5000 in use?**
- Edit app.py, change port number
- Or: `taskkill /PID <pid> /F`

**Image upload fails?**
- Must be PNG, JPG, GIF, or WebP
- Under 50MB

**No API response?**
- Check internet connection
- Verify API key in config.py
- Check Google API status

## Commands

```bash
# Install dependencies
pip install -r requirements.txt

# Start server
python app.py

# Test API
curl http://localhost:5000/health

# Kill server
Ctrl+C

# Check Python
python --version
```

## UI Components

**Room Analyzer:**
- Upload area (drag & drop or click)
- Image preview with clear button
- Room description textarea
- Analyze button
- Results display

**Chatbot:**
- Chat message history
- Input field
- Image attachment button
- Send button

## Responsive Design
- **Desktop (1024px+):** Two-column layout
- **Tablet (768px):** Single column
- **Mobile (<768px):** Mobile optimized

## Supported Image Formats
- PNG (.png)
- JPEG (.jpg, .jpeg)
- GIF (.gif)
- WebP (.webp)

## Max File Size
- 50 MB

## Model Used
- Google Gemini 1.5 Flash

## API Endpoints

```
POST /api/analyze-room
- image: file
- description: optional text

POST /api/chat
- message: text

POST /api/chat-with-image
- message: text
- image: optional file

GET /health
```

## Configuration Files
- **config.py** → Settings & API key
- **.env** → Environment variables (optional)
- **app.py** → Flask app & routes
- **requirements.txt** → Python packages

## Important Directories
- **templates/** → HTML files
- **static/** → CSS & JavaScript
- **uploads/** → Temp image storage

## Documentation
- **README.md** → Features overview
- **INSTALLATION.md** → Setup steps
- **PROJECT_SUMMARY.md** → Complete info
- **SETUP_CHECKLIST.md** → Verification

## Port Configuration
Default: **5000**
Change in `app.py`:
```python
app.run(debug=True, host='0.0.0.0', port=5001)
```

## Debug Mode
- Enabled by default
- Auto-reloads on code change
- Detailed error messages
- Set to `False` for production

## File Size Calculation
- Max: 50 MB = 52,428,800 bytes
- Change in `config.py`:
```python
MAX_CONTENT_LENGTH = 52428800
```

## Network Settings
- **Host:** 0.0.0.0 (all interfaces)
- **Port:** 5000 (default)
- **Accessible from:** localhost, 127.0.0.1, machine IP

## Browser Requirements
- Modern browser (Chrome, Firefox, Safari, Edge)
- JavaScript enabled
- Cookies enabled (for sessions)
- Local storage (for client-side features)

## Keyboard Shortcuts
- **Enter in chat:** Send message
- **Shift+Enter in textarea:** New line
- **Ctrl+C in terminal:** Stop server

## Mobile Features
- Touch-friendly buttons
- Optimized input fields
- Responsive images
- Fast loading
- Minimal data usage

## Common Ports Already in Use
- 8000, 8080, 3000, 8888 → Change to 5000+ or kill process
- Check: `netstat -ano | findstr :<port>`
- Kill: `taskkill /PID <pid> /F`

## Environment Variables
```
GOOGLE_API_KEY=your_key
FLASK_ENV=development
SERVER_PORT=5000
MAX_UPLOAD_SIZE=52428800
```

## Production Considerations
1. Set `FLASK_ENV=production`
2. Disable `debug=True`
3. Use environment variables for secrets
4. Add HTTPS/SSL
5. Use production WSGI server
6. Add rate limiting
7. Setup monitoring/logging

## Performance Tips
1. Compress images before upload
2. Use WebP format when possible
3. Clear browser cache if needed
4. Use broadband internet
5. Close unused browser tabs

## Maintenance
- Clear uploads/ folder periodically
- Monitor disk space
- Check logs for errors
- Update dependencies: `pip install -r requirements.txt --upgrade`

## Useful Links
- Python: https://www.python.org/
- Flask: https://flask.palletsprojects.com/
- Google AI: https://ai.google.dev/
- Gemini: https://ai.google.dev/docs

## Version Info
- **App Version:** 1.0
- **Python:** 3.8+
- **Flask:** 2.3.3+
- **Google AI SDK:** 0.3.0+

## Testing Commands
```bash
# Health check
curl http://localhost:5000/health

# Chat test
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Hello"}'

# Room analysis (with image)
curl -X POST http://localhost:5000/api/analyze-room \
  -F "image=@room.jpg" \
  -F "description=test"
```

## Troubleshooting Checklist
- [ ] Python installed & in PATH
- [ ] Dependencies installed
- [ ] Port available
- [ ] Internet connected
- [ ] API key valid
- [ ] Browser supports JavaScript
- [ ] Image file valid format
- [ ] File under 50MB
- [ ] Uploads folder writable
- [ ] No firewall blocking

---

**Quick Start:** `python app.py` → Open `http://localhost:5000` → Use AI!

**Version:** 1.0 | **Status:** ✅ Ready to Use
