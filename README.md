# Node.js S3 Image Upload + Docker + AWS Lambda

This project uploads images to an AWS S3 bucket using Node.js and Express. It also includes AWS Lambda support using `@vendia/serverless-express`.

## Features

- Upload image to S3 using REST API
- Validate image MIME type
- Dockerfile included
- Docker Compose included
- AWS Lambda handler included
- Presigned URL endpoint included

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Update `.env` with your AWS credentials and bucket name.

## API Endpoints

### Health Check

```http
GET /health
```

### Upload Image

```http
POST /upload
Content-Type: multipart/form-data
field name: image
```

Example using curl:

```bash
curl -X POST http://localhost:3000/upload \
  -F "image=@./test.jpg"
```

### Generate Presigned Upload URL

```http
POST /presigned-url
Content-Type: application/json

{
  "fileName": "photo.jpg",
  "contentType": "image/jpeg"
}
```

## Run with Docker

```bash
docker build -t node-s3-lambda-upload .
docker run -p 3000:3000 --env-file .env node-s3-lambda-upload
```

Or:

```bash
docker compose up --build
```

## AWS Lambda Deployment

Use `src/lambda.js` as your Lambda handler:

```txt
src/lambda.handler
```

When deploying to Lambda, set these environment variables:

```txt
AWS_REGION
S3_BUCKET_NAME
```

For Lambda, prefer IAM Role permissions instead of hardcoding AWS keys.

Required IAM permission:

```json
{
  "Effect": "Allow",
  "Action": [
    "s3:PutObject",
    "s3:GetObject"
  ],
  "Resource": "arn:aws:s3:::YOUR_BUCKET_NAME/*"
}
```
