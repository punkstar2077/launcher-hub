const http = require('http');

class SimpleAPI {
    constructor(port = 23000, token = null) {
        this.port = port;
        this.httpServer = null;
        this.isRunning = false;
        this.loginToken = token;
    }

    handleRequest(req, res) {
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

        if (req.method === 'OPTIONS') {
            res.writeHead(204);
            res.end();
            return;
        }

        if (req.url === '/api' && req.method === 'POST') {
            console.log('API llamada');

            if (this.loginToken == null) {
                res.writeHead(401);
                res.end('Unauthorized');
                return;
            }

            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ 
                token: this.loginToken
            }));
            return;
        }

        res.writeHead(404);
        res.end('Not Found');
    }

    start() {
        return new Promise((resolve, reject) => {
            if (this.isRunning) { resolve(true); return; }

            this.httpServer = http.createServer((req, res) => {
                this.handleRequest(req, res);
            });
            
            this.httpServer.listen(this.port, 'localhost', (error) => {
                if (error) {
                    console.error(`[API] Error:`, error.message);
                    reject(error);
                    return;
                }
                
                this.isRunning = true;
                console.log(`[API] Activo`);
                resolve(true);
            });
        });
    }

    setToken(token) {
        this.loginToken = token;
    }

    stop() {
        return new Promise((resolve) => {
            if (!this.httpServer || !this.isRunning) {
                resolve(true);
                return;
            }
            
            this.httpServer.close((error) => {
                if (error) {
                    console.error('Error deteniendo API:', error);
                } else {
                    console.log('[API] Electron detenida');
                    this.isRunning = false;
                }
                resolve(true);
            });
        });
    }
}

module.exports = SimpleAPI;