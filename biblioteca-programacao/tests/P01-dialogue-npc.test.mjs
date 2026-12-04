import assert from "node:assert/strict";import {readFile} from "node:fs/promises";
async function load(p){return import("data:text/javascript;base64,"+Buffer.from(await readFile(new URL(p,import.meta.url))).toString("base64"))}
const {createDialogue}=await load("../modules/dialogue.js");const {stepNPC,nearestNPC}=await load("../modules/npc.js");
const d=createDialogue([{text:"Oi"},{id:"q",text:"Pergunta",options:["A","B"],correct:1},{text:"Fim"}]);
d.next();assert.equal(d.next().index,1);d.skip();assert.equal(d.report()[0].status,"pending");d.back();assert.equal(d.state().index,1);d.answer(1);d.answer(0);assert.equal(d.report()[0].correct,true);d.next();d.next();assert.equal(d.state().completed,true);d.resume();assert.equal(d.state().index,2);
const n={x:0,z:0,route:[{x:1,z:0}],speed:2};stepNPC(n,.05);assert.equal(n.x,.1);assert.equal(nearestNPC([n],{x:0,z:0}),n);assert.equal(nearestNPC([n],{x:99,z:99}),null);console.log("NPC and dialogue checks passed");
