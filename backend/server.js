require('dotenv').config();
const app = require('./src/app');
const connectDB = require('./src/db/db');
connectDB();

console.log("PRIVATE KEY:", process.env.IMAGEKIT_PRIVATE_KEY);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`running on port ${PORT}`);
}) 
