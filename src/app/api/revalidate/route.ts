import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

const SECRET = process.env.CONTENTFUL_WEBHOOK_SECRET;

/**
 * Revalidate Contentful entries by content type.
 * Expects a POST request from Contentful webhook with JSON payload:
 * {
 * sys: {id: string, contentType: {sys: {id: string } } },
 * ...other fields
 * }
 */

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Security: validate webhook secret
    const secretHeader = req.headers.get("x-contentful-webhook-secret");
    if (SECRET && secretHeader !== SECRET) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    // If payload is an Asset (image, file, etc.), just acknowledge
    if (body?.sys?.type === "Asset") {
      return NextResponse.json(
        { message: "Asset update received, no revalidation needed" },
        { status: 204 }
      );
    }

    // Get content type ID from webhook payload
    const contentTypeId = body?.sys?.contentType?.sys?.id;
    if (!contentTypeId) {
      return NextResponse.json(
        { message: "Content type not found in payload" },
        { status: 400 }
      );
    }

    // Invalidate cached content type by Id
    revalidateTag(`contentful-${contentTypeId}`);

    return NextResponse.json({
      message: `Revalidated content type: ${contentTypeId}`,
    });
  } catch (err) {
    console.error("Error processing webhook:", err);
    return NextResponse.json(
      { message: "Error processing webhook" },
      { status: 500 }
    );
  }
}
