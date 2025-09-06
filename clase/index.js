/*const fs = require('fs'); //declaramos la constante para hcer uso del fs
const readable = fs. createReadStream('datOs.txt', { encoding: 'utf8' }) ; //recibe 2 parametros
//Nos suscribimos a sus eventos
readable. on('data', chunk => console. log ('Fragmento recibido: ', chunk) ); //cuando lee
readable. on('end', () => console. log('Lectura completa' ) ); //cuando termina
readable. on('error', err => console.error('Error: ', err) ) ; //manejo de errores
*/

/*
const fs = require('fs');
const writable = fs.createWriteStream('salida.txt');
writable.write('Este es un mensaje de prueba.\n');
writable.end('Fin del mensaje.');
writable.on('finish', () => console. log('Escritura completada.'));
*/
/*
const fs = require('fs');
const zlib = require('zlib');
const readStream = fs. createReadStream('entrada.txt');
const writeStream = fs.createWriteStream('entrada.txt.gz');
const gzip = zlib.createGzip();
readStream. pipe(gzip) .pipe(writeStream);
*/
/*
const fs = require('fs');
const readable = fs.createReadStream('datos.txt', { encoding: 'utf8' });
const writable = fs.createWriteStream('salida.txt');

readable.on('data', chunk => {
    if (!writable.write(chunk)) {
        console.log('pause');
        readable.pause();
    }
});

writable.on('drain', () => {
    console.log('resume');
    readable.resume();
});

*/


const { Transform } = require('stream');
const fs = require('fs');

const transformStream = new Transform({
    transform(chunk, encoding, callback) {
        callback(null, chunk.toString().toUpperCase());
    }
});
const readStream = fs.createReadStream('texto.txt');
const writeStream = fs.createWriteStream('texto_mayusculas.txt');

readStream.pipe(transformStream).pipe(writeStream);