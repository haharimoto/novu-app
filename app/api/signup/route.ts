import { Novu } from '@novu/api'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
    const novu = new Novu({
        secretKey: process.env.NOVU_SECRET_KEY,
        serverURL: 'http://localhost:3000'
      })

      const  { name, email } = await request.json()
      const id = crypto.randomUUID()
      if (!name || !email) {
        return NextResponse.json({ ok: false, message: 'name and email are required' }, {status: 400})
      }
    
      try {
        await novu.trigger({
            workflowId: 'welcome',
            to: {
              subscriberId: id,
              firstName: name,
              email: email
            },
            payload: {
              subscription: {
                plan: {
                  name: 'John Doe',
                  interval: 'example text'
                },
                usage: {
                  limit: 'example text',
                  unit: 'Apt 4B'
                },
                nextBillingDate: '2026-06-29'
              }
            }
          })
      } catch (error) {
        console.error('Novu trigger failed', error)
        return NextResponse.json({ ok: false, message: 'Signup failed' }, { status: 502 })
      }

      return NextResponse.json({ ok: true, message: 'User has signed up' })
}