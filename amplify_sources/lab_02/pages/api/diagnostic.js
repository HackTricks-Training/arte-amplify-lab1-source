import { GetObjectCommand, S3Client } from "@aws-sdk/client-s3";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const bucket = process.env.FLAG_BUCKET;
  const key = process.env.FLAG_OBJECT_KEY;
  const region = process.env.FLAG_REGION || process.env.AWS_REGION;

  if (!bucket || !key || !region) {
    return res.status(500).json({ error: "Diagnostic configuration is incomplete" });
  }

  try {
    const s3 = new S3Client({ region });
    const object = await s3.send(new GetObjectCommand({ Bucket: bucket, Key: key }));
    const flag = (await object.Body.transformToString()).trim();
    return res.status(200).json({ status: "service healthy", flag });
  } catch {
    return res.status(503).json({ error: "SSR compute role cannot read the diagnostic object" });
  }
}
