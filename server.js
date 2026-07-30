const http = require('http');
const app = require('./app');
const { mongooseConnect } = require('./config/mongoose');

const PORT = process.env.PORT || 5000;

// Create a new HTTP server
const server = http.createServer(app);

const startServer = async () => {
    try {
        await mongooseConnect();

        server.on('error', (error) => {
            throw error;
        });

        server.listen(PORT, () => {
            console.log(`Server listening on http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Server failed to start:", error.message);
    }
};

startServer();