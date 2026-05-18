# Media Storage Microservice

## Description

This microservice stores, retrieves, and removes media references for an application. A media reference includes information such as a media ID, file path, and media type. Other programs can communicate with this microservice using REST API requests over HTTP.

This demo uses temporary in-memory storage, so saved media references will reset when the server stops.

---
## How to Request Data

Programs can request data by sending REST API calls over HTTP.

### Example Request

```javascript
const response = await fetch("http://localhost:3000/media/123");
```

---

## How to Receive Data

The microservice returns JSON data.

### Example Response Handling

```javascript
const response = await fetch("http://localhost:3000/media/123");
const mediaData = await response.json();

console.log(mediaData);
```

### Example JSON Response

```json
{
  "mediaPath": "/uploads/RandomPic.png",
  "mediaType": "image"
}
```

---

## UML Sequence Diagram

```mermaid
sequenceDiagram
    participant Program
    participant Microservice
    participant Storage

    Program->>Microservice: GET /media/123
    Microservice->>Storage: Request media data
    Storage-->>Microservice: Return media data
    Microservice-->>Program: JSON response
```