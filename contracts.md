# Portfolio API Contracts & Integration Guide

## Overview
This document outlines the API contracts, data models, and integration plan for Aryan Jain's portfolio backend development.

## Current Mock Data Structure

### Personal Information
- **Name**: Aryan Jain
- **Title**: Web Developer & Programmer
- **Email**: emailaryanjain@gmail.com
- **Location**: Jaipur, Rajasthan, India
- **LinkedIn**: linkedin.com/in/aryan-jain-india
- **Profile Image**: https://customer-assets.emergentagent.com/job_aryan-portfolio-2/artifacts/sck0mz08_AJ2.png

### Projects (Currently Mocked)
1. **SanjeevaniGPT** - Healthcare & AI chatbot for emotional support
2. **WealthAegis** - FinTech & Legal platform for asset management and wills

### Experience (Updated with new programs)
1. AWS AI Internship (July-August 2023)
2. Plaksha YTS Program (June 9-22, 2024)
3. Ashoka YSP Program (May 27-31, 2024)

## Backend API Endpoints to Implement

### 1. Contact Form API
```
POST /api/contact
Request Body:
{
  "name": string,
  "email": string,
  "subject": string,
  "message": string
}

Response:
{
  "success": boolean,
  "message": string,
  "id": string (optional)
}
```

### 2. Get Contact Messages (Admin)
```
GET /api/contact
Response:
{
  "success": boolean,
  "messages": [
    {
      "id": string,
      "name": string,
      "email": string,
      "subject": string,
      "message": string,
      "timestamp": datetime,
      "status": string
    }
  ]
}
```

### 3. Portfolio Data API
```
GET /api/portfolio
Response: Complete portfolio data structure matching mock.js
```

## Database Models

### Contact Message Model
```python
class ContactMessage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    subject: str
    message: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    status: str = "unread"  # unread, read, replied
    ip_address: Optional[str] = None
```

### Portfolio Data Model
```python
class PortfolioData(BaseModel):
    personal: PersonalInfo
    projects: List[Project]
    skills: Skills
    experience: List[Experience]
    education: List[Education]
    certifications: List[Certification]
```

## Integration Plan

### Phase 1: Backend Setup
1. Create MongoDB models for contact messages
2. Implement contact form API endpoint
3. Add email notification functionality
4. Set up basic error handling and validation

### Phase 2: Frontend Integration
1. Remove mock contact form submission
2. Connect contact form to real API endpoint
3. Add proper error handling and success messages
4. Test form submission and email notifications

### Phase 3: Admin Features (Optional)
1. Create admin endpoint to view messages
2. Add message status management
3. Implement basic analytics

## Environment Variables Needed
```
MONGO_URL=<existing>
DB_NAME=<existing>
SMTP_HOST=<for email notifications>
SMTP_PORT=<for email notifications>
SMTP_USERNAME=<for email notifications>
SMTP_PASSWORD=<for email notifications>
FROM_EMAIL=<sender email address>
TO_EMAIL=emailaryanjain@gmail.com
```

## Frontend Components to Update
1. **Contact.jsx** - Replace mock submission with real API call
2. **mock.js** - Keep for other data, remove contact form mock logic
3. **Portfolio.jsx** - Add error handling for API failures

## Testing Requirements
1. Contact form submission success/failure scenarios
2. Email notification delivery
3. Data validation and sanitization
4. Rate limiting for contact form submissions
5. Cross-browser compatibility testing

## Security Considerations
1. Input validation and sanitization
2. Rate limiting for contact form
3. CORS configuration
4. Email validation
5. SQL injection prevention (though using MongoDB)

## Success Criteria
- ✅ Contact form successfully submits to database
- ✅ Email notifications sent on form submission
- ✅ Form validation works properly
- ✅ Success/error messages display correctly
- ✅ No mock data dependencies remain for contact functionality