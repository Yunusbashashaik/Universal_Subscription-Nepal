import assert from "node:assert/strict";
import test from "node:test";
import { DEFAULT_SERVICES } from "../src/config/defaultServices.js";
import { DEFAULT_SETTINGS } from "../src/config/defaults.js";
import { COPY } from "../../client/src/data/copy.js";
import { migrateOnce } from "../src/mysql/migrate.js";
test("Nepal store provides all 42 services, Nepali copy and no inherited contacts", () => {
  assert.equal(DEFAULT_SERVICES.length,42);
  for(const service of DEFAULT_SERVICES){
    assert.match(service.nameAr,/\p{Script=Devanagari}/u);
    assert.match(service.descriptionAr,/\p{Script=Devanagari}/u);
    assert.doesNotMatch(service.descriptionAr,/\p{Script=Arabic}/u);
    assert.ok(service.imageUrl.startsWith("/service-photos/"));
  }
  assert.deepEqual(Object.keys(COPY.en).sort(),Object.keys(COPY.ne).sort());
  assert.match(COPY.en.region,/Nepal \(NPR\)/);
  assert.deepEqual(DEFAULT_SETTINGS.whatsappNumbers,[]);
  assert.equal(DEFAULT_SETTINGS.complaintEmail,"");
  assert.equal(DEFAULT_SETTINGS.ownersEn,"");
});
test("fresh Nepal MySQL boot seeds only the public catalog once", async()=>{
  let marker=false,insertions=0;
  const db={
    beginTransaction:async()=>{},commit:async()=>{},rollback:async()=>{},release:()=>{},
    query:async()=>[[{records:0}]],
    execute:async(sql,params)=>{
      if(sql.startsWith("INSERT INTO services"))insertions++;
      if(sql.startsWith("INSERT INTO settings")){assert.equal(params[0],"nepalMigrated");marker=true;}
      return [[]];
    }
  };
  const pool={query:async()=>[marker?[{value:"true"}]:[]],getConnection:async()=>db};
  await migrateOnce(pool,"","");
  assert.equal(insertions,42);
  await migrateOnce(pool,"","");
  assert.equal(insertions,42);
});
