# Installation & Setup Guide

## System Requirements

- **OS:** Windows 10/11 (or Linux/Mac with Python 3.8+)
- **Python:** 3.8 or higher
- **RAM:** Minimum 4GB
- **Internet:** Required for Google Gemini API calls
- **Disk Space:** ~500MB for dependencies

## Step-by-Step Installation

### 1. Install Python (if not already installed)

**Windows:**
1. Download Python from [python.org](https://www.python.org/downloads/)
2. Run the installer
3. **IMPORTANT:** Check "Add Python to PATH"
4. Click "Install Now"

To verify: Open Command Prompt and run:
```bash
python --version
```

### 2. Clone or Download Project

Navigate to your project directory:
```bash
cd c:\Users\user\Documents\v2
```

### 3. Setup Virtual Environment (Recommended)

Create an isolated Python environment:

**Option A: Using Command Prompt**
```bash
python -m venv venv
venv\Scripts\activate
```

**Option B: Using PowerShell**
```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

### 4. Install Dependencies

```bash
pip install -r requirements.txt
```

This will install:
- Flask (web framework)
- google-generativeai (Gemini API)
- python-dotenv (environment variables)
- Werkzeug (file handling)
- Pillow (image processing)

### 5. Verify Installation

Check that all packages are installed:
```bash
pip list
```

You should see:
- Flask
- google-generativeai
- python-dotenv
- Werkzeug
- Pillow

## Running the Application

### Method 1: Using Python Command

```bash
python app.py
```

Output should show:
```
WARNING in app.runServer running on http://127.0.0.1:5000
Press CTRL+C to quit
```

### Method 2: Using Batch Script (Windows)

Double-click `run.bat` file

### Method 3: Using PowerShell Script

```powershell
.\setup.ps1
```

## Accessing the Application

Once the server is running, open your web browser and navigate to:

```
http://localhost:5000
```

You should see the "Room Design AI" interface with:
- Room Analyzer tab
- Chat Bot tab

## Configuration

### API Key Management

The API key is already configured in `config.py`, but you can manage it through:

**Option 1: Environment Variable (.env file)**
1. Create a `.env` file in the project root:
```
GOOGLE_API_KEY=your_api_key_here
FLASK_ENV=development
```

**Option 2: config.py**
Edit the `GOOGLE_API_KEY` in `config.py`

### Changing Server Port

If port 5000 is already in use, modify `app.py`:

```python
if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5001)  # Change 5000 to 5001
```

## Troubleshooting

### Issue: "Python is not recognized"
**Solution:**
- Reinstall Python and check "Add Python to PATH"
- Or use full path: `C:\Python311\python.exe app.py`

### Issue: "ModuleNotFoundError: No module named 'flask'"
**Solution:**
```bash
pip install -r requirements.txt
```
Make sure virtual environment is activated.

### Issue: "Port 5000 is already in use"
**Solution:**
1. Change port in `app.py` (see Configuration above)
2. Or kill the process using port 5000:
   ```bash
   netstat -ano | findstr :5000
   taskkill /PID <PID> /F
   ```

### Issue: "API Key Error"
**Solution:**
1. Verify API key is correct in `config.py`
2. Check internet connection
3. Verify API key has required permissions in Google Cloud Console
4. Check if API quotas have been exceeded

### Issue: "File upload fails"
**Solution:**
1. Check file format (PNG, JPG, GIF, WebP only)
2. Verify file size is under 50MB
3. Check `uploads` folder permissions
4. Try a different image

### Issue: "Gemini API not responding"
**Solution:**
1. Check internet connection
2. Verify API key is valid
3. Check Google Cloud Console for service status
4. Wait a few moments and try again

## Development & Debugging

### Enable Debug Mode

In `app.py`, set:
```python
app.run(debug=True)
```

Debug mode enables:
- Auto-reload on file changes
- Detailed error messages
- Interactive debugger

### View Logs

Logs are printed to console showing:
- API requests
- File uploads
- Gemini responses
- Errors and warnings

### Test API Endpoints

Use tools like Postman or cURL:

**Test Room Analysis:**
```bash
curl -X POST http://localhost:5000/api/analyze-room \
  -F "image=@room.jpg" \
  -F "description=Small bedroom"
```

**Test Chat:**
```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"How do I arrange a small bedroom?"}'
```

**Health Check:**
```bash
curl http://localhost:5000/health
```

## Production Deployment

### Before Deploying

1. **Change Flask Environment:**
   ```bash
   set FLASK_ENV=production
   ```

2. **Update Secret Key:**
   ```python
   # In config.py
   SECRET_KEY = 'your-production-secret-key'
   ```

3. **Disable Debug Mode:**
   ```python
   app.run(debug=False)
   ```

4. **Use Production Server:**
   ```bash
   pip install gunicorn
   gunicorn -w 4 -b 0.0.0.0:5000 app:app
   ```

### Deployment Platforms

**Heroku:**
```bash
pip install gunicorn
echo "web: gunicorn app:app" > Procfile
git push heroku main
```

**PythonAnywhere:**
1. Upload files via web interface
2. Set up virtual environment
3. Configure WSGI file
4. Set API key in environment variables

**Google Cloud:**
```bash
gcloud app deploy
```

Requires `app.yaml`:
```yaml
runtime: python39
env: standard
```

## Updating Dependencies

Check for updates:
```bash
pip list --outdated
```

Update specific package:
```bash
pip install --upgrade google-generativeai
```

Update all packages:
```bash
pip install -r requirements.txt --upgrade
```

## Security Best Practices

1. **Protect API Key:**
   - Never commit `.env` to git
   - Use environment variables in production
   - Rotate keys periodically

2. **Validate Inputs:**
   - File type checking ✓
   - File size limits ✓
   - Message validation ✓

3. **HTTPS:**
   - Use HTTPS in production
   - Configure SSL certificates

4. **Rate Limiting:**
   Consider adding rate limiting:
   ```bash
   pip install flask-limiter
   ```

## Uninstalling

To remove the application:

1. Delete the project folder
2. (Optional) Remove virtual environment: `rmdir venv`

## Getting Help

1. **Check logs:** Look at console output
2. **Read README.md:** Overview and features
3. **Review config.py:** Configuration options
4. **Check Google API docs:** https://ai.google.dev/

---

**Version:** 1.0  
**Last Updated:** December 2024
