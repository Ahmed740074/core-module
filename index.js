// Question 1
console.log('Question 1');

const path = require('path');
function printFileAndFolder(){
console.log(__filename);
console.log(__dirname);
}
printFileAndFolder()
// Question 1

// Question 2
console.log('Question 2');

 function pathCircle(myPath){
    console.log(myPath)
 }
 pathCircle(path.basename('/user/files/report.pad'));
// Question 2

// Question 3
console.log('Question 3');

 function objectPath({dir,name,ext}){
    console.log(path.format({dir,name,ext}));
 }
 objectPath({dir:'\\folder',name:'app',ext:'.js'});
// Question 3

// Question 4
console.log('Question 4');
function extNAmeFile(path1){
   return path.extname(path1);
}
const myPathExt = JSON.stringify(extNAmeFile('/folder1/readme.md'))
console.log(myPathExt);

// Question 4

// Question 5
console.log('Question 5');
function parseOject(path2){
   const file = path.parse(path2);
   
   return {Name:file.name,Ext:file.ext}
}

console.log(parseOject('/home/app/main.js'));

// Question 5

// Question 6
console.log('Question 6');
   function abseluteOrNo(absel1){
      const newAbse = path.isAbsolute(absel1)
      return newAbse;
   }
   console.log(abseluteOrNo('/home/user/file.txtq'));
   
// Question 6

// Question 7
console.log('Question 7');
function joinPath(s,c,a){
   return path.join(s,c,a)
}
console.log(joinPath("src","components","App.js"));

// Question 7

// Question 8
console.log('Question 8');

function isResolve(path2){
   return path.resolve(path2);
}
console.log(isResolve('index.js'));

// Question 8

// Question 9
console.log('Question 9');
function isIntegration(path1,path2){
   return path.join(path1,path2)
}
console.log(isIntegration('/folder1','folder2/file.txt'));

// Question 9

const fs = require('fs');
const myPath = path.basename('file.txt')
// Question 10
console.log('Question 10');
function deletFile(path){
   fs.unlink(path,(error)=>{
      if(error) console.log(error); 
   })
    return(`Successfully deleted ${myPath} `)
}
// console.log(deletFile(myPath));

// Question 10

// Question 11
console.log('Question 11');
function createFolder(){
   try {
      fs.mkdirSync('folder1')
   return "Success"
   } catch (error) {
      console.log(error.message);
   }
}
// console.log(createFolder());

// Question 11

// Question 12
console.log('Question 12');
const {EventEmitter} = require('node:events');
const events =new EventEmitter; 
events.on('start',()=>{
   console.log('Welcome event triggered!');
   
});
events.emit('start')
// Question 12

// Question 13

console.log('Question 13');
events.on("login",(name)=>{
   console.log(`User logged in: ${name}`);
   
});
events.emit("login",'Ahmed')

// Question 13

// Question 14
console.log('Question 14');
try {
     const read = fs.readFileSync('./notes.txt',{encoding:'utf-8'});
   console.log(read);
   
} catch (error) {
   if(error) console.log(error);
}
// Question 14

// Question 15
console.log('Question 15');

fs.writeFile('async.txt','Async save',(error)=>{
   if(error) console.log(error);
});
console.log('success');

// Question 15

// Question 16
console.log('Question 16');

if (fs.existsSync('./notes.txt')) {
  console.log(true);
} else {
  console.log(false);
}

// Question 16

// Question 17
console.log('Question 17');
  
      const os = require('os');

function getSystemInfo() {
  return {
    platform: os.platform(), 
    arch: os.arch()  
  };
}

// تجربة الدالة
console.log(getSystemInfo());
   
// Question 17


// Question 18
console.log('Question 18');

const readStreams = fs.createReadStream('./big.txt', { encoding: 'utf8' });

 readStreams.on ('data', (chunk) => {
  console.log(chunk);
  
  
});

readStreams.on('error', (err) => {
  if(err) console.error(err.message && err);
});

// Question 18

// Question 19
setTimeout(()=>{
   console.log('Question 19');
const readStream = fs.createReadStream(path.resolve('./dest.txt'),{
   highWaterMark:2,
   encoding:'utf-8'
});

const writeStream = fs.createWriteStream(path.resolve('./source.txt'));

readStream.on('readable',()=>{
 let chunk;

 if(null !== (chunk = readStream.read())){
   writeStream.write((chunk));
      
 }
});
console.log('File copied using streams');
},1000)

// Question 19

// Question 20
setTimeout(()=>{
   console.log('Question 20');
   const {createGzip} = require('zlib');
   const zlib = createGzip();
   const readStreamData = fs.createReadStream(path.resolve('./data.txt'),{
      encoding:"utf-8",
   });
   const writStreamData = fs.createWriteStream(path.resolve('data2.txt.gzip'));
   readStreamData.on('data',(chunk)=>{
      console.log(chunk);
      
   })
   
  readStreamData.pipe(zlib).pipe(writStreamData);
},1500)
   
// Question 20
