const {test}=require("node:test");
const assert=require("node:assert/strict");
const {validateAttachment}=require("../src/lead-attachment");
const file=(name,bytes)=>({name,base64:Buffer.from(bytes).toString("base64")});
test("allow no attachment or supported private quote documents",()=>{
 assert.equal(validateAttachment(undefined,"quote"),null);
 const f=file("brief.pdf","%PDF-1.4\nBrief");assert.equal(validateAttachment(f,"quote").name,"brief.pdf");
 assert.equal(validateAttachment(file("scope.zip",Buffer.from("504b0304","hex")),"quote").bytes.length,4);
});
test("reject files with invalid types, signatures, filenames, or request context",()=>{
 for(const f of [file("brief.exe","%PDF-1.4"),file("brief.pdf","bad"),file("../brief.pdf","%PDF-1.4"),file("bad\nname.pdf","%PDF-1.4"),{name:"a.pdf",base64:"bad!"}])assert.throws(()=>validateAttachment(f,"quote"));
 assert.throws(()=>validateAttachment(file("brief.pdf","%PDF-1.4"),"contact"));
});
test("reject files larger than 2 MiB",()=>{
 const bytes=Buffer.alloc(2*1024*1024+1);bytes.write("%PDF-1.4");
 assert.throws(()=>validateAttachment(file("large.pdf",bytes),"quote"));
});
