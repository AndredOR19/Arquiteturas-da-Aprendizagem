import assert from "node:assert/strict";import {readFile} from "node:fs/promises";
const {createAssessment}=await import("data:text/javascript;base64,"+Buffer.from(await readFile(new URL("../modules/assessment.js",import.meta.url))).toString("base64"));
const a=createAssessment([{id:"x",options:["a","b"],correct:0},{id:"y",options:["a","b"],correct:1}]);
assert.equal(a.report().grade,null);assert.equal(a.skip("x"),true);assert.equal(a.report().pending,2);assert.equal(a.answer("x",0),true);assert.equal(a.answer("x",1),false);assert.equal(a.answer("y",4),false);assert.equal(a.answer("y",0),true);assert.equal(a.report().grade,5);assert.equal(a.report().correct,1);console.log("9 checks passed");
