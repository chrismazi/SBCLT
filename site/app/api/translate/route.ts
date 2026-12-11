import { NextResponse } from "next/server"
import { translate } from "@/lib/translation"
export async function POST(request: Request) {
  let input: unknown
  try {input = await request.json()} catch {return NextResponse.json({error: "Please send a valid JSON request."}, {status: 400})}
  const result = await translate(input)
  return NextResponse.json(result.body, {status: result.status})
}
