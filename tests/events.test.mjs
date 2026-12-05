import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8')
test('production metadata uses real domain',()=>{assert.match(read('app/layout.tsx'),/https:\/\/events\.virya\.in/);assert.doesNotMatch(read('app/layout.tsx'),/example\.com/)})
test('all customer write handlers include abuse guard',()=>{for(const path of ['contact-form','lead','upload','chat'])assert.match(read('app/api/'+path+'/route.ts'),/await guard\(/)})
test('upload uses private storage and requires a session',()=>{const code=read('app/api/upload/route.ts');assert.match(code,/access:'private'/);assert.match(code,/requireLead\(req\)/)})
test('build does not ignore type errors',()=>assert.doesNotMatch(read('next.config.mjs'),/ignoreBuildErrors:\s*true/))
test('reporting writes literal values',()=>{for(const path of ['contact-form','lead'])assert.doesNotMatch(read('app/api/'+path+'/route.ts'),/USER_ENTERED/)})

test('admin endpoints check admin session',()=>{for(const path of ['data','engagement','images','integrations','import'])assert.match(read('app/api/admin/'+path+'/route.ts'),/adminToken\(req\)/)})
test('customer shared access checks the token in the database',()=>{const code=read('app/api/shared/route.ts');assert.match(code,/createHash\('sha256'\)/);assert.match(code,/virya_events_shared_access/);assert.match(code,/if\(!result.valid\)/)})
test('native integration uses Work permission-aware RPC and explicit retail consent',()=>{const code=read('app/api/admin/integrations/route.ts');assert.match(code,/work_create_task/);assert.match(code,/input.consent!==true/);assert.match(code,/group_inquiries/)})
test('native APIs accept a successful empty response',()=>assert.match(read('app/lib/events-admin.ts'),/raw\?JSON.parse\(raw\):null/))
