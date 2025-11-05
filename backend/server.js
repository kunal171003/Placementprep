const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const rateLimit = require('express-rate-limit');
const morgan = require('morgan');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
const pkg = require('./package.json');

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Rate limit for auth routes
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });

// Database connection
connectDB();

// Routes
app.use('/api/auth', authLimiter, require('./routes/auth'));
app.use('/api/problems', require('./routes/problems'));
app.use('/api/quizzes', require('./routes/quizzes'));
app.use('/api/users', require('./routes/users'));
app.use('/api/attempts', require('./routes/attempts'));

// Health & version
app.get('/health', (req, res) => res.json({ status: 'ok', time: new Date().toISOString() }));
app.get('/version', (req, res) => res.json({ version: pkg.version || '1.0.0' }));

// Swagger setup (basic)
const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: { title: 'Placement Platform API', version: pkg.version || '1.0.0' },
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    },
    servers: [
      { url: '/api', description: 'Relative API base' },
      { url: 'http://localhost:5000/api', description: 'Local dev' }
    ]
  },
  apis: [
    './routes/*.js'
  ]
});
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/', (req, res) => res.send({ ok: true, message: 'Placement Platform API', version: pkg.version || '1.0.0' }));

// Error handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({ message: err.message || 'Server error' });
});

const PORT = process.env.PORT || 5000;
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
}

module.exports = app;