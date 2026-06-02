# MyStore - Interview Talking Points

## Architecture Overview
- **Frontend**: React SPA on port 3000
- **Backend**: Express REST API on port 5000
- **Database**: MongoDB Atlas (cloud-hosted)
- **Authentication**: JWT tokens with 7-day expiration

## Data Flow

### Registration:
1. User submits form → Frontend validation
2. POST /api/auth/register → Backend validation
3. Check email uniqueness
4. Hash password (bcrypt)
5. Save to MongoDB
6. Generate JWT token
7. Return token + user data
8. Store in localStorage
9. Redirect to welcome page

### Login:
1. User submits form → Frontend validation
2. POST /api/auth/login → Backend validation
3. Find user by email
4. Compare password hashes
5. Generate JWT token
6. Return token + user data
7. Store in localStorage
8. Redirect to welcome page

## Security Features
- Passwords hashed with bcrypt (10 salt rounds)
- JWT tokens for stateless authentication
- CORS enabled for cross-origin requests
- Input validation on both client and server
- SQL injection protection (using Mongoose)
- No sensitive data in tokens

## Validation Implementation
- **Frontend**: Instant feedback using custom validation functions
- **Backend**: express-validator middleware
- **Database**: Mongoose schema validation

## Code Highlights

### Most Important Files:
1. `backend/server.js` - Main Express server
2. `backend/routes/auth.js` - Authentication logic
3. `backend/models/User.js` - User schema
4. `frontend/src/App.js` - Main React component
5. `frontend/src/services/authService.js` - API calls

### Key Functions to Explain:
- Password hashing: `bcrypt.hash(password, 10)`
- Token generation: `jwt.sign({ userId }, SECRET, { expiresIn: '7d' })`
- Token verification: `jwt.verify(token, SECRET)`
- Password comparison: `bcrypt.compare(password, hashedPassword)`

## Potential Questions & Answers

**Q: Why MERN stack?**
A: Modern, JavaScript everywhere, large ecosystem, scalable

**Q: How secure is JWT?**
A: Secure if properly implemented - use HTTPS, short expiration, secure secret

**Q: What's the difference between localStorage and cookies?**
A: localStorage is accessible by JavaScript, cookies can be HTTP-only; both have pros/cons

**Q: How would you add email verification?**
A: Generate verification token, send email, verify token endpoint, update user status

**Q: What about password reset?**
A: Similar to email verification - generate reset token, send email, verify and update password

**Q: How to prevent brute force attacks?**
A: Rate limiting, account lockout after N failed attempts, CAPTCHA

## Improvements for Production
- [ ] Add refresh tokens
- [ ] Implement rate limiting
- [ ] Add email verification
- [ ] Use environment-specific configs
- [ ] Add logging (Winston, Morgan)
- [ ] Add API documentation (Swagger)
- [ ] Implement error tracking (Sentry)
- [ ] Add unit and integration tests
- [ ] Use Redis for session management
- [ ] Containerize with Docker
- [ ] Set up CI/CD pipeline
