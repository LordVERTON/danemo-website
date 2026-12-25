import 'server-only'

import { NextRequest } from 'next/server'
import { getToken } from 'next-auth/jwt'
import { getActiveStaffUser } from '@/lib/staff-authorization'

export interface AuthenticatedUser {
  id: string
  email: string
  role: 'admin' | 'operator' | 'client'
  name: string
}

export async function authenticateRequest(request: NextRequest): Promise<AuthenticatedUser | null> {
  try {
    const token = await getToken({
      req: request,
      secret: process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET,
    })

    if (typeof token?.sub !== 'string' || !token.sub) return null

    // A valid cookie can outlive a role change or account deactivation.
    const staffUser = await getActiveStaffUser(token.sub)
    if (!staffUser) return null

    return {
      id: token.sub,
      email: staffUser.email || '',
      role: staffUser.role,
      name: token.name || staffUser.email?.split('@')[0] || 'Utilisateur',
    }
  } catch {
    console.error('Authentication verification failed')
    return null
  }
}

export function requireAuth<TContext = unknown>(
  handler: (request: NextRequest, user: AuthenticatedUser, context?: TContext) => Promise<Response>
) {
  return async (request: NextRequest, context?: TContext) => {
    const user = await authenticateRequest(request)
    
    if (!user) {
      return new Response(
        JSON.stringify({ success: false, error: 'Authentication required' }),
        { 
          status: 401,
          headers: { 'Content-Type': 'application/json' }
        }
      )
    }

    return handler(request, user, context)
  }
}

export function requireRole(allowedRoles: ('admin' | 'operator' | 'client')[]) {
  return <TContext = unknown>(
    handler: (request: NextRequest, user: AuthenticatedUser, context?: TContext) => Promise<Response>
  ) => {
    return async (request: NextRequest, context?: TContext) => {
      const user = await authenticateRequest(request)
      
      if (!user) {
        return new Response(
          JSON.stringify({ success: false, error: 'Authentication required' }),
          { 
            status: 401,
            headers: { 'Content-Type': 'application/json' }
          }
        )
      }

      if (!allowedRoles.includes(user.role)) {
        return new Response(
          JSON.stringify({ success: false, error: 'Insufficient permissions' }),
          { 
            status: 403,
            headers: { 'Content-Type': 'application/json' }
          }
        )
      }

      return handler(request, user, context)
    }
  }
}
