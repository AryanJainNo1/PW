#!/usr/bin/env python3
"""
Backend API Testing for Aryan Jain's Portfolio Website
Tests the contact form functionality and basic API endpoints
"""

import requests
import json
import time
from datetime import datetime
from typing import Dict, Any

# Load the backend URL from frontend .env
def get_backend_url():
    try:
        with open('/app/frontend/.env', 'r') as f:
            for line in f:
                if line.startswith('REACT_APP_BACKEND_URL='):
                    return line.split('=', 1)[1].strip()
    except Exception as e:
        print(f"Error reading frontend .env: {e}")
        return None

BASE_URL = get_backend_url()
if not BASE_URL:
    print("ERROR: Could not find REACT_APP_BACKEND_URL in frontend/.env")
    exit(1)

API_BASE = f"{BASE_URL}/api"

print(f"Testing Portfolio Backend API at: {API_BASE}")
print("=" * 60)

class PortfolioAPITester:
    def __init__(self):
        self.session = requests.Session()
        self.test_results = []
        self.contact_message_id = None
        
    def log_test(self, test_name: str, success: bool, details: str, response_data: Dict = None):
        """Log test results"""
        result = {
            'test': test_name,
            'success': success,
            'details': details,
            'timestamp': datetime.now().isoformat(),
            'response_data': response_data
        }
        self.test_results.append(result)
        
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} {test_name}")
        print(f"   Details: {details}")
        if response_data:
            print(f"   Response: {json.dumps(response_data, indent=2)}")
        print()

    def test_hello_world_endpoint(self):
        """Test the basic hello world endpoint GET /api/"""
        try:
            response = self.session.get(f"{API_BASE}/")
            
            if response.status_code == 200:
                data = response.json()
                if data.get('message') == 'Hello World':
                    self.log_test(
                        "Hello World Endpoint", 
                        True, 
                        f"Status: {response.status_code}, Message: {data.get('message')}", 
                        data
                    )
                else:
                    self.log_test(
                        "Hello World Endpoint", 
                        False, 
                        f"Unexpected response message: {data}", 
                        data
                    )
            else:
                self.log_test(
                    "Hello World Endpoint", 
                    False, 
                    f"HTTP {response.status_code}: {response.text}"
                )
                
        except Exception as e:
            self.log_test("Hello World Endpoint", False, f"Exception: {str(e)}")

    def test_contact_form_valid_submission(self):
        """Test successful contact form submission with valid data"""
        valid_contact_data = {
            "name": "John Smith",
            "email": "john.smith@example.com",
            "subject": "Portfolio Inquiry",
            "message": "Hi Aryan, I'm interested in discussing a potential project collaboration. Your portfolio looks impressive!"
        }
        
        try:
            response = self.session.post(
                f"{API_BASE}/contact",
                json=valid_contact_data,
                headers={"Content-Type": "application/json"}
            )
            
            if response.status_code == 200:
                data = response.json()
                if data.get('success') and data.get('id'):
                    self.contact_message_id = data.get('id')  # Store for later verification
                    self.log_test(
                        "Contact Form Valid Submission", 
                        True, 
                        f"Status: {response.status_code}, Success: {data.get('success')}, ID: {data.get('id')}", 
                        data
                    )
                else:
                    self.log_test(
                        "Contact Form Valid Submission", 
                        False, 
                        f"Invalid response structure: {data}", 
                        data
                    )
            else:
                self.log_test(
                    "Contact Form Valid Submission", 
                    False, 
                    f"HTTP {response.status_code}: {response.text}"
                )
                
        except Exception as e:
            self.log_test("Contact Form Valid Submission", False, f"Exception: {str(e)}")

    def test_contact_form_invalid_email(self):
        """Test contact form validation with invalid email format"""
        invalid_email_data = {
            "name": "Jane Doe",
            "email": "invalid-email-format",
            "subject": "Test Subject",
            "message": "Test message with invalid email"
        }
        
        try:
            response = self.session.post(
                f"{API_BASE}/contact",
                json=invalid_email_data,
                headers={"Content-Type": "application/json"}
            )
            
            # Should return 422 for validation error
            if response.status_code == 422:
                data = response.json()
                self.log_test(
                    "Contact Form Invalid Email Validation", 
                    True, 
                    f"Correctly rejected invalid email with status {response.status_code}", 
                    data
                )
            else:
                self.log_test(
                    "Contact Form Invalid Email Validation", 
                    False, 
                    f"Expected 422 validation error, got {response.status_code}: {response.text}"
                )
                
        except Exception as e:
            self.log_test("Contact Form Invalid Email Validation", False, f"Exception: {str(e)}")

    def test_contact_form_missing_required_fields(self):
        """Test contact form validation with missing required fields"""
        incomplete_data = {
            "name": "Test User",
            # Missing email, subject, and message
        }
        
        try:
            response = self.session.post(
                f"{API_BASE}/contact",
                json=incomplete_data,
                headers={"Content-Type": "application/json"}
            )
            
            # Should return 422 for validation error
            if response.status_code == 422:
                data = response.json()
                self.log_test(
                    "Contact Form Missing Fields Validation", 
                    True, 
                    f"Correctly rejected incomplete data with status {response.status_code}", 
                    data
                )
            else:
                self.log_test(
                    "Contact Form Missing Fields Validation", 
                    False, 
                    f"Expected 422 validation error, got {response.status_code}: {response.text}"
                )
                
        except Exception as e:
            self.log_test("Contact Form Missing Fields Validation", False, f"Exception: {str(e)}")

    def test_contact_messages_retrieval(self):
        """Test retrieving contact messages via GET /api/contact"""
        try:
            response = self.session.get(f"{API_BASE}/contact")
            
            if response.status_code == 200:
                data = response.json()
                if data.get('success') and 'messages' in data:
                    messages = data.get('messages', [])
                    
                    # Check if our submitted message is in the list
                    found_our_message = False
                    if self.contact_message_id:
                        for msg in messages:
                            if msg.get('id') == self.contact_message_id:
                                found_our_message = True
                                break
                    
                    details = f"Status: {response.status_code}, Found {len(messages)} messages"
                    if found_our_message:
                        details += f", Including our test message (ID: {self.contact_message_id})"
                    
                    self.log_test(
                        "Contact Messages Retrieval", 
                        True, 
                        details, 
                        {"message_count": len(messages), "has_test_message": found_our_message}
                    )
                else:
                    self.log_test(
                        "Contact Messages Retrieval", 
                        False, 
                        f"Invalid response structure: {data}", 
                        data
                    )
            else:
                self.log_test(
                    "Contact Messages Retrieval", 
                    False, 
                    f"HTTP {response.status_code}: {response.text}"
                )
                
        except Exception as e:
            self.log_test("Contact Messages Retrieval", False, f"Exception: {str(e)}")

    def test_cors_configuration(self):
        """Test CORS configuration by checking response headers"""
        try:
            # Make an OPTIONS request to check CORS headers
            response = self.session.options(f"{API_BASE}/contact")
            
            cors_headers = {
                'access-control-allow-origin': response.headers.get('access-control-allow-origin'),
                'access-control-allow-methods': response.headers.get('access-control-allow-methods'),
                'access-control-allow-headers': response.headers.get('access-control-allow-headers'),
            }
            
            # Check if CORS is properly configured
            has_cors = any(cors_headers.values())
            
            if has_cors:
                self.log_test(
                    "CORS Configuration", 
                    True, 
                    f"CORS headers present. Status: {response.status_code}", 
                    cors_headers
                )
            else:
                # Try a regular GET request and check for CORS headers
                get_response = self.session.get(f"{API_BASE}/")
                cors_origin = get_response.headers.get('access-control-allow-origin')
                
                if cors_origin:
                    self.log_test(
                        "CORS Configuration", 
                        True, 
                        f"CORS configured with origin: {cors_origin}", 
                        {"access-control-allow-origin": cors_origin}
                    )
                else:
                    self.log_test(
                        "CORS Configuration", 
                        False, 
                        "No CORS headers found in response"
                    )
                
        except Exception as e:
            self.log_test("CORS Configuration", False, f"Exception: {str(e)}")

    def test_response_structure_validation(self):
        """Test that response structures match expected formats"""
        # Test contact form response structure
        test_data = {
            "name": "Structure Test User",
            "email": "structure.test@example.com", 
            "subject": "Response Structure Test",
            "message": "Testing response structure validation"
        }
        
        try:
            response = self.session.post(
                f"{API_BASE}/contact",
                json=test_data,
                headers={"Content-Type": "application/json"}
            )
            
            if response.status_code == 200:
                data = response.json()
                
                # Check required fields in response
                required_fields = ['success', 'message', 'id']
                missing_fields = [field for field in required_fields if field not in data]
                
                if not missing_fields:
                    # Check data types
                    valid_types = (
                        isinstance(data['success'], bool) and
                        isinstance(data['message'], str) and
                        isinstance(data['id'], str)
                    )
                    
                    if valid_types:
                        self.log_test(
                            "Response Structure Validation", 
                            True, 
                            "All required fields present with correct types", 
                            data
                        )
                    else:
                        self.log_test(
                            "Response Structure Validation", 
                            False, 
                            f"Invalid field types in response: {data}"
                        )
                else:
                    self.log_test(
                        "Response Structure Validation", 
                        False, 
                        f"Missing required fields: {missing_fields}"
                    )
            else:
                self.log_test(
                    "Response Structure Validation", 
                    False, 
                    f"HTTP {response.status_code}: {response.text}"
                )
                
        except Exception as e:
            self.log_test("Response Structure Validation", False, f"Exception: {str(e)}")

    def run_all_tests(self):
        """Run all API tests"""
        print("Starting Portfolio Backend API Tests...")
        print(f"Target URL: {API_BASE}")
        print("=" * 60)
        
        # Test basic functionality first
        self.test_hello_world_endpoint()
        
        # Test contact form functionality
        self.test_contact_form_valid_submission()
        self.test_contact_form_invalid_email()
        self.test_contact_form_missing_required_fields()
        self.test_response_structure_validation()
        
        # Test message retrieval
        self.test_contact_messages_retrieval()
        
        # Test CORS
        self.test_cors_configuration()
        
        # Summary
        self.print_summary()

    def print_summary(self):
        """Print test summary"""
        print("=" * 60)
        print("TEST SUMMARY")
        print("=" * 60)
        
        total_tests = len(self.test_results)
        passed_tests = sum(1 for result in self.test_results if result['success'])
        failed_tests = total_tests - passed_tests
        
        print(f"Total Tests: {total_tests}")
        print(f"Passed: {passed_tests}")
        print(f"Failed: {failed_tests}")
        print(f"Success Rate: {(passed_tests/total_tests)*100:.1f}%")
        print()
        
        if failed_tests > 0:
            print("FAILED TESTS:")
            for result in self.test_results:
                if not result['success']:
                    print(f"❌ {result['test']}: {result['details']}")
            print()
        
        print("DETAILED RESULTS:")
        for result in self.test_results:
            status = "✅" if result['success'] else "❌"
            print(f"{status} {result['test']}")
            print(f"   {result['details']}")
        
        print("=" * 60)

if __name__ == "__main__":
    tester = PortfolioAPITester()
    tester.run_all_tests()