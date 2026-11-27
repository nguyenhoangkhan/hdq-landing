import { NextResponse } from "next/server";
import {
  extractDigits,
  isValidSolution,
  MAX_NOTE_LENGTH,
  MAX_PHONE_DIGITS,
  MIN_PHONE_DIGITS,
} from "@/lib/lead-schema";

const MAX_BODY_BYTES = 16 * 1024;
const WEBHOOK_TIMEOUT_MS = 8000;

interface LeadPayload {
  solution?: unknown;
  phone?: unknown;
  note?: unknown;
  elapsedSeconds?: unknown;
  website?: unknown; // honeypot
}

export async function POST(request: Request) {
  const contentLength = request.headers.get("content-length");
  if (contentLength && Number(contentLength) > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "Dữ liệu gửi lên vượt quá kích thước cho phép." },
      { status: 413 }
    );
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return NextResponse.json(
      { error: "Không thể đọc dữ liệu yêu cầu." },
      { status: 400 }
    );
  }

  if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "Dữ liệu gửi lên vượt quá kích thước cho phép." },
      { status: 413 }
    );
  }

  let body: LeadPayload;
  try {
    body = JSON.parse(rawText) as LeadPayload;
  } catch {
    return NextResponse.json(
      { error: "Định dạng dữ liệu không hợp lệ." },
      { status: 400 }
    );
  }

  if (typeof body !== "object" || body === null) {
    return NextResponse.json(
      { error: "Định dạng dữ liệu không hợp lệ." },
      { status: 400 }
    );
  }

  // Honeypot trap: silently succeed without forwarding
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  if (!isValidSolution(body.solution)) {
    return NextResponse.json(
      {
        error:
          "Vui lòng chọn giải pháp hợp lệ (ERP, DMS, E.Commerce, WMS, Phần mềm & Portal, Dữ liệu & CSDL, Tư vấn giải pháp, Nghiên cứu & Phát triển, AI & AI Marketing hoặc Khác).",
      },
      { status: 400 }
    );
  }

  if (typeof body.phone !== "string") {
    return NextResponse.json(
      { error: "Vui lòng nhập số điện thoại hoặc Zalo hợp lệ." },
      { status: 400 }
    );
  }

  const digits = extractDigits(body.phone);
  if (digits.length < MIN_PHONE_DIGITS || digits.length > MAX_PHONE_DIGITS) {
    return NextResponse.json(
      {
        error: `Số điện thoại cần có từ ${MIN_PHONE_DIGITS} đến ${MAX_PHONE_DIGITS} chữ số.`,
      },
      { status: 400 }
    );
  }

  let note = "";
  if (body.note !== undefined && body.note !== null) {
    if (typeof body.note !== "string") {
      return NextResponse.json(
        { error: "Ghi chú không hợp lệ." },
        { status: 400 }
      );
    }
    note = body.note.trim();
    if (note.length > MAX_NOTE_LENGTH) {
      return NextResponse.json(
        { error: `Ghi chú tối đa ${MAX_NOTE_LENGTH} ký tự.` },
        { status: 400 }
      );
    }
  }

  const webhookUrl = process.env.LEAD_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return NextResponse.json(
      {
        error:
          "Hệ thống tiếp nhận trực tuyến tạm thời chưa được cấu hình. Vui lòng gọi hotline 0798089717 hoặc nhắn Zalo để được hỗ trợ ngay.",
      },
      { status: 503 }
    );
  }

  const elapsedSeconds =
    typeof body.elapsedSeconds === "number" &&
    Number.isFinite(body.elapsedSeconds) &&
    body.elapsedSeconds >= 0 &&
    body.elapsedSeconds <= 3600
      ? Math.round(body.elapsedSeconds)
      : undefined;

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        solution: body.solution,
        phone: digits,
        note,
        elapsedSeconds,
        source: "hdqsolution.com",
        submittedAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          error:
            "Không thể chuyển yêu cầu tới hệ thống tiếp nhận. Vui lòng thử lại hoặc liên hệ trực tiếp qua Hotline / Zalo.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      {
        error:
          "Kết nối tới hệ thống tiếp nhận bị gián đoạn hoặc quá thời gian. Vui lòng gọi hotline 0798089717 hoặc nhắn Zalo.",
      },
      { status: 502 }
    );
  }
}
