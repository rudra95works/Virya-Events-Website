import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8')
test('production metadata uses real domain',()=>{assert.match(read('app/layout.tsx'),/https:\/\/events\.virya\.in/);assert.doesNotMatch(read('app/layout.tsx'),/example\.com/)})
test('all customer write handlers include abuse guard',()=>{for(const path of ['contact-form','lead','upload','chat'])assert.match(read('app/api/'+path+'/route.ts'),/await guard\(/)})
test('upload uses private storage and requires a session',()=>{const code=read('app/api/upload/route.ts');assert.match(code,/access:'private'/);assert.match(code,/requireLead\(req\)/)})
test('build does not ignore type errors',()=>assert.doesNotMatch(read('next.config.mjs'),/ignoreBuildErrors:\s*true/))
test('reporting writes literal values',()=>{for(const path of ['contact-form','lead'])assert.doesNotMatch(read('app/api/'+path+'/route.ts'),/USER_ENTERED/)})
