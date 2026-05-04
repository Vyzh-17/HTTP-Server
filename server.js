const http = require('http');
const fs = require('fs');

let users = ["Alice", "Bob"];

const server = http.createServer((req, res) => {
    
    // Serve the React UI HTML file
    if (req.method === 'GET' && req.url === '/') {
        res.end(fs.readFileSync('index.html'));
    }
    
    // Handle GET Request -> Return all user details
    else if (req.method === 'GET' && req.url === '/users') {
        res.end(`User details retrieved: Currently we have ${users.join(", ")} in our system.`);
    }
    
    // Handle POST Request -> Save user and return confirmation
    else if (req.method === 'POST' && req.url === '/users') {
        let body = '';
        req.on('data', chunk => { body += chunk.toString(); });
        
        req.on('end', () => {
            const parsedData = JSON.parse(body);
            users.push(parsedData.name); 
            res.end(`User details added: Welcome to the system, ${parsedData.name}!`);
        });
    }

});

server.listen(3000, () => console.log("Server running on port 3000"));
