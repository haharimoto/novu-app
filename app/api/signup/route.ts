import { Novu } from '@novu/api'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
    const novu = new Novu({
        secretKey: process.env.NOVU_SECRET_KEY,
        serverURL: 'http://localhost:3000'
      })

      const  { id, name, email } = await request.json()
    
      novu.trigger({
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

      return NextResponse.json({ ok: true, message: 'User has signed up' })
}

    //   novu.trigger({
    //     workflowId: 'welcome',
    //     to: {
    //       subscriberId: 'e9ee1e5c-179c-465c-802a-73f8300e396e',
    //       firstName: 'test',
    //       lastName: 'subscriber',
    //       email: 'eurekaer@live.jp'
    //     },
    //     payload: {
    //       subscription: {
    //         plan: {
    //           name: 'John Doe',
    //           interval: 'example text'
    //         },
    //         usage: {
    //           limit: 'example text',
    //           unit: 'Apt 4B'
    //         },
    //         nextBillingDate: '2026-06-29'
    //       }
    //     }
    //   }) 