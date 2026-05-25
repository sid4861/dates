import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongoose';
import DateModel from '@/models/Date';

export async function DELETE(req, { params }) {
  await connectDB();
  await DateModel.findByIdAndDelete(params.id);
  return NextResponse.json({ success: true });
}
