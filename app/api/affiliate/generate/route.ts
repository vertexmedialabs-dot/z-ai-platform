import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import crypto from 'crypto';

export async function POST(req: Request) {
  try {
      const { userId } = await req.json();

          if (!userId) return NextResponse.json({ error: 'User ID required' }, { status: 400 });

              // Check if user already has an affiliate account
                  const existing = await prisma.affiliate.findUnique({ where: { userId } });
                      if (existing) {
                            return NextResponse.json({ 
                                    referralLink: `${process.env.NEXT_PUBLIC_APP_URL}/?ref=${existing.referralCode}` 
                                          });
                                              }

                                                  // Generate unique referral code
                                                      const referralCode = crypto.randomBytes(4).toString('hex').toUpperCase();

                                                          const affiliate = await prisma.affiliate.create({
                                                                data: {
                                                                        userId,
                                                                                referralCode,
                                                                                      }
                                                                                          });

                                                                                              return NextResponse.json({ 
                                                                                                    referralLink: `${process.env.NEXT_PUBLIC_APP_URL}/?ref=${affiliate.referralCode}` 
                                                                                                        });
                                                                                                          } catch (error) {
                                                                                                              return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
                                                                                                                }
                                                                                                                }