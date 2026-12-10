export function validDate(v) {if(typeof v!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(v))return false; const t=Date.parse(v+"T00:00:00Z");return Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===v;}

export function schemaErrors(value,root) {
 const errors=[];
 function check(v,s,p,out) {
  if(s.$ref){if(!s.$ref.startsWith("#/"))throw Error("Unsupported reference");const target=s.$ref.slice(2).split("/").reduce((o,k)=>o?.[k.replace(/~1/g,"/").replace(/~0/g,"~")],root);if(!target)throw Error("Unresolved schema reference");check(v,target,p,out);return;}
  const obj=v!==null&&typeof v==="object"&&!Array.isArray(v);
  if(s.type&&!(s.type==="object"?obj:s.type==="array"?Array.isArray(v):s.type==="integer"?Number.isInteger(v):typeof v===s.type)){out.push(p+": type");return;}
  if("const"in s&&v!==s.const)out.push(p+": const");
  if(s.enum&&!s.enum.includes(v))out.push(p+": enum");
  if(typeof v==="string"){if(s.minLength!==undefined&&v.length<s.minLength)out.push(p+": minLength");if(s.pattern&&!new RegExp(s.pattern).test(v))out.push(p+": pattern");if(s.format==="date"&&!validDate(v))out.push(p+": date");}
  if(Array.isArray(v)){if(s.minItems!==undefined&&v.length<s.minItems)out.push(p+": minItems");if(s.uniqueItems&&new Set(v.map(x=>JSON.stringify(x))).size!==v.length)out.push(p+": uniqueItems");if(s.items)v.forEach((x,i)=>check(x,s.items,p+"/"+i,out));}
  if(obj){for(const k of s.required||[])if(!Object.hasOwn(v,k))out.push(p+"/"+k+": required");for(const [k,x] of Object.entries(v)){if(s.properties&&Object.hasOwn(s.properties,k))check(x,s.properties[k],p+"/"+k,out);else if(s.additionalProperties===false)out.push(p+"/"+k+": additionalProperties");}}
  for(const a of s.allOf||[])check(v,a,p,out);
  if(s.if){const probe=[];check(v,s.if,p,probe);if(!probe.length&&s.then)check(v,s.then,p,out);}
 }
 check(value,root,"$",errors);return errors;
}

export function validateContext(pkg,schema,fixture,asOf) {
 const errors=schemaErrors(pkg,schema);if(errors.length)return errors;
 if(!validDate(asOf))return ["asOf: invalid date"];
 const ids=new Set(), sources=new Set(), tests=new Set();
 if(!Array.isArray(fixture?.cases))return ["fixture: missing cases"];
 if(fixture.contextRef!==pkg.id+"@"+pkg.version)errors.push("fixture: contextRef mismatch");
 for(const t of fixture.cases){if(typeof t.id!=="string"||!t.id.trim()||tests.has(t.id))errors.push("duplicate/invalid test id");tests.add(t.id);}
 for(const s of pkg.sources){if(!s.id.trim()||sources.has(s.id))errors.push("duplicate/empty source id: "+s.id);sources.add(s.id);}
 for(const [d,entries] of Object.entries(pkg.dimensions))for(const e of entries){
  if(ids.has(e.id)||!e.id.trim())errors.push("duplicate/empty entry id: "+e.id);ids.add(e.id);
  if(!e.name.trim()||!e.statement.trim()||!e.owner.trim())errors.push("empty content: "+e.id);
  for(const r of e.sourceRefs)if(!sources.has(r))errors.push("unknown source: "+r);
  for(const r of e.testRefs||[])if(!tests.has(r))errors.push("unknown test: "+r);
  if(e.validFrom&&e.validUntil&&e.validFrom>e.validUntil)errors.push("invalid validity: "+e.id);
  if(pkg.status==="approved"&&(e.status!=="approved"||(e.validFrom&&e.validFrom>asOf)||(e.validUntil&&e.validUntil<asOf)))errors.push("noncurrent approved entry: "+e.id);
 }
 if(pkg.status==="approved"&&pkg.review.approvedOn>asOf)errors.push("future approval");
 return errors;
}
