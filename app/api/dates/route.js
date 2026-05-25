import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongoose';
import DateModel from '@/models/Date';

const DEFAULTS = [
  { title: 'Matcha trying date',         emoji: '🍵', desc: 'Hop between three cafés and rate every matcha latte.', tone: 't-mint', due: 'THIS WEEK' },
  { title: 'Matcha trying date · take two', emoji: '🍵', desc: 'Because the first round demands a rematch.',          tone: 't-mint', due: 'SOON'      },
  { title: 'Ramen eating date',           emoji: '🍜', desc: 'Find the slurpiest tonkotsu in town.',                 tone: 't-pink', due: 'FRI NIGHT' },
];

export async function GET() {
  await connectDB();
  let dates = await DateModel.find().sort({ createdAt: 1 });
  if (dates.length === 0) {
    dates = await DateModel.insertMany(DEFAULTS);
  }
  return NextResponse.json(dates);
}

export async function POST(req) {
  await connectDB();
  const body = await req.json();
  const newDate = await DateModel.create(body);
  return NextResponse.json(newDate, { status: 201 });
}
