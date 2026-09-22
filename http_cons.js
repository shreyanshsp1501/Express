// const http = require('http');

// const server = http.createServer((req, res) => {

//     if (req.method === "GET" && req.url === "/") {
//         res.end("GET Request");
//     }

//     else if (req.method === "POST" && req.url === "/") {
//         res.end("POST Request");
//     }

//     else if (req.method === "PATCH" && req.url === "/users") {
//         res.end("PATCH Request");
//     }

// });

// server.listen(3000, () => {
//     console.log("Server is running at PORT: 3000");
// });


const http = require('http');

const server = http.createServer((req, res) => {

    if (req.method === "GET" && req.url === "/") {
        res.end("GET Request");
    }

    else if (req.method === "POST" && req.url === "/") {
        res.end("POST Request");
    }

    else if (req.method === "PATCH" && req.url === "/users") {
        res.end("PATCH Request");
    }

    else {
        res.end("Page Not Found");
    }
});

server.listen(3001, () => {
    console.log("HTTP Server running on port 3001");
});

