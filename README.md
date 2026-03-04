
# Node Mongo JSON Validation API

A simple Node.js API that stores JSON data in MongoDB with custom validation.

## Setup

1. Install dependencies
npm install

2. Copy environment file
cp .env.example .env

3. Start server
npm run dev

## Example Request

POST /records

{
  "name": "Sensor Data",
  "type": "temperature",
  "data": {
    "deviceId": "abc123",
    "value": 30,
    "location": "room1"
  }
}
