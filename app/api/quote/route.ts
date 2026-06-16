import { NextRequest, NextResponse } from 'next/server';

// In-memory storage for demo purposes
// In production, you would use a database like Neon, Supabase, etc.
const submissions: QuoteSubmission[] = [];

interface QuoteSubmission {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company?: string;
  country: string;
  product: string;
  targetModel?: string;
  quantity: string;
  expectedQuantity?: string;
  needs: string;
  locale: string;
  createdAt: string;
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    
    const submission: QuoteSubmission = {
      id: `quote_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone || undefined,
      company: data.company || undefined,
      country: data.country,
      product: data.product,
      targetModel: data.targetModel || undefined,
      quantity: data.quantity,
      expectedQuantity: data.expectedQuantity || undefined,
      needs: data.needs,
      locale: data.locale || 'en',
      createdAt: new Date().toISOString(),
    };

    // Store submission (in production, save to database)
    submissions.push(submission);

    // Log for debugging
    console.log('[v0] New quote submission:', submission);

    // In production, you would:
    // 1. Send email notification to admin
    // 2. Send auto-reply email to customer with PDF catalog
    // 3. Save to database for export functionality

    return NextResponse.json({ 
      success: true, 
      message: 'Quote request submitted successfully',
      id: submission.id 
    });
  } catch (error) {
    console.error('[v0] Quote submission error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to submit quote request' },
      { status: 500 }
    );
  }
}

export async function GET() {
  // Return all submissions (for admin export functionality)
  // In production, this should be protected with authentication
  return NextResponse.json({
    submissions,
    count: submissions.length,
  });
}
