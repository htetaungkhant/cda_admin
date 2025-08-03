# Error Handling Test Cases

## Supported Error Response Formats

### 1. Simple Error Format
**Backend Response:**
```json
{"error": "Invalid email or password"}
```
**User Sees:** `Invalid email or password`

### 2. Message Format
**Backend Response:**
```json
{"message": "User not found"}
```
**User Sees:** `User not found`

### 3. Detail Format
**Backend Response:**
```json
{"detail": "Access denied"}
```
**User Sees:** `Access denied`

### 4. Validation Errors (Multiple)
**Backend Response:**
```json
{
  "message": "Validation error",
  "errors": [
    {
      "field": "images, 0",
      "message": "Only .jpg, .jpeg, .png, and .webp files are accepted."
    },
    {
      "field": "",
      "message": "Start and end dates must be in the future"
    },
    {
      "field": "",
      "message": "Number of images must be equal to number of hosts"
    }
  ]
}
```
**User Sees:** 
```
Multiple validation errors:
• images, 0: Only .jpg, .jpeg, .png, and .webp files are accepted.
• Start and end dates must be in the future
• Number of images must be equal to number of hosts
```

### 5. Field-Specific Validation
**Backend Response:**
```json
{
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    },
    {
      "field": "password",
      "message": "Password must be at least 8 characters"
    }
  ]
}
```
**User Sees:** `email: Invalid email format, password: Password must be at least 8 characters`

### 6. Edge Cases

#### Malformed JSON
**Backend Response:** `{"error":"Invalid` (incomplete JSON)
**User Sees:** `error:Invalid` (cleaned up)

#### Plain Text Error
**Backend Response:** `Internal server error`
**User Sees:** `Internal server error`

#### Empty Response with 401 Status
**Backend Response:** `` (empty)
**User Sees:** `Invalid credentials`

#### Network Error
**Backend Response:** Network failure
**User Sees:** `Network error occurred`

## Error Display Component Features

- **Single errors** display in a simple alert
- **Multiple validation errors** display as a bulleted list
- **Dismissible** errors with close button (optional)
- **Accessible** with proper ARIA labels
- **Responsive** design that works on all screen sizes
- **Consistent styling** with the application theme
