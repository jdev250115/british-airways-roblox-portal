import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { createMemberToken, memberCookieName } from "@/lib/member-session";
import { createHash } from "crypto";
export async function POST(request:Request){
 try{
  const {username,code}=await request.json();
  if(typeof username!=="string"||typeof code!=="string"||username.length<3||username.length>20||code.length<8||code.length>100) return NextResponse.json({error:"Enter a valid Roblox username and access code."},{status:400});
  const db=supabaseAdmin();
  const {data,error}=await db.from("access_codes").select("id,roblox_username,code_hash,used_at,expires_at").ilike("roblox_username",username).is("used_at",null).limit(5);
  if(error)throw error;
  const hash=createHash("sha256").update(code).digest("hex");
  const match=(data||[]).find((x:any)=>x.code_hash===hash && (!x.expires_at||new Date(x.expires_at)>new Date()));
  if(!match)return NextResponse.json({error:"Username or access code is incorrect, expired, or already used."},{status:401});
  const {error:consumeError}=await db.from("access_codes").update({used_at:new Date().toISOString()}).eq("id",match.id).is("used_at",null);
  if(consumeError)throw consumeError;
  const {error:memberError}=await db.from("members").upsert({roblox_username:match.roblox_username,last_login_at:new Date().toISOString()},{onConflict:"roblox_username"});
  if(memberError)throw memberError;
  const response=NextResponse.json({member:{username:match.roblox_username}});
  response.cookies.set(memberCookieName,createMemberToken(match.roblox_username),{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",maxAge:7*86400});
  return response;
 }catch(e){console.error(e);return NextResponse.json({error:"Login service is temporarily unavailable."},{status:500})}
}