// importing express to create a server
const express = require('express');
// importing function connectToDB so that mongoose can connect to the server
const connectToDB = require('./config/database');
// importing dotenv config for using enviroment variable
require('dotenv').config();
// importing user Route
const userRoutes = require('./routes/User');
// importing payment Route
const paymentRoute = require('./routes/Payments');
// importing contact route
const contactRoute = require('./routes/Contact');
// importing profile Route
const profileRoute = require('./routes/Profile');
// importing course route
const courseRoute = require('./routes/Course');
// importing cloudinary connect 
const { cloudinaryConnect } = require('./config/cloudinary');
// importing cors
const cors = require('cors');
// importing express file uploader for uploading file 
const fileUploader = require('express-fileupload');
// importing cookie-parser to parse the cookie
const cookieParser = require('cookie-parser');

// creating an instance of express 
const app = express();
// fetching environment variable for port 
const port = process.env.PORT || 4000;

// adding express json middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// adding cookieParser middleware
app.use(cookieParser());
// adding cors middleware
const allowedOrigins = [
    "http://localhost:5173",
    "https://scholae-an-edtech-platform.vercel.app",
    "https://scholae.vercel.app",
    ...(process.env.FRONTEND_URL ? [process.env.FRONTEND_URL.replace(/\/+$/, "")] : []),
];

app.use(
    cors({
        origin: (origin, callback) => {
            const normalizedOrigin = origin ? origin.replace(/\/+$/, "") : origin;
            if (
                !normalizedOrigin ||
                allowedOrigins.includes(normalizedOrigin) ||
                /^https:\/\/scholae[a-z0-9-]*\.vercel\.app$/i.test(normalizedOrigin)
            ) {
                return callback(null, true);
            }
            return callback(new Error("Not allowed by CORS"));
        },
        credentials: true,
    })
);
// adding file uploader middleware
app.use(fileUploader({ useTempFiles: true, tempFileDir: "/tmp/" }));

// connect to cloudinary
cloudinaryConnect();

// auth base routes
app.use("/api/v1/auth", userRoutes);
// profile base routes
app.use("/api/v1/profile", profileRoute);
// course base routes
app.use("/api/v1/course", courseRoute);
// payment base routes
app.use("/api/v1/payment", paymentRoute);
// contact base routes
app.use("/api/v1/contact", contactRoute);


// creating default route
app.get("/", (req, res) => {
    res.send("Your server is up and running");
});

// connecting to database
connectToDB()

// Listening on port 
app.listen(port, () => {
    // console.log(`Server is running on port http://localhost:${port}`);
})