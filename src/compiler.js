import ts from 'typescript';
import libs from 'typescript/lib/lib.es5.d.ts?raw';
import decorators from 'typescript/lib/lib.decorators.d.ts?raw';
import legacy from 'typescript/lib/lib.decorators.legacy.d.ts?raw';
const helpers = `type Equal<X,Y> = (<T>()=>T extends X?1:2) extends (<T>()=>T extends Y?1:2) ? true:false;
type Expect<T extends true> = T;
`;
export function check(answer, tests) {
 const files = {'/lib.es5.d.ts':libs,'/lib.decorators.d.ts':decorators,'/lib.decorators.legacy.d.ts':legacy,'/answer.ts':helpers+answer+'\n'+tests};
 const options={strict:true,noEmit:true,skipLibCheck:true,target:ts.ScriptTarget.ES5,types:[]};
 const host={getSourceFile:(name,lang)=>files[name]===undefined?undefined:ts.createSourceFile(name,files[name],lang,true),getDefaultLibFileName:()=>'/lib.es5.d.ts',writeFile:()=>{},getCurrentDirectory:()=> '/',getDirectories:()=>[],fileExists:n=>n in files,readFile:n=>files[n],getCanonicalFileName:n=>n,useCaseSensitiveFileNames:()=>true,getNewLine:()=> '\n'};
 return ts.getPreEmitDiagnostics(ts.createProgram(['/answer.ts'],options,host)).map(d=>ts.flattenDiagnosticMessageText(d.messageText,'\n'));
}