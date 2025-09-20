#!/usr/bin/env python3
"""
Detailed CORS Testing for Portfolio Backend
"""

import requests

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
API_BASE = f"{BASE_URL}/api"

print(f"Testing CORS for: {API_BASE}")
print("=" * 50)

# Test 1: Regular GET request
print("1. Testing regular GET request headers:")
try:
    response = requests.get(f"{API_BASE}/")
    print(f"Status: {response.status_code}")
    print("Response Headers:")
    for header, value in response.headers.items():
        if 'access-control' in header.lower() or 'cors' in header.lower():
            print(f"  {header}: {value}")
    
    # Check all headers for CORS-related ones
    cors_headers = {k: v for k, v in response.headers.items() if 'access-control' in k.lower()}
    if cors_headers:
        print("CORS Headers found:")
        for k, v in cors_headers.items():
            print(f"  {k}: {v}")
    else:
        print("No CORS headers found in GET response")
        
except Exception as e:
    print(f"Error: {e}")

print("\n" + "=" * 50)

# Test 2: OPTIONS preflight request
print("2. Testing OPTIONS preflight request:")
try:
    headers = {
        'Origin': 'https://example.com',
        'Access-Control-Request-Method': 'POST',
        'Access-Control-Request-Headers': 'Content-Type'
    }
    
    response = requests.options(f"{API_BASE}/contact", headers=headers)
    print(f"Status: {response.status_code}")
    print("Response Headers:")
    for header, value in response.headers.items():
        print(f"  {header}: {value}")
        
except Exception as e:
    print(f"Error: {e}")

print("\n" + "=" * 50)

# Test 3: POST request with Origin header
print("3. Testing POST request with Origin header:")
try:
    headers = {
        'Origin': 'https://example.com',
        'Content-Type': 'application/json'
    }
    
    data = {
        "name": "CORS Test",
        "email": "cors@test.com",
        "subject": "CORS Testing",
        "message": "Testing CORS functionality"
    }
    
    response = requests.post(f"{API_BASE}/contact", json=data, headers=headers)
    print(f"Status: {response.status_code}")
    print("Response Headers:")
    cors_headers = {k: v for k, v in response.headers.items() if 'access-control' in k.lower()}
    if cors_headers:
        for k, v in cors_headers.items():
            print(f"  {k}: {v}")
    else:
        print("No CORS headers found in POST response")
        
except Exception as e:
    print(f"Error: {e}")