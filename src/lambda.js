import dotenv from 'dotenv';
import serverlessExpress from '@vendia/serverless-express';

dotenv.config();

const { default: app } = await import('./app.js');

export const handler = serverlessExpress({ app });
