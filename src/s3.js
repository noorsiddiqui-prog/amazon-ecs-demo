import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { v4 as uuidv4 } from 'uuid';
import { getRequiredEnv } from './config.js';

const region = getRequiredEnv('AWS_REGION');
const bucketName = getRequiredEnv('S3_BUCKET_NAME');

export const s3Client = new S3Client({
  region,
  // In Lambda, AWS credentials should come from IAM Role.
  // Locally, credentials can come from .env or AWS CLI profile.
  credentials:
    process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY
      ? {
          accessKeyId: process.env.AWS_ACCESS_KEY_ID,
          secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
        }
      : undefined
});

export function createImageKey(originalName) {
  const extension = originalName?.split('.').pop() || 'jpg';
  return `uploads/${uuidv4()}.${extension}`;
}

export async function uploadImageToS3(file) {
  const key = createImageKey(file.originalname);

  const command = new PutObjectCommand({
    Bucket: bucketName,
    Key: key,
    Body: file.buffer,
    ContentType: file.mimetype
  });

  await s3Client.send(command);

  return {
    bucket: bucketName,
    key,
    url: `https://${bucketName}.s3.${region}.amazonaws.com/${key}`
  };
}

export async function createPresignedUploadUrl({ fileName, contentType }) {
  const key = createImageKey(fileName);

  const command = new PutObjectCommand({
    Bucket: bucketName,
    Key: key,
    ContentType: contentType
  });

  const uploadUrl = await getSignedUrl(s3Client, command, {
    expiresIn: 60 * 5
  });

  return {
    bucket: bucketName,
    key,
    uploadUrl,
    expiresInSeconds: 300,
    publicUrl: `https://${bucketName}.s3.${region}.amazonaws.com/${key}`
  };
}
