const http = require('http');

require("dotenv").config();

const PORT = process.env.PORT || 3500;

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');

    if(req.url === "/") {
        res.end(JSON.stringify({ message: "Welcome to the Home Page" }));
    } else if(req.url === "/about") {
        res.end(JSON.stringify({ message: "This is the About Page" }));
    } else if(req.url === "/contact") {
        res.end(JSON.stringify({ message: "This is the Contact Page" }));
    } else if(req.url === "/technology") {
        res.end(JSON.stringify({ message: "This is the Technology Page" }));
    } else {
        res.statusCode = 404;
        res.end(JSON.stringify({ message: "Page Not Found" }));
    }
});

server.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});

// available ports in FE 3000 - 5000
// available ports in BE 6800 - 9000