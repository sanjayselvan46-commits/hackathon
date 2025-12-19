from flask import Flask, render_template, request, jsonify
import warnings
# Suppress deprecation warnings
warnings.filterwarnings('ignore', category=FutureWarning)
import google.generativeai as genai
import base64
import os
import logging
from werkzeug.utils import secure_filename
from pathlib import Path
from config import get_config

# Setup logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Initialize Flask app
app = Flask(__name__)

# Load configuration
env = os.getenv('FLASK_ENV', 'development')
app.config.from_object(get_config(env))

# Create uploads folder if it doesn't exist
Path(app.config['UPLOAD_FOLDER']).mkdir(exist_ok=True)

# Configure Google Gemini API
try:
    genai.configure(api_key=app.config['GOOGLE_API_KEY'])
    logger.info("Google Gemini API configured successfully")
except Exception as e:
    logger.error(f"Failed to configure Google Gemini API: {str(e)}")

# Initialize Gemini model
# Using gemini-pro which supports image and text in version 0.3.0
model = genai.GenerativeModel('gemini-pro')

# Allowed file extensions
ALLOWED_EXTENSIONS = app.config['ALLOWED_EXTENSIONS']

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def encode_image(image_path):
    """Encode image to base64 for API"""
    with open(image_path, 'rb') as image_file:
        return base64.standard_b64encode(image_file.read()).decode('utf-8')

@app.route('/')
def index():
    """Render main page"""
    return render_template('index.html')

@app.route('/api/analyze-room', methods=['POST'])
def analyze_room():
    """
    Analyze room image and provide furniture suggestions
    Expects: image file and optional text description
    """
    try:
        logger.info("Room analysis request received")
        
        if 'image' not in request.files:
            logger.warning("No image provided in request")
            return jsonify({'error': 'No image provided'}), 400
        
        file = request.files['image']
        if file.filename == '':
            logger.warning("Empty filename provided")
            return jsonify({'error': 'No file selected'}), 400
        
        if not allowed_file(file.filename):
            logger.warning(f"Invalid file type: {file.filename}")
            return jsonify({'error': 'Invalid file type. Allowed: png, jpg, jpeg, gif, webp'}), 400
        
        # Save file
        filename = secure_filename(file.filename)
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(filepath)
        logger.info(f"File saved: {filepath}")
        
        # Get optional text input
        description = request.form.get('description', '')
        
        # Read and encode image for API
        logger.info("Encoding image for Gemini API")
        image_base64 = encode_image(filepath)
        
        # Create prompt for room analysis
        prompt = f"""Analyze this room image and provide detailed suggestions for furniture placement and room improvement.

User description (if any): {description}

Please provide:
1. Current room analysis (size, lighting, style, existing furniture)
2. Specific furniture recommendations for each area
3. Best placement locations for each furniture item
4. Color and design suggestions
5. Space optimization tips

Format your response clearly with sections and bullet points."""
        
        # Get response from Gemini
        logger.info("Requesting analysis from Gemini AI")
        try:
            response = model.generate_content([
                prompt,
                {
                    'mime_type': 'image/jpeg',
                    'data': image_base64
                }
            ])
            analysis = response.text
            logger.info("Analysis completed successfully")
        except Exception as e:
            logger.error(f"Gemini API error: {str(e)}")
            raise
        
        return jsonify({
            'success': True,
            'analysis': analysis,
            'image_name': filename
        })
    
    except Exception as e:
        logger.error(f"Error in room analysis: {str(e)}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/chat', methods=['POST'])
def chat():
    """
    General chatbot for help and questions
    """
    try:
        data = request.get_json()
        user_message = data.get('message', '')
        logger.info(f"Chat request: {user_message[:50]}...")
        
        if not user_message:
            logger.warning("Empty message received")
            return jsonify({'error': 'No message provided'}), 400
        
        # Create context-aware prompt
        prompt = f"""You are a helpful interior design and room decoration assistant. 
        A user is asking for help with room decoration, furniture placement, or general advice.
        
        User question: {user_message}
        
        Provide a helpful, detailed response with practical suggestions."""
        
        logger.info("Requesting response from Gemini AI")
        response = model.generate_content(prompt)
        logger.info("Chat response generated successfully")
        
        return jsonify({
            'success': True,
            'response': response.text
        })
    
    except Exception as e:
        logger.error(f"Error in chat: {str(e)}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/chat-with-image', methods=['POST'])
def chat_with_image():
    """
    Chat endpoint that can include an image
    """
    try:
        message = request.form.get('message', '')
        logger.info(f"Chat with image request: {message[:50]}...")
        
        if not message:
            logger.warning("Empty message in chat-with-image")
            return jsonify({'error': 'No message provided'}), 400
        
        content = [message]
        
        # Check if image is provided
        if 'image' in request.files:
            file = request.files['image']
            if file and allowed_file(file.filename):
                filename = secure_filename(file.filename)
                filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
                file.save(filepath)
                logger.info(f"Image saved for chat: {filepath}")
                
                # Encode image for API
                logger.info("Encoding image for Gemini API")
                image_base64 = encode_image(filepath)
                content.append({
                    'mime_type': 'image/jpeg',
                    'data': image_base64
                })
        
        logger.info("Requesting analysis from Gemini AI")
        try:
            response = model.generate_content(content)
            logger.info("Analysis completed successfully")
        except Exception as e:
            logger.error(f"Gemini API error: {str(e)}")
            raise
        
        return jsonify({
            'success': True,
            'response': response.text
        })
    
    except Exception as e:
        logger.error(f"Error in chat-with-image: {str(e)}")
        return jsonify({'error': str(e)}), 500

@app.route('/health')
def health():
    """Health check endpoint"""
    logger.info("Health check performed")
    return jsonify({'status': 'ok'})

if __name__ == '__main__':
    logger.info("Starting Room Design AI Flask Application")
    logger.info(f"Environment: {env}")
    logger.info(f"Upload folder: {app.config['UPLOAD_FOLDER']}")
    logger.info(f"Max file size: {app.config['MAX_CONTENT_LENGTH'] / (1024*1024):.0f}MB")
    logger.info("Server will be available at http://localhost:5000")
    app.run(debug=True, host='0.0.0.0', port=5000)
