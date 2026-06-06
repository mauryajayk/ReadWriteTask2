const express = require('express'); // Import express
const bodyParser = require('body-parser'); // Import body-parser
const fs = require('fs'); // Import fs (file system)

const app = express(); // Create an express application
const PORT = 3000; // Define the port number

app.use(bodyParser.urlencoded({ extended: true })); // Use body-parser to parse URL-encoded data

// Serve the HTML form
app.get('/', (req, res) => {
    fs.readFile('message.txt', 'utf8', (err, data) => {
        if (err) {
            console.error(err); // Log error if reading fails
            return res.sendStatus(500); // Send 500 status if error occurs
        }
        const messages = data ? data.split('\n').filter(Boolean) : []; // Split messages into an array
        // Render the form with messages
        res.send(`
            <h1>Messages</h1>
            <div>${messages.map(msg => `<p>${msg}</p>`).join('')}</div>
            <form action="/submit" method="POST">
                <input type="text" name="message" required>
                <button type="submit">Submit</button>
            </form>
        `); // Send HTML response
    });
});

// Handle form submission
app.post('/submit', (req, res) => {
    const message = req.body.message; // Get the message from the form
    fs.appendFile('message.txt', message + '\n', (err) => {
        if (err) {
            console.error(err); // Log error if appending fails
            return res.sendStatus(500); // Send 500 status if error occurs
        }
        res.redirect(302, '/'); // Redirect to the form with a 302 response
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`); // Log server status
});