import { NextResponse } from 'next/server';
import { authenticate } from '@/lib/auth';

export async function POST(request) {
  const user = await authenticate(request);
  if (!user) {
    return NextResponse.json({ message: 'Not authorized' }, { status: 401 });
  }

  // Free shipping for all orders - no calculation needed
  return NextResponse.json({
    message: 'Free shipping available',
    rates: [
      {
        id: 'free_shipping_standard',
        carrier: 'Free Shipping',
        service: 'Standard Delivery',
        rate: '0.00',
        carrier_account_id: 'free_shipping',
        delivery_days: 5
      }
    ],
    distance: null
  });
}