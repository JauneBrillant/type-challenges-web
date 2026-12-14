import ts from 'typescript';
import libs from 'typescript/lib/lib.es5.d.ts?raw';
import decorators from 'typescript/lib/lib.decorators.d.ts?raw';
import legacy from 'typescript/lib/lib.decorators.legacy.d.ts?raw';
let utilsPromise;
export async function diagnostics(source) {
 const utils=source.includes('@type-challenges/utils')?await (utilsPromise??=(async()=>{const response=await fetch('https://cdn.jsdelivr.net/npm/@type-challenges/utils@0.1.1/index.d.ts');
 if(!response.ok)throw Error('Cannot load type-challenges utils: '+response.status);
 return response.text()})().catch(e=>{utilsPromise=undefined;throw e})):'';
 const answer=source.replace(/\/\*\s*テストケース[^\n]*\n([\s\S]*?)\*\//g,(whole)=>whole.replace(/[^\n]/g,(c,i)=>i<2||i>=whole.length-2?' ':c).replace(/^(\s*)\* ?/gm,m=>m.replace(/[^\n]/g,' ')).replace(/^[^\n]*/,m=>' '.repeat(m.length)));
 const files={'/lib.es5.d.ts':libs,'/lib.decorators.d.ts':decorators,'/lib.decorators.legacy.d.ts':legacy,'/answer.ts':answer,'/utils.d.ts':utils};
 const options={strict:true,noEmit:true,skipLibCheck:true,target:ts.ScriptTarget.ES5,types:[]};
 const host={getSourceFile:(name,lang)=>files[name]===undefined?undefined:ts.createSourceFile(name,files[name],lang,true),getDefaultLibFileName:()=>'/lib.es5.d.ts',writeFile:()=>{},getCurrentDirectory:()=> '/',getDirectories:()=>[],fileExists:n=>n in files,readFile:n=>files[n],getCanonicalFileName:n=>n,useCaseSensitiveFileNames:()=>true,getNewLine:()=> '\n',resolveModuleNames:names=>names.map(n=>n==='@type-challenges/utils'?{resolvedFileName:'/utils.d.ts',extension:ts.Extension.Dts}:undefined)};
 return ts.getPreEmitDiagnostics(ts.createProgram(['/answer.ts'],options,host)).filter(d=>d.file?.fileName==='/answer.ts').map(d=>({from:Math.min(source.length,d.start??0),to:Math.min(source.length,(d.start??0)+(d.length??1)),severity:d.category===ts.DiagnosticCategory.Warning?'warning':'error',message:ts.flattenDiagnosticMessageText(d.messageText,'\n')+' (TS'+d.code+')'}));
}