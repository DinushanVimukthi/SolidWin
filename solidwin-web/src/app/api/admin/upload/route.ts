import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { parseSessionToken, SSO_COOKIE_NAME, SUPERADMIN_COOKIE_NAME } from "@/lib/auth/sso";
import { getGarageConfig, uploadToGarage, checkGarageStatus } from "@/lib/storage/garage";

const MAX_FILE_SIZE_BYTES = 15 * 1024 * 1024; // 15 MB
const ALLOWED_MIME_PREFIXES = ["image/"];
const ALLOWED_EXACT_MIMES = new Set(["application/pdf"]);

async function isAuthorizedAdmin(): Promise<boolean> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(SSO_COOKIE_NAME);
  if (sessionCookie?.value && parseSessionToken(sessionCookie.value)) {
    return true;
  }

  const superadminCookie = cookieStore.get(SUPERADMIN_COOKIE_NAME);
  if (superadminCookie?.value) {
    try {
      const payload = JSON.parse(Buffer.from(superadminCookie.value, "base64").toString("utf-8"));
      if (payload.exp > Date.now()) {
        return true;
      }
    } catch {
      return false;
    }
  }

  return false;
}

function isAllowedMime(mime: string): boolean {
  if (ALLOWED_EXACT_MIMES.has(mime)) return true;
  return ALLOWED_MIME_PREFIXES.some((prefix) => mime.startsWith(prefix));
}

export async function GET() {
  if (!(await isAuthorizedAdmin())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const status = await checkGarageStatus();
  return NextResponse.json({ ok: status.configured && status.bucketReachable, ...status });
}

export async function POST(req: Request) {
  if (!(await isAuthorizedAdmin())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  if (!getGarageConfig()) {
    return NextResponse.json(
      {
        ok: false,
        unconfigured: true,
        error: "Garage S3 storage is not configured on this server.",
      },
      { status: 503 }
    );
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const folder = String(formData.get("folder") || "general");

    if (!(file instanceof File)) {
      return NextResponse.json({ ok: false, error: "No file provided." }, { status: 400 });
    }

    if (file.size === 0 || file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { ok: false, error: "File must be between 1 byte and 15 MB." },
        { status: 400 }
      );
    }

    const contentType = file.type || "application/octet-stream";
    if (!isAllowedMime(contentType)) {
      return NextResponse.json(
        { ok: false, error: `Unsupported file type: ${contentType}` },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const result = await uploadToGarage({
      buffer: Buffer.from(arrayBuffer),
      filename: file.name || "upload.webp",
      contentType,
      folder,
    });

    return NextResponse.json({
      ok: true,
      url: result.url,
      key: result.key,
      size: file.size,
      contentType,
    });
  } catch (err) {
    console.error("Garage upload error:", err);
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Upload failed" },
      { status: 500 }
    );
  }
}
