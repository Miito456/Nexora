import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, size } = body;

    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json({ error: "Please enter a valid name." }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!email || typeof email !== "string" || !emailRegex.test(email.trim())) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    // In a production app, save to Supabase, Prisma, or send to Resend/SendGrid
    // console.log("New waitlist registration:", { name, email, size, registeredAt: new Date().toISOString() });

    return NextResponse.json({
      success: true,
      message: `Thanks ${name.trim().split(" ")[0]}! We'll email ${email.trim()} as soon as your spot is ready.`,
    });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error. Please try again." }, { status: 500 });
  }
}
