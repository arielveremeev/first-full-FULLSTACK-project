#!/bin/bash

BASE_URL="http://localhost:3000/api"
echo "=========================================="
echo "   Backend API Testing Suite"
echo "=========================================="
echo ""

echo "✓ Checking if server is running..."
if ! curl -s "$BASE_URL/users" > /dev/null 2>&1; then
    echo "❌ Server is not running. Please start the application first."
    exit 1
fi
echo "✓ Server is running"
echo ""

echo "=========================================="
echo "TEST 1: GET All Users"
echo "=========================================="
RESPONSE=$(curl -s -w "\nHTTP_CODE:%{http_code}" "$BASE_URL/users")
HTTP_CODE=$(echo "$RESPONSE" | grep "HTTP_CODE:" | cut -d':' -f2)
BODY=$(echo "$RESPONSE" | sed '/HTTP_CODE:/d')
echo "HTTP Status: $HTTP_CODE"
echo "Response:"
echo "$BODY" | jq '.' 2>/dev/null || echo "$BODY"
echo ""

echo "=========================================="
echo "TEST 2: POST Create New User"
echo "=========================================="
NEW_USER_DATA='{
  "firstName": "Test",
  "lastName": "User",
  "email": "testuser@example.com",
  "phone": "0521234567"
}'
RESPONSE=$(curl -s -w "\nHTTP_CODE:%{http_code}" -X POST "$BASE_URL/users" \
  -H "Content-Type: application/json" \
  -d "$NEW_USER_DATA")
HTTP_CODE=$(echo "$RESPONSE" | grep "HTTP_CODE:" | cut -d':' -f2)
BODY=$(echo "$RESPONSE" | sed '/HTTP_CODE:/d')
echo "HTTP Status: $HTTP_CODE"
echo "Response:"
echo "$BODY" | jq '.' 2>/dev/null || echo "$BODY"
USER_ID=$(echo "$BODY" | jq -r '.data.id' 2>/dev/null)
echo "Created User ID: $USER_ID"
echo ""

echo "=========================================="
echo "TEST 3: GET User by ID"
echo "=========================================="
if [ -n "$USER_ID" ] && [ "$USER_ID" != "null" ]; then
    RESPONSE=$(curl -s -w "\nHTTP_CODE:%{http_code}" "$BASE_URL/users/$USER_ID")
    HTTP_CODE=$(echo "$RESPONSE" | grep "HTTP_CODE:" | cut -d':' -f2)
    BODY=$(echo "$RESPONSE" | sed '/HTTP_CODE:/d')
    echo "HTTP Status: $HTTP_CODE"
    echo "Response:"
    echo "$BODY" | jq '.' 2>/dev/null || echo "$BODY"
else
    echo "⚠️  Skipping: No user ID from previous test"
fi
echo ""

echo "=========================================="
echo "TEST 4: PUT Update User"
echo "=========================================="
if [ -n "$USER_ID" ] && [ "$USER_ID" != "null" ]; then
    UPDATE_DATA='{
      "firstName": "Updated",
      "lastName": "Name",
      "email": "updated@example.com",
      "phone": "0539876543"
    }'
    RESPONSE=$(curl -s -w "\nHTTP_CODE:%{http_code}" -X PUT "$BASE_URL/users/$USER_ID" \
      -H "Content-Type: application/json" \
      -d "$UPDATE_DATA")
    HTTP_CODE=$(echo "$RESPONSE" | grep "HTTP_CODE:" | cut -d':' -f2)
    BODY=$(echo "$RESPONSE" | sed '/HTTP_CODE:/d')
    echo "HTTP Status: $HTTP_CODE"
    echo "Response:"
    echo "$BODY" | jq '.' 2>/dev/null || echo "$BODY"
else
    echo "⚠️  Skipping: No user ID from previous test"
fi
echo ""

echo "=========================================="
echo "TEST 5: POST Login with Valid Credentials"
echo "=========================================="
LOGIN_DATA='{
  "username": "ariel",
  "password": "password"
}'
RESPONSE=$(curl -s -w "\nHTTP_CODE:%{http_code}" -X POST "$BASE_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d "$LOGIN_DATA")
HTTP_CODE=$(echo "$RESPONSE" | grep "HTTP_CODE:" | cut -d':' -f2)
BODY=$(echo "$RESPONSE" | sed '/HTTP_CODE:/d')
echo "HTTP Status: $HTTP_CODE"
echo "Response:"
echo "$BODY" | jq '.' 2>/dev/null || echo "$BODY"
echo ""

echo "=========================================="
echo "TEST 6: POST Login with Invalid Credentials"
echo "=========================================="
INVALID_LOGIN='{
  "username": "ariel",
  "password": "wrongpassword"
}'
RESPONSE=$(curl -s -w "\nHTTP_CODE:%{http_code}" -X POST "$BASE_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d "$INVALID_LOGIN")
HTTP_CODE=$(echo "$RESPONSE" | grep "HTTP_CODE:" | cut -d':' -f2)
BODY=$(echo "$RESPONSE" | sed '/HTTP_CODE:/d')
echo "HTTP Status: $HTTP_CODE (expected 401)"
echo "Response:"
echo "$BODY" | jq '.' 2>/dev/null || echo "$BODY"
echo ""

echo "=========================================="
echo "TEST 7: POST Signup New Auth User"
echo "=========================================="
RANDOM_NUM=$RANDOM
SIGNUP_DATA='{
  "username": "newuser'$RANDOM_NUM'",
  "password": "newpassword123"
}'
RESPONSE=$(curl -s -w "\nHTTP_CODE:%{http_code}" -X POST "$BASE_URL/auth/signup" \
  -H "Content-Type: application/json" \
  -d "$SIGNUP_DATA")
HTTP_CODE=$(echo "$RESPONSE" | grep "HTTP_CODE:" | cut -d':' -f2)
BODY=$(echo "$RESPONSE" | sed '/HTTP_CODE:/d')
echo "HTTP Status: $HTTP_CODE"
echo "Response:"
echo "$BODY" | jq '.' 2>/dev/null || echo "$BODY"
echo ""

echo "=========================================="
echo "TEST 8: POST Create User with Invalid Email"
echo "=========================================="
INVALID_USER='{
  "firstName": "Invalid",
  "lastName": "Email",
  "email": "not-an-email",
  "phone": "0521234567"
}'
RESPONSE=$(curl -s -w "\nHTTP_CODE:%{http_code}" -X POST "$BASE_URL/users" \
  -H "Content-Type: application/json" \
  -d "$INVALID_USER")
HTTP_CODE=$(echo "$RESPONSE" | grep "HTTP_CODE:" | cut -d':' -f2)
BODY=$(echo "$RESPONSE" | sed '/HTTP_CODE:/d')
echo "HTTP Status: $HTTP_CODE (expected 400)"
echo "Response:"
echo "$BODY" | jq '.' 2>/dev/null || echo "$BODY"
echo ""

echo "=========================================="
echo "TEST 9: DELETE User"
echo "=========================================="
if [ -n "$USER_ID" ] && [ "$USER_ID" != "null" ]; then
    RESPONSE=$(curl -s -w "\nHTTP_CODE:%{http_code}" -X DELETE "$BASE_URL/users/$USER_ID")
    HTTP_CODE=$(echo "$RESPONSE" | grep "HTTP_CODE:" | cut -d':' -f2)
    BODY=$(echo "$RESPONSE" | sed '/HTTP_CODE:/d')
    echo "HTTP Status: $HTTP_CODE"
    echo "Response:"
    echo "$BODY" | jq '.' 2>/dev/null || echo "$BODY"
else
    echo "⚠️  Skipping: No user ID from previous test"
fi
echo ""

echo "=========================================="
echo "TEST 10: GET Permissions"
echo "=========================================="
RESPONSE=$(curl -s -w "\nHTTP_CODE:%{http_code}" "$BASE_URL/permissions")
HTTP_CODE=$(echo "$RESPONSE" | grep "HTTP_CODE:" | cut -d':' -f2)
BODY=$(echo "$RESPONSE" | sed '/HTTP_CODE:/d')
echo "HTTP Status: $HTTP_CODE"
echo "Response:"
echo "$BODY" | jq '.' 2>/dev/null || echo "$BODY"
echo ""

echo "=========================================="
echo "TEST 11: GET User-Permissions"
echo "=========================================="
RESPONSE=$(curl -s -w "\nHTTP_CODE:%{http_code}" "$BASE_URL/user-permissions")
HTTP_CODE=$(echo "$RESPONSE" | grep "HTTP_CODE:" | cut -d':' -f2)
BODY=$(echo "$RESPONSE" | sed '/HTTP_CODE:/d')
echo "HTTP Status: $HTTP_CODE"
echo "Response:"
echo "$BODY" | jq '.' 2>/dev/null || echo "$BODY"
echo ""

echo "=========================================="
echo "   API Testing Complete!"
echo "=========================================="
