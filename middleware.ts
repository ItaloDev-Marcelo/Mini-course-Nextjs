import { NextRequest, NextResponse } from "next/server"

export default function middleWare(request: NextRequest) {
     const authenticated = true
     console.log("ACESSO NEGADO !!!!.")
     if(request.nextUrl.pathname.startsWith('/dashboard') && !authenticated ) {
        return NextResponse.redirect(new URL('/', request.url))
     }
    return NextResponse.next()
}