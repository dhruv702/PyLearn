let py;
self.onmessage=async ({data})=>{
  const {code,test}=data;
  let out='';
  try {
    if(!py){
      self.postMessage({kind:'status',message:'Loading the Python runtime…'});
      importScripts('https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js');
      py=await loadPyodide({indexURL:'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/'});
    }
    py.setStdout({batched:s=>{out+=s+'\n'}});py.setStderr({batched:s=>{out+=s+'\n'}});
    await py.loadPackagesFromImports(code);
    const globals=py.toPy({});
    try {
      await py.runPythonAsync(code,{globals});
      if(test)await py.runPythonAsync(test,{globals});
      self.postMessage({kind:'result',ok:true,out:out||'(Program finished without output)'});
    }finally{globals.destroy()}
  }catch(e){self.postMessage({kind:'result',ok:false,out:out+String(e)});}
};
