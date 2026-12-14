'use strict';

const { GetObjectCommand, S3Client } = require('@aws-sdk/client-s3');

async function main() {
  const { LAB_FLAG_BUCKET, LAB_FLAG_KEY, LAB_FLAG_REGION } = process.env;
  if (!LAB_FLAG_BUCKET || !LAB_FLAG_KEY || !LAB_FLAG_REGION) {
    throw new Error('The lab flag location is missing from branch configuration');
  }

  const s3 = new S3Client({ region: LAB_FLAG_REGION });
  const response = await s3.send(
    new GetObjectCommand({ Bucket: LAB_FLAG_BUCKET, Key: LAB_FLAG_KEY }),
  );
  const flag = await response.Body.transformToString();
  process.stdout.write(`ARTE_LAB_FLAG=${flag.trim()}\n`);
}

main().catch((error) => {
  process.stderr.write(`${error.name}: ${error.message}\n`);
  process.exitCode = 1;
});
