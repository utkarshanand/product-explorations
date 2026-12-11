export const exampleQuestion="How can outside counsel review files without signing up?";
export function guidedReport(store){
 const sources=store.resolve(["EVID-001@1","JUDG-001@1","CON-001@1","DEC-001@1","ENG-001@1"]);
 return {question:exampleQuestion,status:"unresolved",mode:"guided",sources,searches:[],findings:[
 {kind:"evidence",text:"Customers want external lawyers to review and comment through a link with minimal friction.",refs:["EVID-001@1"]},
 {kind:"inference",text:"Avoiding manual account creation is a proposed product direction, not an approved requirement. Authorized access must still be enforced.",refs:["JUDG-001@1","DEC-001@1","CON-001@1"]},
 {kind:"conflict",text:"The current authenticated-session requirement is in tension with the proposed external review experience.",refs:["ENG-001@1","DEC-001@1"]}
 ],gaps:["Can the existing system verify an external recipient without requiring an internal account?"]};
}
export const exampleDraft={decision:"Prototype email-based recipient verification before committing to external sharing.",rationale:"Reduce account-creation friction while validating that only authorized recipients can access shared documents.",refs:["EVID-001@1","CON-001@1","ENG-001@1","DEC-001@1"],question:null};
