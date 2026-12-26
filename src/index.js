const express = require('express');
const  { rateLimit } = require('express-rate-limit');
const { createProxyMiddleware } = require('http-proxy-middleware');

const { serverConfig } = require('./config');  // agr index.js me se export krte h to /index likhne ki need nhi hoti h 
const { AuthMiddleware } = require('./middleware');
const apiRoutes = require('./routes');

const app = express();

const limiter = rateLimit({
  windowMs: 2 * 60 * 1000, // 2 minutes
  max: 20 // limit each IP to 20 requests per windowMs
});

app.use(limiter); // Apply the rate limiting middleware to all requests

// PROXY MIDDLEWARES (must be registered BEFORE body parsers so POST/PATCH streams aren't consumed)

// for /AirlineServices
app.use('/AirlineServices', createProxyMiddleware({
  target: serverConfig.AIRLINE_SERVICE_URL, // target server
  changeOrigin: true, // needed for virtual hosted sites
}));

// for /BookingServices (require valid JWT before proxying)
app.use('/BookingServices', AuthMiddleware.checkAuth, createProxyMiddleware({
  target: serverConfig.BOOKING_SERVICE_URL, // target server
  changeOrigin: true, // needed for virtual hosted sites
}));

app.use(express.json());  // middleware to parse JSON request bodies
app.use(express.urlencoded({ extended: true }));  // middleware to parse URL-encoded request bodies

//routes          
app.use('/api', apiRoutes); 

app.listen(serverConfig.PORT, () => {
  console.log(`API gateway Server is running on port ${serverConfig.PORT}`); 
});