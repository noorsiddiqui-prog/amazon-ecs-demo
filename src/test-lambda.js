import 'dotenv/config';
import { handler } from './lambda.js';

const event = {
  httpMethod: 'GET',
  path: '/health',
  headers: {},
  queryStringParameters: null,
  body: null,
  isBase64Encoded: false
};

const response = await handler(event, {});
console.log(response);
