const http = require('http');
const fs = require('fs');
const path = require('path');
const { handleGuideRequest, getGuideOptions } = require('./src/guidance');
require('dotenv').config();

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.jsx': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
};

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(JSON.stringify(data));
}

function serveStaticFile(requestUrl, res) {
  const pathname = requestUrl === '/' ? '/index.html' : requestUrl;
  const normalizedPath = path.posix.normalize(pathname);
  const relativePath = normalizedPath.replace(/^\/+/, '');
  const filePath = path.join(PUBLIC_DIR, relativePath);

  if (!filePath.startsWith(PUBLIC_DIR)) {
    sendJson(res, 403, { error: 'Forbidden' });
    return;
  }

  fs.readFile(filePath, (error, content) => {
    if (error) {
      if (error.code === 'ENOENT') {
        sendJson(res, 404, { error: 'Not found' });
        return;
      }

      console.error('Static file error:', error);
      sendJson(res, 500, { error: 'Failed to load file' });
      return;
    }

    const extension = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[extension] || 'text/plain; charset=utf-8',
      'Cache-Control': extension === '.html' ? 'no-store' : 'public, max-age=300',
    });
    res.end(content);
  });
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';

    req.on('data', chunk => {
      body += chunk;
      if (body.length > 1e6) {
        reject(new Error('Request body too large'));
        req.destroy();
      }
    });

    req.on('end', () => resolve(body));
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

  if (req.method === 'GET' && url.pathname === '/api/health') {
    sendJson(res, 200, {
      status: 'ok',
      service: 'election-guidance-assistant',
      timestamp: new Date().toISOString(),
    });
    return;
  }

  if (req.method === 'GET' && url.pathname === '/api/branches') {
    sendJson(res, 200, {
      options: getGuideOptions(),
      updatedAt: new Date().toISOString(),
    });
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/guide') {
    try {
      const rawBody = await readBody(req);
      const payload = rawBody ? JSON.parse(rawBody) : {};
      const response = handleGuideRequest(payload);

      console.log('[guide]', JSON.stringify({
        branch: response.branch,
        confidence: response.confidence,
        topic: payload.topic || null,
        location: payload.location || null,
        timestamp: new Date().toISOString(),
      }));

      sendJson(res, 200, response);
    } catch (error) {
      console.error('API error:', error);
      sendJson(res, 400, {
        branch: 'fallback',
        error: 'Invalid request payload',
        message: 'Send a valid topic, question, or location to continue.',
        options: getGuideOptions(),
      });
    }
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/chat') {
    try {
      const rawBody = await readBody(req);
      const payload = rawBody ? JSON.parse(rawBody) : {};
      
      const messages = payload.messages || [];
      
      // Convert standard messages to Gemini format
      const geminiContents = messages.map(m => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
      }));

      const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
      const responseData = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemma-4-31b-it:generateContent?key=${apiKey}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: "You are a helpful, friendly AI assistant designed to simplify the election process for users. Provide clear, accurate information and use emojis to keep the tone engaging." }]
          },
          contents: geminiContents,
          tools: [{ googleSearch: {} }]
        })
      });

      const data = await responseData.json();
      
      if (!responseData.ok) {
        console.error('Gemini API Error:', data);
        return sendJson(res, responseData.status, { error: 'Gemini API Error', details: data });
      }
      
      let textResponse = "No response generated.";
      if (data && data.candidates && data.candidates.length > 0 && data.candidates[0].content && data.candidates[0].content.parts.length > 0) {
        textResponse = data.candidates[0].content.parts[0].text;
      }
      
      sendJson(res, 200, { response: textResponse });
    } catch (error) {
      console.error('Chat API error:', error);
      sendJson(res, 500, { error: 'Failed to communicate with AI service', details: error.message });
    }
    return;
  }

  if (req.method === 'GET') {
    serveStaticFile(url.pathname, res);
    return;
  }

  sendJson(res, 405, { error: 'Method not allowed' });
});

// For Vercel deployment, export the server as a handler
if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`Election guidance assistant running at http://localhost:${PORT}`);
  });
} else {
  module.exports = server;
}
