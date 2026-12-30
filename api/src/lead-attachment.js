// Submitted project documents are untrusted attachments. Validate structure and
// size, store privately, and serve only as octet-stream downloads to authorized staff.
const LIMIT=2*1024*1024;
function validateAttachment(attachment,type){
 if(!attachment)return null;
 const {name,base64}=attachment;
 if(typeof name!=="string"||typeof base64!=="string"||name.length>200||base64.length>2800000||type!=="quote")throw new Error("Invalid attachment.");
 const ext=name.toLowerCase().match(/\.(pdf|doc|docx|ppt|pptx|zip)$/)?.[1];
 if(!ext||/[\x00-\x1f\x7f/\\]/.test(name)||! /^[A-Za-z0-9+/]+={0,2}$/.test(base64))throw new Error("Invalid attachment.");
 const bytes=Buffer.from(base64,"base64");
 const signature=ext==="pdf"?bytes.subarray(0,5).toString()==="%PDF-":["doc","ppt"].includes(ext)?bytes.subarray(0,8).equals(Buffer.from("d0cf11e0a1b11ae1","hex")):bytes.subarray(0,4).equals(Buffer.from("504b0304","hex"))||bytes.subarray(0,4).equals(Buffer.from("504b0506","hex"));
 if(!signature||!bytes.length||bytes.length>LIMIT||bytes.toString("base64")!==base64)throw new Error("Choose a valid PDF, DOC, DOCX, PPT, PPTX or ZIP file up to 2 MB.");
 return {name,bytes};
}
module.exports={validateAttachment};
