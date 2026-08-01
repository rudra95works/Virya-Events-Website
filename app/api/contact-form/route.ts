import { NextResponse } from "next/server";
import { google } from "googleapis";
import crypto from "crypto";

export async function POST(req: Request) {
  try {
    const {
      name,
      phone,
      email,
      eventType,
      eventDetails,
    } = await req.json();

    const auth = new google.auth.GoogleAuth({
      credentials: {
        project_id: process.env.GOOGLE_PROJECT_ID,
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
      },
      scopes: [
        "https://www.googleapis.com/auth/spreadsheets",
      ],
    });

    const sheets = google.sheets({
      version: "v4",
      auth,
    });

    const spreadsheetId = process.env.GOOGLE_CONTACT_SHEET_ID!;
    const sheetName = "Sheet1";

    const newRow = [
      new Date().toLocaleString(),      // Timestamp
      crypto.randomUUID(),              // Lead ID
      name || "",
      phone || "",
      email || "",
      eventType || "",
      eventDetails || "",
      "🟢 New",
      "Website Contact Form",
    ];

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: `${sheetName}!A:I`,
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [newRow],
      },
    });

    return NextResponse.json({
      success: true,
    });
  } 
  catch (error) {
  console.error("CONTACT FORM ERROR:", error);

  return NextResponse.json(
    {
      success: false,
      error: error instanceof Error ? error.message : String(error),
    },
    {
      status: 500,
    }
  );
}
}