// Run with node tests/marvel-hall-light.mjs. The baked light must match the geometry.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {buildHall} from '../assets/marvel-hall.js'
import {stampOf} from '../scripts/bake-marvel-light.mjs'
assert.equal(stampOf(buildHall()),'eaed8f49491c','geometry changed: run scripts/bake-marvel-light.mjs and update both stamps')
const file=readFileSync(new URL('../assets/marvel-hall-light.webp',import.meta.url))
assert.equal(file.toString('latin1',0,4)+file.toString('latin1',8,12),'RIFFWEBP')
assert.equal(createHash('sha256').update(file).digest('hex').slice(0,12),'a95ff4b84364','the atlas changed: check that it was baked from this geometry')
assert(file.length<400e3,'keep the light atlas small')
assert(JSON.parse(readFileSync(new URL('../version.json',import.meta.url))).assets.includes('assets/marvel-hall-light.webp'),'the desktop updater must receive the atlas')
console.log('PASS baked light matches the hall geometry and ships with the desktop update')
