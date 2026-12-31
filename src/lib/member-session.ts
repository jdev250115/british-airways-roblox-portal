import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const COOKIE = "ba_member_session";
function secret(){const s=process.env.OWNER_ADMIN_SECRET;if(!s)throw new Error("Missing OWNER_ADMIN_SECRET");return s;}
function sign(value:string){return createHmac("sha256",secret()).update(value).digest("hex");}
export function createMemberToken(username:string){const payload=Buffer.from(JSON.stringify({username,exp:Date.now()+7*86400000})).toString("base64url");return `${payload}.${sign(payload)}`;}
export async function getMemberSession(){
 const jar=await cookies();const token=jar.get(COOKIE)?.value;if(!token)return null;
 const [payload,signature]=token.split(".");if(!payload||!signature)return null;
 const expected=sign(payload);
 try{if(signature.length!==expected.length||!timingSafeEqual(Buffer.from(signature),Buffer.from(expected)))return null;const data=JSON.parse(Buffer.from(payload,"base64url").toString());if(!data.username||data.exp<Date.now())return null;return {username:String(data.username)};}catch{return null;}
}
export const memberCookieName=COOKIE;