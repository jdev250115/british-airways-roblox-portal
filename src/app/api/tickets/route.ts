import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { getMemberSession } from "@/lib/member-session";
export async function GET(){
 try{const session=await getMemberSession();if(!session)return NextResponse.json({error:"Please log in again."},{status:401});const {data,error}=await supabaseAdmin().from("tickets").select("id,subject,message,status,staff_reply,created_at").ilike("roblox_username",session.username).order("created_at",{ascending:false});if(error)throw error;return NextResponse.json({tickets:data||[]})}catch(e){console.error(e);return NextResponse.json({error:"Could not load tickets."},{status:500})}
}
export async function POST(request:Request){
 try{const session=await getMemberSession();if(!session)return NextResponse.json({error:"Please log in again."},{status:401});const {subject,message}=await request.json();if(typeof subject!=="string"||typeof message!=="string"||subject.trim().length<3||message.trim().length<10||message.length>5000)return NextResponse.json({error:"Please provide a subject and a message of at least 10 characters."},{status:400});const {error}=await supabaseAdmin().from("tickets").insert({roblox_username:session.username,subject:subject.trim(),message:message.trim()});if(error)throw error;return NextResponse.json({ok:true})}catch(e){console.error(e);return NextResponse.json({error:"Could not submit ticket."},{status:500})}
}