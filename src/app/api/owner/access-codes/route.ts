import { NextRequest,NextResponse } from "next/server";
import { randomBytes,createHash } from "crypto";
import { isOwnerRequest } from "@/lib/owner";
import { supabaseAdmin } from "@/lib/supabase-admin";
export async function POST(request:NextRequest){
 if(!isOwnerRequest(request))return NextResponse.json({error:"Unauthorised."},{status:401});
 try{const {username,expiresInDays=30}=await request.json();if(typeof username!=="string"||!/^[A-Za-z0-9_]{3,20}$/.test(username))return NextResponse.json({error:"Enter a valid Roblox username."},{status:400});const code=randomBytes(18).toString("base64url");const hash=createHash("sha256").update(code).digest("hex");const expires=new Date(Date.now()+Math.min(Math.max(Number(expiresInDays)||30,1),365)*86400000).toISOString();const {error}=await supabaseAdmin().from("access_codes").insert({roblox_username:username,code_hash:hash,expires_at:expires});if(error)throw error;return NextResponse.json({username,code,expires_at:expires});}catch(e){console.error(e);return NextResponse.json({error:"Could not create access code."},{status:500})}
}