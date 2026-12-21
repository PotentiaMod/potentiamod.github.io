(window["webpackJsonpGUI"] = window["webpackJsonpGUI"] || []).push([["sb3-creator"],{

/***/ "./node_modules/jszip/dist/jszip.min.js":
/*!**********************************************!*\
  !*** ./node_modules/jszip/dist/jszip.min.js ***!
  \**********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

/* WEBPACK VAR INJECTION */(function(Buffer, setImmediate, global, process) {var require;var require;/*!

JSZip v3.10.2 - A JavaScript class for generating and reading zip files
<http://stuartk.com/jszip>

(c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.

JSZip uses the library pako released under the MIT license :
https://github.com/nodeca/pako/blob/main/LICENSE
*/

!function(e){if(true)module.exports=e();else {}}(function(){return function s(a,o,h){function u(r,e){if(!o[r]){if(!a[r]){var t="function"==typeof require&&require;if(!e&&t)return require(r,!0);if(l)return l(r,!0);var n=new Error("Cannot find module '"+r+"'");throw n.code="MODULE_NOT_FOUND",n}var i=o[r]={exports:{}};a[r][0].call(i.exports,function(e){var t=a[r][1][e];return u(t||e)},i,i.exports,s,a,o,h)}return o[r].exports}for(var l="function"==typeof require&&require,e=0;e<h.length;e++)u(h[e]);return u}({1:[function(e,t,r){"use strict";var d=e("./utils"),c=e("./support"),p="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";r.encode=function(e){for(var t,r,n,i,s,a,o,h=[],u=0,l=e.length,f=l,c="string"!==d.getTypeOf(e);u<e.length;)f=l-u,n=c?(t=e[u++],r=u<l?e[u++]:0,u<l?e[u++]:0):(t=e.charCodeAt(u++),r=u<l?e.charCodeAt(u++):0,u<l?e.charCodeAt(u++):0),i=t>>2,s=(3&t)<<4|r>>4,a=1<f?(15&r)<<2|n>>6:64,o=2<f?63&n:64,h.push(p.charAt(i)+p.charAt(s)+p.charAt(a)+p.charAt(o));return h.join("")},r.decode=function(e){var t,r,n,i,s,a,o=0,h=0,u="data:";if(e.substr(0,u.length)===u)throw new Error("Invalid base64 input, it looks like a data url.");var l,f=3*(e=e.replace(/[^A-Za-z0-9+/=]/g,"")).length/4;if(e.charAt(e.length-1)===p.charAt(64)&&f--,e.charAt(e.length-2)===p.charAt(64)&&f--,f%1!=0)throw new Error("Invalid base64 input, bad content length.");for(l=c.uint8array?new Uint8Array(0|f):new Array(0|f);o<e.length;)t=p.indexOf(e.charAt(o++))<<2|(i=p.indexOf(e.charAt(o++)))>>4,r=(15&i)<<4|(s=p.indexOf(e.charAt(o++)))>>2,n=(3&s)<<6|(a=p.indexOf(e.charAt(o++))),l[h++]=t,64!==s&&(l[h++]=r),64!==a&&(l[h++]=n);return l}},{"./support":30,"./utils":32}],2:[function(e,t,r){"use strict";var n=e("./external"),i=e("./stream/DataWorker"),s=e("./stream/Crc32Probe"),a=e("./stream/DataLengthProbe");function o(e,t,r,n,i){this.compressedSize=e,this.uncompressedSize=t,this.crc32=r,this.compression=n,this.compressedContent=i}o.prototype={getContentWorker:function(){var e=new i(n.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new a("data_length")),t=this;return e.on("end",function(){if(this.streamInfo.data_length!==t.uncompressedSize)throw new Error("Bug : uncompressed data size mismatch")}),e},getCompressedWorker:function(){return new i(n.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize",this.compressedSize).withStreamInfo("uncompressedSize",this.uncompressedSize).withStreamInfo("crc32",this.crc32).withStreamInfo("compression",this.compression)}},o.createWorkerFrom=function(e,t,r){return e.pipe(new s).pipe(new a("uncompressedSize")).pipe(t.compressWorker(r)).pipe(new a("compressedSize")).withStreamInfo("compression",t)},t.exports=o},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(e,t,r){"use strict";var n=e("./stream/GenericWorker");r.STORE={magic:"\0\0",compressWorker:function(){return new n("STORE compression")},uncompressWorker:function(){return new n("STORE decompression")}},r.DEFLATE=e("./flate")},{"./flate":7,"./stream/GenericWorker":28}],4:[function(e,t,r){"use strict";var n=e("./utils");var o=function(){for(var e,t=[],r=0;r<256;r++){e=r;for(var n=0;n<8;n++)e=1&e?3988292384^e>>>1:e>>>1;t[r]=e}return t}();t.exports=function(e,t){return void 0!==e&&e.length?"string"!==n.getTypeOf(e)?function(e,t,r,n){var i=o,s=n+r;e^=-1;for(var a=n;a<s;a++)e=e>>>8^i[255&(e^t[a])];return-1^e}(0|t,e,e.length,0):function(e,t,r,n){var i=o,s=n+r;e^=-1;for(var a=n;a<s;a++)e=e>>>8^i[255&(e^t.charCodeAt(a))];return-1^e}(0|t,e,e.length,0):0}},{"./utils":32}],5:[function(e,t,r){"use strict";r.base64=!1,r.binary=!1,r.dir=!1,r.createFolders=!0,r.date=null,r.compression=null,r.compressionOptions=null,r.comment=null,r.unixPermissions=null,r.dosPermissions=null},{}],6:[function(e,t,r){"use strict";var n=null;n="undefined"!=typeof Promise?Promise:e("lie"),t.exports={Promise:n}},{lie:37}],7:[function(e,t,r){"use strict";var n="undefined"!=typeof Uint8Array&&"undefined"!=typeof Uint16Array&&"undefined"!=typeof Uint32Array,i=e("pako"),s=e("./utils"),a=e("./stream/GenericWorker"),o=n?"uint8array":"array";function h(e,t){a.call(this,"FlateWorker/"+e),this._pako=null,this._pakoAction=e,this._pakoOptions=t,this.meta={}}r.magic="\b\0",s.inherits(h,a),h.prototype.processChunk=function(e){this.meta=e.meta,null===this._pako&&this._createPako(),this._pako.push(s.transformTo(o,e.data),!1)},h.prototype.flush=function(){a.prototype.flush.call(this),null===this._pako&&this._createPako(),this._pako.push([],!0)},h.prototype.cleanUp=function(){a.prototype.cleanUp.call(this),this._pako=null},h.prototype._createPako=function(){this._pako=new i[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var t=this;this._pako.onData=function(e){t.push({data:e,meta:t.meta})}},r.compressWorker=function(e){return new h("Deflate",e)},r.uncompressWorker=function(){return new h("Inflate",{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(e,t,r){"use strict";function A(e,t){var r,n="";for(r=0;r<t;r++)n+=String.fromCharCode(255&e),e>>>=8;return n}function n(e,t,r,n,i,s){var a,o,h=e.file,u=e.compression,l=s!==O.utf8encode,f=I.transformTo("string",s(h.name)),c=I.transformTo("string",O.utf8encode(h.name)),d=h.comment,p=I.transformTo("string",s(d)),m=I.transformTo("string",O.utf8encode(d)),_=c.length!==h.name.length,g=m.length!==d.length,b="",v="",y="",w=h.dir,k=h.date,x={crc32:0,compressedSize:0,uncompressedSize:0};t&&!r||(x.crc32=e.crc32,x.compressedSize=e.compressedSize,x.uncompressedSize=e.uncompressedSize);var S=0;t&&(S|=8),l||!_&&!g||(S|=2048);var z=0,C=0;w&&(z|=16),"UNIX"===i?(C=798,z|=function(e,t){var r=e;return e||(r=t?16893:33204),(65535&r)<<16}(h.unixPermissions,w)):(C=20,z|=function(e){return 63&(e||0)}(h.dosPermissions)),a=k.getUTCHours(),a<<=6,a|=k.getUTCMinutes(),a<<=5,a|=k.getUTCSeconds()/2,o=k.getUTCFullYear()-1980,o<<=4,o|=k.getUTCMonth()+1,o<<=5,o|=k.getUTCDate(),_&&(v=A(1,1)+A(B(f),4)+c,b+="up"+A(v.length,2)+v),g&&(y=A(1,1)+A(B(p),4)+m,b+="uc"+A(y.length,2)+y);var E="";return E+="\n\0",E+=A(S,2),E+=u.magic,E+=A(a,2),E+=A(o,2),E+=A(x.crc32,4),E+=A(x.compressedSize,4),E+=A(x.uncompressedSize,4),E+=A(f.length,2),E+=A(b.length,2),{fileRecord:R.LOCAL_FILE_HEADER+E+f+b,dirRecord:R.CENTRAL_FILE_HEADER+A(C,2)+E+A(p.length,2)+"\0\0\0\0"+A(z,4)+A(n,4)+f+b+p}}var I=e("../utils"),i=e("../stream/GenericWorker"),O=e("../utf8"),B=e("../crc32"),R=e("../signature");function s(e,t,r,n){i.call(this,"ZipFileWorker"),this.bytesWritten=0,this.zipComment=t,this.zipPlatform=r,this.encodeFileName=n,this.streamFiles=e,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}I.inherits(s,i),s.prototype.push=function(e){var t=e.meta.percent||0,r=this.entriesCount,n=this._sources.length;this.accumulate?this.contentBuffer.push(e):(this.bytesWritten+=e.data.length,i.prototype.push.call(this,{data:e.data,meta:{currentFile:this.currentFile,percent:r?(t+100*(r-n-1))/r:100}}))},s.prototype.openedSource=function(e){this.currentSourceOffset=this.bytesWritten,this.currentFile=e.file.name;var t=this.streamFiles&&!e.file.dir;if(t){var r=n(e,t,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:r.fileRecord,meta:{percent:0}})}else this.accumulate=!0},s.prototype.closedSource=function(e){this.accumulate=!1;var t=this.streamFiles&&!e.file.dir,r=n(e,t,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(r.dirRecord),t)this.push({data:function(e){return R.DATA_DESCRIPTOR+A(e.crc32,4)+A(e.compressedSize,4)+A(e.uncompressedSize,4)}(e),meta:{percent:100}});else for(this.push({data:r.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},s.prototype.flush=function(){for(var e=this.bytesWritten,t=0;t<this.dirRecords.length;t++)this.push({data:this.dirRecords[t],meta:{percent:100}});var r=this.bytesWritten-e,n=function(e,t,r,n,i){var s=I.transformTo("string",i(n));return R.CENTRAL_DIRECTORY_END+"\0\0\0\0"+A(e,2)+A(e,2)+A(t,4)+A(r,4)+A(s.length,2)+s}(this.dirRecords.length,r,e,this.zipComment,this.encodeFileName);this.push({data:n,meta:{percent:100}})},s.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},s.prototype.registerPrevious=function(e){this._sources.push(e);var t=this;return e.on("data",function(e){t.processChunk(e)}),e.on("end",function(){t.closedSource(t.previous.streamInfo),t._sources.length?t.prepareNextSource():t.end()}),e.on("error",function(e){t.error(e)}),this},s.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},s.prototype.error=function(e){var t=this._sources;if(!i.prototype.error.call(this,e))return!1;for(var r=0;r<t.length;r++)try{t[r].error(e)}catch(e){}return!0},s.prototype.lock=function(){i.prototype.lock.call(this);for(var e=this._sources,t=0;t<e.length;t++)e[t].lock()},t.exports=s},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(e,t,r){"use strict";var u=e("../compressions"),n=e("./ZipFileWorker");r.generateWorker=function(e,a,t){var o=new n(a.streamFiles,t,a.platform,a.encodeFileName),h=0;try{e.forEach(function(e,t){h++;var r=function(e,t){var r=e||t,n=u[r];if(!n)throw new Error(r+" is not a valid compression method !");return n}(t.options.compression,a.compression),n=t.options.compressionOptions||a.compressionOptions||{},i=t.dir,s=t.date;t._compressWorker(r,n).withStreamInfo("file",{name:e,dir:i,date:s,comment:t.comment||"",unixPermissions:t.unixPermissions,dosPermissions:t.dosPermissions}).pipe(o)}),o.entriesCount=h}catch(e){o.error(e)}return o}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(e,t,r){"use strict";function n(){if(!(this instanceof n))return new n;if(arguments.length)throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");this.files=Object.create(null),this.comment=null,this.root="",this.clone=function(){var e=new n;for(var t in this)"function"!=typeof this[t]&&(e[t]=this[t]);return e}}(n.prototype=e("./object")).loadAsync=e("./load"),n.support=e("./support"),n.defaults=e("./defaults"),n.version="3.10.2",n.loadAsync=function(e,t){return(new n).loadAsync(e,t)},n.external=e("./external"),t.exports=n},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(e,t,r){"use strict";var u=e("./utils"),i=e("./external"),n=e("./utf8"),s=e("./zipEntries"),a=e("./stream/Crc32Probe"),l=e("./nodejsUtils");function f(n){return new i.Promise(function(e,t){var r=n.decompressed.getContentWorker().pipe(new a);r.on("error",function(e){t(e)}).on("end",function(){r.streamInfo.crc32!==n.decompressed.crc32?t(new Error("Corrupted zip : CRC32 mismatch")):e()}).resume()})}t.exports=function(e,o){var h=this;return o=u.extend(o||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:n.utf8decode}),l.isNode&&l.isStream(e)?i.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")):u.prepareContent("the loaded zip file",e,!0,o.optimizedBinaryString,o.base64).then(function(e){var t=new s(o);return t.load(e),t}).then(function(e){var t=[i.Promise.resolve(e)],r=e.files;if(o.checkCRC32)for(var n=0;n<r.length;n++)t.push(f(r[n]));return i.Promise.all(t)}).then(function(e){for(var t=e.shift(),r=t.files,n=0;n<r.length;n++){var i=r[n],s=i.fileNameStr,a=u.resolve(i.fileNameStr);h.file(a,i.decompressed,{binary:!0,optimizedBinaryString:!0,date:i.date,dir:i.dir,comment:i.fileCommentStr.length?i.fileCommentStr:null,unixPermissions:i.unixPermissions,dosPermissions:i.dosPermissions,createFolders:o.createFolders}),i.dir||(h.file(a).unsafeOriginalName=s)}return t.zipComment.length&&(h.comment=t.zipComment),h})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(e,t,r){"use strict";var n=e("../utils"),i=e("../stream/GenericWorker");function s(e,t){i.call(this,"Nodejs stream input adapter for "+e),this._upstreamEnded=!1,this._bindStream(t)}n.inherits(s,i),s.prototype._bindStream=function(e){var t=this;(this._stream=e).pause(),e.on("data",function(e){t.push({data:e,meta:{percent:0}})}).on("error",function(e){t.isPaused?this.generatedError=e:t.error(e)}).on("end",function(){t.isPaused?t._upstreamEnded=!0:t.end()})},s.prototype.pause=function(){return!!i.prototype.pause.call(this)&&(this._stream.pause(),!0)},s.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},t.exports=s},{"../stream/GenericWorker":28,"../utils":32}],13:[function(e,t,r){"use strict";var i=e("readable-stream").Readable;function n(e,t,r){i.call(this,t),this._helper=e;var n=this;e.on("data",function(e,t){n.push(e)||n._helper.pause(),r&&r(t)}).on("error",function(e){n.emit("error",e)}).on("end",function(){n.push(null)})}e("../utils").inherits(n,i),n.prototype._read=function(){this._helper.resume()},t.exports=n},{"../utils":32,"readable-stream":16}],14:[function(e,t,r){"use strict";t.exports={isNode:"undefined"!=typeof Buffer,newBufferFrom:function(e,t){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(e,t);if("number"==typeof e)throw new Error('The "data" argument must not be a number');return new Buffer(e,t)},allocBuffer:function(e){if(Buffer.alloc)return Buffer.alloc(e);var t=new Buffer(e);return t.fill(0),t},isBuffer:function(e){return Buffer.isBuffer(e)},isStream:function(e){return e&&"function"==typeof e.on&&"function"==typeof e.pause&&"function"==typeof e.resume}}},{}],15:[function(e,t,r){"use strict";function s(e,t,r){var n,i=u.getTypeOf(t),s=u.extend(r||{},f);s.date=s.date||new Date,null!==s.compression&&(s.compression=s.compression.toUpperCase()),"string"==typeof s.unixPermissions&&(s.unixPermissions=parseInt(s.unixPermissions,8)),s.unixPermissions&&16384&s.unixPermissions&&(s.dir=!0),s.dosPermissions&&16&s.dosPermissions&&(s.dir=!0),s.dir&&(e=g(e)),s.createFolders&&(n=_(e))&&b.call(this,n,!0);var a="string"===i&&!1===s.binary&&!1===s.base64;r&&void 0!==r.binary||(s.binary=!a),(t instanceof c&&0===t.uncompressedSize||s.dir||!t||0===t.length)&&(s.base64=!1,s.binary=!0,t="",s.compression="STORE",i="string");var o=null;o=t instanceof c||t instanceof l?t:p.isNode&&p.isStream(t)?new m(e,t):u.prepareContent(e,t,s.binary,s.optimizedBinaryString,s.base64);var h=new d(e,o,s);this.files[e]=h}var i=e("./utf8"),u=e("./utils"),l=e("./stream/GenericWorker"),a=e("./stream/StreamHelper"),f=e("./defaults"),c=e("./compressedObject"),d=e("./zipObject"),o=e("./generate"),p=e("./nodejsUtils"),m=e("./nodejs/NodejsStreamInputAdapter"),_=function(e){"/"===e.slice(-1)&&(e=e.substring(0,e.length-1));var t=e.lastIndexOf("/");return 0<t?e.substring(0,t):""},g=function(e){return"/"!==e.slice(-1)&&(e+="/"),e},b=function(e,t){return t=void 0!==t?t:f.createFolders,e=g(e),this.files[e]||s.call(this,e,null,{dir:!0,createFolders:t}),this.files[e]};function h(e){return"[object RegExp]"===Object.prototype.toString.call(e)}var n={load:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},forEach:function(e){var t,r,n;for(t in this.files)n=this.files[t],(r=t.slice(this.root.length,t.length))&&t.slice(0,this.root.length)===this.root&&e(r,n)},filter:function(r){var n=[];return this.forEach(function(e,t){r(e,t)&&n.push(t)}),n},file:function(e,t,r){if(1!==arguments.length)return e=this.root+e,s.call(this,e,t,r),this;if(h(e)){var n=e;return this.filter(function(e,t){return!t.dir&&n.test(e)})}var i=this.files[this.root+e];return i&&!i.dir?i:null},folder:function(r){if(!r)return this;if(h(r))return this.filter(function(e,t){return t.dir&&r.test(e)});var e=this.root+r,t=b.call(this,e),n=this.clone();return n.root=t.name,n},remove:function(r){r=this.root+r;var e=this.files[r];if(e||("/"!==r.slice(-1)&&(r+="/"),e=this.files[r]),e&&!e.dir)delete this.files[r];else for(var t=this.filter(function(e,t){return t.name.slice(0,r.length)===r}),n=0;n<t.length;n++)delete this.files[t[n].name];return this},generate:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},generateInternalStream:function(e){var t,r={};try{if((r=u.extend(e||{},{streamFiles:!1,compression:"STORE",compressionOptions:null,type:"",platform:"DOS",comment:null,mimeType:"application/zip",encodeFileName:i.utf8encode})).type=r.type.toLowerCase(),r.compression=r.compression.toUpperCase(),"binarystring"===r.type&&(r.type="string"),!r.type)throw new Error("No output type specified.");u.checkSupport(r.type),"darwin"!==r.platform&&"freebsd"!==r.platform&&"linux"!==r.platform&&"sunos"!==r.platform||(r.platform="UNIX"),"win32"===r.platform&&(r.platform="DOS");var n=r.comment||this.comment||"";t=o.generateWorker(this,r,n)}catch(e){(t=new l("error")).error(e)}return new a(t,r.type||"string",r.mimeType)},generateAsync:function(e,t){return this.generateInternalStream(e).accumulate(t)},generateNodeStream:function(e,t){return(e=e||{}).type||(e.type="nodebuffer"),this.generateInternalStream(e).toNodejsStream(t)}};t.exports=n},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(e,t,r){"use strict";t.exports=e("stream")},{stream:void 0}],17:[function(e,t,r){"use strict";var n=e("./DataReader");function i(e){n.call(this,e);for(var t=0;t<this.data.length;t++)e[t]=255&e[t]}e("../utils").inherits(i,n),i.prototype.byteAt=function(e){return this.data[this.zero+e]},i.prototype.lastIndexOfSignature=function(e){for(var t=e.charCodeAt(0),r=e.charCodeAt(1),n=e.charCodeAt(2),i=e.charCodeAt(3),s=this.length-4;0<=s;--s)if(this.data[s]===t&&this.data[s+1]===r&&this.data[s+2]===n&&this.data[s+3]===i)return s-this.zero;return-1},i.prototype.readAndCheckSignature=function(e){var t=e.charCodeAt(0),r=e.charCodeAt(1),n=e.charCodeAt(2),i=e.charCodeAt(3),s=this.readData(4);return t===s[0]&&r===s[1]&&n===s[2]&&i===s[3]},i.prototype.readData=function(e){if(this.checkOffset(e),0===e)return[];var t=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./DataReader":18}],18:[function(e,t,r){"use strict";var n=e("../utils");function i(e){this.data=e,this.length=e.length,this.index=0,this.zero=0}i.prototype={checkOffset:function(e){this.checkIndex(this.index+e)},checkIndex:function(e){if(this.length<this.zero+e||e<0)throw new Error("End of data reached (data length = "+this.length+", asked index = "+e+"). Corrupted zip ?")},setIndex:function(e){this.checkIndex(e),this.index=e},skip:function(e){this.setIndex(this.index+e)},byteAt:function(){},readInt:function(e){var t,r=0;for(this.checkOffset(e),t=this.index+e-1;t>=this.index;t--)r=(r<<8)+this.byteAt(t);return this.index+=e,r},readString:function(e){return n.transformTo("string",this.readData(e))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var e=this.readInt(4);return new Date(Date.UTC(1980+(e>>25&127),(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(31&e)<<1))}},t.exports=i},{"../utils":32}],19:[function(e,t,r){"use strict";var n=e("./Uint8ArrayReader");function i(e){n.call(this,e)}e("../utils").inherits(i,n),i.prototype.readData=function(e){this.checkOffset(e);var t=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(e,t,r){"use strict";var n=e("./DataReader");function i(e){n.call(this,e)}e("../utils").inherits(i,n),i.prototype.byteAt=function(e){return this.data.charCodeAt(this.zero+e)},i.prototype.lastIndexOfSignature=function(e){return this.data.lastIndexOf(e)-this.zero},i.prototype.readAndCheckSignature=function(e){return e===this.readData(4)},i.prototype.readData=function(e){this.checkOffset(e);var t=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./DataReader":18}],21:[function(e,t,r){"use strict";var n=e("./ArrayReader");function i(e){n.call(this,e)}e("../utils").inherits(i,n),i.prototype.readData=function(e){if(this.checkOffset(e),0===e)return new Uint8Array(0);var t=this.data.subarray(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./ArrayReader":17}],22:[function(e,t,r){"use strict";var n=e("../utils"),i=e("../support"),s=e("./ArrayReader"),a=e("./StringReader"),o=e("./NodeBufferReader"),h=e("./Uint8ArrayReader");t.exports=function(e){var t=n.getTypeOf(e);return n.checkSupport(t),"string"!==t||i.uint8array?"nodebuffer"===t?new o(e):i.uint8array?new h(n.transformTo("uint8array",e)):new s(n.transformTo("array",e)):new a(e)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(e,t,r){"use strict";r.LOCAL_FILE_HEADER="PK",r.CENTRAL_FILE_HEADER="PK",r.CENTRAL_DIRECTORY_END="PK",r.ZIP64_CENTRAL_DIRECTORY_LOCATOR="PK",r.ZIP64_CENTRAL_DIRECTORY_END="PK",r.DATA_DESCRIPTOR="PK\b"},{}],24:[function(e,t,r){"use strict";var n=e("./GenericWorker"),i=e("../utils");function s(e){n.call(this,"ConvertWorker to "+e),this.destType=e}i.inherits(s,n),s.prototype.processChunk=function(e){this.push({data:i.transformTo(this.destType,e.data),meta:e.meta})},t.exports=s},{"../utils":32,"./GenericWorker":28}],25:[function(e,t,r){"use strict";var n=e("./GenericWorker"),i=e("../crc32");function s(){n.call(this,"Crc32Probe"),this.withStreamInfo("crc32",0)}e("../utils").inherits(s,n),s.prototype.processChunk=function(e){this.streamInfo.crc32=i(e.data,this.streamInfo.crc32||0),this.push(e)},t.exports=s},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(e,t,r){"use strict";var n=e("../utils"),i=e("./GenericWorker");function s(e){i.call(this,"DataLengthProbe for "+e),this.propName=e,this.withStreamInfo(e,0)}n.inherits(s,i),s.prototype.processChunk=function(e){if(e){var t=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=t+e.data.length}i.prototype.processChunk.call(this,e)},t.exports=s},{"../utils":32,"./GenericWorker":28}],27:[function(e,t,r){"use strict";var n=e("../utils"),i=e("./GenericWorker");function s(e){i.call(this,"DataWorker");var t=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type="",this._tickScheduled=!1,e.then(function(e){t.dataIsReady=!0,t.data=e,t.max=e&&e.length||0,t.type=n.getTypeOf(e),t.isPaused||t._tickAndRepeat()},function(e){t.error(e)})}n.inherits(s,i),s.prototype.cleanUp=function(){i.prototype.cleanUp.call(this),this.data=null},s.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,n.delay(this._tickAndRepeat,[],this)),!0)},s.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(n.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},s.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var e=null,t=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case"string":e=this.data.substring(this.index,t);break;case"uint8array":e=this.data.subarray(this.index,t);break;case"array":case"nodebuffer":e=this.data.slice(this.index,t)}return this.index=t,this.push({data:e,meta:{percent:this.max?this.index/this.max*100:0}})},t.exports=s},{"../utils":32,"./GenericWorker":28}],28:[function(e,t,r){"use strict";function n(e){this.name=e||"default",this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}n.prototype={push:function(e){this.emit("data",e)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit("end"),this.cleanUp(),this.isFinished=!0}catch(e){this.emit("error",e)}return!0},error:function(e){return!this.isFinished&&(this.isPaused?this.generatedError=e:(this.isFinished=!0,this.emit("error",e),this.previous&&this.previous.error(e),this.cleanUp()),!0)},on:function(e,t){return this._listeners[e].push(t),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(e,t){if(this._listeners[e])for(var r=0;r<this._listeners[e].length;r++)this._listeners[e][r].call(this,t)},pipe:function(e){return e.registerPrevious(this)},registerPrevious:function(e){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.streamInfo=e.streamInfo,this.mergeStreamInfo(),this.previous=e;var t=this;return e.on("data",function(e){t.processChunk(e)}),e.on("end",function(){t.end()}),e.on("error",function(e){t.error(e)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var e=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),e=!0),this.previous&&this.previous.resume(),!e},flush:function(){},processChunk:function(e){this.push(e)},withStreamInfo:function(e,t){return this.extraStreamInfo[e]=t,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var e in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,e)&&(this.streamInfo[e]=this.extraStreamInfo[e])},lock:function(){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var e="Worker "+this.name;return this.previous?this.previous+" -> "+e:e}},t.exports=n},{}],29:[function(e,t,r){"use strict";var h=e("../utils"),i=e("./ConvertWorker"),s=e("./GenericWorker"),u=e("../base64"),n=e("../support"),a=e("../external"),o=null;if(n.nodestream)try{o=e("../nodejs/NodejsStreamOutputAdapter")}catch(e){}function l(e,o){return new a.Promise(function(t,r){var n=[],i=e._internalType,s=e._outputType,a=e._mimeType;e.on("data",function(e,t){n.push(e),o&&o(t)}).on("error",function(e){n=[],r(e)}).on("end",function(){try{var e=function(e,t,r){switch(e){case"blob":return h.newBlob(h.transformTo("arraybuffer",t),r);case"base64":return u.encode(t);default:return h.transformTo(e,t)}}(s,function(e,t){var r,n=0,i=null,s=0;for(r=0;r<t.length;r++)s+=t[r].length;switch(e){case"string":return t.join("");case"array":return Array.prototype.concat.apply([],t);case"uint8array":for(i=new Uint8Array(s),r=0;r<t.length;r++)i.set(t[r],n),n+=t[r].length;return i;case"nodebuffer":return Buffer.concat(t);default:throw new Error("concat : unsupported type '"+e+"'")}}(i,n),a);t(e)}catch(e){r(e)}n=[]}).resume()})}function f(e,t,r){var n=t;switch(t){case"blob":case"arraybuffer":n="uint8array";break;case"base64":n="string"}try{this._internalType=n,this._outputType=t,this._mimeType=r,h.checkSupport(n),this._worker=e.pipe(new i(n)),e.lock()}catch(e){this._worker=new s("error"),this._worker.error(e)}}f.prototype={accumulate:function(e){return l(this,e)},on:function(e,t){var r=this;return"data"===e?this._worker.on(e,function(e){t.call(r,e.data,e.meta)}):this._worker.on(e,function(){h.delay(t,arguments,r)}),this},resume:function(){return h.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(e){if(h.checkSupport("nodestream"),"nodebuffer"!==this._outputType)throw new Error(this._outputType+" is not supported by this method");return new o(this,{objectMode:"nodebuffer"!==this._outputType},e)}},t.exports=f},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(e,t,r){"use strict";if(r.base64=!0,r.array=!0,r.string=!0,r.arraybuffer="undefined"!=typeof ArrayBuffer&&"undefined"!=typeof Uint8Array,r.nodebuffer="undefined"!=typeof Buffer,r.uint8array="undefined"!=typeof Uint8Array,"undefined"==typeof ArrayBuffer)r.blob=!1;else{var n=new ArrayBuffer(0);try{r.blob=0===new Blob([n],{type:"application/zip"}).size}catch(e){try{var i=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);i.append(n),r.blob=0===i.getBlob("application/zip").size}catch(e){r.blob=!1}}}try{r.nodestream=!!e("readable-stream").Readable}catch(e){r.nodestream=!1}},{"readable-stream":16}],31:[function(e,t,s){"use strict";for(var o=e("./utils"),h=e("./support"),r=e("./nodejsUtils"),n=e("./stream/GenericWorker"),u=new Array(256),i=0;i<256;i++)u[i]=252<=i?6:248<=i?5:240<=i?4:224<=i?3:192<=i?2:1;u[254]=u[254]=1;function a(){n.call(this,"utf-8 decode"),this.leftOver=null}function l(){n.call(this,"utf-8 encode")}s.utf8encode=function(e){return h.nodebuffer?r.newBufferFrom(e,"utf-8"):function(e){var t,r,n,i,s,a=e.length,o=0;for(i=0;i<a;i++)55296==(64512&(r=e.charCodeAt(i)))&&i+1<a&&56320==(64512&(n=e.charCodeAt(i+1)))&&(r=65536+(r-55296<<10)+(n-56320),i++),o+=r<128?1:r<2048?2:r<65536?3:4;for(t=h.uint8array?new Uint8Array(o):new Array(o),i=s=0;s<o;i++)55296==(64512&(r=e.charCodeAt(i)))&&i+1<a&&56320==(64512&(n=e.charCodeAt(i+1)))&&(r=65536+(r-55296<<10)+(n-56320),i++),r<128?t[s++]=r:(r<2048?t[s++]=192|r>>>6:(r<65536?t[s++]=224|r>>>12:(t[s++]=240|r>>>18,t[s++]=128|r>>>12&63),t[s++]=128|r>>>6&63),t[s++]=128|63&r);return t}(e)},s.utf8decode=function(e){return h.nodebuffer?o.transformTo("nodebuffer",e).toString("utf-8"):function(e){var t,r,n,i,s=e.length,a=new Array(2*s);for(t=r=0;t<s;)if((n=e[t++])<128)a[r++]=n;else if(4<(i=u[n]))a[r++]=65533,t+=i-1;else{for(n&=2===i?31:3===i?15:7;1<i&&t<s;)n=n<<6|63&e[t++],i--;1<i?a[r++]=65533:n<65536?a[r++]=n:(n-=65536,a[r++]=55296|n>>10&1023,a[r++]=56320|1023&n)}return a.length!==r&&(a.subarray?a=a.subarray(0,r):a.length=r),o.applyFromCharCode(a)}(e=o.transformTo(h.uint8array?"uint8array":"array",e))},o.inherits(a,n),a.prototype.processChunk=function(e){var t=o.transformTo(h.uint8array?"uint8array":"array",e.data);if(this.leftOver&&this.leftOver.length){if(h.uint8array){var r=t;(t=new Uint8Array(r.length+this.leftOver.length)).set(this.leftOver,0),t.set(r,this.leftOver.length)}else t=this.leftOver.concat(t);this.leftOver=null}var n=function(e,t){var r;for((t=t||e.length)>e.length&&(t=e.length),r=t-1;0<=r&&128==(192&e[r]);)r--;return r<0?t:0===r?t:r+u[e[r]]>t?r:t}(t),i=t;n!==t.length&&(h.uint8array?(i=t.subarray(0,n),this.leftOver=t.subarray(n,t.length)):(i=t.slice(0,n),this.leftOver=t.slice(n,t.length))),this.push({data:s.utf8decode(i),meta:e.meta})},a.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:s.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},s.Utf8DecodeWorker=a,o.inherits(l,n),l.prototype.processChunk=function(e){this.push({data:s.utf8encode(e.data),meta:e.meta})},s.Utf8EncodeWorker=l},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(e,t,a){"use strict";var o=e("./support"),h=e("./base64"),r=e("./nodejsUtils"),u=e("./external");function n(e){return e}function l(e,t){for(var r=0;r<e.length;++r)t[r]=255&e.charCodeAt(r);return t}e("setimmediate"),a.newBlob=function(t,r){a.checkSupport("blob");try{return new Blob([t],{type:r})}catch(e){try{var n=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return n.append(t),n.getBlob(r)}catch(e){throw new Error("Bug : can't construct the Blob.")}}};var i={stringifyByChunk:function(e,t,r){var n=[],i=0,s=e.length;if(s<=r)return String.fromCharCode.apply(null,e);for(;i<s;)"array"===t||"nodebuffer"===t?n.push(String.fromCharCode.apply(null,e.slice(i,Math.min(i+r,s)))):n.push(String.fromCharCode.apply(null,e.subarray(i,Math.min(i+r,s)))),i+=r;return n.join("")},stringifyByChar:function(e){for(var t="",r=0;r<e.length;r++)t+=String.fromCharCode(e[r]);return t},applyCanBeUsed:{uint8array:function(){try{return o.uint8array&&1===String.fromCharCode.apply(null,new Uint8Array(1)).length}catch(e){return!1}}(),nodebuffer:function(){try{return o.nodebuffer&&1===String.fromCharCode.apply(null,r.allocBuffer(1)).length}catch(e){return!1}}()}};function s(e){var t=65536,r=a.getTypeOf(e),n=!0;if("uint8array"===r?n=i.applyCanBeUsed.uint8array:"nodebuffer"===r&&(n=i.applyCanBeUsed.nodebuffer),n)for(;1<t;)try{return i.stringifyByChunk(e,r,t)}catch(e){t=Math.floor(t/2)}return i.stringifyByChar(e)}function f(e,t){for(var r=0;r<e.length;r++)t[r]=e[r];return t}a.applyFromCharCode=s;var c={};c.string={string:n,array:function(e){return l(e,new Array(e.length))},arraybuffer:function(e){return c.string.uint8array(e).buffer},uint8array:function(e){return l(e,new Uint8Array(e.length))},nodebuffer:function(e){return l(e,r.allocBuffer(e.length))}},c.array={string:s,array:n,arraybuffer:function(e){return new Uint8Array(e).buffer},uint8array:function(e){return new Uint8Array(e)},nodebuffer:function(e){return r.newBufferFrom(e)}},c.arraybuffer={string:function(e){return s(new Uint8Array(e))},array:function(e){return f(new Uint8Array(e),new Array(e.byteLength))},arraybuffer:n,uint8array:function(e){return new Uint8Array(e)},nodebuffer:function(e){return r.newBufferFrom(new Uint8Array(e))}},c.uint8array={string:s,array:function(e){return f(e,new Array(e.length))},arraybuffer:function(e){return e.buffer},uint8array:n,nodebuffer:function(e){return r.newBufferFrom(e)}},c.nodebuffer={string:s,array:function(e){return f(e,new Array(e.length))},arraybuffer:function(e){return c.nodebuffer.uint8array(e).buffer},uint8array:function(e){return f(e,new Uint8Array(e.length))},nodebuffer:n},a.transformTo=function(e,t){if(t=t||"",!e)return t;a.checkSupport(e);var r=a.getTypeOf(t);return c[r][e](t)},a.resolve=function(e){for(var t=e.split("/"),r=[],n=0;n<t.length;n++){var i=t[n];"."===i||""===i&&0!==n&&n!==t.length-1||(".."===i?r.pop():r.push(i))}return r.join("/")},a.getTypeOf=function(e){if("string"==typeof e)return"string";var t=Object.prototype.toString.call(e);return"[object Array]"===t?"array":o.nodebuffer&&r.isBuffer(e)?"nodebuffer":o.uint8array&&"[object Uint8Array]"===t?"uint8array":o.arraybuffer&&"[object ArrayBuffer]"===t?"arraybuffer":void 0},a.checkSupport=function(e){if(!o[e.toLowerCase()])throw new Error(e+" is not supported by this platform")},a.MAX_VALUE_16BITS=65535,a.MAX_VALUE_32BITS=-1,a.pretty=function(e){var t,r,n="";for(r=0;r<(e||"").length;r++)n+="\\x"+((t=e.charCodeAt(r))<16?"0":"")+t.toString(16).toUpperCase();return n},a.delay=function(e,t,r){setImmediate(function(){e.apply(r||null,t||[])})},a.inherits=function(e,t){function r(){}r.prototype=t.prototype,e.prototype=new r},a.extend=function(){var e,t,r={};for(e=0;e<arguments.length;e++)for(t in arguments[e])Object.prototype.hasOwnProperty.call(arguments[e],t)&&void 0===r[t]&&(r[t]=arguments[e][t]);return r},a.prepareContent=function(r,e,n,i,s){return u.Promise.resolve(e).then(function(n){return o.blob&&(n instanceof Blob||-1!==["[object File]","[object Blob]"].indexOf(Object.prototype.toString.call(n)))?void 0!==Blob.prototype.arrayBuffer?n.arrayBuffer():"undefined"!=typeof FileReader?new u.Promise(function(t,r){var e=new FileReader;e.onload=function(e){t(e.target.result)},e.onerror=function(e){r(e.target.error)},e.readAsArrayBuffer(n)}):u.Promise.reject(new Error(r+" is a Blob, but we have no way of reading it.")):n}).then(function(e){var t=a.getTypeOf(e);return t?("arraybuffer"===t?e=a.transformTo("uint8array",e):"string"===t&&(s?e=h.decode(e):n&&!0!==i&&(e=function(e){return l(e,o.uint8array?new Uint8Array(e.length):new Array(e.length))}(e))),e):u.Promise.reject(new Error("Can't read the data of '"+r+"'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,setimmediate:54}],33:[function(e,t,r){"use strict";var n=e("./reader/readerFor"),i=e("./utils"),s=e("./signature"),a=e("./zipEntry"),o=e("./support");function h(e){this.files=[],this.loadOptions=e}h.prototype={checkSignature:function(e){if(!this.reader.readAndCheckSignature(e)){this.reader.index-=4;var t=this.reader.readString(4);throw new Error("Corrupted zip or bug: unexpected signature ("+i.pretty(t)+", expected "+i.pretty(e)+")")}},isSignature:function(e,t){var r=this.reader.index;this.reader.setIndex(e);var n=this.reader.readString(4)===t;return this.reader.setIndex(r),n},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var e=this.reader.readData(this.zipCommentLength),t=o.uint8array?"uint8array":"array",r=i.transformTo(t,e);this.zipComment=this.loadOptions.decodeFileName(r)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var e,t,r,n=this.zip64EndOfCentralSize-44;0<n;)e=this.reader.readInt(2),t=this.reader.readInt(4),r=this.reader.readData(t),this.zip64ExtensibleData[e]={id:e,length:t,value:r}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw new Error("Multi-volumes zip are not supported")},readLocalFiles:function(){var e,t;for(e=0;e<this.files.length;e++)t=this.files[e],this.reader.setIndex(t.localHeaderOffset),this.checkSignature(s.LOCAL_FILE_HEADER),t.readLocalPart(this.reader),t.handleUTF8(),t.processAttributes()},readCentralDir:function(){var e;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(s.CENTRAL_FILE_HEADER);)(e=new a({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(e);if(this.centralDirRecords!==this.files.length&&0!==this.centralDirRecords&&0===this.files.length)throw new Error("Corrupted zip or bug: expected "+this.centralDirRecords+" records in central dir, got "+this.files.length)},readEndOfCentral:function(){var e=this.reader.lastIndexOfSignature(s.CENTRAL_DIRECTORY_END);if(e<0)throw!this.isSignature(0,s.LOCAL_FILE_HEADER)?new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html"):new Error("Corrupted zip: can't find end of central directory");this.reader.setIndex(e);var t=e;if(this.checkSignature(s.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===i.MAX_VALUE_16BITS||this.diskWithCentralDirStart===i.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===i.MAX_VALUE_16BITS||this.centralDirRecords===i.MAX_VALUE_16BITS||this.centralDirSize===i.MAX_VALUE_32BITS||this.centralDirOffset===i.MAX_VALUE_32BITS){if(this.zip64=!0,(e=this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");if(this.reader.setIndex(e),this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,s.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var r=this.centralDirOffset+this.centralDirSize;this.zip64&&(r+=20,r+=12+this.zip64EndOfCentralSize);var n=t-r;if(0<n)this.isSignature(t,s.CENTRAL_FILE_HEADER)||(this.reader.zero=n);else if(n<0)throw new Error("Corrupted zip: missing "+Math.abs(n)+" bytes.")},prepareReader:function(e){this.reader=n(e)},load:function(e){this.prepareReader(e),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},t.exports=h},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utils":32,"./zipEntry":34}],34:[function(e,t,r){"use strict";var n=e("./reader/readerFor"),s=e("./utils"),i=e("./compressedObject"),a=e("./crc32"),o=e("./utf8"),h=e("./compressions"),u=e("./support");function l(e,t){this.options=e,this.loadOptions=t}l.prototype={isEncrypted:function(){return 1==(1&this.bitFlag)},useUTF8:function(){return 2048==(2048&this.bitFlag)},readLocalPart:function(e){var t,r;if(e.skip(22),this.fileNameLength=e.readInt(2),r=e.readInt(2),this.fileName=e.readData(this.fileNameLength),e.skip(r),-1===this.compressedSize||-1===this.uncompressedSize)throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");if(null===(t=function(e){for(var t in h)if(Object.prototype.hasOwnProperty.call(h,t)&&h[t].magic===e)return h[t];return null}(this.compressionMethod)))throw new Error("Corrupted zip : compression "+s.pretty(this.compressionMethod)+" unknown (inner file : "+s.transformTo("string",this.fileName)+")");this.decompressed=new i(this.compressedSize,this.uncompressedSize,this.crc32,t,e.readData(this.compressedSize))},readCentralPart:function(e){this.versionMadeBy=e.readInt(2),e.skip(2),this.bitFlag=e.readInt(2),this.compressionMethod=e.readString(2),this.date=e.readDate(),this.crc32=e.readInt(4),this.compressedSize=e.readInt(4),this.uncompressedSize=e.readInt(4);var t=e.readInt(2);if(this.extraFieldsLength=e.readInt(2),this.fileCommentLength=e.readInt(2),this.diskNumberStart=e.readInt(2),this.internalFileAttributes=e.readInt(2),this.externalFileAttributes=e.readInt(4),this.localHeaderOffset=e.readInt(4),this.isEncrypted())throw new Error("Encrypted zip are not supported");e.skip(t),this.readExtraFields(e),this.parseZIP64ExtraField(e),this.fileComment=e.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var e=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),0==e&&(this.dosPermissions=63&this.externalFileAttributes),3==e&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||"/"!==this.fileNameStr.slice(-1)||(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var e=n(this.extraFields[1].value);this.uncompressedSize===s.MAX_VALUE_32BITS&&(this.uncompressedSize=e.readInt(8)),this.compressedSize===s.MAX_VALUE_32BITS&&(this.compressedSize=e.readInt(8)),this.localHeaderOffset===s.MAX_VALUE_32BITS&&(this.localHeaderOffset=e.readInt(8)),this.diskNumberStart===s.MAX_VALUE_32BITS&&(this.diskNumberStart=e.readInt(4))}},readExtraFields:function(e){var t,r,n,i=e.index+this.extraFieldsLength;for(this.extraFields||(this.extraFields={});e.index+4<i;)t=e.readInt(2),r=e.readInt(2),n=e.readData(r),this.extraFields[t]={id:t,length:r,value:n};e.setIndex(i)},handleUTF8:function(){var e=u.uint8array?"uint8array":"array";if(this.useUTF8())this.fileNameStr=o.utf8decode(this.fileName),this.fileCommentStr=o.utf8decode(this.fileComment);else{var t=this.findExtraFieldUnicodePath();if(null!==t)this.fileNameStr=t;else{var r=s.transformTo(e,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(r)}var n=this.findExtraFieldUnicodeComment();if(null!==n)this.fileCommentStr=n;else{var i=s.transformTo(e,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(i)}}},findExtraFieldUnicodePath:function(){var e=this.extraFields[28789];if(e){var t=n(e.value);return 1!==t.readInt(1)?null:a(this.fileName)!==t.readInt(4)?null:o.utf8decode(t.readData(e.length-5))}return null},findExtraFieldUnicodeComment:function(){var e=this.extraFields[25461];if(e){var t=n(e.value);return 1!==t.readInt(1)?null:a(this.fileComment)!==t.readInt(4)?null:o.utf8decode(t.readData(e.length-5))}return null}},t.exports=l},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(e,t,r){"use strict";function n(e,t,r){this.name=e,this.dir=r.dir,this.date=r.date,this.comment=r.comment,this.unixPermissions=r.unixPermissions,this.dosPermissions=r.dosPermissions,this._data=t,this._dataBinary=r.binary,this.options={compression:r.compression,compressionOptions:r.compressionOptions}}var s=e("./stream/StreamHelper"),i=e("./stream/DataWorker"),a=e("./utf8"),o=e("./compressedObject"),h=e("./stream/GenericWorker");n.prototype={internalStream:function(e){var t=null,r="string";try{if(!e)throw new Error("No output type specified.");var n="string"===(r=e.toLowerCase())||"text"===r;"binarystring"!==r&&"text"!==r||(r="string"),t=this._decompressWorker();var i=!this._dataBinary;i&&!n&&(t=t.pipe(new a.Utf8EncodeWorker)),!i&&n&&(t=t.pipe(new a.Utf8DecodeWorker))}catch(e){(t=new h("error")).error(e)}return new s(t,r,"")},async:function(e,t){return this.internalStream(e).accumulate(t)},nodeStream:function(e,t){return this.internalStream(e||"nodebuffer").toNodejsStream(t)},_compressWorker:function(e,t){if(this._data instanceof o&&this._data.compression.magic===e.magic)return this._data.getCompressedWorker();var r=this._decompressWorker();return this._dataBinary||(r=r.pipe(new a.Utf8EncodeWorker)),o.createWorkerFrom(r,e,t)},_decompressWorker:function(){return this._data instanceof o?this._data.getContentWorker():this._data instanceof h?this._data:new i(this._data)}};for(var u=["asText","asBinary","asNodeBuffer","asUint8Array","asArrayBuffer"],l=function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},f=0;f<u.length;f++)n.prototype[u[f]]=l;t.exports=n},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(e,l,t){(function(t){"use strict";var r,n,e=t.MutationObserver||t.WebKitMutationObserver;if(e){var i=0,s=new e(u),a=t.document.createTextNode("");s.observe(a,{characterData:!0}),r=function(){a.data=i=++i%2}}else if(t.setImmediate||void 0===t.MessageChannel)r="document"in t&&"onreadystatechange"in t.document.createElement("script")?function(){var e=t.document.createElement("script");e.onreadystatechange=function(){u(),e.onreadystatechange=null,e.parentNode.removeChild(e),e=null},t.document.documentElement.appendChild(e)}:function(){setTimeout(u,0)};else{var o=new t.MessageChannel;o.port1.onmessage=u,r=function(){o.port2.postMessage(0)}}var h=[];function u(){var e,t;n=!0;for(var r=h.length;r;){for(t=h,h=[],e=-1;++e<r;)t[e]();r=h.length}n=!1}l.exports=function(e){1!==h.push(e)||n||r()}}).call(this,"undefined"!=typeof global?global:"undefined"!=typeof self?self:"undefined"!=typeof window?window:{})},{}],37:[function(e,t,r){"use strict";var i=e("immediate");function u(){}var l={},s=["REJECTED"],a=["FULFILLED"],n=["PENDING"];function o(e){if("function"!=typeof e)throw new TypeError("resolver must be a function");this.state=n,this.queue=[],this.outcome=void 0,e!==u&&d(this,e)}function h(e,t,r){this.promise=e,"function"==typeof t&&(this.onFulfilled=t,this.callFulfilled=this.otherCallFulfilled),"function"==typeof r&&(this.onRejected=r,this.callRejected=this.otherCallRejected)}function f(t,r,n){i(function(){var e;try{e=r(n)}catch(e){return l.reject(t,e)}e===t?l.reject(t,new TypeError("Cannot resolve promise with itself")):l.resolve(t,e)})}function c(e){var t=e&&e.then;if(e&&("object"==typeof e||"function"==typeof e)&&"function"==typeof t)return function(){t.apply(e,arguments)}}function d(t,e){var r=!1;function n(e){r||(r=!0,l.reject(t,e))}function i(e){r||(r=!0,l.resolve(t,e))}var s=p(function(){e(i,n)});"error"===s.status&&n(s.value)}function p(e,t){var r={};try{r.value=e(t),r.status="success"}catch(e){r.status="error",r.value=e}return r}(t.exports=o).prototype.finally=function(t){if("function"!=typeof t)return this;var r=this.constructor;return this.then(function(e){return r.resolve(t()).then(function(){return e})},function(e){return r.resolve(t()).then(function(){throw e})})},o.prototype.catch=function(e){return this.then(null,e)},o.prototype.then=function(e,t){if("function"!=typeof e&&this.state===a||"function"!=typeof t&&this.state===s)return this;var r=new this.constructor(u);this.state!==n?f(r,this.state===a?e:t,this.outcome):this.queue.push(new h(r,e,t));return r},h.prototype.callFulfilled=function(e){l.resolve(this.promise,e)},h.prototype.otherCallFulfilled=function(e){f(this.promise,this.onFulfilled,e)},h.prototype.callRejected=function(e){l.reject(this.promise,e)},h.prototype.otherCallRejected=function(e){f(this.promise,this.onRejected,e)},l.resolve=function(e,t){var r=p(c,t);if("error"===r.status)return l.reject(e,r.value);var n=r.value;if(n)d(e,n);else{e.state=a,e.outcome=t;for(var i=-1,s=e.queue.length;++i<s;)e.queue[i].callFulfilled(t)}return e},l.reject=function(e,t){e.state=s,e.outcome=t;for(var r=-1,n=e.queue.length;++r<n;)e.queue[r].callRejected(t);return e},o.resolve=function(e){if(e instanceof this)return e;return l.resolve(new this(u),e)},o.reject=function(e){var t=new this(u);return l.reject(t,e)},o.all=function(e){var r=this;if("[object Array]"!==Object.prototype.toString.call(e))return this.reject(new TypeError("must be an array"));var n=e.length,i=!1;if(!n)return this.resolve([]);var s=new Array(n),a=0,t=-1,o=new this(u);for(;++t<n;)h(e[t],t);return o;function h(e,t){r.resolve(e).then(function(e){s[t]=e,++a!==n||i||(i=!0,l.resolve(o,s))},function(e){i||(i=!0,l.reject(o,e))})}},o.race=function(e){var t=this;if("[object Array]"!==Object.prototype.toString.call(e))return this.reject(new TypeError("must be an array"));var r=e.length,n=!1;if(!r)return this.resolve([]);var i=-1,s=new this(u);for(;++i<r;)a=e[i],t.resolve(a).then(function(e){n||(n=!0,l.resolve(s,e))},function(e){n||(n=!0,l.reject(s,e))});var a;return s}},{immediate:36}],38:[function(e,t,r){"use strict";var n={};(0,e("./lib/utils/common").assign)(n,e("./lib/deflate"),e("./lib/inflate"),e("./lib/zlib/constants")),t.exports=n},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(e,t,r){"use strict";var a=e("./zlib/deflate"),o=e("./utils/common"),h=e("./utils/strings"),i=e("./zlib/messages"),s=e("./zlib/zstream"),u=Object.prototype.toString,l=0,f=-1,c=0,d=8;function p(e){if(!(this instanceof p))return new p(e);this.options=o.assign({level:f,method:d,chunkSize:16384,windowBits:15,memLevel:8,strategy:c,to:""},e||{});var t=this.options;t.raw&&0<t.windowBits?t.windowBits=-t.windowBits:t.gzip&&0<t.windowBits&&t.windowBits<16&&(t.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new s,this.strm.avail_out=0;var r=a.deflateInit2(this.strm,t.level,t.method,t.windowBits,t.memLevel,t.strategy);if(r!==l)throw new Error(i[r]);if(t.header&&a.deflateSetHeader(this.strm,t.header),t.dictionary){var n;if(n="string"==typeof t.dictionary?h.string2buf(t.dictionary):"[object ArrayBuffer]"===u.call(t.dictionary)?new Uint8Array(t.dictionary):t.dictionary,(r=a.deflateSetDictionary(this.strm,n))!==l)throw new Error(i[r]);this._dict_set=!0}}function n(e,t){var r=new p(t);if(r.push(e,!0),r.err)throw r.msg||i[r.err];return r.result}p.prototype.push=function(e,t){var r,n,i=this.strm,s=this.options.chunkSize;if(this.ended)return!1;n=t===~~t?t:!0===t?4:0,"string"==typeof e?i.input=h.string2buf(e):"[object ArrayBuffer]"===u.call(e)?i.input=new Uint8Array(e):i.input=e,i.next_in=0,i.avail_in=i.input.length;do{if(0===i.avail_out&&(i.output=new o.Buf8(s),i.next_out=0,i.avail_out=s),1!==(r=a.deflate(i,n))&&r!==l)return this.onEnd(r),!(this.ended=!0);0!==i.avail_out&&(0!==i.avail_in||4!==n&&2!==n)||("string"===this.options.to?this.onData(h.buf2binstring(o.shrinkBuf(i.output,i.next_out))):this.onData(o.shrinkBuf(i.output,i.next_out)))}while((0<i.avail_in||0===i.avail_out)&&1!==r);return 4===n?(r=a.deflateEnd(this.strm),this.onEnd(r),this.ended=!0,r===l):2!==n||(this.onEnd(l),!(i.avail_out=0))},p.prototype.onData=function(e){this.chunks.push(e)},p.prototype.onEnd=function(e){e===l&&("string"===this.options.to?this.result=this.chunks.join(""):this.result=o.flattenChunks(this.chunks)),this.chunks=[],this.err=e,this.msg=this.strm.msg},r.Deflate=p,r.deflate=n,r.deflateRaw=function(e,t){return(t=t||{}).raw=!0,n(e,t)},r.gzip=function(e,t){return(t=t||{}).gzip=!0,n(e,t)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(e,t,r){"use strict";var c=e("./zlib/inflate"),d=e("./utils/common"),p=e("./utils/strings"),m=e("./zlib/constants"),n=e("./zlib/messages"),i=e("./zlib/zstream"),s=e("./zlib/gzheader"),_=Object.prototype.toString;function a(e){if(!(this instanceof a))return new a(e);this.options=d.assign({chunkSize:16384,windowBits:0,to:""},e||{});var t=this.options;t.raw&&0<=t.windowBits&&t.windowBits<16&&(t.windowBits=-t.windowBits,0===t.windowBits&&(t.windowBits=-15)),!(0<=t.windowBits&&t.windowBits<16)||e&&e.windowBits||(t.windowBits+=32),15<t.windowBits&&t.windowBits<48&&0==(15&t.windowBits)&&(t.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new i,this.strm.avail_out=0;var r=c.inflateInit2(this.strm,t.windowBits);if(r!==m.Z_OK)throw new Error(n[r]);this.header=new s,c.inflateGetHeader(this.strm,this.header)}function o(e,t){var r=new a(t);if(r.push(e,!0),r.err)throw r.msg||n[r.err];return r.result}a.prototype.push=function(e,t){var r,n,i,s,a,o,h=this.strm,u=this.options.chunkSize,l=this.options.dictionary,f=!1;if(this.ended)return!1;n=t===~~t?t:!0===t?m.Z_FINISH:m.Z_NO_FLUSH,"string"==typeof e?h.input=p.binstring2buf(e):"[object ArrayBuffer]"===_.call(e)?h.input=new Uint8Array(e):h.input=e,h.next_in=0,h.avail_in=h.input.length;do{if(0===h.avail_out&&(h.output=new d.Buf8(u),h.next_out=0,h.avail_out=u),(r=c.inflate(h,m.Z_NO_FLUSH))===m.Z_NEED_DICT&&l&&(o="string"==typeof l?p.string2buf(l):"[object ArrayBuffer]"===_.call(l)?new Uint8Array(l):l,r=c.inflateSetDictionary(this.strm,o)),r===m.Z_BUF_ERROR&&!0===f&&(r=m.Z_OK,f=!1),r!==m.Z_STREAM_END&&r!==m.Z_OK)return this.onEnd(r),!(this.ended=!0);h.next_out&&(0!==h.avail_out&&r!==m.Z_STREAM_END&&(0!==h.avail_in||n!==m.Z_FINISH&&n!==m.Z_SYNC_FLUSH)||("string"===this.options.to?(i=p.utf8border(h.output,h.next_out),s=h.next_out-i,a=p.buf2string(h.output,i),h.next_out=s,h.avail_out=u-s,s&&d.arraySet(h.output,h.output,i,s,0),this.onData(a)):this.onData(d.shrinkBuf(h.output,h.next_out)))),0===h.avail_in&&0===h.avail_out&&(f=!0)}while((0<h.avail_in||0===h.avail_out)&&r!==m.Z_STREAM_END);return r===m.Z_STREAM_END&&(n=m.Z_FINISH),n===m.Z_FINISH?(r=c.inflateEnd(this.strm),this.onEnd(r),this.ended=!0,r===m.Z_OK):n!==m.Z_SYNC_FLUSH||(this.onEnd(m.Z_OK),!(h.avail_out=0))},a.prototype.onData=function(e){this.chunks.push(e)},a.prototype.onEnd=function(e){e===m.Z_OK&&("string"===this.options.to?this.result=this.chunks.join(""):this.result=d.flattenChunks(this.chunks)),this.chunks=[],this.err=e,this.msg=this.strm.msg},r.Inflate=a,r.inflate=o,r.inflateRaw=function(e,t){return(t=t||{}).raw=!0,o(e,t)},r.ungzip=o},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(e,t,r){"use strict";var n="undefined"!=typeof Uint8Array&&"undefined"!=typeof Uint16Array&&"undefined"!=typeof Int32Array;r.assign=function(e){for(var t=Array.prototype.slice.call(arguments,1);t.length;){var r=t.shift();if(r){if("object"!=typeof r)throw new TypeError(r+"must be non-object");for(var n in r)r.hasOwnProperty(n)&&(e[n]=r[n])}}return e},r.shrinkBuf=function(e,t){return e.length===t?e:e.subarray?e.subarray(0,t):(e.length=t,e)};var i={arraySet:function(e,t,r,n,i){if(t.subarray&&e.subarray)e.set(t.subarray(r,r+n),i);else for(var s=0;s<n;s++)e[i+s]=t[r+s]},flattenChunks:function(e){var t,r,n,i,s,a;for(t=n=0,r=e.length;t<r;t++)n+=e[t].length;for(a=new Uint8Array(n),t=i=0,r=e.length;t<r;t++)s=e[t],a.set(s,i),i+=s.length;return a}},s={arraySet:function(e,t,r,n,i){for(var s=0;s<n;s++)e[i+s]=t[r+s]},flattenChunks:function(e){return[].concat.apply([],e)}};r.setTyped=function(e){e?(r.Buf8=Uint8Array,r.Buf16=Uint16Array,r.Buf32=Int32Array,r.assign(r,i)):(r.Buf8=Array,r.Buf16=Array,r.Buf32=Array,r.assign(r,s))},r.setTyped(n)},{}],42:[function(e,t,r){"use strict";var h=e("./common"),i=!0,s=!0;try{String.fromCharCode.apply(null,[0])}catch(e){i=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch(e){s=!1}for(var u=new h.Buf8(256),n=0;n<256;n++)u[n]=252<=n?6:248<=n?5:240<=n?4:224<=n?3:192<=n?2:1;function l(e,t){if(t<65537&&(e.subarray&&s||!e.subarray&&i))return String.fromCharCode.apply(null,h.shrinkBuf(e,t));for(var r="",n=0;n<t;n++)r+=String.fromCharCode(e[n]);return r}u[254]=u[254]=1,r.string2buf=function(e){var t,r,n,i,s,a=e.length,o=0;for(i=0;i<a;i++)55296==(64512&(r=e.charCodeAt(i)))&&i+1<a&&56320==(64512&(n=e.charCodeAt(i+1)))&&(r=65536+(r-55296<<10)+(n-56320),i++),o+=r<128?1:r<2048?2:r<65536?3:4;for(t=new h.Buf8(o),i=s=0;s<o;i++)55296==(64512&(r=e.charCodeAt(i)))&&i+1<a&&56320==(64512&(n=e.charCodeAt(i+1)))&&(r=65536+(r-55296<<10)+(n-56320),i++),r<128?t[s++]=r:(r<2048?t[s++]=192|r>>>6:(r<65536?t[s++]=224|r>>>12:(t[s++]=240|r>>>18,t[s++]=128|r>>>12&63),t[s++]=128|r>>>6&63),t[s++]=128|63&r);return t},r.buf2binstring=function(e){return l(e,e.length)},r.binstring2buf=function(e){for(var t=new h.Buf8(e.length),r=0,n=t.length;r<n;r++)t[r]=e.charCodeAt(r);return t},r.buf2string=function(e,t){var r,n,i,s,a=t||e.length,o=new Array(2*a);for(r=n=0;r<a;)if((i=e[r++])<128)o[n++]=i;else if(4<(s=u[i]))o[n++]=65533,r+=s-1;else{for(i&=2===s?31:3===s?15:7;1<s&&r<a;)i=i<<6|63&e[r++],s--;1<s?o[n++]=65533:i<65536?o[n++]=i:(i-=65536,o[n++]=55296|i>>10&1023,o[n++]=56320|1023&i)}return l(o,n)},r.utf8border=function(e,t){var r;for((t=t||e.length)>e.length&&(t=e.length),r=t-1;0<=r&&128==(192&e[r]);)r--;return r<0?t:0===r?t:r+u[e[r]]>t?r:t}},{"./common":41}],43:[function(e,t,r){"use strict";t.exports=function(e,t,r,n){for(var i=65535&e|0,s=e>>>16&65535|0,a=0;0!==r;){for(r-=a=2e3<r?2e3:r;s=s+(i=i+t[n++]|0)|0,--a;);i%=65521,s%=65521}return i|s<<16|0}},{}],44:[function(e,t,r){"use strict";t.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(e,t,r){"use strict";var o=function(){for(var e,t=[],r=0;r<256;r++){e=r;for(var n=0;n<8;n++)e=1&e?3988292384^e>>>1:e>>>1;t[r]=e}return t}();t.exports=function(e,t,r,n){var i=o,s=n+r;e^=-1;for(var a=n;a<s;a++)e=e>>>8^i[255&(e^t[a])];return-1^e}},{}],46:[function(e,t,r){"use strict";var h,c=e("../utils/common"),u=e("./trees"),d=e("./adler32"),p=e("./crc32"),n=e("./messages"),l=0,f=4,m=0,_=-2,g=-1,b=4,i=2,v=8,y=9,s=286,a=30,o=19,w=2*s+1,k=15,x=3,S=258,z=S+x+1,C=42,E=113,A=1,I=2,O=3,B=4;function R(e,t){return e.msg=n[t],t}function T(e){return(e<<1)-(4<e?9:0)}function D(e){for(var t=e.length;0<=--t;)e[t]=0}function F(e){var t=e.state,r=t.pending;r>e.avail_out&&(r=e.avail_out),0!==r&&(c.arraySet(e.output,t.pending_buf,t.pending_out,r,e.next_out),e.next_out+=r,t.pending_out+=r,e.total_out+=r,e.avail_out-=r,t.pending-=r,0===t.pending&&(t.pending_out=0))}function N(e,t){u._tr_flush_block(e,0<=e.block_start?e.block_start:-1,e.strstart-e.block_start,t),e.block_start=e.strstart,F(e.strm)}function U(e,t){e.pending_buf[e.pending++]=t}function P(e,t){e.pending_buf[e.pending++]=t>>>8&255,e.pending_buf[e.pending++]=255&t}function L(e,t){var r,n,i=e.max_chain_length,s=e.strstart,a=e.prev_length,o=e.nice_match,h=e.strstart>e.w_size-z?e.strstart-(e.w_size-z):0,u=e.window,l=e.w_mask,f=e.prev,c=e.strstart+S,d=u[s+a-1],p=u[s+a];e.prev_length>=e.good_match&&(i>>=2),o>e.lookahead&&(o=e.lookahead);do{if(u[(r=t)+a]===p&&u[r+a-1]===d&&u[r]===u[s]&&u[++r]===u[s+1]){s+=2,r++;do{}while(u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&s<c);if(n=S-(c-s),s=c-S,a<n){if(e.match_start=t,o<=(a=n))break;d=u[s+a-1],p=u[s+a]}}}while((t=f[t&l])>h&&0!=--i);return a<=e.lookahead?a:e.lookahead}function j(e){var t,r,n,i,s,a,o,h,u,l,f=e.w_size;do{if(i=e.window_size-e.lookahead-e.strstart,e.strstart>=f+(f-z)){for(c.arraySet(e.window,e.window,f,f,0),e.match_start-=f,e.strstart-=f,e.block_start-=f,t=r=e.hash_size;n=e.head[--t],e.head[t]=f<=n?n-f:0,--r;);for(t=r=f;n=e.prev[--t],e.prev[t]=f<=n?n-f:0,--r;);i+=f}if(0===e.strm.avail_in)break;if(a=e.strm,o=e.window,h=e.strstart+e.lookahead,u=i,l=void 0,l=a.avail_in,u<l&&(l=u),r=0===l?0:(a.avail_in-=l,c.arraySet(o,a.input,a.next_in,l,h),1===a.state.wrap?a.adler=d(a.adler,o,l,h):2===a.state.wrap&&(a.adler=p(a.adler,o,l,h)),a.next_in+=l,a.total_in+=l,l),e.lookahead+=r,e.lookahead+e.insert>=x)for(s=e.strstart-e.insert,e.ins_h=e.window[s],e.ins_h=(e.ins_h<<e.hash_shift^e.window[s+1])&e.hash_mask;e.insert&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[s+x-1])&e.hash_mask,e.prev[s&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=s,s++,e.insert--,!(e.lookahead+e.insert<x)););}while(e.lookahead<z&&0!==e.strm.avail_in)}function Z(e,t){for(var r,n;;){if(e.lookahead<z){if(j(e),e.lookahead<z&&t===l)return A;if(0===e.lookahead)break}if(r=0,e.lookahead>=x&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+x-1])&e.hash_mask,r=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),0!==r&&e.strstart-r<=e.w_size-z&&(e.match_length=L(e,r)),e.match_length>=x)if(n=u._tr_tally(e,e.strstart-e.match_start,e.match_length-x),e.lookahead-=e.match_length,e.match_length<=e.max_lazy_match&&e.lookahead>=x){for(e.match_length--;e.strstart++,e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+x-1])&e.hash_mask,r=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart,0!=--e.match_length;);e.strstart++}else e.strstart+=e.match_length,e.match_length=0,e.ins_h=e.window[e.strstart],e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+1])&e.hash_mask;else n=u._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++;if(n&&(N(e,!1),0===e.strm.avail_out))return A}return e.insert=e.strstart<x-1?e.strstart:x-1,t===f?(N(e,!0),0===e.strm.avail_out?O:B):e.last_lit&&(N(e,!1),0===e.strm.avail_out)?A:I}function W(e,t){for(var r,n,i;;){if(e.lookahead<z){if(j(e),e.lookahead<z&&t===l)return A;if(0===e.lookahead)break}if(r=0,e.lookahead>=x&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+x-1])&e.hash_mask,r=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),e.prev_length=e.match_length,e.prev_match=e.match_start,e.match_length=x-1,0!==r&&e.prev_length<e.max_lazy_match&&e.strstart-r<=e.w_size-z&&(e.match_length=L(e,r),e.match_length<=5&&(1===e.strategy||e.match_length===x&&4096<e.strstart-e.match_start)&&(e.match_length=x-1)),e.prev_length>=x&&e.match_length<=e.prev_length){for(i=e.strstart+e.lookahead-x,n=u._tr_tally(e,e.strstart-1-e.prev_match,e.prev_length-x),e.lookahead-=e.prev_length-1,e.prev_length-=2;++e.strstart<=i&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+x-1])&e.hash_mask,r=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),0!=--e.prev_length;);if(e.match_available=0,e.match_length=x-1,e.strstart++,n&&(N(e,!1),0===e.strm.avail_out))return A}else if(e.match_available){if((n=u._tr_tally(e,0,e.window[e.strstart-1]))&&N(e,!1),e.strstart++,e.lookahead--,0===e.strm.avail_out)return A}else e.match_available=1,e.strstart++,e.lookahead--}return e.match_available&&(n=u._tr_tally(e,0,e.window[e.strstart-1]),e.match_available=0),e.insert=e.strstart<x-1?e.strstart:x-1,t===f?(N(e,!0),0===e.strm.avail_out?O:B):e.last_lit&&(N(e,!1),0===e.strm.avail_out)?A:I}function M(e,t,r,n,i){this.good_length=e,this.max_lazy=t,this.nice_length=r,this.max_chain=n,this.func=i}function H(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=v,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new c.Buf16(2*w),this.dyn_dtree=new c.Buf16(2*(2*a+1)),this.bl_tree=new c.Buf16(2*(2*o+1)),D(this.dyn_ltree),D(this.dyn_dtree),D(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new c.Buf16(k+1),this.heap=new c.Buf16(2*s+1),D(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new c.Buf16(2*s+1),D(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function G(e){var t;return e&&e.state?(e.total_in=e.total_out=0,e.data_type=i,(t=e.state).pending=0,t.pending_out=0,t.wrap<0&&(t.wrap=-t.wrap),t.status=t.wrap?C:E,e.adler=2===t.wrap?0:1,t.last_flush=l,u._tr_init(t),m):R(e,_)}function K(e){var t=G(e);return t===m&&function(e){e.window_size=2*e.w_size,D(e.head),e.max_lazy_match=h[e.level].max_lazy,e.good_match=h[e.level].good_length,e.nice_match=h[e.level].nice_length,e.max_chain_length=h[e.level].max_chain,e.strstart=0,e.block_start=0,e.lookahead=0,e.insert=0,e.match_length=e.prev_length=x-1,e.match_available=0,e.ins_h=0}(e.state),t}function Y(e,t,r,n,i,s){if(!e)return _;var a=1;if(t===g&&(t=6),n<0?(a=0,n=-n):15<n&&(a=2,n-=16),i<1||y<i||r!==v||n<8||15<n||t<0||9<t||s<0||b<s)return R(e,_);8===n&&(n=9);var o=new H;return(e.state=o).strm=e,o.wrap=a,o.gzhead=null,o.w_bits=n,o.w_size=1<<o.w_bits,o.w_mask=o.w_size-1,o.hash_bits=i+7,o.hash_size=1<<o.hash_bits,o.hash_mask=o.hash_size-1,o.hash_shift=~~((o.hash_bits+x-1)/x),o.window=new c.Buf8(2*o.w_size),o.head=new c.Buf16(o.hash_size),o.prev=new c.Buf16(o.w_size),o.lit_bufsize=1<<i+6,o.pending_buf_size=4*o.lit_bufsize,o.pending_buf=new c.Buf8(o.pending_buf_size),o.d_buf=1*o.lit_bufsize,o.l_buf=3*o.lit_bufsize,o.level=t,o.strategy=s,o.method=r,K(e)}h=[new M(0,0,0,0,function(e,t){var r=65535;for(r>e.pending_buf_size-5&&(r=e.pending_buf_size-5);;){if(e.lookahead<=1){if(j(e),0===e.lookahead&&t===l)return A;if(0===e.lookahead)break}e.strstart+=e.lookahead,e.lookahead=0;var n=e.block_start+r;if((0===e.strstart||e.strstart>=n)&&(e.lookahead=e.strstart-n,e.strstart=n,N(e,!1),0===e.strm.avail_out))return A;if(e.strstart-e.block_start>=e.w_size-z&&(N(e,!1),0===e.strm.avail_out))return A}return e.insert=0,t===f?(N(e,!0),0===e.strm.avail_out?O:B):(e.strstart>e.block_start&&(N(e,!1),e.strm.avail_out),A)}),new M(4,4,8,4,Z),new M(4,5,16,8,Z),new M(4,6,32,32,Z),new M(4,4,16,16,W),new M(8,16,32,32,W),new M(8,16,128,128,W),new M(8,32,128,256,W),new M(32,128,258,1024,W),new M(32,258,258,4096,W)],r.deflateInit=function(e,t){return Y(e,t,v,15,8,0)},r.deflateInit2=Y,r.deflateReset=K,r.deflateResetKeep=G,r.deflateSetHeader=function(e,t){return e&&e.state?2!==e.state.wrap?_:(e.state.gzhead=t,m):_},r.deflate=function(e,t){var r,n,i,s;if(!e||!e.state||5<t||t<0)return e?R(e,_):_;if(n=e.state,!e.output||!e.input&&0!==e.avail_in||666===n.status&&t!==f)return R(e,0===e.avail_out?-5:_);if(n.strm=e,r=n.last_flush,n.last_flush=t,n.status===C)if(2===n.wrap)e.adler=0,U(n,31),U(n,139),U(n,8),n.gzhead?(U(n,(n.gzhead.text?1:0)+(n.gzhead.hcrc?2:0)+(n.gzhead.extra?4:0)+(n.gzhead.name?8:0)+(n.gzhead.comment?16:0)),U(n,255&n.gzhead.time),U(n,n.gzhead.time>>8&255),U(n,n.gzhead.time>>16&255),U(n,n.gzhead.time>>24&255),U(n,9===n.level?2:2<=n.strategy||n.level<2?4:0),U(n,255&n.gzhead.os),n.gzhead.extra&&n.gzhead.extra.length&&(U(n,255&n.gzhead.extra.length),U(n,n.gzhead.extra.length>>8&255)),n.gzhead.hcrc&&(e.adler=p(e.adler,n.pending_buf,n.pending,0)),n.gzindex=0,n.status=69):(U(n,0),U(n,0),U(n,0),U(n,0),U(n,0),U(n,9===n.level?2:2<=n.strategy||n.level<2?4:0),U(n,3),n.status=E);else{var a=v+(n.w_bits-8<<4)<<8;a|=(2<=n.strategy||n.level<2?0:n.level<6?1:6===n.level?2:3)<<6,0!==n.strstart&&(a|=32),a+=31-a%31,n.status=E,P(n,a),0!==n.strstart&&(P(n,e.adler>>>16),P(n,65535&e.adler)),e.adler=1}if(69===n.status)if(n.gzhead.extra){for(i=n.pending;n.gzindex<(65535&n.gzhead.extra.length)&&(n.pending!==n.pending_buf_size||(n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),F(e),i=n.pending,n.pending!==n.pending_buf_size));)U(n,255&n.gzhead.extra[n.gzindex]),n.gzindex++;n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),n.gzindex===n.gzhead.extra.length&&(n.gzindex=0,n.status=73)}else n.status=73;if(73===n.status)if(n.gzhead.name){i=n.pending;do{if(n.pending===n.pending_buf_size&&(n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),F(e),i=n.pending,n.pending===n.pending_buf_size)){s=1;break}s=n.gzindex<n.gzhead.name.length?255&n.gzhead.name.charCodeAt(n.gzindex++):0,U(n,s)}while(0!==s);n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),0===s&&(n.gzindex=0,n.status=91)}else n.status=91;if(91===n.status)if(n.gzhead.comment){i=n.pending;do{if(n.pending===n.pending_buf_size&&(n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),F(e),i=n.pending,n.pending===n.pending_buf_size)){s=1;break}s=n.gzindex<n.gzhead.comment.length?255&n.gzhead.comment.charCodeAt(n.gzindex++):0,U(n,s)}while(0!==s);n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),0===s&&(n.status=103)}else n.status=103;if(103===n.status&&(n.gzhead.hcrc?(n.pending+2>n.pending_buf_size&&F(e),n.pending+2<=n.pending_buf_size&&(U(n,255&e.adler),U(n,e.adler>>8&255),e.adler=0,n.status=E)):n.status=E),0!==n.pending){if(F(e),0===e.avail_out)return n.last_flush=-1,m}else if(0===e.avail_in&&T(t)<=T(r)&&t!==f)return R(e,-5);if(666===n.status&&0!==e.avail_in)return R(e,-5);if(0!==e.avail_in||0!==n.lookahead||t!==l&&666!==n.status){var o=2===n.strategy?function(e,t){for(var r;;){if(0===e.lookahead&&(j(e),0===e.lookahead)){if(t===l)return A;break}if(e.match_length=0,r=u._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++,r&&(N(e,!1),0===e.strm.avail_out))return A}return e.insert=0,t===f?(N(e,!0),0===e.strm.avail_out?O:B):e.last_lit&&(N(e,!1),0===e.strm.avail_out)?A:I}(n,t):3===n.strategy?function(e,t){for(var r,n,i,s,a=e.window;;){if(e.lookahead<=S){if(j(e),e.lookahead<=S&&t===l)return A;if(0===e.lookahead)break}if(e.match_length=0,e.lookahead>=x&&0<e.strstart&&(n=a[i=e.strstart-1])===a[++i]&&n===a[++i]&&n===a[++i]){s=e.strstart+S;do{}while(n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&i<s);e.match_length=S-(s-i),e.match_length>e.lookahead&&(e.match_length=e.lookahead)}if(e.match_length>=x?(r=u._tr_tally(e,1,e.match_length-x),e.lookahead-=e.match_length,e.strstart+=e.match_length,e.match_length=0):(r=u._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++),r&&(N(e,!1),0===e.strm.avail_out))return A}return e.insert=0,t===f?(N(e,!0),0===e.strm.avail_out?O:B):e.last_lit&&(N(e,!1),0===e.strm.avail_out)?A:I}(n,t):h[n.level].func(n,t);if(o!==O&&o!==B||(n.status=666),o===A||o===O)return 0===e.avail_out&&(n.last_flush=-1),m;if(o===I&&(1===t?u._tr_align(n):5!==t&&(u._tr_stored_block(n,0,0,!1),3===t&&(D(n.head),0===n.lookahead&&(n.strstart=0,n.block_start=0,n.insert=0))),F(e),0===e.avail_out))return n.last_flush=-1,m}return t!==f?m:n.wrap<=0?1:(2===n.wrap?(U(n,255&e.adler),U(n,e.adler>>8&255),U(n,e.adler>>16&255),U(n,e.adler>>24&255),U(n,255&e.total_in),U(n,e.total_in>>8&255),U(n,e.total_in>>16&255),U(n,e.total_in>>24&255)):(P(n,e.adler>>>16),P(n,65535&e.adler)),F(e),0<n.wrap&&(n.wrap=-n.wrap),0!==n.pending?m:1)},r.deflateEnd=function(e){var t;return e&&e.state?(t=e.state.status)!==C&&69!==t&&73!==t&&91!==t&&103!==t&&t!==E&&666!==t?R(e,_):(e.state=null,t===E?R(e,-3):m):_},r.deflateSetDictionary=function(e,t){var r,n,i,s,a,o,h,u,l=t.length;if(!e||!e.state)return _;if(2===(s=(r=e.state).wrap)||1===s&&r.status!==C||r.lookahead)return _;for(1===s&&(e.adler=d(e.adler,t,l,0)),r.wrap=0,l>=r.w_size&&(0===s&&(D(r.head),r.strstart=0,r.block_start=0,r.insert=0),u=new c.Buf8(r.w_size),c.arraySet(u,t,l-r.w_size,r.w_size,0),t=u,l=r.w_size),a=e.avail_in,o=e.next_in,h=e.input,e.avail_in=l,e.next_in=0,e.input=t,j(r);r.lookahead>=x;){for(n=r.strstart,i=r.lookahead-(x-1);r.ins_h=(r.ins_h<<r.hash_shift^r.window[n+x-1])&r.hash_mask,r.prev[n&r.w_mask]=r.head[r.ins_h],r.head[r.ins_h]=n,n++,--i;);r.strstart=n,r.lookahead=x-1,j(r)}return r.strstart+=r.lookahead,r.block_start=r.strstart,r.insert=r.lookahead,r.lookahead=0,r.match_length=r.prev_length=x-1,r.match_available=0,e.next_in=o,e.input=h,e.avail_in=a,r.wrap=s,m},r.deflateInfo="pako deflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(e,t,r){"use strict";t.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],48:[function(e,t,r){"use strict";t.exports=function(e,t){var r,n,i,s,a,o,h,u,l,f,c,d,p,m,_,g,b,v,y,w,k,x,S,z,C;r=e.state,n=e.next_in,z=e.input,i=n+(e.avail_in-5),s=e.next_out,C=e.output,a=s-(t-e.avail_out),o=s+(e.avail_out-257),h=r.dmax,u=r.wsize,l=r.whave,f=r.wnext,c=r.window,d=r.hold,p=r.bits,m=r.lencode,_=r.distcode,g=(1<<r.lenbits)-1,b=(1<<r.distbits)-1;e:do{p<15&&(d+=z[n++]<<p,p+=8,d+=z[n++]<<p,p+=8),v=m[d&g];t:for(;;){if(d>>>=y=v>>>24,p-=y,0===(y=v>>>16&255))C[s++]=65535&v;else{if(!(16&y)){if(0==(64&y)){v=m[(65535&v)+(d&(1<<y)-1)];continue t}if(32&y){r.mode=12;break e}e.msg="invalid literal/length code",r.mode=30;break e}w=65535&v,(y&=15)&&(p<y&&(d+=z[n++]<<p,p+=8),w+=d&(1<<y)-1,d>>>=y,p-=y),p<15&&(d+=z[n++]<<p,p+=8,d+=z[n++]<<p,p+=8),v=_[d&b];r:for(;;){if(d>>>=y=v>>>24,p-=y,!(16&(y=v>>>16&255))){if(0==(64&y)){v=_[(65535&v)+(d&(1<<y)-1)];continue r}e.msg="invalid distance code",r.mode=30;break e}if(k=65535&v,p<(y&=15)&&(d+=z[n++]<<p,(p+=8)<y&&(d+=z[n++]<<p,p+=8)),h<(k+=d&(1<<y)-1)){e.msg="invalid distance too far back",r.mode=30;break e}if(d>>>=y,p-=y,(y=s-a)<k){if(l<(y=k-y)&&r.sane){e.msg="invalid distance too far back",r.mode=30;break e}if(S=c,(x=0)===f){if(x+=u-y,y<w){for(w-=y;C[s++]=c[x++],--y;);x=s-k,S=C}}else if(f<y){if(x+=u+f-y,(y-=f)<w){for(w-=y;C[s++]=c[x++],--y;);if(x=0,f<w){for(w-=y=f;C[s++]=c[x++],--y;);x=s-k,S=C}}}else if(x+=f-y,y<w){for(w-=y;C[s++]=c[x++],--y;);x=s-k,S=C}for(;2<w;)C[s++]=S[x++],C[s++]=S[x++],C[s++]=S[x++],w-=3;w&&(C[s++]=S[x++],1<w&&(C[s++]=S[x++]))}else{for(x=s-k;C[s++]=C[x++],C[s++]=C[x++],C[s++]=C[x++],2<(w-=3););w&&(C[s++]=C[x++],1<w&&(C[s++]=C[x++]))}break}}break}}while(n<i&&s<o);n-=w=p>>3,d&=(1<<(p-=w<<3))-1,e.next_in=n,e.next_out=s,e.avail_in=n<i?i-n+5:5-(n-i),e.avail_out=s<o?o-s+257:257-(s-o),r.hold=d,r.bits=p}},{}],49:[function(e,t,r){"use strict";var I=e("../utils/common"),O=e("./adler32"),B=e("./crc32"),R=e("./inffast"),T=e("./inftrees"),D=1,F=2,N=0,U=-2,P=1,n=852,i=592;function L(e){return(e>>>24&255)+(e>>>8&65280)+((65280&e)<<8)+((255&e)<<24)}function s(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new I.Buf16(320),this.work=new I.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function a(e){var t;return e&&e.state?(t=e.state,e.total_in=e.total_out=t.total=0,e.msg="",t.wrap&&(e.adler=1&t.wrap),t.mode=P,t.last=0,t.havedict=0,t.dmax=32768,t.head=null,t.hold=0,t.bits=0,t.lencode=t.lendyn=new I.Buf32(n),t.distcode=t.distdyn=new I.Buf32(i),t.sane=1,t.back=-1,N):U}function o(e){var t;return e&&e.state?((t=e.state).wsize=0,t.whave=0,t.wnext=0,a(e)):U}function h(e,t){var r,n;return e&&e.state?(n=e.state,t<0?(r=0,t=-t):(r=1+(t>>4),t<48&&(t&=15)),t&&(t<8||15<t)?U:(null!==n.window&&n.wbits!==t&&(n.window=null),n.wrap=r,n.wbits=t,o(e))):U}function u(e,t){var r,n;return e?(n=new s,(e.state=n).window=null,(r=h(e,t))!==N&&(e.state=null),r):U}var l,f,c=!0;function j(e){if(c){var t;for(l=new I.Buf32(512),f=new I.Buf32(32),t=0;t<144;)e.lens[t++]=8;for(;t<256;)e.lens[t++]=9;for(;t<280;)e.lens[t++]=7;for(;t<288;)e.lens[t++]=8;for(T(D,e.lens,0,288,l,0,e.work,{bits:9}),t=0;t<32;)e.lens[t++]=5;T(F,e.lens,0,32,f,0,e.work,{bits:5}),c=!1}e.lencode=l,e.lenbits=9,e.distcode=f,e.distbits=5}function Z(e,t,r,n){var i,s=e.state;return null===s.window&&(s.wsize=1<<s.wbits,s.wnext=0,s.whave=0,s.window=new I.Buf8(s.wsize)),n>=s.wsize?(I.arraySet(s.window,t,r-s.wsize,s.wsize,0),s.wnext=0,s.whave=s.wsize):(n<(i=s.wsize-s.wnext)&&(i=n),I.arraySet(s.window,t,r-n,i,s.wnext),(n-=i)?(I.arraySet(s.window,t,r-n,n,0),s.wnext=n,s.whave=s.wsize):(s.wnext+=i,s.wnext===s.wsize&&(s.wnext=0),s.whave<s.wsize&&(s.whave+=i))),0}r.inflateReset=o,r.inflateReset2=h,r.inflateResetKeep=a,r.inflateInit=function(e){return u(e,15)},r.inflateInit2=u,r.inflate=function(e,t){var r,n,i,s,a,o,h,u,l,f,c,d,p,m,_,g,b,v,y,w,k,x,S,z,C=0,E=new I.Buf8(4),A=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!e||!e.state||!e.output||!e.input&&0!==e.avail_in)return U;12===(r=e.state).mode&&(r.mode=13),a=e.next_out,i=e.output,h=e.avail_out,s=e.next_in,n=e.input,o=e.avail_in,u=r.hold,l=r.bits,f=o,c=h,x=N;e:for(;;)switch(r.mode){case P:if(0===r.wrap){r.mode=13;break}for(;l<16;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(2&r.wrap&&35615===u){E[r.check=0]=255&u,E[1]=u>>>8&255,r.check=B(r.check,E,2,0),l=u=0,r.mode=2;break}if(r.flags=0,r.head&&(r.head.done=!1),!(1&r.wrap)||(((255&u)<<8)+(u>>8))%31){e.msg="incorrect header check",r.mode=30;break}if(8!=(15&u)){e.msg="unknown compression method",r.mode=30;break}if(l-=4,k=8+(15&(u>>>=4)),0===r.wbits)r.wbits=k;else if(k>r.wbits){e.msg="invalid window size",r.mode=30;break}r.dmax=1<<k,e.adler=r.check=1,r.mode=512&u?10:12,l=u=0;break;case 2:for(;l<16;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(r.flags=u,8!=(255&r.flags)){e.msg="unknown compression method",r.mode=30;break}if(57344&r.flags){e.msg="unknown header flags set",r.mode=30;break}r.head&&(r.head.text=u>>8&1),512&r.flags&&(E[0]=255&u,E[1]=u>>>8&255,r.check=B(r.check,E,2,0)),l=u=0,r.mode=3;case 3:for(;l<32;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.head&&(r.head.time=u),512&r.flags&&(E[0]=255&u,E[1]=u>>>8&255,E[2]=u>>>16&255,E[3]=u>>>24&255,r.check=B(r.check,E,4,0)),l=u=0,r.mode=4;case 4:for(;l<16;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.head&&(r.head.xflags=255&u,r.head.os=u>>8),512&r.flags&&(E[0]=255&u,E[1]=u>>>8&255,r.check=B(r.check,E,2,0)),l=u=0,r.mode=5;case 5:if(1024&r.flags){for(;l<16;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.length=u,r.head&&(r.head.extra_len=u),512&r.flags&&(E[0]=255&u,E[1]=u>>>8&255,r.check=B(r.check,E,2,0)),l=u=0}else r.head&&(r.head.extra=null);r.mode=6;case 6:if(1024&r.flags&&(o<(d=r.length)&&(d=o),d&&(r.head&&(k=r.head.extra_len-r.length,r.head.extra||(r.head.extra=new Array(r.head.extra_len)),I.arraySet(r.head.extra,n,s,d,k)),512&r.flags&&(r.check=B(r.check,n,d,s)),o-=d,s+=d,r.length-=d),r.length))break e;r.length=0,r.mode=7;case 7:if(2048&r.flags){if(0===o)break e;for(d=0;k=n[s+d++],r.head&&k&&r.length<65536&&(r.head.name+=String.fromCharCode(k)),k&&d<o;);if(512&r.flags&&(r.check=B(r.check,n,d,s)),o-=d,s+=d,k)break e}else r.head&&(r.head.name=null);r.length=0,r.mode=8;case 8:if(4096&r.flags){if(0===o)break e;for(d=0;k=n[s+d++],r.head&&k&&r.length<65536&&(r.head.comment+=String.fromCharCode(k)),k&&d<o;);if(512&r.flags&&(r.check=B(r.check,n,d,s)),o-=d,s+=d,k)break e}else r.head&&(r.head.comment=null);r.mode=9;case 9:if(512&r.flags){for(;l<16;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(u!==(65535&r.check)){e.msg="header crc mismatch",r.mode=30;break}l=u=0}r.head&&(r.head.hcrc=r.flags>>9&1,r.head.done=!0),e.adler=r.check=0,r.mode=12;break;case 10:for(;l<32;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}e.adler=r.check=L(u),l=u=0,r.mode=11;case 11:if(0===r.havedict)return e.next_out=a,e.avail_out=h,e.next_in=s,e.avail_in=o,r.hold=u,r.bits=l,2;e.adler=r.check=1,r.mode=12;case 12:if(5===t||6===t)break e;case 13:if(r.last){u>>>=7&l,l-=7&l,r.mode=27;break}for(;l<3;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}switch(r.last=1&u,l-=1,3&(u>>>=1)){case 0:r.mode=14;break;case 1:if(j(r),r.mode=20,6!==t)break;u>>>=2,l-=2;break e;case 2:r.mode=17;break;case 3:e.msg="invalid block type",r.mode=30}u>>>=2,l-=2;break;case 14:for(u>>>=7&l,l-=7&l;l<32;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if((65535&u)!=(u>>>16^65535)){e.msg="invalid stored block lengths",r.mode=30;break}if(r.length=65535&u,l=u=0,r.mode=15,6===t)break e;case 15:r.mode=16;case 16:if(d=r.length){if(o<d&&(d=o),h<d&&(d=h),0===d)break e;I.arraySet(i,n,s,d,a),o-=d,s+=d,h-=d,a+=d,r.length-=d;break}r.mode=12;break;case 17:for(;l<14;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(r.nlen=257+(31&u),u>>>=5,l-=5,r.ndist=1+(31&u),u>>>=5,l-=5,r.ncode=4+(15&u),u>>>=4,l-=4,286<r.nlen||30<r.ndist){e.msg="too many length or distance symbols",r.mode=30;break}r.have=0,r.mode=18;case 18:for(;r.have<r.ncode;){for(;l<3;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.lens[A[r.have++]]=7&u,u>>>=3,l-=3}for(;r.have<19;)r.lens[A[r.have++]]=0;if(r.lencode=r.lendyn,r.lenbits=7,S={bits:r.lenbits},x=T(0,r.lens,0,19,r.lencode,0,r.work,S),r.lenbits=S.bits,x){e.msg="invalid code lengths set",r.mode=30;break}r.have=0,r.mode=19;case 19:for(;r.have<r.nlen+r.ndist;){for(;g=(C=r.lencode[u&(1<<r.lenbits)-1])>>>16&255,b=65535&C,!((_=C>>>24)<=l);){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(b<16)u>>>=_,l-=_,r.lens[r.have++]=b;else{if(16===b){for(z=_+2;l<z;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(u>>>=_,l-=_,0===r.have){e.msg="invalid bit length repeat",r.mode=30;break}k=r.lens[r.have-1],d=3+(3&u),u>>>=2,l-=2}else if(17===b){for(z=_+3;l<z;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}l-=_,k=0,d=3+(7&(u>>>=_)),u>>>=3,l-=3}else{for(z=_+7;l<z;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}l-=_,k=0,d=11+(127&(u>>>=_)),u>>>=7,l-=7}if(r.have+d>r.nlen+r.ndist){e.msg="invalid bit length repeat",r.mode=30;break}for(;d--;)r.lens[r.have++]=k}}if(30===r.mode)break;if(0===r.lens[256]){e.msg="invalid code -- missing end-of-block",r.mode=30;break}if(r.lenbits=9,S={bits:r.lenbits},x=T(D,r.lens,0,r.nlen,r.lencode,0,r.work,S),r.lenbits=S.bits,x){e.msg="invalid literal/lengths set",r.mode=30;break}if(r.distbits=6,r.distcode=r.distdyn,S={bits:r.distbits},x=T(F,r.lens,r.nlen,r.ndist,r.distcode,0,r.work,S),r.distbits=S.bits,x){e.msg="invalid distances set",r.mode=30;break}if(r.mode=20,6===t)break e;case 20:r.mode=21;case 21:if(6<=o&&258<=h){e.next_out=a,e.avail_out=h,e.next_in=s,e.avail_in=o,r.hold=u,r.bits=l,R(e,c),a=e.next_out,i=e.output,h=e.avail_out,s=e.next_in,n=e.input,o=e.avail_in,u=r.hold,l=r.bits,12===r.mode&&(r.back=-1);break}for(r.back=0;g=(C=r.lencode[u&(1<<r.lenbits)-1])>>>16&255,b=65535&C,!((_=C>>>24)<=l);){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(g&&0==(240&g)){for(v=_,y=g,w=b;g=(C=r.lencode[w+((u&(1<<v+y)-1)>>v)])>>>16&255,b=65535&C,!(v+(_=C>>>24)<=l);){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}u>>>=v,l-=v,r.back+=v}if(u>>>=_,l-=_,r.back+=_,r.length=b,0===g){r.mode=26;break}if(32&g){r.back=-1,r.mode=12;break}if(64&g){e.msg="invalid literal/length code",r.mode=30;break}r.extra=15&g,r.mode=22;case 22:if(r.extra){for(z=r.extra;l<z;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.length+=u&(1<<r.extra)-1,u>>>=r.extra,l-=r.extra,r.back+=r.extra}r.was=r.length,r.mode=23;case 23:for(;g=(C=r.distcode[u&(1<<r.distbits)-1])>>>16&255,b=65535&C,!((_=C>>>24)<=l);){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(0==(240&g)){for(v=_,y=g,w=b;g=(C=r.distcode[w+((u&(1<<v+y)-1)>>v)])>>>16&255,b=65535&C,!(v+(_=C>>>24)<=l);){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}u>>>=v,l-=v,r.back+=v}if(u>>>=_,l-=_,r.back+=_,64&g){e.msg="invalid distance code",r.mode=30;break}r.offset=b,r.extra=15&g,r.mode=24;case 24:if(r.extra){for(z=r.extra;l<z;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.offset+=u&(1<<r.extra)-1,u>>>=r.extra,l-=r.extra,r.back+=r.extra}if(r.offset>r.dmax){e.msg="invalid distance too far back",r.mode=30;break}r.mode=25;case 25:if(0===h)break e;if(d=c-h,r.offset>d){if((d=r.offset-d)>r.whave&&r.sane){e.msg="invalid distance too far back",r.mode=30;break}p=d>r.wnext?(d-=r.wnext,r.wsize-d):r.wnext-d,d>r.length&&(d=r.length),m=r.window}else m=i,p=a-r.offset,d=r.length;for(h<d&&(d=h),h-=d,r.length-=d;i[a++]=m[p++],--d;);0===r.length&&(r.mode=21);break;case 26:if(0===h)break e;i[a++]=r.length,h--,r.mode=21;break;case 27:if(r.wrap){for(;l<32;){if(0===o)break e;o--,u|=n[s++]<<l,l+=8}if(c-=h,e.total_out+=c,r.total+=c,c&&(e.adler=r.check=r.flags?B(r.check,i,c,a-c):O(r.check,i,c,a-c)),c=h,(r.flags?u:L(u))!==r.check){e.msg="incorrect data check",r.mode=30;break}l=u=0}r.mode=28;case 28:if(r.wrap&&r.flags){for(;l<32;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(u!==(4294967295&r.total)){e.msg="incorrect length check",r.mode=30;break}l=u=0}r.mode=29;case 29:x=1;break e;case 30:x=-3;break e;case 31:return-4;case 32:default:return U}return e.next_out=a,e.avail_out=h,e.next_in=s,e.avail_in=o,r.hold=u,r.bits=l,(r.wsize||c!==e.avail_out&&r.mode<30&&(r.mode<27||4!==t))&&Z(e,e.output,e.next_out,c-e.avail_out)?(r.mode=31,-4):(f-=e.avail_in,c-=e.avail_out,e.total_in+=f,e.total_out+=c,r.total+=c,r.wrap&&c&&(e.adler=r.check=r.flags?B(r.check,i,c,e.next_out-c):O(r.check,i,c,e.next_out-c)),e.data_type=r.bits+(r.last?64:0)+(12===r.mode?128:0)+(20===r.mode||15===r.mode?256:0),(0==f&&0===c||4===t)&&x===N&&(x=-5),x)},r.inflateEnd=function(e){if(!e||!e.state)return U;var t=e.state;return t.window&&(t.window=null),e.state=null,N},r.inflateGetHeader=function(e,t){var r;return e&&e.state?0==(2&(r=e.state).wrap)?U:((r.head=t).done=!1,N):U},r.inflateSetDictionary=function(e,t){var r,n=t.length;return e&&e.state?0!==(r=e.state).wrap&&11!==r.mode?U:11===r.mode&&O(1,t,n,0)!==r.check?-3:Z(e,t,n,n)?(r.mode=31,-4):(r.havedict=1,N):U},r.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(e,t,r){"use strict";var D=e("../utils/common"),F=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],N=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],U=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],P=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];t.exports=function(e,t,r,n,i,s,a,o){var h,u,l,f,c,d,p,m,_,g=o.bits,b=0,v=0,y=0,w=0,k=0,x=0,S=0,z=0,C=0,E=0,A=null,I=0,O=new D.Buf16(16),B=new D.Buf16(16),R=null,T=0;for(b=0;b<=15;b++)O[b]=0;for(v=0;v<n;v++)O[t[r+v]]++;for(k=g,w=15;1<=w&&0===O[w];w--);if(w<k&&(k=w),0===w)return i[s++]=20971520,i[s++]=20971520,o.bits=1,0;for(y=1;y<w&&0===O[y];y++);for(k<y&&(k=y),b=z=1;b<=15;b++)if(z<<=1,(z-=O[b])<0)return-1;if(0<z&&(0===e||1!==w))return-1;for(B[1]=0,b=1;b<15;b++)B[b+1]=B[b]+O[b];for(v=0;v<n;v++)0!==t[r+v]&&(a[B[t[r+v]]++]=v);if(d=0===e?(A=R=a,19):1===e?(A=F,I-=257,R=N,T-=257,256):(A=U,R=P,-1),b=y,c=s,S=v=E=0,l=-1,f=(C=1<<(x=k))-1,1===e&&852<C||2===e&&592<C)return 1;for(;;){for(p=b-S,_=a[v]<d?(m=0,a[v]):a[v]>d?(m=R[T+a[v]],A[I+a[v]]):(m=96,0),h=1<<b-S,y=u=1<<x;i[c+(E>>S)+(u-=h)]=p<<24|m<<16|_|0,0!==u;);for(h=1<<b-1;E&h;)h>>=1;if(0!==h?(E&=h-1,E+=h):E=0,v++,0==--O[b]){if(b===w)break;b=t[r+a[v]]}if(k<b&&(E&f)!==l){for(0===S&&(S=k),c+=y,z=1<<(x=b-S);x+S<w&&!((z-=O[x+S])<=0);)x++,z<<=1;if(C+=1<<x,1===e&&852<C||2===e&&592<C)return 1;i[l=E&f]=k<<24|x<<16|c-s|0}}return 0!==E&&(i[c+E]=b-S<<24|64<<16|0),o.bits=k,0}},{"../utils/common":41}],51:[function(e,t,r){"use strict";t.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],52:[function(e,t,r){"use strict";var i=e("../utils/common"),o=0,h=1;function n(e){for(var t=e.length;0<=--t;)e[t]=0}var s=0,a=29,u=256,l=u+1+a,f=30,c=19,_=2*l+1,g=15,d=16,p=7,m=256,b=16,v=17,y=18,w=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],k=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],x=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],S=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],z=new Array(2*(l+2));n(z);var C=new Array(2*f);n(C);var E=new Array(512);n(E);var A=new Array(256);n(A);var I=new Array(a);n(I);var O,B,R,T=new Array(f);function D(e,t,r,n,i){this.static_tree=e,this.extra_bits=t,this.extra_base=r,this.elems=n,this.max_length=i,this.has_stree=e&&e.length}function F(e,t){this.dyn_tree=e,this.max_code=0,this.stat_desc=t}function N(e){return e<256?E[e]:E[256+(e>>>7)]}function U(e,t){e.pending_buf[e.pending++]=255&t,e.pending_buf[e.pending++]=t>>>8&255}function P(e,t,r){e.bi_valid>d-r?(e.bi_buf|=t<<e.bi_valid&65535,U(e,e.bi_buf),e.bi_buf=t>>d-e.bi_valid,e.bi_valid+=r-d):(e.bi_buf|=t<<e.bi_valid&65535,e.bi_valid+=r)}function L(e,t,r){P(e,r[2*t],r[2*t+1])}function j(e,t){for(var r=0;r|=1&e,e>>>=1,r<<=1,0<--t;);return r>>>1}function Z(e,t,r){var n,i,s=new Array(g+1),a=0;for(n=1;n<=g;n++)s[n]=a=a+r[n-1]<<1;for(i=0;i<=t;i++){var o=e[2*i+1];0!==o&&(e[2*i]=j(s[o]++,o))}}function W(e){var t;for(t=0;t<l;t++)e.dyn_ltree[2*t]=0;for(t=0;t<f;t++)e.dyn_dtree[2*t]=0;for(t=0;t<c;t++)e.bl_tree[2*t]=0;e.dyn_ltree[2*m]=1,e.opt_len=e.static_len=0,e.last_lit=e.matches=0}function M(e){8<e.bi_valid?U(e,e.bi_buf):0<e.bi_valid&&(e.pending_buf[e.pending++]=e.bi_buf),e.bi_buf=0,e.bi_valid=0}function H(e,t,r,n){var i=2*t,s=2*r;return e[i]<e[s]||e[i]===e[s]&&n[t]<=n[r]}function G(e,t,r){for(var n=e.heap[r],i=r<<1;i<=e.heap_len&&(i<e.heap_len&&H(t,e.heap[i+1],e.heap[i],e.depth)&&i++,!H(t,n,e.heap[i],e.depth));)e.heap[r]=e.heap[i],r=i,i<<=1;e.heap[r]=n}function K(e,t,r){var n,i,s,a,o=0;if(0!==e.last_lit)for(;n=e.pending_buf[e.d_buf+2*o]<<8|e.pending_buf[e.d_buf+2*o+1],i=e.pending_buf[e.l_buf+o],o++,0===n?L(e,i,t):(L(e,(s=A[i])+u+1,t),0!==(a=w[s])&&P(e,i-=I[s],a),L(e,s=N(--n),r),0!==(a=k[s])&&P(e,n-=T[s],a)),o<e.last_lit;);L(e,m,t)}function Y(e,t){var r,n,i,s=t.dyn_tree,a=t.stat_desc.static_tree,o=t.stat_desc.has_stree,h=t.stat_desc.elems,u=-1;for(e.heap_len=0,e.heap_max=_,r=0;r<h;r++)0!==s[2*r]?(e.heap[++e.heap_len]=u=r,e.depth[r]=0):s[2*r+1]=0;for(;e.heap_len<2;)s[2*(i=e.heap[++e.heap_len]=u<2?++u:0)]=1,e.depth[i]=0,e.opt_len--,o&&(e.static_len-=a[2*i+1]);for(t.max_code=u,r=e.heap_len>>1;1<=r;r--)G(e,s,r);for(i=h;r=e.heap[1],e.heap[1]=e.heap[e.heap_len--],G(e,s,1),n=e.heap[1],e.heap[--e.heap_max]=r,e.heap[--e.heap_max]=n,s[2*i]=s[2*r]+s[2*n],e.depth[i]=(e.depth[r]>=e.depth[n]?e.depth[r]:e.depth[n])+1,s[2*r+1]=s[2*n+1]=i,e.heap[1]=i++,G(e,s,1),2<=e.heap_len;);e.heap[--e.heap_max]=e.heap[1],function(e,t){var r,n,i,s,a,o,h=t.dyn_tree,u=t.max_code,l=t.stat_desc.static_tree,f=t.stat_desc.has_stree,c=t.stat_desc.extra_bits,d=t.stat_desc.extra_base,p=t.stat_desc.max_length,m=0;for(s=0;s<=g;s++)e.bl_count[s]=0;for(h[2*e.heap[e.heap_max]+1]=0,r=e.heap_max+1;r<_;r++)p<(s=h[2*h[2*(n=e.heap[r])+1]+1]+1)&&(s=p,m++),h[2*n+1]=s,u<n||(e.bl_count[s]++,a=0,d<=n&&(a=c[n-d]),o=h[2*n],e.opt_len+=o*(s+a),f&&(e.static_len+=o*(l[2*n+1]+a)));if(0!==m){do{for(s=p-1;0===e.bl_count[s];)s--;e.bl_count[s]--,e.bl_count[s+1]+=2,e.bl_count[p]--,m-=2}while(0<m);for(s=p;0!==s;s--)for(n=e.bl_count[s];0!==n;)u<(i=e.heap[--r])||(h[2*i+1]!==s&&(e.opt_len+=(s-h[2*i+1])*h[2*i],h[2*i+1]=s),n--)}}(e,t),Z(s,u,e.bl_count)}function X(e,t,r){var n,i,s=-1,a=t[1],o=0,h=7,u=4;for(0===a&&(h=138,u=3),t[2*(r+1)+1]=65535,n=0;n<=r;n++)i=a,a=t[2*(n+1)+1],++o<h&&i===a||(o<u?e.bl_tree[2*i]+=o:0!==i?(i!==s&&e.bl_tree[2*i]++,e.bl_tree[2*b]++):o<=10?e.bl_tree[2*v]++:e.bl_tree[2*y]++,s=i,u=(o=0)===a?(h=138,3):i===a?(h=6,3):(h=7,4))}function V(e,t,r){var n,i,s=-1,a=t[1],o=0,h=7,u=4;for(0===a&&(h=138,u=3),n=0;n<=r;n++)if(i=a,a=t[2*(n+1)+1],!(++o<h&&i===a)){if(o<u)for(;L(e,i,e.bl_tree),0!=--o;);else 0!==i?(i!==s&&(L(e,i,e.bl_tree),o--),L(e,b,e.bl_tree),P(e,o-3,2)):o<=10?(L(e,v,e.bl_tree),P(e,o-3,3)):(L(e,y,e.bl_tree),P(e,o-11,7));s=i,u=(o=0)===a?(h=138,3):i===a?(h=6,3):(h=7,4)}}n(T);var q=!1;function J(e,t,r,n){P(e,(s<<1)+(n?1:0),3),function(e,t,r,n){M(e),n&&(U(e,r),U(e,~r)),i.arraySet(e.pending_buf,e.window,t,r,e.pending),e.pending+=r}(e,t,r,!0)}r._tr_init=function(e){q||(function(){var e,t,r,n,i,s=new Array(g+1);for(n=r=0;n<a-1;n++)for(I[n]=r,e=0;e<1<<w[n];e++)A[r++]=n;for(A[r-1]=n,n=i=0;n<16;n++)for(T[n]=i,e=0;e<1<<k[n];e++)E[i++]=n;for(i>>=7;n<f;n++)for(T[n]=i<<7,e=0;e<1<<k[n]-7;e++)E[256+i++]=n;for(t=0;t<=g;t++)s[t]=0;for(e=0;e<=143;)z[2*e+1]=8,e++,s[8]++;for(;e<=255;)z[2*e+1]=9,e++,s[9]++;for(;e<=279;)z[2*e+1]=7,e++,s[7]++;for(;e<=287;)z[2*e+1]=8,e++,s[8]++;for(Z(z,l+1,s),e=0;e<f;e++)C[2*e+1]=5,C[2*e]=j(e,5);O=new D(z,w,u+1,l,g),B=new D(C,k,0,f,g),R=new D(new Array(0),x,0,c,p)}(),q=!0),e.l_desc=new F(e.dyn_ltree,O),e.d_desc=new F(e.dyn_dtree,B),e.bl_desc=new F(e.bl_tree,R),e.bi_buf=0,e.bi_valid=0,W(e)},r._tr_stored_block=J,r._tr_flush_block=function(e,t,r,n){var i,s,a=0;0<e.level?(2===e.strm.data_type&&(e.strm.data_type=function(e){var t,r=4093624447;for(t=0;t<=31;t++,r>>>=1)if(1&r&&0!==e.dyn_ltree[2*t])return o;if(0!==e.dyn_ltree[18]||0!==e.dyn_ltree[20]||0!==e.dyn_ltree[26])return h;for(t=32;t<u;t++)if(0!==e.dyn_ltree[2*t])return h;return o}(e)),Y(e,e.l_desc),Y(e,e.d_desc),a=function(e){var t;for(X(e,e.dyn_ltree,e.l_desc.max_code),X(e,e.dyn_dtree,e.d_desc.max_code),Y(e,e.bl_desc),t=c-1;3<=t&&0===e.bl_tree[2*S[t]+1];t--);return e.opt_len+=3*(t+1)+5+5+4,t}(e),i=e.opt_len+3+7>>>3,(s=e.static_len+3+7>>>3)<=i&&(i=s)):i=s=r+5,r+4<=i&&-1!==t?J(e,t,r,n):4===e.strategy||s===i?(P(e,2+(n?1:0),3),K(e,z,C)):(P(e,4+(n?1:0),3),function(e,t,r,n){var i;for(P(e,t-257,5),P(e,r-1,5),P(e,n-4,4),i=0;i<n;i++)P(e,e.bl_tree[2*S[i]+1],3);V(e,e.dyn_ltree,t-1),V(e,e.dyn_dtree,r-1)}(e,e.l_desc.max_code+1,e.d_desc.max_code+1,a+1),K(e,e.dyn_ltree,e.dyn_dtree)),W(e),n&&M(e)},r._tr_tally=function(e,t,r){return e.pending_buf[e.d_buf+2*e.last_lit]=t>>>8&255,e.pending_buf[e.d_buf+2*e.last_lit+1]=255&t,e.pending_buf[e.l_buf+e.last_lit]=255&r,e.last_lit++,0===t?e.dyn_ltree[2*r]++:(e.matches++,t--,e.dyn_ltree[2*(A[r]+u+1)]++,e.dyn_dtree[2*N(t)]++),e.last_lit===e.lit_bufsize-1},r._tr_align=function(e){P(e,2,3),L(e,m,z),function(e){16===e.bi_valid?(U(e,e.bi_buf),e.bi_buf=0,e.bi_valid=0):8<=e.bi_valid&&(e.pending_buf[e.pending++]=255&e.bi_buf,e.bi_buf>>=8,e.bi_valid-=8)}(e)}},{"../utils/common":41}],53:[function(e,t,r){"use strict";t.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(e,t,r){(function(e){!function(r,n){"use strict";if(!r.setImmediate){var i,s,t,a,o=1,h={},u=!1,l=r.document,e=Object.getPrototypeOf&&Object.getPrototypeOf(r);e=e&&e.setTimeout?e:r,i="[object process]"==={}.toString.call(r.process)?function(e){process.nextTick(function(){c(e)})}:function(){if(r.postMessage&&!r.importScripts){var e=!0,t=r.onmessage;return r.onmessage=function(){e=!1},r.postMessage("","*"),r.onmessage=t,e}}()?(a="setImmediate$"+Math.random()+"$",r.addEventListener?r.addEventListener("message",d,!1):r.attachEvent("onmessage",d),function(e){r.postMessage(a+e,"*")}):r.MessageChannel?((t=new MessageChannel).port1.onmessage=function(e){c(e.data)},function(e){t.port2.postMessage(e)}):l&&"onreadystatechange"in l.createElement("script")?(s=l.documentElement,function(e){var t=l.createElement("script");t.onreadystatechange=function(){c(e),t.onreadystatechange=null,s.removeChild(t),t=null},s.appendChild(t)}):function(e){setTimeout(c,0,e)},e.setImmediate=function(e){"function"!=typeof e&&(e=new Function(""+e));for(var t=new Array(arguments.length-1),r=0;r<t.length;r++)t[r]=arguments[r+1];var n={callback:e,args:t};return h[o]=n,i(o),o++},e.clearImmediate=f}function f(e){delete h[e]}function c(e){if(u)setTimeout(c,0,e);else{var t=h[e];if(t){u=!0;try{!function(e){var t=e.callback,r=e.args;switch(r.length){case 0:t();break;case 1:t(r[0]);break;case 2:t(r[0],r[1]);break;case 3:t(r[0],r[1],r[2]);break;default:t.apply(n,r)}}(t)}finally{f(e),u=!1}}}}function d(e){e.source===r&&"string"==typeof e.data&&0===e.data.indexOf(a)&&c(+e.data.slice(a.length))}}("undefined"==typeof self?void 0===e?this:e:self)}).call(this,"undefined"!=typeof global?global:"undefined"!=typeof self?self:"undefined"!=typeof window?window:{})},{}]},{},[10])(10)});
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./../../buffer/index.js */ "./node_modules/buffer/index.js").Buffer, __webpack_require__(/*! ./../../timers-browserify/main.js */ "./node_modules/timers-browserify/main.js").setImmediate, __webpack_require__(/*! ./../../webpack/buildin/global.js */ "./node_modules/webpack/buildin/global.js"), __webpack_require__(/*! ./../../process/browser.js */ "./node_modules/process/browser.js")))

/***/ }),

/***/ "./src/lib/sb3-creator-chostruntime.js":
/*!*********************************************!*\
  !*** ./src/lib/sb3-creator-chostruntime.js ***!
  \*********************************************/
/*! exports provided: cShimName, shimSignatures, cHostRuntime, STRUCT_SHIMS, C_HOST_INCLUDES */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "cShimName", function() { return cShimName; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "shimSignatures", function() { return shimSignatures; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "cHostRuntime", function() { return cHostRuntime; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "STRUCT_SHIMS", function() { return STRUCT_SHIMS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "C_HOST_INCLUDES", function() { return C_HOST_INCLUDES; });
/* harmony import */ var _sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sb3-creator-scratchruntime.js */ "./src/lib/sb3-creator-scratchruntime.js");
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
// The C runtime that host-target programs are emitted against.
//
// There are two C targets, and they have nothing in common but the language:
//
//   device C  — bare metal for the STC12/8051. 16-bit ints, no heap, no strings,
//               no sprites. A `move 10 steps` block is meaningless there and is
//               reported as such. `generateC` has always done this.
//   host C    — a portable C99 program that runs the project the way
//               `generatePython` does: sprites, lists, strings, dynamic values,
//               against a shim you can swap for a real renderer.
//
// Python gets its totality for free from `__getattr__`: any Scratch method the
// emitter invents resolves to a no-op returning 0, so `generatePython` never has
// to know the full block surface. C has no such escape, so the shim has to
// DECLARE every method — and that is exactly why it is generated here from
// `OP_TO_SCRATCH`, the same table that drives the Python and JavaScript targets.
// Coverage is then total by construction: a block that has a `scratch.<method>()`
// spelling in one target cannot fail to have a `scratch_<method>()` in this one.
//
// Values are a tagged union rather than a C type per block, because Scratch's are:
// `join`, `letter of` and `=` all have to accept a number where a string is meant
// and vice versa, with Scratch's own coercion rules (§ bw_cmp below).



// say/think exist at two arities (with and without a duration). C has no
// overloading, so the two-argument forms get their own names, and the emitter
// picks by argument count.
const ARITY_SUFFIX = {
  say: 'say_for',
  think: 'think_for'
};

/** `scratch.<method>` as a C identifier, disambiguated by arity where needed. */
function cShimName(method, argc) {
  if (argc >= 2 && ARITY_SUFFIX[method]) return 'scratch_' + ARITY_SUFFIX[method];
  return 'scratch_' + method;
}

/** Every shim signature the table implies: [{name, argc}], de-duplicated. */
function shimSignatures() {
  const seen = new Map();
  for (const e of Object.values(_sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_0__["OP_TO_SCRATCH"])) {
    const argc = (e.gen || []).length;
    const name = cShimName(e.m, argc);
    // Keep the widest arity seen for a given C name; `say`/`say_for` are
    // already separated, so this only guards against table edits.
    if (!seen.has(name) || seen.get(name) < argc) seen.set(name, argc);
  }
  return [...seen].sort((a, b) => a[0] < b[0] ? -1 : 1).map(_ref => {
    let _ref2 = _slicedToArray(_ref, 2),
      name = _ref2[0],
      argc = _ref2[1];
    return {
      name,
      argc
    };
  });
}

// The fixed part: values, coercion, lists. Kept as one string so the generated
// program is self-contained — the same choice generatePython makes with its
// `_Scratch` class, and the reason either can be pasted into a compiler and run.
const TYPE = "/* ---- values ---------------------------------------------------------------\n * A Scratch value is a number or a string, and blocks coerce freely between\n * them. Strings come out of a bump arena that is never freed: generated\n * programs are short-lived, and a refcount would be a lie about how carefully\n * this is managed. Swap the arena for a real allocator if that stops being true.\n */\n#define BW_NUM  0\n#define BW_STR  1\n#define BW_LIST 2                     /* reverse/sort/slice/... return one */\n\nstruct bw_list_s;\ntypedef struct { int kind; double n; const char *s; struct bw_list_s *l; } bw_val;\n\n/* Scratch lists are 1-based and silently ignore out-of-range writes; both are\n * modelled rather than corrected, because a project may rely on either. */\ntypedef struct bw_list_s { bw_val *v; int n, cap; } bw_list;\n\n/* Mutually recursive: a list prints its elements and an element may be a list. */\nstatic inline const char *bw_s(bw_val v);\nstatic const char *bw_list_text(bw_list *l, int json);\n";
const ARENA = "static char bw_arena[1 << 16];\nstatic size_t bw_arena_used = 0;\n\nstatic inline const char *bw_intern(const char *src, size_t len) {\n    if (bw_arena_used + len + 1 > sizeof bw_arena) return \"\";   /* out of arena */\n    char *dst = bw_arena + bw_arena_used;\n    memcpy(dst, src, len);\n    dst[len] = 0;\n    bw_arena_used += len + 1;\n    return dst;\n}\n";
const NUM = "static inline bw_val bw_num(double n) { bw_val v; v.kind = BW_NUM; v.n = n; v.s = 0; v.l = 0; return v; }\n";
const STR = "static inline bw_val bw_str(const char *s) { bw_val v; v.kind = BW_STR; v.n = 0; v.s = s; v.l = 0; return v; }\n";
const BOOL = "static inline bw_val bw_bool(int b) { return bw_num(b ? 1 : 0); }\n";
const N = "/* Number coercion: a non-numeric string is 0, which is Scratch's rule. */\nstatic inline double bw_n(bw_val v) {\n    if (v.kind == BW_NUM) return v.n;\n    if (v.kind == BW_LIST) return 0;\n    if (!v.s || !*v.s) return 0;\n    char *end;\n    double d = strtod(v.s, &end);\n    while (*end == ' ') end++;\n    return *end ? 0 : d;\n}\n";
const S = "/* String coercion. Integers print without a decimal point, as Scratch shows them. */\nstatic inline const char *bw_s(bw_val v) {\n    if (v.kind == BW_LIST) return bw_list_text(v.l, 0);   /* Python's str(list) */\n    if (v.kind == BW_STR) return v.s ? v.s : \"\";\n    char buf[40];\n    if (v.n == (double)(long long)v.n) snprintf(buf, sizeof buf, \"%lld\", (long long)v.n);\n    else snprintf(buf, sizeof buf, \"%g\", v.n);\n    return bw_intern(buf, strlen(buf));\n}\n";
const CHANGE = "/* `change x by n`. A helper rather than inline arithmetic so that the\n * way back can tell it from `set x to x + n`, which is a different block. */\nstatic inline void bw_change(bw_val *v, bw_val d) { *v = bw_num(bw_n(*v) + bw_n(d)); }\n";
const NUMERIC = "/* Does this value look like a number? Decides whether = compares numerically. */\nstatic inline int bw_numeric(bw_val v) {\n    if (v.kind == BW_NUM) return 1;\n    if (v.kind == BW_LIST) return 0;\n    if (!v.s || !*v.s) return 0;\n    char *end;\n    strtod(v.s, &end);\n    while (*end == ' ') end++;\n    return !*end;\n}\n";
const CMP = "/* Scratch comparison: numeric when both sides look numeric, else\n * case-insensitive string order. Returns <0, 0 or >0. */\nstatic inline int bw_cmp(bw_val a, bw_val b) {\n    if (bw_numeric(a) && bw_numeric(b)) {\n        double x = bw_n(a), y = bw_n(b);\n        return x < y ? -1 : (x > y ? 1 : 0);\n    }\n    const char *p = bw_s(a), *q = bw_s(b);\n    while (*p && *q) {\n        int c = tolower((unsigned char)*p) - tolower((unsigned char)*q);\n        if (c) return c;\n        p++; q++;\n    }\n    return (int)((unsigned char)*p) - (int)((unsigned char)*q);\n}\n";
const JOIN = "static inline bw_val bw_join(bw_val a, bw_val b) {\n    const char *p = bw_s(a), *q = bw_s(b);\n    size_t la = strlen(p), lb = strlen(q);\n    if (bw_arena_used + la + lb + 1 > sizeof bw_arena) return bw_str(\"\");\n    char *dst = bw_arena + bw_arena_used;\n    memcpy(dst, p, la); memcpy(dst + la, q, lb); dst[la + lb] = 0;\n    bw_arena_used += la + lb + 1;\n    return bw_str(dst);\n}\n";
const LETTER = "static inline bw_val bw_letter(bw_val s, bw_val i) {\n    const char *p = bw_s(s);\n    long k = (long)bw_n(i);\n    if (k < 1 || (size_t)k > strlen(p)) return bw_str(\"\");\n    return bw_str(bw_intern(p + k - 1, 1));\n}\n";
const LENGTH = "static inline bw_val bw_length(bw_val s) { return bw_num((double)strlen(bw_s(s))); }\n";
const CONTAINS = "static inline bw_val bw_contains(bw_val hay, bw_val needle) {\n    const char *h = bw_s(hay), *n = bw_s(needle);\n    size_t ln = strlen(n);\n    if (!ln) return bw_bool(1);\n    for (; *h; h++) {\n        size_t i = 0;\n        while (i < ln && h[i] && tolower((unsigned char)h[i]) == tolower((unsigned char)n[i])) i++;\n        if (i == ln) return bw_bool(1);\n    }\n    return bw_bool(0);\n}\n";
const MOD = "/* Scratch's mod follows the sign of the divisor, unlike C's fmod. */\nstatic inline bw_val bw_mod(bw_val a, bw_val b) {\n    double x = bw_n(a), y = bw_n(b);\n    if (y == 0) return bw_num(0);\n    double r = fmod(x, y);\n    if (r != 0 && ((r < 0) != (y < 0))) r += y;\n    return bw_num(r);\n}\n";
const RANDOM = "static inline bw_val bw_random(bw_val a, bw_val b) {\n    double lo = bw_n(a), hi = bw_n(b);\n    if (lo > hi) { double t = lo; lo = hi; hi = t; }\n    /* Integer range unless either bound was written with a fraction, as in Scratch. */\n    if (lo == (long)lo && hi == (long)hi)\n        return bw_num(lo + (double)(rand() % (long)(hi - lo + 1)));\n    return bw_num(lo + (hi - lo) * ((double)rand() / (double)RAND_MAX));\n}\n";
const MULTIPLE = "static inline int bw_multiple(bw_val a, bw_val b) {\n    return bw_n(bw_mod(a, b)) == 0;\n}\n";
const PI = "/* pi and e are blocks in their own right; as bare literals the way back\n * could not tell them from a number someone typed. */\nstatic inline bw_val bw_pi(void) { return bw_num(3.14159265358979323846); }\n";
const E = "static inline bw_val bw_e(void) { return bw_num(2.71828182845904523536); }\n";
const SUMDIGITS = "/* Planete Maths' `sum of digits`: digits only, sign and dot ignored. */\nstatic inline bw_val bw_sumdigits(bw_val x) {\n    const char *p = bw_s(x);\n    long total = 0;\n    for (; *p; p++) if (*p >= '0' && *p <= '9') total += *p - '0';\n    return bw_num((double)total);\n}\n";
const ARRAYS = "/* ---- Arrays & Vectors extension -------------------------------------------\n * A named-array registry, the C counterpart of the _Arrays class the Python\n * target emits. The 1-D surface is implemented; the 2-D and functional blocks\n * (map/filter/reduce/reshape/transpose) are declared so a program using them\n * still compiles, and the emitter warns when one is actually reached, because\n * a stub that silently returns 0 is how a simulator starts lying.\n */\n#define BW_ARRAYS_MAX 32\nstatic struct { const char *name; bw_list v; } bw_arr[BW_ARRAYS_MAX];\nstatic int bw_arr_n = 0;\n\nstatic inline bw_list *bw_array(bw_val name) {\n    const char *n = bw_s(name);\n    for (int i = 0; i < bw_arr_n; i++) if (!strcmp(bw_arr[i].name, n)) return &bw_arr[i].v;\n    if (bw_arr_n >= BW_ARRAYS_MAX) return &bw_arr[0].v;\n    bw_arr[bw_arr_n].name = bw_intern(n, strlen(n));\n    bw_arr[bw_arr_n].v.v = 0; bw_arr[bw_arr_n].v.n = 0; bw_arr[bw_arr_n].v.cap = 0;\n    return &bw_arr[bw_arr_n++].v;\n}\n\n/* `new array \"x\" = [1, 2, \"three\"]` \u2014 the literal arrives as text, as it does\n * on the Python side, so it is parsed here rather than at emit time. */\nstatic inline void bw_array_load(bw_list *l, bw_val text) {\n    const char *p = bw_s(text);\n    l->n = 0;\n    while (*p && *p != '[') p++;\n    if (*p == '[') p++;\n    while (*p) {\n        while (*p == ' ' || *p == ',') p++;\n        if (*p == ']' || !*p) break;\n        if (*p == '\"') {\n            const char *start = ++p;\n            while (*p && *p != '\"') p++;\n            bw_list_add(l, bw_str(bw_intern(start, (size_t)(p - start))));\n            if (*p == '\"') p++;\n        } else {\n            char *end;\n            double d = strtod(p, &end);\n            if (end == p) break;\n            bw_list_add(l, bw_num(d));\n            p = end;\n        }\n    }\n}\n\nstatic inline bw_val arrays_create1d(bw_val n, bw_val j) { bw_array_load(bw_array(n), j); return bw_num(0); }\nstatic inline bw_val arrays_create(bw_val n) { bw_array(n)->n = 0; return bw_num(0); }\nstatic inline bw_val arrays_create_range(bw_val n, bw_val s, bw_val e) {\n    bw_list *l = bw_array(n); l->n = 0;\n    for (long i = (long)bw_n(s); i <= (long)bw_n(e); i++) bw_list_add(l, bw_num((double)i));\n    return bw_num(0);\n}\nstatic inline bw_val arrays_push(bw_val n, bw_val v) { bw_list_add(bw_array(n), v); return bw_num(0); }\nstatic inline bw_val arrays_set(bw_val n, bw_val i, bw_val v) {\n    bw_list *l = bw_array(n); long k = (long)bw_n(i);\n    if (k >= 0 && k < l->n) l->v[k] = v;            /* 0-based, as the extension is */\n    return bw_num(0);\n}\nstatic inline bw_val arrays_insert(bw_val n, bw_val i, bw_val v) {\n    bw_list_insert(bw_array(n), (int)bw_n(i) + 1, v); return bw_num(0);\n}\nstatic inline bw_val arrays_remove(bw_val n, bw_val i) {\n    bw_list_delete(bw_array(n), (int)bw_n(i) + 1); return bw_num(0);\n}\nstatic inline bw_val arrays_drop(bw_val n) { bw_array(n)->n = 0; return bw_num(0); }\nstatic inline bw_val arrays_get(bw_val n, bw_val i) {\n    bw_list *l = bw_array(n); long k = (long)bw_n(i);\n    return (k >= 0 && k < l->n) ? l->v[k] : bw_str(\"\");\n}\nstatic inline bw_val arrays_pop(bw_val n) {\n    bw_list *l = bw_array(n);\n    return l->n ? l->v[--l->n] : bw_str(\"\");\n}\nstatic inline bw_val arrays_length(bw_val n) { return bw_num((double)bw_array(n)->n); }\nstatic inline bw_val arrays_sum(bw_val n) {\n    bw_list *l = bw_array(n); double t = 0;\n    for (int i = 0; i < l->n; i++) t += bw_n(l->v[i]);\n    return bw_num(t);\n}\nstatic inline bw_val arrays_mean(bw_val n) {\n    bw_list *l = bw_array(n);\n    return l->n ? bw_num(bw_n(arrays_sum(n)) / l->n) : bw_num(0);\n}\nstatic inline bw_val arrays_min(bw_val n) {\n    bw_list *l = bw_array(n); if (!l->n) return bw_num(0);\n    double m = bw_n(l->v[0]);\n    for (int i = 1; i < l->n; i++) if (bw_n(l->v[i]) < m) m = bw_n(l->v[i]);\n    return bw_num(m);\n}\nstatic inline bw_val arrays_max(bw_val n) {\n    bw_list *l = bw_array(n); if (!l->n) return bw_num(0);\n    double m = bw_n(l->v[0]);\n    for (int i = 1; i < l->n; i++) if (bw_n(l->v[i]) > m) m = bw_n(l->v[i]);\n    return bw_num(m);\n}\nstatic inline bw_val arrays_index_of(bw_val n, bw_val v) {\n    bw_list *l = bw_array(n);\n    for (int i = 0; i < l->n; i++) if (bw_cmp(l->v[i], v) == 0) return bw_num(i);\n    return bw_num(-1);\n}\nstatic inline bw_val arrays_contains(bw_val n, bw_val v) {\n    return bw_bool(bw_n(arrays_index_of(n, v)) >= 0);\n}\n/* Matches json.dumps on the Python side, separators and all, so the two\n * targets print the same thing. */\nstatic inline bw_val arrays_to_text(bw_val n) { return bw_str(bw_list_text(bw_array(n), 1)); }\n\n/* The list-valued operations. Each hands back a fresh list rather than mutating\n * the named one, which is what the Python side does and what `say (reverse of\n * array \"v\")` therefore has to print. */\nstatic inline bw_val arrays_reverse(bw_val n) {\n    bw_list *src = bw_array(n), *out = bw_new_list();\n    for (int i = src->n - 1; i >= 0; i--) bw_list_add(out, src->v[i]);\n    return bw_listval(out);\n}\n\nstatic inline bw_val arrays_sort(bw_val n, bw_val order) {\n    bw_list *src = bw_array(n), *out = bw_new_list();\n    for (int i = 0; i < src->n; i++) bw_list_add(out, src->v[i]);\n    int desc = strcmp(bw_s(order), \"ascending\") != 0;\n    for (int i = 1; i < out->n; i++) {            /* insertion sort: lists are small */\n        bw_val key = out->v[i];\n        int j = i - 1;\n        while (j >= 0 && (desc ? bw_cmp(out->v[j], key) < 0 : bw_cmp(out->v[j], key) > 0)) {\n            out->v[j + 1] = out->v[j]; j--;\n        }\n        out->v[j + 1] = key;\n    }\n    return bw_listval(out);\n}\n\nstatic inline bw_val arrays_slice(bw_val n, bw_val from, bw_val to) {\n    bw_list *src = bw_array(n), *out = bw_new_list();\n    long a = (long)bw_n(from), b = (long)bw_n(to);\n    if (a < 0) a = 0;\n    if (b > src->n) b = src->n;\n    for (long i = a; i < b; i++) bw_list_add(out, src->v[i]);\n    return bw_listval(out);\n}\n\nstatic inline bw_val arrays_flatten(bw_val n) {\n    bw_list *src = bw_array(n), *out = bw_new_list();\n    for (int i = 0; i < src->n; i++) {\n        if (src->v[i].kind == BW_LIST) {\n            bw_list *row = src->v[i].l;\n            for (int j = 0; j < row->n; j++) bw_list_add(out, row->v[j]);\n        } else bw_list_add(out, src->v[i]);\n    }\n    return bw_listval(out);\n}\n\n/* `[[1, 2], [3, 4]]` \u2014 the same text parser as the 1-D case, one level deeper. */\nstatic const char *bw_array_load2d(bw_list *l, const char *p) {\n    l->n = 0;\n    while (*p && *p != '[') p++;\n    if (*p == '[') p++;\n    while (*p) {\n        while (*p == ' ' || *p == ',') p++;\n        if (*p == ']' || !*p) break;\n        if (*p == '[') {\n            bw_list *row = bw_new_list();\n            p = bw_array_load2d(row, p);\n            bw_list_add(l, bw_listval(row));\n            continue;\n        }\n        if (*p == '\"') {\n            const char *start = ++p;\n            while (*p && *p != '\"') p++;\n            bw_list_add(l, bw_str(bw_intern(start, (size_t)(p - start))));\n            if (*p == '\"') p++;\n        } else {\n            char *end;\n            double d = strtod(p, &end);\n            if (end == p) break;\n            bw_list_add(l, bw_num(d));\n            p = end;\n        }\n    }\n    return *p == ']' ? p + 1 : p;\n}\n\nstatic inline bw_val arrays_create2d(bw_val n, bw_val j) {\n    bw_array_load2d(bw_array(n), bw_s(j));\n    return bw_num(0);\n}\n\nstatic inline bw_val arrays_get2d(bw_val n, bw_val r, bw_val c) {\n    bw_list *l = bw_array(n);\n    long i = (long)bw_n(r), k = (long)bw_n(c);\n    if (i < 0 || i >= l->n || l->v[i].kind != BW_LIST) return bw_str(\"\");\n    bw_list *row = l->v[i].l;\n    return (k >= 0 && k < row->n) ? row->v[k] : bw_str(\"\");\n}\n\nstatic inline bw_val arrays_set2d(bw_val n, bw_val r, bw_val c, bw_val v) {\n    bw_list *l = bw_array(n);\n    long i = (long)bw_n(r), k = (long)bw_n(c);\n    while (l->n <= i) bw_list_add(l, bw_listval(bw_new_list()));\n    if (l->v[i].kind != BW_LIST) l->v[i] = bw_listval(bw_new_list());\n    bw_list *row = l->v[i].l;\n    while (row->n <= k) bw_list_add(row, bw_num(0));\n    row->v[k] = v;\n    return bw_num(0);\n}\n\nstatic inline bw_val arrays_transpose(bw_val n) {\n    bw_list *l = bw_array(n), *out = bw_new_list();\n    int cols = 0;\n    for (int i = 0; i < l->n; i++)\n        if (l->v[i].kind == BW_LIST && l->v[i].l->n > cols) cols = l->v[i].l->n;\n    for (int c = 0; c < cols; c++) {\n        bw_list *row = bw_new_list();\n        for (int i = 0; i < l->n; i++) {\n            if (l->v[i].kind != BW_LIST || c >= l->v[i].l->n) break;   /* zip() stops short */\n            bw_list_add(row, l->v[i].l->v[c]);\n        }\n        if (row->n == l->n) bw_list_add(out, bw_listval(row));\n    }\n    return bw_listval(out);\n}\n\nstatic bw_list *bw_reshape(bw_list *flat, int *taken, bw_list *dims, int d) {\n    bw_list *out = bw_new_list();\n    long count = (long)bw_n(dims->v[d]);\n    for (long i = 0; i < count; i++) {\n        if (d == dims->n - 1) {\n            bw_list_add(out, *taken < flat->n ? flat->v[(*taken)++] : bw_num(0));\n        } else {\n            bw_list_add(out, bw_listval(bw_reshape(flat, taken, dims, d + 1)));\n        }\n    }\n    return out;\n}\n\nstatic void bw_flat_into(bw_list *src, bw_list *dst) {\n    for (int i = 0; i < src->n; i++) {\n        if (src->v[i].kind == BW_LIST) bw_flat_into(src->v[i].l, dst);\n        else bw_list_add(dst, src->v[i]);\n    }\n}\n\nstatic inline bw_val arrays_reshape(bw_val n, bw_val shape) {\n    bw_list dims = {0, 0, 0};\n    bw_array_load(&dims, shape);\n    if (!dims.n) return bw_listval(bw_new_list());\n    bw_list *flat = bw_new_list();\n    bw_flat_into(bw_array(n), flat);\n    int taken = 0;\n    return bw_listval(bw_reshape(flat, &taken, &dims, 0));\n}\n\n/* ---- the lambda subset -----------------------------------------------------\n * map/filter/reduce take their function as text -- \"(x) => x * 2\" -- and the\n * Python target eval()s it. C cannot, so this is a small recursive-descent\n * evaluator over the subset those blocks actually contain: numbers, string\n * literals, the parameters, ( ), unary -, * / %, + -, comparisons, and && ||.\n * Anything outside that yields 0 and is reported by the emitter rather than\n * guessed at, because a lambda that silently evaluates to 0 would make the C\n * disagree with Python without saying so.\n */\ntypedef struct {\n    const char *p;\n    const char *names[2];\n    bw_val args[2];\n    int argc;\n    int failed;\n} bw_lam;\n\nstatic bw_val bw_lam_or(bw_lam *L);\n\nstatic void bw_lam_ws(bw_lam *L) { while (*L->p == ' ' || *L->p == '\t') L->p++; }\n\nstatic int bw_lam_eat(bw_lam *L, const char *tok) {\n    bw_lam_ws(L);\n    size_t n = strlen(tok);\n    if (strncmp(L->p, tok, n)) return 0;\n    /* `<` must not swallow the `<` of `<=` */\n    if ((tok[0] == '<' || tok[0] == '>') && n == 1 && L->p[1] == '=') return 0;\n    L->p += n;\n    return 1;\n}\n\nstatic bw_val bw_lam_atom(bw_lam *L) {\n    bw_lam_ws(L);\n    if (*L->p == '(') {\n        L->p++;\n        bw_val v = bw_lam_or(L);\n        bw_lam_ws(L);\n        if (*L->p == ')') L->p++; else L->failed = 1;\n        return v;\n    }\n    if (*L->p == '-') { L->p++; return bw_num(-bw_n(bw_lam_atom(L))); }\n    if (*L->p == '\"' || *L->p == 0x27) {\n        char q = *L->p++;\n        const char *start = L->p;\n        while (*L->p && *L->p != q) L->p++;\n        bw_val v = bw_str(bw_intern(start, (size_t)(L->p - start)));\n        if (*L->p == q) L->p++;\n        return v;\n    }\n    if ((*L->p >= '0' && *L->p <= '9') || *L->p == '.') {\n        char *end;\n        double d = strtod(L->p, &end);\n        L->p = end;\n        return bw_num(d);\n    }\n    const char *start = L->p;\n    while ((*L->p >= 'a' && *L->p <= 'z') || (*L->p >= 'A' && *L->p <= 'Z')\n           || (*L->p >= '0' && *L->p <= '9') || *L->p == '_') L->p++;\n    size_t len = (size_t)(L->p - start);\n    for (int i = 0; i < L->argc; i++)\n        if (strlen(L->names[i]) == len && !strncmp(L->names[i], start, len)) return L->args[i];\n    L->failed = 1;\n    return bw_num(0);\n}\n\nstatic bw_val bw_lam_mul(bw_lam *L) {\n    bw_val v = bw_lam_atom(L);\n    for (;;) {\n        bw_lam_ws(L);\n        if (bw_lam_eat(L, \"*\")) v = bw_num(bw_n(v) * bw_n(bw_lam_atom(L)));\n        else if (bw_lam_eat(L, \"/\")) { double d = bw_n(bw_lam_atom(L)); v = bw_num(d ? bw_n(v) / d : 0); }\n        else if (bw_lam_eat(L, \"%\")) v = bw_mod(v, bw_lam_atom(L));\n        else return v;\n    }\n}\n\nstatic bw_val bw_lam_add(bw_lam *L) {\n    bw_val v = bw_lam_mul(L);\n    for (;;) {\n        bw_lam_ws(L);\n        if (bw_lam_eat(L, \"+\")) {\n            bw_val r = bw_lam_mul(L);\n            /* Python's + is concatenation when either side is a string. */\n            v = (v.kind == BW_STR || r.kind == BW_STR) ? bw_join(v, r) : bw_num(bw_n(v) + bw_n(r));\n        } else if (bw_lam_eat(L, \"-\")) v = bw_num(bw_n(v) - bw_n(bw_lam_mul(L)));\n        else return v;\n    }\n}\n\nstatic bw_val bw_lam_cmp(bw_lam *L) {\n    bw_val v = bw_lam_add(L);\n    bw_lam_ws(L);\n    if (bw_lam_eat(L, \"==\")) return bw_bool(bw_cmp(v, bw_lam_add(L)) == 0);\n    if (bw_lam_eat(L, \"!=\")) return bw_bool(bw_cmp(v, bw_lam_add(L)) != 0);\n    if (bw_lam_eat(L, \"<=\")) return bw_bool(bw_cmp(v, bw_lam_add(L)) <= 0);\n    if (bw_lam_eat(L, \">=\")) return bw_bool(bw_cmp(v, bw_lam_add(L)) >= 0);\n    if (bw_lam_eat(L, \"<\")) return bw_bool(bw_cmp(v, bw_lam_add(L)) < 0);\n    if (bw_lam_eat(L, \">\")) return bw_bool(bw_cmp(v, bw_lam_add(L)) > 0);\n    return v;\n}\n\nstatic bw_val bw_lam_and(bw_lam *L) {\n    bw_val v = bw_lam_cmp(L);\n    while (bw_lam_eat(L, \"&&\") || bw_lam_eat(L, \"and\")) {\n        bw_val r = bw_lam_cmp(L);\n        v = bw_bool(bw_n(v) != 0 && bw_n(r) != 0);\n    }\n    return v;\n}\n\nstatic bw_val bw_lam_or(bw_lam *L) {\n    bw_val v = bw_lam_and(L);\n    while (bw_lam_eat(L, \"||\") || bw_lam_eat(L, \"or\")) {\n        bw_val r = bw_lam_and(L);\n        v = bw_bool(bw_n(v) != 0 || bw_n(r) != 0);\n    }\n    return v;\n}\n\n/* Apply \"(a, b) => body\" to up to two arguments. */\nstatic bw_val bw_lam_call(bw_val fn, bw_val a0, bw_val a1, int argc) {\n    const char *text = bw_s(fn);\n    const char *arrow = strstr(text, \"=>\");\n    if (!arrow) return bw_num(0);\n    bw_lam L;\n    L.argc = 0; L.failed = 0;\n    /* parameter list, with or without its parentheses */\n    const char *q = text;\n    while (q < arrow && L.argc < 2) {\n        while (q < arrow && (*q == ' ' || *q == '(' || *q == ',')) q++;\n        const char *start = q;\n        while (q < arrow && *q != ' ' && *q != ',' && *q != ')') q++;\n        if (q > start) {\n            L.names[L.argc] = bw_intern(start, (size_t)(q - start));\n            L.argc++;\n        }\n        while (q < arrow && (*q == ')' || *q == ' ')) q++;\n    }\n    L.args[0] = a0; L.args[1] = a1;\n    if (argc < L.argc) L.argc = argc;\n    L.p = arrow + 2;\n    bw_val v = bw_lam_or(&L);\n    return L.failed ? bw_num(0) : v;\n}\n\nstatic inline bw_val arrays_map(bw_val n, bw_val fn) {\n    bw_list *src = bw_array(n), *out = bw_new_list();\n    for (int i = 0; i < src->n; i++) bw_list_add(out, bw_lam_call(fn, src->v[i], bw_num(0), 1));\n    return bw_listval(out);\n}\n\nstatic inline bw_val arrays_filter(bw_val n, bw_val fn) {\n    bw_list *src = bw_array(n), *out = bw_new_list();\n    for (int i = 0; i < src->n; i++)\n        if (bw_n(bw_lam_call(fn, src->v[i], bw_num(0), 1)) != 0) bw_list_add(out, src->v[i]);\n    return bw_listval(out);\n}\n\nstatic inline bw_val arrays_reduce(bw_val n, bw_val fn, bw_val init) {\n    bw_list *src = bw_array(n);\n    bw_val acc = init;\n    for (int i = 0; i < src->n; i++) acc = bw_lam_call(fn, acc, src->v[i], 2);\n    return acc;\n}\n\n";
const LISTTEXT = "/* A list as text. `json` picks the extension's `as text` form, which is\n * json.dumps on the Python side (\"a\"); everything else is Python's str(list),\n * which quotes strings with apostrophes ('a'). Two spellings, one function,\n * because the two targets have to print the same bytes. */\nstatic const char *bw_list_text(bw_list *l, int json) {\n    char buf[4096];\n    size_t k = 0;\n    buf[k++] = '[';\n    for (int i = 0; i < l->n && k < sizeof buf - 80; i++) {\n        if (i) { buf[k++] = ','; buf[k++] = ' '; }\n        bw_val e = l->v[i];\n        if (e.kind == BW_LIST) {\n            const char *inner = bw_list_text(e.l, json);\n            size_t n = strlen(inner);\n            if (k + n >= sizeof buf - 8) break;\n            memcpy(buf + k, inner, n); k += n;\n        } else if (e.kind == BW_STR) {\n            const char *t = e.s ? e.s : \"\";\n            size_t n = strlen(t);\n            if (k + n >= sizeof buf - 8) break;\n            buf[k++] = json ? '\"' : 0x27;\n            memcpy(buf + k, t, n); k += n;\n            buf[k++] = json ? '\"' : 0x27;\n        } else {\n            const char *t = bw_s(e);\n            size_t n = strlen(t);\n            if (k + n >= sizeof buf - 8) break;\n            memcpy(buf + k, t, n); k += n;\n        }\n    }\n    buf[k++] = ']';\n    buf[k] = 0;\n    return bw_intern(buf, k);\n}\n\n";
const NEWLIST = "static inline bw_list *bw_new_list(void) {\n    bw_list *l = (bw_list *)calloc(1, sizeof(bw_list));\n    return l;\n}\n\nstatic inline bw_val bw_listval(bw_list *l) {\n    bw_val v; v.kind = BW_LIST; v.n = 0; v.s = 0; v.l = l; return v;\n}\n";
const WAIT = "/* A wait is real time, not a busy loop, so a generated program behaves like\n * the project rather than pinning a core. POSIX; swap for Sleep() on Windows. */\nstatic inline void bw_wait(bw_val secs) {\n    double d = bw_n(secs);\n    if (d <= 0) return;\n    struct timespec ts;\n    ts.tv_sec = (time_t)d;\n    ts.tv_nsec = (long)((d - (double)ts.tv_sec) * 1e9);\n    nanosleep(&ts, 0);\n}\n";
const ASK = "/* `ask and wait` reads a line; `answer` then holds it, as in Scratch. */\nstatic inline bw_val bw_ask(bw_val question) {\n    static char line[512];\n    printf(\"%s \", bw_s(question));\n    fflush(stdout);\n    if (!fgets(line, sizeof line, stdin)) return bw_str(\"\");\n    size_t n = strlen(line);\n    while (n && (line[n - 1] == '\\n' || line[n - 1] == '\\r')) line[--n] = 0;\n    return bw_str(bw_intern(line, n));\n}\n";
const MATHOP = "/* Scratch's [abs v] of () menu. Trig is in degrees, as the blocks are. */\nstatic inline bw_val bw_mathop(const char *op, bw_val x) {\n    double d = bw_n(x);\n    if (!strcmp(op, \"abs\")) return bw_num(fabs(d));\n    if (!strcmp(op, \"floor\")) return bw_num(floor(d));\n    if (!strcmp(op, \"ceiling\")) return bw_num(ceil(d));\n    if (!strcmp(op, \"sqrt\")) return bw_num(sqrt(d));\n    if (!strcmp(op, \"sin\")) return bw_num(sin(d * 3.14159265358979323846 / 180.0));\n    if (!strcmp(op, \"cos\")) return bw_num(cos(d * 3.14159265358979323846 / 180.0));\n    if (!strcmp(op, \"tan\")) return bw_num(tan(d * 3.14159265358979323846 / 180.0));\n    if (!strcmp(op, \"asin\")) return bw_num(asin(d) * 180.0 / 3.14159265358979323846);\n    if (!strcmp(op, \"acos\")) return bw_num(acos(d) * 180.0 / 3.14159265358979323846);\n    if (!strcmp(op, \"atan\")) return bw_num(atan(d) * 180.0 / 3.14159265358979323846);\n    if (!strcmp(op, \"ln\")) return bw_num(log(d));\n    if (!strcmp(op, \"log\")) return bw_num(log10(d));\n    if (!strcmp(op, \"e ^\")) return bw_num(exp(d));\n    if (!strcmp(op, \"10 ^\")) return bw_num(pow(10.0, d));\n    return bw_num(fabs(d));\n}\n";
const LIST = "static inline void bw_list_grow(bw_list *l, int need) {\n    if (need <= l->cap) return;\n    int cap = l->cap ? l->cap * 2 : 8;\n    while (cap < need) cap *= 2;\n    l->v = (bw_val *)realloc(l->v, (size_t)cap * sizeof(bw_val));\n    l->cap = cap;\n}\nstatic inline void bw_list_add(bw_list *l, bw_val x) { bw_list_grow(l, l->n + 1); l->v[l->n++] = x; }\nstatic inline void bw_list_delete(bw_list *l, int i) {\n    if (i < 1 || i > l->n) return;\n    memmove(l->v + i - 1, l->v + i, (size_t)(l->n - i) * sizeof(bw_val));\n    l->n--;\n}\nstatic inline void bw_list_delete_all(bw_list *l) { l->n = 0; }\nstatic inline void bw_list_insert(bw_list *l, int i, bw_val x) {\n    if (i < 1 || i > l->n + 1) return;\n    bw_list_grow(l, l->n + 1);\n    memmove(l->v + i, l->v + i - 1, (size_t)(l->n - i + 1) * sizeof(bw_val));\n    l->v[i - 1] = x; l->n++;\n}\nstatic inline void bw_list_replace(bw_list *l, int i, bw_val x) { if (i >= 1 && i <= l->n) l->v[i - 1] = x; }\nstatic inline bw_val bw_list_item(bw_list *l, int i) { return (i >= 1 && i <= l->n) ? l->v[i - 1] : bw_str(\"\"); }\nstatic inline bw_val bw_list_length(bw_list *l) { return bw_num((double)l->n); }\nstatic inline bw_val bw_list_contains(bw_list *l, bw_val x) {\n    for (int i = 0; i < l->n; i++) if (bw_cmp(l->v[i], x) == 0) return bw_bool(1);\n    return bw_bool(0);\n}\nstatic inline bw_val bw_list_index(bw_list *l, bw_val x) {\n    for (int i = 0; i < l->n; i++) if (bw_cmp(l->v[i], x) == 0) return bw_num(i + 1);\n    return bw_num(0);\n}\n";

// The runtime is split into chunks so a program carries only what it calls:
// clang treats an unused `static inline` in a .c file as a warning, so shipping
// all of it would make -Werror unusable for a two-block project. `deps` is the
// transitive part -- bw_cmp needs bw_numeric, the list needs bw_cmp.
const CHUNKS = [{
  name: '#type',
  always: true,
  code: TYPE
}, {
  name: 'bw_intern',
  code: ARENA
}, {
  name: 'bw_num',
  code: NUM
}, {
  name: 'bw_str',
  code: STR
}, {
  name: 'bw_bool',
  code: BOOL
}, {
  name: 'bw_n',
  code: N
}, {
  name: 'bw_s',
  code: S
}, {
  name: 'bw_change',
  code: CHANGE
}, {
  name: 'bw_numeric',
  code: NUMERIC
}, {
  name: 'bw_cmp',
  code: CMP
}, {
  name: 'bw_join',
  code: JOIN
}, {
  name: 'bw_letter',
  code: LETTER
}, {
  name: 'bw_length',
  code: LENGTH
}, {
  name: 'bw_contains',
  code: CONTAINS
}, {
  name: 'bw_mod',
  code: MOD
}, {
  name: 'bw_random',
  code: RANDOM
}, {
  name: 'bw_multiple',
  code: MULTIPLE
}, {
  name: 'bw_pi',
  code: PI
}, {
  name: 'bw_e',
  code: E
}, {
  name: 'bw_sumdigits',
  code: SUMDIGITS
}, {
  name: 'bw_wait',
  code: WAIT
}, {
  name: 'bw_ask',
  code: ASK
}, {
  name: 'bw_mathop',
  code: MATHOP
}, ...listChunks(),
// after the list chunks: the registry is built on bw_list. Split per
// function for the same reason the list is — a project that only pushes
// must not carry `mean` and `index of`.
{
  name: 'bw_list_text',
  code: LISTTEXT
}, {
  name: 'bw_new_list',
  code: NEWLIST
}, ...arrayChunks()];

/** ARRAYS, cut into the registry base plus one chunk per operation. */
function arrayChunks() {
  const first = ARRAYS.indexOf('static inline bw_val arrays_create1d');
  const base = ARRAYS.slice(0, first);
  const rest = ARRAYS.slice(first);
  const out = [{
    name: 'bw_array',
    code: base
  }];
  let prefix = '';
  for (const piece of rest.split(/\n(?=static inline |static \w|\/\* )/).filter(Boolean)) {
    // Name a piece by the first function it defines, whatever that is: the
    // registry has private helpers (bw_array_load2d, bw_reshape) as well as
    // arrays_* entry points, and dropping the ones that did not match an
    // arrays_ name is how create2d ended up calling something undeclared.
    const name = (piece.match(/^(?:static\s+(?:inline\s+)?[\w *]+?)\b(\w+)\s*\(/m) || [])[1];
    // A piece with no function of its own is a preamble -- a typedef, a
    // forward declaration -- and belongs to what comes NEXT, not to what
    // came before, which may well be pruned away from under it.
    if (name) {
      out.push({
        name,
        code: prefix + piece.trimEnd() + '\n'
      });
      prefix = '';
    } else prefix += piece;
  }
  return out;
}

// Cut a block of C into one entry per `static inline ... bw_foo(` definition,
// keeping each function's own leading comment with it.
function listChunks() {
  const head = LIST.slice(0, LIST.indexOf('static inline void bw_list_grow'));
  const rest = LIST.slice(LIST.indexOf('static inline void bw_list_grow'));
  const pieces = rest.split(/\n(?=static inline )/).filter(Boolean);
  const out = [{
    name: 'bw_list_grow',
    code: head + pieces[0] + '\n'
  }]; // typedef + grow
  for (const piece of pieces.slice(1)) {
    const name = (piece.match(/\b(bw_list_\w+)\(/) || [])[1];
    if (!name) continue;
    out.push({
      name,
      code: piece.trimEnd() + '\n'
    });
  }
  return out;
}

/**
 * The chunks this program needs, by fixed point rather than a dependency list.
 * Start with everything, then repeatedly drop any chunk whose function nobody
 * calls -- not the body, not another surviving chunk. A hand-written `deps`
 * table would be a second copy of the truth, and would go stale the first time
 * a helper stopped calling another. clang counts an unused `static inline` in a
 * .c file as a warning, so this is what lets a two-block project build cleanly
 * under -Werror.
 */
function neededChunks(body) {
  let keep = CHUNKS.slice();
  for (;;) {
    const dropped = [];
    const survivors = keep.filter(c => {
      if (c.always) return true;
      const others = keep.filter(o => o !== c).map(o => o.code).join('\n');
      // One chunk holds the whole arrays registry, so any arrays_* call
      // keeps it; every other chunk is one function and answers to its
      // own name.
      const probe = c.name === 'bw_array' ? /\barrays_\w+\s*\(/ : new RegExp('\\b' + c.name + '\\s*\\(');
      if (probe.test(body) || probe.test(others)) return true;
      dropped.push(c);
      return false;
    });
    if (!dropped.length) return keep;
    keep = survivors;
  }
}

/**
 * The whole runtime for one generated program: values, lists, and the shim.
 * `used` is the set of shim names the program actually calls; passing it emits
 * only those (plus the handful the runtime itself needs), so a two-line project
 * does not carry 59 stubs. Pass null for all of them.
 */
function cHostRuntime() {
  let body = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
  let used = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
  // Build the shim first: `scratch_say` calls bw_s, so the pruning below has to
  // see the shim text as well as the program, or a project whose only string
  // coercion happens inside a shim loses the helper it needs.
  const shim = [];
  for (const _ref3 of [...shimSignatures(), ...STRUCT_SHIMS]) {
    const name = _ref3.name;
    const argc = _ref3.argc;
    if (used ? !used.has(name) : !new RegExp('\\b' + name + '\\s*\\(').test(body)) continue;
    const params = argc === 0 ? 'void' : Array.from({
      length: argc
    }, (_, i) => "bw_val a".concat(i)).join(', ');
    const say = name === 'scratch_say' || name === 'scratch_think';
    const sayFor = name === 'scratch_say_for' || name === 'scratch_think_for';
    const inner = say ? ' printf("%s\\n", bw_s(a0));' : sayFor ? ' printf("%s\\n", bw_s(a0)); (void)a1;' : Array.from({
      length: argc
    }, (_, i) => " (void)a".concat(i, ";")).join('');
    shim.push("static inline bw_val ".concat(name, "(").concat(params, ") {").concat(inner, " return bw_num(0); }"));
  }
  const out = [];
  for (const chunk of neededChunks(body + '\n' + shim.join('\n'))) out.push(chunk.code);
  if (shim.length) {
    out.push('/* ---- Scratch stage shim ---------------------------------------------------');
    out.push(' * No-ops that report what they were asked to do, so a generated program runs');
    out.push(' * and prints something without a renderer. Replace the bodies to drive one.');
    out.push(' * Generated from the same OP_TO_SCRATCH table as the Python and JS targets,');
    out.push(' * so this list cannot fall behind them.');
    out.push(' */');
    out.push(...shim);
  }
  out.push('');
  return out.join('\n');
}

// Structural markers (sprite/stage/local/costume/defblock) are not blocks, so they
// are not in OP_TO_SCRATCH -- but Python emits them into the program so the project
// structure round-trips, and `__getattr__` makes them exist for free there. Here they
// have to be declared like everything else.
const STRUCT_SHIMS = [{
  name: 'scratch_stage',
  argc: 0
}, {
  name: 'scratch_sprite',
  argc: 1
}, {
  name: 'scratch_sprite_shape',
  argc: 2
}, {
  name: 'scratch_local',
  argc: 1
}, {
  name: 'scratch_local_list',
  argc: 1
}, {
  name: 'scratch_costume',
  argc: 1
}, {
  name: 'scratch_sound',
  argc: 1
}, {
  name: 'scratch_defblock',
  argc: 2
}, {
  name: 'scratch_global_var',
  argc: 1
}, {
  name: 'scratch_global_list',
  argc: 1
}];

/** The headers the runtime above needs. */
const C_HOST_INCLUDES = ['stdio.h', 'stdlib.h', 'string.h', 'math.h', 'ctype.h', 'time.h'];

/***/ }),

/***/ "./src/lib/sb3-creator-runtime.js":
/*!****************************************!*\
  !*** ./src/lib/sb3-creator-runtime.js ***!
  \****************************************/
/*! exports provided: RUNTIME_EXTENSIONS, RUNTIME_EXTENSION_URLS */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RUNTIME_EXTENSIONS", function() { return RUNTIME_EXTENSIONS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RUNTIME_EXTENSION_URLS", function() { return RUNTIME_EXTENSION_URLS; });
// GENERATED by scripts/gen-runtime-registry.mjs — do not edit by hand.
// Runtime/hardware extension block surface (source: github.com/CrispStrobe/extensions),
// consumed by the pluggable-driver convention in sb3Creator.js. See reference/runtime-drivers.md.
const RUNTIME_EXTENSIONS = {
  "universalgamepad": {
    "runtime": "universalgamepad",
    "ops": {
      "isConnected": {
        "kind": "boolean",
        "method": "isConnected",
        "args": []
      },
      "getControllerInfo": {
        "kind": "reporter",
        "method": "getControllerInfo",
        "args": []
      },
      "getControllerCount": {
        "kind": "reporter",
        "method": "getControllerCount",
        "args": []
      },
      "whenButtonPressed": {
        "kind": "hat",
        "method": "whenButtonPressed",
        "args": ["BUTTON"]
      },
      "isButtonPressed": {
        "kind": "boolean",
        "method": "isButtonPressed",
        "args": ["BUTTON"]
      },
      "isAnyButtonPressed": {
        "kind": "boolean",
        "method": "isAnyButtonPressed",
        "args": []
      },
      "getStickValue": {
        "kind": "reporter",
        "method": "getStickValue",
        "args": ["STICK", "AXIS"]
      },
      "getStickDirection": {
        "kind": "reporter",
        "method": "getStickDirection",
        "args": ["STICK"]
      },
      "getStickMagnitude": {
        "kind": "reporter",
        "method": "getStickMagnitude",
        "args": ["STICK"]
      },
      "getCursorX": {
        "kind": "reporter",
        "method": "getCursorX",
        "args": []
      },
      "getCursorY": {
        "kind": "reporter",
        "method": "getCursorY",
        "args": []
      },
      "setCursorPosition": {
        "kind": "command",
        "method": "setCursorPosition",
        "args": ["X", "Y"]
      },
      "resetCursor": {
        "kind": "command",
        "method": "resetCursor",
        "args": []
      },
      "setCursorSensitivity": {
        "kind": "command",
        "method": "setCursorSensitivity",
        "args": ["SENSITIVITY"]
      },
      "vibrate": {
        "kind": "command",
        "method": "vibrate",
        "args": ["DURATION", "INTENSITY"]
      },
      "vibratePattern": {
        "kind": "command",
        "method": "vibratePattern",
        "args": ["WEAK", "STRONG", "DURATION"]
      },
      "stopVibration": {
        "kind": "command",
        "method": "stopVibration",
        "args": []
      },
      "setDeadzone": {
        "kind": "command",
        "method": "setDeadzone",
        "args": ["DEADZONE"]
      },
      "showDebugInfo": {
        "kind": "command",
        "method": "showDebugInfo",
        "args": []
      },
      "getDebugStats": {
        "kind": "reporter",
        "method": "getDebugStats",
        "args": ["STAT"]
      }
    }
  },
  "legoboostunified": {
    "runtime": "legoboostunified",
    "ops": {
      "setConnectionType": {
        "kind": "command",
        "method": "setConnectionType",
        "args": ["TYPE"]
      },
      "setBridgeURL": {
        "kind": "command",
        "method": "setBridgeURL",
        "args": ["URL"]
      },
      "connect": {
        "kind": "command",
        "method": "connect",
        "args": []
      },
      "disconnect": {
        "kind": "command",
        "method": "disconnect",
        "args": []
      },
      "isConnected": {
        "kind": "boolean",
        "method": "isConnected",
        "args": []
      },
      "setDebugLevel": {
        "kind": "command",
        "method": "setDebugLevel",
        "args": ["LEVEL"]
      },
      "enableDebug": {
        "kind": "command",
        "method": "enableDebug",
        "args": ["ENABLED"]
      },
      "motorOn": {
        "kind": "command",
        "method": "motorOn",
        "args": ["MOTOR_ID"]
      },
      "motorOff": {
        "kind": "command",
        "method": "motorOff",
        "args": ["MOTOR_ID"]
      },
      "motorOnFor": {
        "kind": "command",
        "method": "motorOnFor",
        "args": ["MOTOR_ID", "TIME"]
      },
      "motorOnForDegrees": {
        "kind": "command",
        "method": "motorOnForDegrees",
        "args": ["MOTOR_ID", "DEGREES"]
      },
      "setMotorPower": {
        "kind": "command",
        "method": "setMotorPower",
        "args": ["MOTOR_ID", "POWER"]
      },
      "setMotorDirection": {
        "kind": "command",
        "method": "setMotorDirection",
        "args": ["MOTOR_ID", "MOTOR_DIRECTION"]
      },
      "setMotorStopAction": {
        "kind": "command",
        "method": "setMotorStopAction",
        "args": ["MOTOR_ID", "ACTION"]
      },
      "setMotorAcceleration": {
        "kind": "command",
        "method": "setMotorAcceleration",
        "args": ["MOTOR_ID", "TIME"]
      },
      "setMotorDeceleration": {
        "kind": "command",
        "method": "setMotorDeceleration",
        "args": ["MOTOR_ID", "TIME"]
      },
      "resetMotorPosition": {
        "kind": "command",
        "method": "resetMotorPosition",
        "args": ["MOTOR_ID", "POSITION"]
      },
      "getMotorPosition": {
        "kind": "reporter",
        "method": "getMotorPosition",
        "args": ["MOTOR_ID"]
      },
      "whenColor": {
        "kind": "hat",
        "method": "whenColor",
        "args": ["PORT", "COLOR"]
      },
      "seeingColor": {
        "kind": "boolean",
        "method": "seeingColor",
        "args": ["PORT", "COLOR"]
      },
      "getDistance": {
        "kind": "reporter",
        "method": "getDistance",
        "args": ["PORT"]
      },
      "getReflection": {
        "kind": "reporter",
        "method": "getReflection",
        "args": ["PORT"]
      },
      "getForce": {
        "kind": "reporter",
        "method": "getForce",
        "args": ["PORT"]
      },
      "whenForceSensorPressed": {
        "kind": "hat",
        "method": "whenForceSensorPressed",
        "args": ["PORT"]
      },
      "isForceSensorPressed": {
        "kind": "boolean",
        "method": "isForceSensorPressed",
        "args": ["PORT"]
      },
      "whenTilted": {
        "kind": "hat",
        "method": "whenTilted",
        "args": ["TILT_DIRECTION_ANY"]
      },
      "isTilted": {
        "kind": "boolean",
        "method": "isTilted",
        "args": ["TILT_DIRECTION_ANY"]
      },
      "getTiltAngle": {
        "kind": "reporter",
        "method": "getTiltAngle",
        "args": ["TILT_DIRECTION"]
      },
      "setLightHue": {
        "kind": "command",
        "method": "setLightHue",
        "args": ["HUE"]
      },
      "shutdown": {
        "kind": "command",
        "method": "shutdown",
        "args": []
      },
      "whenButtonPressed": {
        "kind": "hat",
        "method": "whenButtonPressed",
        "args": []
      },
      "isButtonPressed": {
        "kind": "boolean",
        "method": "isButtonPressed",
        "args": []
      },
      "getBatteryLevel": {
        "kind": "reporter",
        "method": "getBatteryLevel",
        "args": []
      },
      "getFirmwareVersion": {
        "kind": "reporter",
        "method": "getFirmwareVersion",
        "args": []
      },
      "getRSSI": {
        "kind": "reporter",
        "method": "getRSSI",
        "args": []
      },
      "whenBatteryLow": {
        "kind": "hat",
        "method": "whenBatteryLow",
        "args": []
      },
      "whenMotorOverloaded": {
        "kind": "hat",
        "method": "whenMotorOverloaded",
        "args": []
      }
    }
  },
  "legopoweredup": {
    "runtime": "legopoweredup",
    "ops": {
      "setConnectionType": {
        "kind": "command",
        "method": "setConnectionType",
        "args": ["TYPE"]
      },
      "setBridgeURL": {
        "kind": "command",
        "method": "setBridgeURL",
        "args": ["URL"]
      },
      "connect": {
        "kind": "command",
        "method": "connect",
        "args": []
      },
      "disconnect": {
        "kind": "command",
        "method": "disconnect",
        "args": []
      },
      "isConnected": {
        "kind": "boolean",
        "method": "isConnected",
        "args": []
      },
      "getHubType": {
        "kind": "reporter",
        "method": "getHubType",
        "args": []
      },
      "getConnectedDevices": {
        "kind": "reporter",
        "method": "getConnectedDevices",
        "args": []
      },
      "getDeviceOnPort": {
        "kind": "reporter",
        "method": "getDeviceOnPort",
        "args": ["PORT"]
      },
      "setDebugLevel": {
        "kind": "command",
        "method": "setDebugLevel",
        "args": ["LEVEL"]
      },
      "enableDebug": {
        "kind": "command",
        "method": "enableDebug",
        "args": ["ENABLED"]
      },
      "motorOn": {
        "kind": "command",
        "method": "motorOn",
        "args": ["PORT"]
      },
      "motorOff": {
        "kind": "command",
        "method": "motorOff",
        "args": ["PORT"]
      },
      "motorOnFor": {
        "kind": "command",
        "method": "motorOnFor",
        "args": ["PORT", "TIME"]
      },
      "motorOnForDegrees": {
        "kind": "command",
        "method": "motorOnForDegrees",
        "args": ["PORT", "DEGREES"]
      },
      "setMotorPower": {
        "kind": "command",
        "method": "setMotorPower",
        "args": ["PORT", "POWER"]
      },
      "setMotorDirection": {
        "kind": "command",
        "method": "setMotorDirection",
        "args": ["PORT", "DIRECTION"]
      },
      "setMotorStopAction": {
        "kind": "command",
        "method": "setMotorStopAction",
        "args": ["PORT", "ACTION"]
      },
      "setMotorAcceleration": {
        "kind": "command",
        "method": "setMotorAcceleration",
        "args": ["PORT", "TIME"]
      },
      "setMotorDeceleration": {
        "kind": "command",
        "method": "setMotorDeceleration",
        "args": ["PORT", "TIME"]
      },
      "resetMotorPosition": {
        "kind": "command",
        "method": "resetMotorPosition",
        "args": ["PORT", "POSITION"]
      },
      "getMotorPosition": {
        "kind": "reporter",
        "method": "getMotorPosition",
        "args": ["PORT"]
      },
      "whenColor": {
        "kind": "hat",
        "method": "whenColor",
        "args": ["PORT", "COLOR"]
      },
      "seeingColor": {
        "kind": "boolean",
        "method": "seeingColor",
        "args": ["PORT", "COLOR"]
      },
      "getColor": {
        "kind": "reporter",
        "method": "getColor",
        "args": ["PORT"]
      },
      "getDistance": {
        "kind": "reporter",
        "method": "getDistance",
        "args": ["PORT"]
      },
      "getReflection": {
        "kind": "reporter",
        "method": "getReflection",
        "args": ["PORT"]
      },
      "getForce": {
        "kind": "reporter",
        "method": "getForce",
        "args": ["PORT"]
      },
      "whenForceSensorPressed": {
        "kind": "hat",
        "method": "whenForceSensorPressed",
        "args": ["PORT"]
      },
      "isForceSensorPressed": {
        "kind": "boolean",
        "method": "isForceSensorPressed",
        "args": ["PORT"]
      },
      "whenTilted": {
        "kind": "hat",
        "method": "whenTilted",
        "args": ["DIRECTION"]
      },
      "isTilted": {
        "kind": "boolean",
        "method": "isTilted",
        "args": ["DIRECTION"]
      },
      "getTiltAngle": {
        "kind": "reporter",
        "method": "getTiltAngle",
        "args": ["DIRECTION"]
      },
      "setHubLED": {
        "kind": "command",
        "method": "setHubLED",
        "args": ["HUE"]
      },
      "setLEDBrightness": {
        "kind": "command",
        "method": "setLEDBrightness",
        "args": ["PORT", "BRIGHTNESS"]
      },
      "setMatrixPixel": {
        "kind": "command",
        "method": "setMatrixPixel",
        "args": ["PORT", "INDEX", "COLOR"]
      },
      "setMatrixAll": {
        "kind": "command",
        "method": "setMatrixAll",
        "args": ["PORT", "COLOR"]
      },
      "clearMatrix": {
        "kind": "command",
        "method": "clearMatrix",
        "args": ["PORT"]
      },
      "shutdown": {
        "kind": "command",
        "method": "shutdown",
        "args": []
      },
      "whenButtonPressed": {
        "kind": "hat",
        "method": "whenButtonPressed",
        "args": []
      },
      "isButtonPressed": {
        "kind": "boolean",
        "method": "isButtonPressed",
        "args": []
      },
      "getBatteryLevel": {
        "kind": "reporter",
        "method": "getBatteryLevel",
        "args": []
      },
      "getFirmwareVersion": {
        "kind": "reporter",
        "method": "getFirmwareVersion",
        "args": []
      },
      "getRSSI": {
        "kind": "reporter",
        "method": "getRSSI",
        "args": []
      },
      "whenBatteryLow": {
        "kind": "hat",
        "method": "whenBatteryLow",
        "args": []
      },
      "whenMotorOverloaded": {
        "kind": "hat",
        "method": "whenMotorOverloaded",
        "args": []
      }
    }
  },
  "wedo2unified": {
    "runtime": "wedo2unified",
    "ops": {
      "setConnectionType": {
        "kind": "command",
        "method": "setConnectionType",
        "args": ["TYPE"]
      },
      "connect": {
        "kind": "command",
        "method": "connect",
        "args": []
      },
      "disconnect": {
        "kind": "command",
        "method": "disconnect",
        "args": []
      },
      "isConnected": {
        "kind": "boolean",
        "method": "isConnected",
        "args": []
      },
      "setDebugLevel": {
        "kind": "command",
        "method": "setDebugLevel",
        "args": ["LEVEL"]
      },
      "motorOn": {
        "kind": "command",
        "method": "motorOn",
        "args": ["PORT"]
      },
      "motorOff": {
        "kind": "command",
        "method": "motorOff",
        "args": ["PORT"]
      },
      "setMotorPower": {
        "kind": "command",
        "method": "setMotorPower",
        "args": ["PORT", "POWER"]
      },
      "setMotorDirection": {
        "kind": "command",
        "method": "setMotorDirection",
        "args": ["PORT", "DIRECTION"]
      },
      "getDistance": {
        "kind": "reporter",
        "method": "getDistance",
        "args": []
      },
      "getTiltAngle": {
        "kind": "reporter",
        "method": "getTiltAngle",
        "args": ["DIRECTION"]
      },
      "whenTilted": {
        "kind": "hat",
        "method": "whenTilted",
        "args": ["DIRECTION"]
      },
      "isTilted": {
        "kind": "boolean",
        "method": "isTilted",
        "args": ["DIRECTION"]
      },
      "setLED": {
        "kind": "command",
        "method": "setLED",
        "args": ["HUE"]
      },
      "playNote": {
        "kind": "command",
        "method": "playNote",
        "args": ["NOTE", "DURATION"]
      },
      "whenButtonPressed": {
        "kind": "hat",
        "method": "whenButtonPressed",
        "args": []
      },
      "isButtonPressed": {
        "kind": "boolean",
        "method": "isButtonPressed",
        "args": []
      },
      "getBatteryLevel": {
        "kind": "reporter",
        "method": "getBatteryLevel",
        "args": []
      }
    }
  },
  "legospikeprimeBLE": {
    "runtime": "legospikeprimeBLE",
    "ops": {
      "isConnected": {
        "kind": "boolean",
        "method": "isConnected",
        "args": []
      },
      "getHubType": {
        "kind": "reporter",
        "method": "getHubType",
        "args": []
      },
      "enableStreamingMode": {
        "kind": "command",
        "method": "enableStreamingMode",
        "args": []
      },
      "disableStreamingMode": {
        "kind": "command",
        "method": "disableStreamingMode",
        "args": []
      },
      "transpileProject": {
        "kind": "command",
        "method": "transpileProject",
        "args": []
      },
      "showCode": {
        "kind": "command",
        "method": "showCode",
        "args": []
      },
      "downloadCode": {
        "kind": "command",
        "method": "downloadCode",
        "args": []
      },
      "setMovementMotors": {
        "kind": "command",
        "method": "setMovementMotors",
        "args": ["PORT_A", "PORT_B"]
      },
      "motorPairMove": {
        "kind": "command",
        "method": "motorPairMove",
        "args": ["STEERING", "SPEED"]
      },
      "motorPairMoveForTime": {
        "kind": "command",
        "method": "motorPairMoveForTime",
        "args": ["DIRECTION", "VALUE", "UNIT"]
      },
      "stopMovement": {
        "kind": "command",
        "method": "stopMovement",
        "args": []
      },
      "motorRun": {
        "kind": "command",
        "method": "motorRun",
        "args": ["PORT", "DIRECTION"]
      },
      "motorRunForTime": {
        "kind": "command",
        "method": "motorRunForTime",
        "args": ["PORT", "DIRECTION", "VALUE", "UNIT"]
      },
      "motorStop": {
        "kind": "command",
        "method": "motorStop",
        "args": ["PORT"]
      },
      "getMotorPosition": {
        "kind": "reporter",
        "method": "getMotorPosition",
        "args": ["PORT"]
      },
      "getMotorSpeed": {
        "kind": "reporter",
        "method": "getMotorSpeed",
        "args": ["PORT"]
      },
      "resetMotorPosition": {
        "kind": "command",
        "method": "resetMotorPosition",
        "args": ["PORT", "POSITION"]
      },
      "displayShowImage": {
        "kind": "command",
        "method": "displayShowImage",
        "args": ["IMAGE"]
      },
      "displayWrite": {
        "kind": "command",
        "method": "displayWrite",
        "args": ["TEXT"]
      },
      "displaySetPixel": {
        "kind": "command",
        "method": "displaySetPixel",
        "args": ["X", "Y", "BRIGHTNESS"]
      },
      "displayClear": {
        "kind": "command",
        "method": "displayClear",
        "args": []
      },
      "playBeep": {
        "kind": "command",
        "method": "playBeep",
        "args": ["FREQUENCY", "DURATION"]
      },
      "playNote": {
        "kind": "command",
        "method": "playNote",
        "args": ["NOTE", "SECS"]
      },
      "getColorSensorColor": {
        "kind": "reporter",
        "method": "getColorSensorColor",
        "args": ["PORT"]
      },
      "getDistanceSensor": {
        "kind": "reporter",
        "method": "getDistanceSensor",
        "args": ["PORT"]
      },
      "getForceSensor": {
        "kind": "reporter",
        "method": "getForceSensor",
        "args": ["PORT"]
      },
      "isForceSensorPressed": {
        "kind": "boolean",
        "method": "isForceSensorPressed",
        "args": ["PORT"]
      },
      "getYaw": {
        "kind": "reporter",
        "method": "getYaw",
        "args": []
      },
      "getPitch": {
        "kind": "reporter",
        "method": "getPitch",
        "args": []
      },
      "getRoll": {
        "kind": "reporter",
        "method": "getRoll",
        "args": []
      },
      "resetYaw": {
        "kind": "command",
        "method": "resetYaw",
        "args": []
      },
      "presetYaw": {
        "kind": "command",
        "method": "presetYaw",
        "args": ["ANGLE"]
      },
      "getBattery": {
        "kind": "reporter",
        "method": "getBattery",
        "args": []
      },
      "runPythonCode": {
        "kind": "command",
        "method": "runPythonCode",
        "args": ["CODE"]
      }
    }
  },
  "spikeprimeble": {
    "runtime": "spikeprimeble",
    "ops": {
      "connectHub": {
        "kind": "command",
        "method": "connectHub",
        "args": []
      },
      "disconnectHub": {
        "kind": "command",
        "method": "disconnectHub",
        "args": []
      },
      "isConnected": {
        "kind": "boolean",
        "method": "isConnected",
        "args": []
      },
      "startMotor": {
        "kind": "command",
        "method": "startMotor",
        "args": ["PORT", "SPEED"]
      },
      "stopMotor": {
        "kind": "command",
        "method": "stopMotor",
        "args": ["PORT", "ACTION"]
      },
      "getMotorPosition": {
        "kind": "reporter",
        "method": "getMotorPosition",
        "args": ["PORT"]
      },
      "setLightMatrixPixel": {
        "kind": "command",
        "method": "setLightMatrixPixel",
        "args": ["PORT", "X", "Y", "BRIGHTNESS"]
      },
      "getDistance": {
        "kind": "reporter",
        "method": "getDistance",
        "args": ["PORT"]
      },
      "isForceSensorPressed": {
        "kind": "boolean",
        "method": "isForceSensorPressed",
        "args": ["PORT"]
      },
      "getForceSensorValue": {
        "kind": "reporter",
        "method": "getForceSensorValue",
        "args": ["PORT"]
      },
      "getColor": {
        "kind": "reporter",
        "method": "getColor",
        "args": ["PORT"]
      },
      "getOrientation": {
        "kind": "reporter",
        "method": "getOrientation",
        "args": ["AXIS"]
      },
      "getAcceleration": {
        "kind": "reporter",
        "method": "getAcceleration",
        "args": ["AXIS"]
      },
      "getFaceUp": {
        "kind": "reporter",
        "method": "getFaceUp",
        "args": []
      },
      "getBatteryLevel": {
        "kind": "reporter",
        "method": "getBatteryLevel",
        "args": []
      }
    }
  },
  "spikeprimeBTC": {
    "runtime": "spikeprimeBTC",
    "ops": {
      "setMovementMotors": {
        "kind": "command",
        "method": "setMovementMotors",
        "args": ["PORT_A", "PORT_B"]
      },
      "moveForward": {
        "kind": "command",
        "method": "moveForward",
        "args": ["DIRECTION", "VALUE", "UNIT"]
      },
      "steer": {
        "kind": "command",
        "method": "steer",
        "args": ["STEERING"]
      },
      "startTank": {
        "kind": "command",
        "method": "startTank",
        "args": ["LEFT_SPEED", "RIGHT_SPEED"]
      },
      "setMovementSpeed": {
        "kind": "command",
        "method": "setMovementSpeed",
        "args": ["SPEED"]
      },
      "stopMovement": {
        "kind": "command",
        "method": "stopMovement",
        "args": []
      },
      "motorRunFor": {
        "kind": "command",
        "method": "motorRunFor",
        "args": ["PORT", "DIRECTION", "VALUE", "UNIT"]
      },
      "motorRunToPosition": {
        "kind": "command",
        "method": "motorRunToPosition",
        "args": ["PORT", "POSITION"]
      },
      "motorStart": {
        "kind": "command",
        "method": "motorStart",
        "args": ["PORT", "DIRECTION"]
      },
      "motorStop": {
        "kind": "command",
        "method": "motorStop",
        "args": ["PORT"]
      },
      "motorSetSpeed": {
        "kind": "command",
        "method": "motorSetSpeed",
        "args": ["PORT", "SPEED"]
      },
      "motorSetStopAction": {
        "kind": "command",
        "method": "motorSetStopAction",
        "args": ["PORT", "ACTION"]
      },
      "getPosition": {
        "kind": "reporter",
        "method": "getPosition",
        "args": ["PORT"]
      },
      "getRelativePosition": {
        "kind": "reporter",
        "method": "getRelativePosition",
        "args": ["PORT"]
      },
      "getAbsolutePosition": {
        "kind": "reporter",
        "method": "getAbsolutePosition",
        "args": ["PORT"]
      },
      "getSpeed": {
        "kind": "reporter",
        "method": "getSpeed",
        "args": ["PORT"]
      },
      "resetMotorPosition": {
        "kind": "command",
        "method": "resetMotorPosition",
        "args": ["PORT", "POSITION"]
      },
      "displayText": {
        "kind": "command",
        "method": "displayText",
        "args": ["TEXT"]
      },
      "displayImage": {
        "kind": "command",
        "method": "displayImage",
        "args": ["MATRIX"]
      },
      "displayPattern": {
        "kind": "command",
        "method": "displayPattern",
        "args": ["PATTERN"]
      },
      "displayClear": {
        "kind": "command",
        "method": "displayClear",
        "args": []
      },
      "setPixel": {
        "kind": "command",
        "method": "setPixel",
        "args": ["X", "Y", "BRIGHTNESS"]
      },
      "rotateDisplay": {
        "kind": "command",
        "method": "rotateDisplay",
        "args": ["ANGLE"]
      },
      "setCenterButtonColor": {
        "kind": "command",
        "method": "setCenterButtonColor",
        "args": ["COLOR"]
      },
      "getAngle": {
        "kind": "reporter",
        "method": "getAngle",
        "args": ["AXIS"]
      },
      "getGyroRate": {
        "kind": "reporter",
        "method": "getGyroRate",
        "args": ["AXIS"]
      },
      "getFilteredGyroRate": {
        "kind": "reporter",
        "method": "getFilteredGyroRate",
        "args": ["AXIS"]
      },
      "getAcceleration": {
        "kind": "reporter",
        "method": "getAcceleration",
        "args": ["AXIS"]
      },
      "getFilteredAcceleration": {
        "kind": "reporter",
        "method": "getFilteredAcceleration",
        "args": ["AXIS"]
      },
      "resetYaw": {
        "kind": "command",
        "method": "resetYaw",
        "args": []
      },
      "presetYaw": {
        "kind": "command",
        "method": "presetYaw",
        "args": ["ANGLE"]
      },
      "setMatrix3x3ColorGrid": {
        "kind": "command",
        "method": "setMatrix3x3ColorGrid",
        "args": ["PORT", "P1", "P2", "P3", "P4", "P5", "P6", "P7", "P8", "P9"]
      },
      "setMatrix3x3Custom": {
        "kind": "command",
        "method": "setMatrix3x3Custom",
        "args": ["PORT", "PATTERN"]
      },
      "setMatrix3x3SolidColor": {
        "kind": "command",
        "method": "setMatrix3x3SolidColor",
        "args": ["PORT", "COLOR", "BRIGHTNESS"]
      },
      "clearMatrix3x3": {
        "kind": "command",
        "method": "clearMatrix3x3",
        "args": ["PORT"]
      },
      "whenGesture": {
        "kind": "hat",
        "method": "whenGesture",
        "args": ["GESTURE"]
      },
      "isGesture": {
        "kind": "boolean",
        "method": "isGesture",
        "args": ["GESTURE"]
      },
      "getOrientation": {
        "kind": "reporter",
        "method": "getOrientation",
        "args": []
      },
      "playHubSound": {
        "kind": "command",
        "method": "playHubSound",
        "args": ["SOUND"]
      },
      "playBeep": {
        "kind": "command",
        "method": "playBeep",
        "args": ["FREQUENCY", "DURATION"]
      },
      "playNote": {
        "kind": "command",
        "method": "playNote",
        "args": ["NOTE", "SECS"]
      },
      "playWaveBeep": {
        "kind": "command",
        "method": "playWaveBeep",
        "args": ["WAVEFORM", "FREQUENCY", "DURATION"]
      },
      "setVolume": {
        "kind": "command",
        "method": "setVolume",
        "args": ["VOLUME"]
      },
      "stopSound": {
        "kind": "command",
        "method": "stopSound",
        "args": []
      },
      "getBatteryLevel": {
        "kind": "reporter",
        "method": "getBatteryLevel",
        "args": []
      },
      "getBatteryTemperature": {
        "kind": "reporter",
        "method": "getBatteryTemperature",
        "args": []
      },
      "getHubTemperature": {
        "kind": "reporter",
        "method": "getHubTemperature",
        "args": []
      },
      "getHubCurrent": {
        "kind": "reporter",
        "method": "getHubCurrent",
        "args": []
      },
      "getHubVoltage": {
        "kind": "reporter",
        "method": "getHubVoltage",
        "args": []
      },
      "getTimer": {
        "kind": "reporter",
        "method": "getTimer",
        "args": []
      },
      "resetTimer": {
        "kind": "command",
        "method": "resetTimer",
        "args": []
      },
      "getDistance": {
        "kind": "reporter",
        "method": "getDistance",
        "args": ["PORT"]
      },
      "setDistanceLights": {
        "kind": "command",
        "method": "setDistanceLights",
        "args": ["PORT", "TL", "TR", "BL", "BR"]
      },
      "getColor": {
        "kind": "reporter",
        "method": "getColor",
        "args": ["PORT"]
      },
      "getReflection": {
        "kind": "reporter",
        "method": "getReflection",
        "args": ["PORT"]
      },
      "getAmbientLight": {
        "kind": "reporter",
        "method": "getAmbientLight",
        "args": ["PORT"]
      },
      "getForce": {
        "kind": "reporter",
        "method": "getForce",
        "args": ["PORT"]
      },
      "isForceSensorPressed": {
        "kind": "boolean",
        "method": "isForceSensorPressed",
        "args": ["PORT"]
      },
      "whenColor": {
        "kind": "hat",
        "method": "whenColor",
        "args": ["PORT", "COLOR"]
      },
      "isColor": {
        "kind": "boolean",
        "method": "isColor",
        "args": ["PORT", "COLOR"]
      },
      "whenForceSensor": {
        "kind": "hat",
        "method": "whenForceSensor",
        "args": ["PORT", "STATE"]
      },
      "isButtonPressed": {
        "kind": "boolean",
        "method": "isButtonPressed",
        "args": ["BUTTON"]
      },
      "whenButtonPressed": {
        "kind": "hat",
        "method": "whenButtonPressed",
        "args": ["BUTTON"]
      },
      "writeLogFile": {
        "kind": "command",
        "method": "writeLogFile",
        "args": ["TEXT", "FILENAME"]
      },
      "readLogFile": {
        "kind": "reporter",
        "method": "readLogFile",
        "args": ["FILENAME"]
      },
      "deleteLogFile": {
        "kind": "command",
        "method": "deleteLogFile",
        "args": ["FILENAME"]
      },
      "listFiles": {
        "kind": "reporter",
        "method": "listFiles",
        "args": []
      },
      "runReplCommand": {
        "kind": "command",
        "method": "runReplCommand",
        "args": ["CODE"]
      },
      "getReplOutput": {
        "kind": "reporter",
        "method": "getReplOutput",
        "args": []
      },
      "clearReplOutput": {
        "kind": "command",
        "method": "clearReplOutput",
        "args": []
      },
      "getReplHistory": {
        "kind": "reporter",
        "method": "getReplHistory",
        "args": ["INDEX"]
      },
      "runPythonCommand": {
        "kind": "command",
        "method": "runPythonCommand",
        "args": ["CODE"]
      },
      "runHubCommand": {
        "kind": "command",
        "method": "runHubCommand",
        "args": ["CODE"]
      },
      "exitScript": {
        "kind": "command",
        "method": "exitScript",
        "args": []
      }
    }
  },
  "spikeprimeBridge": {
    "runtime": "spikeprimeBridge",
    "ops": {
      "connectHub": {
        "kind": "command",
        "method": "connectHub",
        "args": ["URL"]
      },
      "disconnectHub": {
        "kind": "command",
        "method": "disconnectHub",
        "args": []
      },
      "isConnected": {
        "kind": "boolean",
        "method": "isConnected",
        "args": []
      },
      "motorRunFor": {
        "kind": "command",
        "method": "motorRunFor",
        "args": ["PORT", "DIRECTION", "VALUE", "UNIT"]
      },
      "motorStart": {
        "kind": "command",
        "method": "motorStart",
        "args": ["PORT", "DIRECTION"]
      },
      "motorStop": {
        "kind": "command",
        "method": "motorStop",
        "args": ["PORT"]
      },
      "motorSetSpeed": {
        "kind": "command",
        "method": "motorSetSpeed",
        "args": ["PORT", "SPEED"]
      },
      "getPosition": {
        "kind": "reporter",
        "method": "getPosition",
        "args": ["PORT"]
      },
      "displayText": {
        "kind": "command",
        "method": "displayText",
        "args": ["TEXT"]
      },
      "displayImage": {
        "kind": "command",
        "method": "displayImage",
        "args": ["MATRIX"]
      },
      "displayPattern": {
        "kind": "command",
        "method": "displayPattern",
        "args": ["PATTERN"]
      },
      "displayClear": {
        "kind": "command",
        "method": "displayClear",
        "args": []
      },
      "setPixel": {
        "kind": "command",
        "method": "setPixel",
        "args": ["X", "Y", "BRIGHTNESS"]
      },
      "getAngle": {
        "kind": "reporter",
        "method": "getAngle",
        "args": ["AXIS"]
      },
      "getAcceleration": {
        "kind": "reporter",
        "method": "getAcceleration",
        "args": ["AXIS"]
      },
      "resetYaw": {
        "kind": "command",
        "method": "resetYaw",
        "args": []
      },
      "getDistance": {
        "kind": "reporter",
        "method": "getDistance",
        "args": ["PORT"]
      },
      "getColor": {
        "kind": "reporter",
        "method": "getColor",
        "args": ["PORT"]
      },
      "getForce": {
        "kind": "reporter",
        "method": "getForce",
        "args": ["PORT"]
      },
      "isForceSensorPressed": {
        "kind": "boolean",
        "method": "isForceSensorPressed",
        "args": ["PORT"]
      },
      "whenGesture": {
        "kind": "hat",
        "method": "whenGesture",
        "args": ["GESTURE"]
      },
      "playBeep": {
        "kind": "command",
        "method": "playBeep",
        "args": ["FREQUENCY", "DURATION"]
      },
      "stopSound": {
        "kind": "command",
        "method": "stopSound",
        "args": []
      },
      "getBatteryLevel": {
        "kind": "reporter",
        "method": "getBatteryLevel",
        "args": []
      },
      "getTimer": {
        "kind": "reporter",
        "method": "getTimer",
        "args": []
      },
      "resetTimer": {
        "kind": "command",
        "method": "resetTimer",
        "args": []
      },
      "runPythonCommand": {
        "kind": "command",
        "method": "runPythonCommand",
        "args": ["CODE"]
      },
      "getReplOutput": {
        "kind": "reporter",
        "method": "getReplOutput",
        "args": []
      },
      "clearReplOutput": {
        "kind": "command",
        "method": "clearReplOutput",
        "args": []
      }
    }
  },
  "ev3comprehensive": {
    "runtime": "ev3comprehensive",
    "ops": {
      "setMode": {
        "kind": "command",
        "method": "setMode",
        "args": ["MODE"]
      },
      "connect": {
        "kind": "command",
        "method": "connect",
        "args": ["PARAM"]
      },
      "disconnect": {
        "kind": "command",
        "method": "disconnect",
        "args": []
      },
      "isConnected": {
        "kind": "boolean",
        "method": "isConnected",
        "args": []
      },
      "setBridgeHost": {
        "kind": "command",
        "method": "setBridgeHost",
        "args": ["URL"]
      },
      "setBridgePort": {
        "kind": "command",
        "method": "setBridgePort",
        "args": ["PORT"]
      },
      "enableBridgeSSL": {
        "kind": "command",
        "method": "enableBridgeSSL",
        "args": []
      },
      "disableBridgeSSL": {
        "kind": "command",
        "method": "disableBridgeSSL",
        "args": []
      },
      "setBridgeAuthToken": {
        "kind": "command",
        "method": "setBridgeAuthToken",
        "args": ["TOKEN"]
      },
      "clearBridgeAuthToken": {
        "kind": "command",
        "method": "clearBridgeAuthToken",
        "args": []
      },
      "testBridgeConnection": {
        "kind": "reporter",
        "method": "testBridgeConnection",
        "args": []
      },
      "setEV3IP": {
        "kind": "command",
        "method": "setEV3IP",
        "args": ["IP"]
      },
      "setEV3Port": {
        "kind": "command",
        "method": "setEV3Port",
        "args": ["PORT"]
      },
      "testConnection": {
        "kind": "reporter",
        "method": "testConnection",
        "args": []
      },
      "setLMSApiUrl": {
        "kind": "command",
        "method": "setLMSApiUrl",
        "args": ["URL", "PORT"]
      },
      "testCompiler": {
        "kind": "reporter",
        "method": "testCompiler",
        "args": []
      },
      "transpileToLMS": {
        "kind": "command",
        "method": "transpileToLMS",
        "args": []
      },
      "showLMSCode": {
        "kind": "command",
        "method": "showLMSCode",
        "args": []
      },
      "downloadLMSCode": {
        "kind": "command",
        "method": "downloadLMSCode",
        "args": []
      },
      "compileToRBF": {
        "kind": "command",
        "method": "compileToRBF",
        "args": []
      },
      "showRBFCode": {
        "kind": "command",
        "method": "showRBFCode",
        "args": []
      },
      "downloadRBF": {
        "kind": "command",
        "method": "downloadRBF",
        "args": []
      },
      "uploadAndRun": {
        "kind": "command",
        "method": "uploadAndRun",
        "args": []
      },
      "showDebugLog": {
        "kind": "command",
        "method": "showDebugLog",
        "args": []
      },
      "motorRun": {
        "kind": "command",
        "method": "motorRun",
        "args": ["PORT", "POWER"]
      },
      "motorRunTime": {
        "kind": "command",
        "method": "motorRunTime",
        "args": ["PORT", "TIME", "POWER"]
      },
      "motorRunRotations": {
        "kind": "command",
        "method": "motorRunRotations",
        "args": ["PORT", "ROTATIONS", "POWER"]
      },
      "motorRunDegrees": {
        "kind": "command",
        "method": "motorRunDegrees",
        "args": ["PORT", "DEGREES", "POWER"]
      },
      "motorStop": {
        "kind": "command",
        "method": "motorStop",
        "args": ["PORT", "BRAKE"]
      },
      "motorReset": {
        "kind": "command",
        "method": "motorReset",
        "args": ["PORT"]
      },
      "motorPolarity": {
        "kind": "command",
        "method": "motorPolarity",
        "args": ["PORT", "POLARITY"]
      },
      "tankDrive": {
        "kind": "command",
        "method": "tankDrive",
        "args": ["LEFT", "RIGHT", "VALUE", "UNIT"]
      },
      "steerDrive": {
        "kind": "command",
        "method": "steerDrive",
        "args": ["STEERING", "SPEED", "VALUE", "UNIT"]
      },
      "motorPosition": {
        "kind": "reporter",
        "method": "motorPosition",
        "args": ["PORT"]
      },
      "motorSpeed": {
        "kind": "reporter",
        "method": "motorSpeed",
        "args": ["PORT"]
      },
      "touchSensor": {
        "kind": "boolean",
        "method": "touchSensor",
        "args": ["PORT"]
      },
      "touchSensorBumped": {
        "kind": "boolean",
        "method": "touchSensorBumped",
        "args": ["PORT"]
      },
      "colorSensor": {
        "kind": "reporter",
        "method": "colorSensor",
        "args": ["PORT", "MODE"]
      },
      "colorSensorRGB": {
        "kind": "reporter",
        "method": "colorSensorRGB",
        "args": ["PORT", "COMPONENT"]
      },
      "ultrasonicSensor": {
        "kind": "reporter",
        "method": "ultrasonicSensor",
        "args": ["PORT", "UNIT"]
      },
      "ultrasonicListen": {
        "kind": "boolean",
        "method": "ultrasonicListen",
        "args": ["PORT"]
      },
      "gyroSensor": {
        "kind": "reporter",
        "method": "gyroSensor",
        "args": ["PORT", "MODE"]
      },
      "gyroReset": {
        "kind": "command",
        "method": "gyroReset",
        "args": ["PORT"]
      },
      "irProximity": {
        "kind": "reporter",
        "method": "irProximity",
        "args": ["PORT"]
      },
      "irBeaconHeading": {
        "kind": "reporter",
        "method": "irBeaconHeading",
        "args": ["PORT", "CHANNEL"]
      },
      "irBeaconDistance": {
        "kind": "reporter",
        "method": "irBeaconDistance",
        "args": ["PORT", "CHANNEL"]
      },
      "irRemoteButton": {
        "kind": "boolean",
        "method": "irRemoteButton",
        "args": ["PORT", "CHANNEL", "BUTTON"]
      },
      "screenClear": {
        "kind": "command",
        "method": "screenClear",
        "args": []
      },
      "screenText": {
        "kind": "command",
        "method": "screenText",
        "args": ["TEXT", "X", "Y"]
      },
      "screenTextLarge": {
        "kind": "command",
        "method": "screenTextLarge",
        "args": ["TEXT", "X", "Y"]
      },
      "drawPixel": {
        "kind": "command",
        "method": "drawPixel",
        "args": ["X", "Y"]
      },
      "drawLine": {
        "kind": "command",
        "method": "drawLine",
        "args": ["X1", "Y1", "X2", "Y2"]
      },
      "drawCircle": {
        "kind": "command",
        "method": "drawCircle",
        "args": ["X", "Y", "R", "FILL"]
      },
      "drawRectangle": {
        "kind": "command",
        "method": "drawRectangle",
        "args": ["X", "Y", "W", "H", "FILL"]
      },
      "screenUpdate": {
        "kind": "command",
        "method": "screenUpdate",
        "args": []
      },
      "screenInvert": {
        "kind": "command",
        "method": "screenInvert",
        "args": []
      },
      "playTone": {
        "kind": "command",
        "method": "playTone",
        "args": ["FREQ", "DURATION"]
      },
      "playNote": {
        "kind": "command",
        "method": "playNote",
        "args": ["NOTE", "DURATION"]
      },
      "beep": {
        "kind": "command",
        "method": "beep",
        "args": []
      },
      "setVolume": {
        "kind": "command",
        "method": "setVolume",
        "args": ["VOLUME"]
      },
      "getVolume": {
        "kind": "reporter",
        "method": "getVolume",
        "args": []
      },
      "stopSound": {
        "kind": "command",
        "method": "stopSound",
        "args": []
      },
      "setLED": {
        "kind": "command",
        "method": "setLED",
        "args": ["COLOR"]
      },
      "ledAllOff": {
        "kind": "command",
        "method": "ledAllOff",
        "args": []
      },
      "buttonPressed": {
        "kind": "boolean",
        "method": "buttonPressed",
        "args": ["BUTTON"]
      },
      "waitForButton": {
        "kind": "command",
        "method": "waitForButton",
        "args": ["BUTTON"]
      },
      "batteryLevel": {
        "kind": "reporter",
        "method": "batteryLevel",
        "args": []
      },
      "batteryCurrent": {
        "kind": "reporter",
        "method": "batteryCurrent",
        "args": []
      },
      "batteryVoltage": {
        "kind": "reporter",
        "method": "batteryVoltage",
        "args": []
      },
      "freeMemory": {
        "kind": "reporter",
        "method": "freeMemory",
        "args": []
      },
      "resetTimer": {
        "kind": "command",
        "method": "resetTimer",
        "args": ["TIMER"]
      },
      "timerValue": {
        "kind": "reporter",
        "method": "timerValue",
        "args": ["TIMER"]
      },
      "waitSeconds": {
        "kind": "command",
        "method": "waitSeconds",
        "args": ["TIME"]
      },
      "waitMillis": {
        "kind": "command",
        "method": "waitMillis",
        "args": ["TIME"]
      }
    }
  },
  "legoev3direct": {
    "runtime": "legoev3direct",
    "ops": {
      "connect": {
        "kind": "command",
        "method": "connect",
        "args": []
      },
      "disconnect": {
        "kind": "command",
        "method": "disconnect",
        "args": []
      },
      "isConnected": {
        "kind": "boolean",
        "method": "isConnected",
        "args": []
      },
      "motorOn": {
        "kind": "command",
        "method": "motorOn",
        "args": ["PORTS", "POWER"]
      },
      "motorRunDegrees": {
        "kind": "command",
        "method": "motorRunDegrees",
        "args": ["PORTS", "DEGREES", "POWER", "BRAKE"]
      },
      "motorRunSeconds": {
        "kind": "command",
        "method": "motorRunSeconds",
        "args": ["PORTS", "SECONDS", "POWER", "BRAKE"]
      },
      "motorStop": {
        "kind": "command",
        "method": "motorStop",
        "args": ["PORTS", "BRAKE"]
      },
      "setMotorPolarity": {
        "kind": "command",
        "method": "setMotorPolarity",
        "args": ["PORTS", "POLARITY"]
      },
      "getMotorPosition": {
        "kind": "reporter",
        "method": "getMotorPosition",
        "args": ["PORT"]
      },
      "getMotorSpeed": {
        "kind": "reporter",
        "method": "getMotorSpeed",
        "args": ["PORT"]
      },
      "resetMotorPosition": {
        "kind": "command",
        "method": "resetMotorPosition",
        "args": ["PORTS"]
      },
      "isTouchPressed": {
        "kind": "boolean",
        "method": "isTouchPressed",
        "args": ["PORT"]
      },
      "getColor": {
        "kind": "reporter",
        "method": "getColor",
        "args": ["PORT"]
      },
      "getReflectedLight": {
        "kind": "reporter",
        "method": "getReflectedLight",
        "args": ["PORT"]
      },
      "getAmbientLight": {
        "kind": "reporter",
        "method": "getAmbientLight",
        "args": ["PORT"]
      },
      "getRGBRaw": {
        "kind": "reporter",
        "method": "getRGBRaw",
        "args": ["PORT", "COMPONENT"]
      },
      "getUltrasonicDistance": {
        "kind": "reporter",
        "method": "getUltrasonicDistance",
        "args": ["PORT"]
      },
      "getGyroAngle": {
        "kind": "reporter",
        "method": "getGyroAngle",
        "args": ["PORT"]
      },
      "getGyroRate": {
        "kind": "reporter",
        "method": "getGyroRate",
        "args": ["PORT"]
      },
      "resetGyro": {
        "kind": "command",
        "method": "resetGyro",
        "args": ["PORT"]
      },
      "getInfraredProximity": {
        "kind": "reporter",
        "method": "getInfraredProximity",
        "args": ["PORT"]
      },
      "getNXTLight": {
        "kind": "reporter",
        "method": "getNXTLight",
        "args": ["PORT"]
      },
      "getNXTSound": {
        "kind": "reporter",
        "method": "getNXTSound",
        "args": ["PORT"]
      },
      "isButtonPressed": {
        "kind": "boolean",
        "method": "isButtonPressed",
        "args": ["BUTTON"]
      },
      "setLED": {
        "kind": "command",
        "method": "setLED",
        "args": ["PATTERN"]
      },
      "playTone": {
        "kind": "command",
        "method": "playTone",
        "args": ["FREQ", "MS", "VOL"]
      },
      "playNote": {
        "kind": "command",
        "method": "playNote",
        "args": ["NOTE", "BEATS"]
      },
      "stopSound": {
        "kind": "command",
        "method": "stopSound",
        "args": []
      },
      "setVolume": {
        "kind": "command",
        "method": "setVolume",
        "args": ["VOL"]
      },
      "getVolume": {
        "kind": "reporter",
        "method": "getVolume",
        "args": []
      },
      "clearScreen": {
        "kind": "command",
        "method": "clearScreen",
        "args": []
      },
      "drawText": {
        "kind": "command",
        "method": "drawText",
        "args": ["TEXT", "X", "Y"]
      },
      "selectFont": {
        "kind": "command",
        "method": "selectFont",
        "args": ["SIZE"]
      },
      "drawPixel": {
        "kind": "command",
        "method": "drawPixel",
        "args": ["X", "Y"]
      },
      "drawLine": {
        "kind": "command",
        "method": "drawLine",
        "args": ["X1", "Y1", "X2", "Y2"]
      },
      "drawRect": {
        "kind": "command",
        "method": "drawRect",
        "args": ["FILL", "X", "Y", "W", "H"]
      },
      "drawCircle": {
        "kind": "command",
        "method": "drawCircle",
        "args": ["FILL", "X", "Y", "R"]
      },
      "invertRect": {
        "kind": "command",
        "method": "invertRect",
        "args": ["X", "Y", "W", "H"]
      },
      "wait": {
        "kind": "command",
        "method": "wait",
        "args": ["MS"]
      },
      "readTimer": {
        "kind": "reporter",
        "method": "readTimer",
        "args": []
      },
      "getBattery": {
        "kind": "reporter",
        "method": "getBattery",
        "args": []
      }
    }
  },
  "legonxt": {
    "runtime": "legonxt",
    "ops": {
      "setConnectionMode": {
        "kind": "command",
        "method": "setConnectionMode",
        "args": ["MODE"]
      },
      "getConnectionMode": {
        "kind": "reporter",
        "method": "getConnectionMode",
        "args": []
      },
      "connect": {
        "kind": "command",
        "method": "connect",
        "args": ["PARAM"]
      },
      "disconnect": {
        "kind": "command",
        "method": "disconnect",
        "args": []
      },
      "isConnected": {
        "kind": "boolean",
        "method": "isConnected",
        "args": []
      },
      "motorOn": {
        "kind": "command",
        "method": "motorOn",
        "args": ["PORT", "POWER"]
      },
      "motorRunDegrees": {
        "kind": "command",
        "method": "motorRunDegrees",
        "args": ["PORT", "POWER", "DEGREES"]
      },
      "motorRunRotations": {
        "kind": "command",
        "method": "motorRunRotations",
        "args": ["PORT", "POWER", "ROTATIONS"]
      },
      "motorStop": {
        "kind": "command",
        "method": "motorStop",
        "args": ["PORT", "ACTION"]
      },
      "getMotorPosition": {
        "kind": "reporter",
        "method": "getMotorPosition",
        "args": ["PORT"]
      },
      "resetMotorPosition": {
        "kind": "command",
        "method": "resetMotorPosition",
        "args": ["PORT"]
      },
      "getMotorPower": {
        "kind": "reporter",
        "method": "getMotorPower",
        "args": ["PORT"]
      },
      "getMotorMode": {
        "kind": "reporter",
        "method": "getMotorMode",
        "args": ["PORT"]
      },
      "getMotorRegulationMode": {
        "kind": "reporter",
        "method": "getMotorRegulationMode",
        "args": ["PORT"]
      },
      "getMotorTurnRatio": {
        "kind": "reporter",
        "method": "getMotorTurnRatio",
        "args": ["PORT"]
      },
      "getMotorRunState": {
        "kind": "reporter",
        "method": "getMotorRunState",
        "args": ["PORT"]
      },
      "getMotorTachoLimit": {
        "kind": "reporter",
        "method": "getMotorTachoLimit",
        "args": ["PORT"]
      },
      "getMotorTachoCount": {
        "kind": "reporter",
        "method": "getMotorTachoCount",
        "args": ["PORT"]
      },
      "getMotorBlockTachoCount": {
        "kind": "reporter",
        "method": "getMotorBlockTachoCount",
        "args": ["PORT"]
      },
      "getMotorRotationCount": {
        "kind": "reporter",
        "method": "getMotorRotationCount",
        "args": ["PORT"]
      },
      "setupTouchSensorNXT": {
        "kind": "command",
        "method": "setupTouchSensorNXT",
        "args": ["PORT"]
      },
      "isTouchPressed": {
        "kind": "boolean",
        "method": "isTouchPressed",
        "args": ["PORT"]
      },
      "setupLightSensor": {
        "kind": "command",
        "method": "setupLightSensor",
        "args": ["PORT", "STATE"]
      },
      "getLightLevel": {
        "kind": "reporter",
        "method": "getLightLevel",
        "args": ["PORT"]
      },
      "setupColorSensor": {
        "kind": "command",
        "method": "setupColorSensor",
        "args": ["PORT", "MODE"]
      },
      "getColor": {
        "kind": "reporter",
        "method": "getColor",
        "args": ["PORT"]
      },
      "setupSoundSensor": {
        "kind": "command",
        "method": "setupSoundSensor",
        "args": ["PORT", "MODE"]
      },
      "getSoundLevel": {
        "kind": "reporter",
        "method": "getSoundLevel",
        "args": ["PORT"]
      },
      "setupUltrasonicSensor": {
        "kind": "command",
        "method": "setupUltrasonicSensor",
        "args": ["PORT"]
      },
      "getDistance": {
        "kind": "reporter",
        "method": "getDistance",
        "args": ["PORT"]
      },
      "getSensorPort": {
        "kind": "reporter",
        "method": "getSensorPort",
        "args": ["PORT"]
      },
      "getSensorValid": {
        "kind": "boolean",
        "method": "getSensorValid",
        "args": ["PORT"]
      },
      "getSensorCalibrated": {
        "kind": "boolean",
        "method": "getSensorCalibrated",
        "args": ["PORT"]
      },
      "getSensorType": {
        "kind": "reporter",
        "method": "getSensorType",
        "args": ["PORT"]
      },
      "getSensorMode": {
        "kind": "reporter",
        "method": "getSensorMode",
        "args": ["PORT"]
      },
      "getSensorRawValue": {
        "kind": "reporter",
        "method": "getSensorRawValue",
        "args": ["PORT"]
      },
      "getSensorNormalizedValue": {
        "kind": "reporter",
        "method": "getSensorNormalizedValue",
        "args": ["PORT"]
      },
      "getSensorScaledValue": {
        "kind": "reporter",
        "method": "getSensorScaledValue",
        "args": ["PORT"]
      },
      "getSensorCalibratedValue": {
        "kind": "reporter",
        "method": "getSensorCalibratedValue",
        "args": ["PORT"]
      },
      "playTone": {
        "kind": "command",
        "method": "playTone",
        "args": ["FREQ", "MS"]
      },
      "playNote": {
        "kind": "command",
        "method": "playNote",
        "args": ["NOTE", "BEATS"]
      },
      "captureScreen": {
        "kind": "command",
        "method": "captureScreen",
        "args": []
      },
      "clearScreen": {
        "kind": "command",
        "method": "clearScreen",
        "args": []
      },
      "updateDisplay": {
        "kind": "command",
        "method": "updateDisplay",
        "args": []
      },
      "drawText": {
        "kind": "command",
        "method": "drawText",
        "args": ["TEXT", "X", "Y"]
      },
      "drawPixel": {
        "kind": "command",
        "method": "drawPixel",
        "args": ["X", "Y", "STATE"]
      },
      "drawLine": {
        "kind": "command",
        "method": "drawLine",
        "args": ["X1", "Y1", "X2", "Y2"]
      },
      "drawRect": {
        "kind": "command",
        "method": "drawRect",
        "args": ["X", "Y", "W", "H", "FILL"]
      },
      "drawCircle": {
        "kind": "command",
        "method": "drawCircle",
        "args": ["X", "Y", "R", "FILL"]
      },
      "drawPattern": {
        "kind": "command",
        "method": "drawPattern",
        "args": ["PATTERN"]
      },
      "getBattery": {
        "kind": "reporter",
        "method": "getBattery",
        "args": []
      },
      "getRawSensorValue": {
        "kind": "reporter",
        "method": "getRawSensorValue",
        "args": ["PORT"]
      },
      "spriteGetX": {
        "kind": "reporter",
        "method": "spriteGetX",
        "args": ["SPRITE"]
      },
      "spriteGetY": {
        "kind": "reporter",
        "method": "spriteGetY",
        "args": ["SPRITE"]
      },
      "spriteGetSize": {
        "kind": "reporter",
        "method": "spriteGetSize",
        "args": ["SPRITE"]
      },
      "spriteGetVisible": {
        "kind": "boolean",
        "method": "spriteGetVisible",
        "args": ["SPRITE"]
      },
      "spriteSetPosition": {
        "kind": "command",
        "method": "spriteSetPosition",
        "args": ["SPRITE", "X", "Y"]
      },
      "spriteSetSize": {
        "kind": "command",
        "method": "spriteSetSize",
        "args": ["SPRITE", "SIZE"]
      },
      "spriteSetVisible": {
        "kind": "command",
        "method": "spriteSetVisible",
        "args": ["SPRITE", "VISIBLE"]
      },
      "transpileProject": {
        "kind": "command",
        "method": "transpileProject",
        "args": []
      },
      "showNXCCode": {
        "kind": "command",
        "method": "showNXCCode",
        "args": []
      },
      "downloadNXC": {
        "kind": "command",
        "method": "downloadNXC",
        "args": []
      },
      "compileToRXE": {
        "kind": "command",
        "method": "compileToRXE",
        "args": []
      },
      "setRxeFilename": {
        "kind": "command",
        "method": "setRxeFilename",
        "args": ["NAME"]
      },
      "uploadToNXT": {
        "kind": "command",
        "method": "uploadToNXT",
        "args": ["FILENAME"]
      },
      "fullWorkflow": {
        "kind": "command",
        "method": "fullWorkflow",
        "args": ["FILENAME"]
      },
      "getDeviceName": {
        "kind": "reporter",
        "method": "getDeviceName",
        "args": []
      },
      "getBluetoothAddress": {
        "kind": "reporter",
        "method": "getBluetoothAddress",
        "args": []
      },
      "getFreeFlash": {
        "kind": "reporter",
        "method": "getFreeFlash",
        "args": []
      },
      "getSignalStrength": {
        "kind": "reporter",
        "method": "getSignalStrength",
        "args": []
      },
      "sendMessage": {
        "kind": "command",
        "method": "sendMessage",
        "args": ["MSG", "BOX"]
      },
      "receiveMessage": {
        "kind": "reporter",
        "method": "receiveMessage",
        "args": ["BOX", "REMOVE"]
      },
      "getLowSpeedStatus": {
        "kind": "reporter",
        "method": "getLowSpeedStatus",
        "args": ["PORT"]
      },
      "startProgram": {
        "kind": "command",
        "method": "startProgram",
        "args": ["FILENAME"]
      },
      "stopProgram": {
        "kind": "command",
        "method": "stopProgram",
        "args": []
      },
      "keepAlive": {
        "kind": "command",
        "method": "keepAlive",
        "args": []
      },
      "getCurrentProgram": {
        "kind": "reporter",
        "method": "getCurrentProgram",
        "args": []
      }
    }
  },
  "spikeprime": {
    "runtime": "spikeprime",
    "ops": {
      "transpileProject": {
        "kind": "command",
        "method": "transpileProject",
        "args": []
      },
      "showCode": {
        "kind": "command",
        "method": "showCode",
        "args": []
      },
      "downloadCode": {
        "kind": "command",
        "method": "downloadCode",
        "args": []
      },
      "getTranspiledCode": {
        "kind": "reporter",
        "method": "getTranspiledCode",
        "args": []
      },
      "uploadScriptToHub": {
        "kind": "command",
        "method": "uploadScriptToHub",
        "args": ["NAME"]
      },
      "runScriptOnHub": {
        "kind": "command",
        "method": "runScriptOnHub",
        "args": ["NAME"]
      },
      "renameScriptOnHub": {
        "kind": "command",
        "method": "renameScriptOnHub",
        "args": ["OLD", "NEW"]
      },
      "deleteScriptOnHub": {
        "kind": "command",
        "method": "deleteScriptOnHub",
        "args": ["NAME"]
      },
      "listScriptsOnHub": {
        "kind": "reporter",
        "method": "listScriptsOnHub",
        "args": []
      },
      "stopRunningScript": {
        "kind": "command",
        "method": "stopRunningScript",
        "args": []
      },
      "setMovementMotors": {
        "kind": "command",
        "method": "setMovementMotors",
        "args": ["PORT_A", "PORT_B"]
      },
      "moveForward": {
        "kind": "command",
        "method": "moveForward",
        "args": ["DIRECTION", "VALUE", "UNIT"]
      },
      "steer": {
        "kind": "command",
        "method": "steer",
        "args": ["STEERING"]
      },
      "startTank": {
        "kind": "command",
        "method": "startTank",
        "args": ["LEFT_SPEED", "RIGHT_SPEED"]
      },
      "setMovementSpeed": {
        "kind": "command",
        "method": "setMovementSpeed",
        "args": ["SPEED"]
      },
      "stopMovement": {
        "kind": "command",
        "method": "stopMovement",
        "args": []
      },
      "motorRunFor": {
        "kind": "command",
        "method": "motorRunFor",
        "args": ["PORT", "DIRECTION", "VALUE", "UNIT"]
      },
      "motorRunToPosition": {
        "kind": "command",
        "method": "motorRunToPosition",
        "args": ["PORT", "POSITION"]
      },
      "motorStart": {
        "kind": "command",
        "method": "motorStart",
        "args": ["PORT", "DIRECTION"]
      },
      "motorStop": {
        "kind": "command",
        "method": "motorStop",
        "args": ["PORT"]
      },
      "motorSetSpeed": {
        "kind": "command",
        "method": "motorSetSpeed",
        "args": ["PORT", "SPEED"]
      },
      "motorSetStopAction": {
        "kind": "command",
        "method": "motorSetStopAction",
        "args": ["PORT", "ACTION"]
      },
      "getPosition": {
        "kind": "reporter",
        "method": "getPosition",
        "args": ["PORT"]
      },
      "getRelativePosition": {
        "kind": "reporter",
        "method": "getRelativePosition",
        "args": ["PORT"]
      },
      "getAbsolutePosition": {
        "kind": "reporter",
        "method": "getAbsolutePosition",
        "args": ["PORT"]
      },
      "getSpeed": {
        "kind": "reporter",
        "method": "getSpeed",
        "args": ["PORT"]
      },
      "resetMotorPosition": {
        "kind": "command",
        "method": "resetMotorPosition",
        "args": ["PORT", "POSITION"]
      },
      "displayText": {
        "kind": "command",
        "method": "displayText",
        "args": ["TEXT"]
      },
      "displayImage": {
        "kind": "command",
        "method": "displayImage",
        "args": ["MATRIX"]
      },
      "displayPattern": {
        "kind": "command",
        "method": "displayPattern",
        "args": ["PATTERN"]
      },
      "displayClear": {
        "kind": "command",
        "method": "displayClear",
        "args": []
      },
      "setPixel": {
        "kind": "command",
        "method": "setPixel",
        "args": ["X", "Y", "BRIGHTNESS"]
      },
      "rotateDisplay": {
        "kind": "command",
        "method": "rotateDisplay",
        "args": ["ANGLE"]
      },
      "setCenterButtonColor": {
        "kind": "command",
        "method": "setCenterButtonColor",
        "args": ["COLOR"]
      },
      "getAngle": {
        "kind": "reporter",
        "method": "getAngle",
        "args": ["AXIS"]
      },
      "getGyroRate": {
        "kind": "reporter",
        "method": "getGyroRate",
        "args": ["AXIS"]
      },
      "getFilteredGyroRate": {
        "kind": "reporter",
        "method": "getFilteredGyroRate",
        "args": ["AXIS"]
      },
      "getAcceleration": {
        "kind": "reporter",
        "method": "getAcceleration",
        "args": ["AXIS"]
      },
      "getFilteredAcceleration": {
        "kind": "reporter",
        "method": "getFilteredAcceleration",
        "args": ["AXIS"]
      },
      "resetYaw": {
        "kind": "command",
        "method": "resetYaw",
        "args": []
      },
      "presetYaw": {
        "kind": "command",
        "method": "presetYaw",
        "args": ["ANGLE"]
      },
      "setMatrix3x3ColorGrid": {
        "kind": "command",
        "method": "setMatrix3x3ColorGrid",
        "args": ["PORT", "P1", "P2", "P3", "P4", "P5", "P6", "P7", "P8", "P9"]
      },
      "setMatrix3x3Custom": {
        "kind": "command",
        "method": "setMatrix3x3Custom",
        "args": ["PORT", "PATTERN"]
      },
      "setMatrix3x3SolidColor": {
        "kind": "command",
        "method": "setMatrix3x3SolidColor",
        "args": ["PORT", "COLOR", "BRIGHTNESS"]
      },
      "clearMatrix3x3": {
        "kind": "command",
        "method": "clearMatrix3x3",
        "args": ["PORT"]
      },
      "whenGesture": {
        "kind": "hat",
        "method": "whenGesture",
        "args": ["GESTURE"]
      },
      "isGesture": {
        "kind": "boolean",
        "method": "isGesture",
        "args": ["GESTURE"]
      },
      "getOrientation": {
        "kind": "reporter",
        "method": "getOrientation",
        "args": []
      },
      "playHubSound": {
        "kind": "command",
        "method": "playHubSound",
        "args": ["SOUND"]
      },
      "playBeep": {
        "kind": "command",
        "method": "playBeep",
        "args": ["FREQUENCY", "DURATION"]
      },
      "playNote": {
        "kind": "command",
        "method": "playNote",
        "args": ["NOTE", "SECS"]
      },
      "playWaveBeep": {
        "kind": "command",
        "method": "playWaveBeep",
        "args": ["WAVEFORM", "FREQUENCY", "DURATION"]
      },
      "setVolume": {
        "kind": "command",
        "method": "setVolume",
        "args": ["VOLUME"]
      },
      "stopSound": {
        "kind": "command",
        "method": "stopSound",
        "args": []
      },
      "getBatteryLevel": {
        "kind": "reporter",
        "method": "getBatteryLevel",
        "args": []
      },
      "getBatteryTemperature": {
        "kind": "reporter",
        "method": "getBatteryTemperature",
        "args": []
      },
      "getHubTemperature": {
        "kind": "reporter",
        "method": "getHubTemperature",
        "args": []
      },
      "getHubCurrent": {
        "kind": "reporter",
        "method": "getHubCurrent",
        "args": []
      },
      "getHubVoltage": {
        "kind": "reporter",
        "method": "getHubVoltage",
        "args": []
      },
      "getTimer": {
        "kind": "reporter",
        "method": "getTimer",
        "args": []
      },
      "resetTimer": {
        "kind": "command",
        "method": "resetTimer",
        "args": []
      },
      "getDistance": {
        "kind": "reporter",
        "method": "getDistance",
        "args": ["PORT"]
      },
      "setDistanceLights": {
        "kind": "command",
        "method": "setDistanceLights",
        "args": ["PORT", "TL", "TR", "BL", "BR"]
      },
      "getColor": {
        "kind": "reporter",
        "method": "getColor",
        "args": ["PORT"]
      },
      "getReflection": {
        "kind": "reporter",
        "method": "getReflection",
        "args": ["PORT"]
      },
      "getAmbientLight": {
        "kind": "reporter",
        "method": "getAmbientLight",
        "args": ["PORT"]
      },
      "getForce": {
        "kind": "reporter",
        "method": "getForce",
        "args": ["PORT"]
      },
      "isForceSensorPressed": {
        "kind": "boolean",
        "method": "isForceSensorPressed",
        "args": ["PORT"]
      },
      "whenColor": {
        "kind": "hat",
        "method": "whenColor",
        "args": ["PORT", "COLOR"]
      },
      "isColor": {
        "kind": "boolean",
        "method": "isColor",
        "args": ["PORT", "COLOR"]
      },
      "whenForceSensor": {
        "kind": "hat",
        "method": "whenForceSensor",
        "args": ["PORT", "STATE"]
      },
      "isButtonPressed": {
        "kind": "boolean",
        "method": "isButtonPressed",
        "args": ["BUTTON"]
      },
      "whenButtonPressed": {
        "kind": "hat",
        "method": "whenButtonPressed",
        "args": ["BUTTON"]
      },
      "writeLogFile": {
        "kind": "command",
        "method": "writeLogFile",
        "args": ["TEXT", "FILENAME"]
      },
      "readLogFile": {
        "kind": "reporter",
        "method": "readLogFile",
        "args": ["FILENAME"]
      },
      "deleteLogFile": {
        "kind": "command",
        "method": "deleteLogFile",
        "args": ["FILENAME"]
      },
      "listFiles": {
        "kind": "reporter",
        "method": "listFiles",
        "args": []
      },
      "runReplCommand": {
        "kind": "command",
        "method": "runReplCommand",
        "args": ["CODE"]
      },
      "getReplOutput": {
        "kind": "reporter",
        "method": "getReplOutput",
        "args": []
      },
      "clearReplOutput": {
        "kind": "command",
        "method": "clearReplOutput",
        "args": []
      },
      "getReplHistory": {
        "kind": "reporter",
        "method": "getReplHistory",
        "args": ["INDEX"]
      },
      "runPythonCommand": {
        "kind": "command",
        "method": "runPythonCommand",
        "args": ["CODE"]
      },
      "runHubCommand": {
        "kind": "command",
        "method": "runHubCommand",
        "args": ["CODE"]
      },
      "exitScript": {
        "kind": "command",
        "method": "exitScript",
        "args": []
      }
    }
  },
  "scratchtoev3": {
    "runtime": "scratchtoev3",
    "ops": {
      "setConnectionMode": {
        "kind": "command",
        "method": "setConnectionMode",
        "args": ["MODE", "IP", "PORT"]
      },
      "setCredentials": {
        "kind": "command",
        "method": "setCredentials",
        "args": ["USER", "PASS"]
      },
      "enableStreaming": {
        "kind": "command",
        "method": "enableStreaming",
        "args": []
      },
      "disableStreaming": {
        "kind": "command",
        "method": "disableStreaming",
        "args": []
      },
      "testConnection": {
        "kind": "reporter",
        "method": "testConnection",
        "args": []
      },
      "transpileProject": {
        "kind": "command",
        "method": "transpileProject",
        "args": []
      },
      "showCode": {
        "kind": "command",
        "method": "showCode",
        "args": []
      },
      "downloadCode": {
        "kind": "command",
        "method": "downloadCode",
        "args": []
      },
      "downloadUploader": {
        "kind": "command",
        "method": "downloadUploader",
        "args": []
      },
      "getLanguageInfo": {
        "kind": "reporter",
        "method": "getLanguageInfo",
        "args": []
      },
      "uploadAndRunScript": {
        "kind": "command",
        "method": "uploadAndRunScript",
        "args": ["NAME"]
      },
      "uploadScript": {
        "kind": "command",
        "method": "uploadScript",
        "args": ["NAME"]
      },
      "runScriptByName": {
        "kind": "command",
        "method": "runScriptByName",
        "args": ["NAME"]
      },
      "stopCurrentScript": {
        "kind": "command",
        "method": "stopCurrentScript",
        "args": []
      },
      "stopScriptById": {
        "kind": "command",
        "method": "stopScriptById",
        "args": ["ID"]
      },
      "stopAllScripts": {
        "kind": "command",
        "method": "stopAllScripts",
        "args": []
      },
      "deleteScript": {
        "kind": "command",
        "method": "deleteScript",
        "args": ["NAME"]
      },
      "refreshScriptList": {
        "kind": "command",
        "method": "refreshScriptList",
        "args": []
      },
      "getScriptList": {
        "kind": "reporter",
        "method": "getScriptList",
        "args": []
      },
      "getRunningScripts": {
        "kind": "reporter",
        "method": "getRunningScripts",
        "args": []
      },
      "getScriptCount": {
        "kind": "reporter",
        "method": "getScriptCount",
        "args": []
      },
      "isScriptRunning": {
        "kind": "boolean",
        "method": "isScriptRunning",
        "args": ["NAME"]
      },
      "getCurrentScriptId": {
        "kind": "reporter",
        "method": "getCurrentScriptId",
        "args": []
      },
      "ev3MotorRun": {
        "kind": "command",
        "method": "ev3MotorRun",
        "args": ["PORT", "SPEED"]
      },
      "ev3MotorRunFor": {
        "kind": "command",
        "method": "ev3MotorRunFor",
        "args": ["PORT", "ROTATIONS", "SPEED"]
      },
      "ev3MotorStop": {
        "kind": "command",
        "method": "ev3MotorStop",
        "args": ["PORT", "BRAKE"]
      },
      "ev3MotorRunDegrees": {
        "kind": "command",
        "method": "ev3MotorRunDegrees",
        "args": ["PORT", "DEGREES", "SPEED"]
      },
      "ev3MotorRunTimed": {
        "kind": "command",
        "method": "ev3MotorRunTimed",
        "args": ["PORT", "SECONDS", "SPEED"]
      },
      "ev3MotorRunToAbsPos": {
        "kind": "command",
        "method": "ev3MotorRunToAbsPos",
        "args": ["PORT", "POS", "SPEED"]
      },
      "ev3MotorSetRamping": {
        "kind": "command",
        "method": "ev3MotorSetRamping",
        "args": ["PORT", "MS"]
      },
      "ev3TankDrive": {
        "kind": "command",
        "method": "ev3TankDrive",
        "args": ["LEFT", "RIGHT", "ROTATIONS"]
      },
      "ev3MotorPosition": {
        "kind": "reporter",
        "method": "ev3MotorPosition",
        "args": ["PORT"]
      },
      "ev3MotorSpeed": {
        "kind": "reporter",
        "method": "ev3MotorSpeed",
        "args": ["PORT"]
      },
      "ev3MotorIsRunning": {
        "kind": "boolean",
        "method": "ev3MotorIsRunning",
        "args": ["PORT"]
      },
      "ev3MotorIsStalled": {
        "kind": "boolean",
        "method": "ev3MotorIsStalled",
        "args": ["PORT"]
      },
      "ev3MotorReset": {
        "kind": "command",
        "method": "ev3MotorReset",
        "args": ["PORT"]
      },
      "servoRunToPosition": {
        "kind": "command",
        "method": "servoRunToPosition",
        "args": ["PORT", "POS", "SPEED"]
      },
      "servoStop": {
        "kind": "command",
        "method": "servoStop",
        "args": ["PORT"]
      },
      "moveSteering": {
        "kind": "command",
        "method": "moveSteering",
        "args": ["STEERING", "SPEED", "ROTATIONS"]
      },
      "ev3DcMotorRun": {
        "kind": "command",
        "method": "ev3DcMotorRun",
        "args": ["PORT", "SPEED"]
      },
      "ev3DcMotorStop": {
        "kind": "command",
        "method": "ev3DcMotorStop",
        "args": ["PORT"]
      },
      "ev3TouchSensor": {
        "kind": "boolean",
        "method": "ev3TouchSensor",
        "args": ["PORT"]
      },
      "ev3ConfigurePort": {
        "kind": "command",
        "method": "ev3ConfigurePort",
        "args": ["PORT", "DEVICE"]
      },
      "ev3ColorSensor": {
        "kind": "reporter",
        "method": "ev3ColorSensor",
        "args": ["PORT", "MODE"]
      },
      "ev3ColorIsColor": {
        "kind": "boolean",
        "method": "ev3ColorIsColor",
        "args": ["PORT", "COLOR"]
      },
      "ev3ColorRGB": {
        "kind": "reporter",
        "method": "ev3ColorRGB",
        "args": ["PORT", "COMPONENT"]
      },
      "ev3UltrasonicSensor": {
        "kind": "reporter",
        "method": "ev3UltrasonicSensor",
        "args": ["PORT", "UNIT"]
      },
      "ev3UltrasonicPresence": {
        "kind": "boolean",
        "method": "ev3UltrasonicPresence",
        "args": ["PORT"]
      },
      "ev3GyroSensor": {
        "kind": "reporter",
        "method": "ev3GyroSensor",
        "args": ["PORT", "MODE"]
      },
      "ev3GyroReset": {
        "kind": "command",
        "method": "ev3GyroReset",
        "args": ["PORT"]
      },
      "ev3InfraredProximity": {
        "kind": "reporter",
        "method": "ev3InfraredProximity",
        "args": ["PORT"]
      },
      "ev3InfraredBeaconHeading": {
        "kind": "reporter",
        "method": "ev3InfraredBeaconHeading",
        "args": ["PORT", "CHANNEL"]
      },
      "ev3InfraredBeaconDistance": {
        "kind": "reporter",
        "method": "ev3InfraredBeaconDistance",
        "args": ["PORT", "CHANNEL"]
      },
      "ev3InfraredRemoteButton": {
        "kind": "boolean",
        "method": "ev3InfraredRemoteButton",
        "args": ["PORT", "CHANNEL", "BUTTON"]
      },
      "ev3SoundSensor": {
        "kind": "reporter",
        "method": "ev3SoundSensor",
        "args": ["PORT", "MODE"]
      },
      "ev3LightSensor": {
        "kind": "reporter",
        "method": "ev3LightSensor",
        "args": ["PORT", "MODE"]
      },
      "ev3ButtonPressed": {
        "kind": "boolean",
        "method": "ev3ButtonPressed",
        "args": ["BUTTON"]
      },
      "ev3ScreenClear": {
        "kind": "command",
        "method": "ev3ScreenClear",
        "args": []
      },
      "ev3ScreenText": {
        "kind": "command",
        "method": "ev3ScreenText",
        "args": ["TEXT", "X", "Y"]
      },
      "ev3DrawCircle": {
        "kind": "command",
        "method": "ev3DrawCircle",
        "args": ["X", "Y", "R"]
      },
      "ev3DrawRectangle": {
        "kind": "command",
        "method": "ev3DrawRectangle",
        "args": ["X1", "Y1", "X2", "Y2"]
      },
      "ev3DrawLine": {
        "kind": "command",
        "method": "ev3DrawLine",
        "args": ["X1", "Y1", "X2", "Y2"]
      },
      "ev3Speak": {
        "kind": "command",
        "method": "ev3Speak",
        "args": ["TEXT"]
      },
      "ev3Beep": {
        "kind": "command",
        "method": "ev3Beep",
        "args": ["FREQUENCY", "DURATION"]
      },
      "ev3SetLED": {
        "kind": "command",
        "method": "ev3SetLED",
        "args": ["COLOR"]
      },
      "ev3SetVolume": {
        "kind": "command",
        "method": "ev3SetVolume",
        "args": ["VOLUME"]
      },
      "ev3PlayTone": {
        "kind": "command",
        "method": "ev3PlayTone",
        "args": ["NOTE", "DURATION"]
      },
      "ev3SetLEDSide": {
        "kind": "command",
        "method": "ev3SetLEDSide",
        "args": ["SIDE", "COLOR"]
      },
      "ev3LEDAllOff": {
        "kind": "command",
        "method": "ev3LEDAllOff",
        "args": []
      },
      "ev3LEDReset": {
        "kind": "command",
        "method": "ev3LEDReset",
        "args": []
      },
      "ev3LEDAnimate": {
        "kind": "command",
        "method": "ev3LEDAnimate",
        "args": ["ANIMATION", "COLOR1", "COLOR2", "DURATION", "SLEEPTIME"]
      },
      "ev3PlaySong": {
        "kind": "command",
        "method": "ev3PlaySong",
        "args": ["SONG", "TEMPO"]
      },
      "ev3LEDStopAnimation": {
        "kind": "command",
        "method": "ev3LEDStopAnimation",
        "args": []
      },
      "ev3GetVolume": {
        "kind": "reporter",
        "method": "ev3GetVolume",
        "args": []
      },
      "ev3PlayToneSequence": {
        "kind": "command",
        "method": "ev3PlayToneSequence",
        "args": ["SEQUENCE"]
      },
      "ev3PlayFile": {
        "kind": "command",
        "method": "ev3PlayFile",
        "args": ["FILENAME", "VOLUME"]
      },
      "ev3BatteryLevel": {
        "kind": "reporter",
        "method": "ev3BatteryLevel",
        "args": []
      },
      "spriteGetX": {
        "kind": "reporter",
        "method": "spriteGetX",
        "args": ["SPRITE"]
      },
      "spriteGetY": {
        "kind": "reporter",
        "method": "spriteGetY",
        "args": ["SPRITE"]
      },
      "spriteGetSize": {
        "kind": "reporter",
        "method": "spriteGetSize",
        "args": ["SPRITE"]
      },
      "spriteGetVisible": {
        "kind": "boolean",
        "method": "spriteGetVisible",
        "args": ["SPRITE"]
      },
      "spriteSetPosition": {
        "kind": "command",
        "method": "spriteSetPosition",
        "args": ["SPRITE", "X", "Y"]
      },
      "spriteSetSize": {
        "kind": "command",
        "method": "spriteSetSize",
        "args": ["SPRITE", "SIZE"]
      },
      "spriteSetVisible": {
        "kind": "command",
        "method": "spriteSetVisible",
        "args": ["SPRITE", "VISIBLE"]
      }
    }
  },
  "ev3lms": {
    "runtime": "ev3lms",
    "ops": {
      "setEV3IP": {
        "kind": "command",
        "method": "setEV3IP",
        "args": ["IP"]
      },
      "setLMSApiUrl": {
        "kind": "command",
        "method": "setLMSApiUrl",
        "args": ["URL", "PORT"]
      },
      "enableStreaming": {
        "kind": "command",
        "method": "enableStreaming",
        "args": []
      },
      "disableStreaming": {
        "kind": "command",
        "method": "disableStreaming",
        "args": []
      },
      "testConnection": {
        "kind": "reporter",
        "method": "testConnection",
        "args": []
      },
      "testCompiler": {
        "kind": "reporter",
        "method": "testCompiler",
        "args": []
      },
      "transpileToLMS": {
        "kind": "command",
        "method": "transpileToLMS",
        "args": []
      },
      "showLMSCode": {
        "kind": "command",
        "method": "showLMSCode",
        "args": []
      },
      "downloadLMSCode": {
        "kind": "command",
        "method": "downloadLMSCode",
        "args": []
      },
      "compileToRBF": {
        "kind": "command",
        "method": "compileToRBF",
        "args": []
      },
      "showRBFCode": {
        "kind": "command",
        "method": "showRBFCode",
        "args": []
      },
      "downloadRBF": {
        "kind": "command",
        "method": "downloadRBF",
        "args": []
      },
      "showDebugLog": {
        "kind": "command",
        "method": "showDebugLog",
        "args": []
      },
      "testDiagnostics": {
        "kind": "command",
        "method": "testDiagnostics",
        "args": []
      },
      "motorRun": {
        "kind": "command",
        "method": "motorRun",
        "args": ["PORT", "POWER"]
      },
      "motorRunTime": {
        "kind": "command",
        "method": "motorRunTime",
        "args": ["PORT", "TIME", "POWER"]
      },
      "motorRunRotations": {
        "kind": "command",
        "method": "motorRunRotations",
        "args": ["PORT", "ROTATIONS", "POWER"]
      },
      "motorRunDegrees": {
        "kind": "command",
        "method": "motorRunDegrees",
        "args": ["PORT", "DEGREES", "POWER"]
      },
      "motorStop": {
        "kind": "command",
        "method": "motorStop",
        "args": ["PORT", "BRAKE"]
      },
      "motorReset": {
        "kind": "command",
        "method": "motorReset",
        "args": ["PORT"]
      },
      "motorPolarity": {
        "kind": "command",
        "method": "motorPolarity",
        "args": ["PORT", "POLARITY"]
      },
      "tankDrive": {
        "kind": "command",
        "method": "tankDrive",
        "args": ["LEFT", "RIGHT", "VALUE", "UNIT"]
      },
      "steerDrive": {
        "kind": "command",
        "method": "steerDrive",
        "args": ["STEERING", "SPEED", "VALUE", "UNIT"]
      },
      "motorPosition": {
        "kind": "reporter",
        "method": "motorPosition",
        "args": ["PORT"]
      },
      "motorSpeed": {
        "kind": "reporter",
        "method": "motorSpeed",
        "args": ["PORT"]
      },
      "touchSensor": {
        "kind": "boolean",
        "method": "touchSensor",
        "args": ["PORT"]
      },
      "touchSensorBumped": {
        "kind": "boolean",
        "method": "touchSensorBumped",
        "args": ["PORT"]
      },
      "colorSensor": {
        "kind": "reporter",
        "method": "colorSensor",
        "args": ["PORT", "MODE"]
      },
      "colorSensorRGB": {
        "kind": "reporter",
        "method": "colorSensorRGB",
        "args": ["PORT", "COMPONENT"]
      },
      "ultrasonicSensor": {
        "kind": "reporter",
        "method": "ultrasonicSensor",
        "args": ["PORT", "UNIT"]
      },
      "ultrasonicListen": {
        "kind": "boolean",
        "method": "ultrasonicListen",
        "args": ["PORT"]
      },
      "gyroSensor": {
        "kind": "reporter",
        "method": "gyroSensor",
        "args": ["PORT", "MODE"]
      },
      "gyroReset": {
        "kind": "command",
        "method": "gyroReset",
        "args": ["PORT"]
      },
      "irProximity": {
        "kind": "reporter",
        "method": "irProximity",
        "args": ["PORT"]
      },
      "irBeaconHeading": {
        "kind": "reporter",
        "method": "irBeaconHeading",
        "args": ["PORT", "CHANNEL"]
      },
      "irBeaconDistance": {
        "kind": "reporter",
        "method": "irBeaconDistance",
        "args": ["PORT", "CHANNEL"]
      },
      "irRemoteButton": {
        "kind": "boolean",
        "method": "irRemoteButton",
        "args": ["PORT", "CHANNEL", "BUTTON"]
      },
      "buttonPressed": {
        "kind": "boolean",
        "method": "buttonPressed",
        "args": ["BUTTON"]
      },
      "waitForButton": {
        "kind": "command",
        "method": "waitForButton",
        "args": ["BUTTON"]
      },
      "screenClear": {
        "kind": "command",
        "method": "screenClear",
        "args": []
      },
      "screenText": {
        "kind": "command",
        "method": "screenText",
        "args": ["TEXT", "X", "Y"]
      },
      "screenTextLarge": {
        "kind": "command",
        "method": "screenTextLarge",
        "args": ["TEXT", "X", "Y"]
      },
      "drawPixel": {
        "kind": "command",
        "method": "drawPixel",
        "args": ["X", "Y"]
      },
      "drawLine": {
        "kind": "command",
        "method": "drawLine",
        "args": ["X1", "Y1", "X2", "Y2"]
      },
      "drawCircle": {
        "kind": "command",
        "method": "drawCircle",
        "args": ["X", "Y", "R", "FILL"]
      },
      "drawRectangle": {
        "kind": "command",
        "method": "drawRectangle",
        "args": ["X", "Y", "W", "H", "FILL"]
      },
      "screenUpdate": {
        "kind": "command",
        "method": "screenUpdate",
        "args": []
      },
      "screenInvert": {
        "kind": "command",
        "method": "screenInvert",
        "args": []
      },
      "playTone": {
        "kind": "command",
        "method": "playTone",
        "args": ["FREQ", "DURATION"]
      },
      "playNote": {
        "kind": "command",
        "method": "playNote",
        "args": ["NOTE", "DURATION"]
      },
      "beep": {
        "kind": "command",
        "method": "beep",
        "args": []
      },
      "setVolume": {
        "kind": "command",
        "method": "setVolume",
        "args": ["VOLUME"]
      },
      "getVolume": {
        "kind": "reporter",
        "method": "getVolume",
        "args": []
      },
      "stopSound": {
        "kind": "command",
        "method": "stopSound",
        "args": []
      },
      "setLED": {
        "kind": "command",
        "method": "setLED",
        "args": ["COLOR"]
      },
      "ledAllOff": {
        "kind": "command",
        "method": "ledAllOff",
        "args": []
      },
      "batteryLevel": {
        "kind": "reporter",
        "method": "batteryLevel",
        "args": []
      },
      "batteryCurrent": {
        "kind": "reporter",
        "method": "batteryCurrent",
        "args": []
      },
      "batteryVoltage": {
        "kind": "reporter",
        "method": "batteryVoltage",
        "args": []
      },
      "freeMemory": {
        "kind": "reporter",
        "method": "freeMemory",
        "args": []
      },
      "resetTimer": {
        "kind": "command",
        "method": "resetTimer",
        "args": ["TIMER"]
      },
      "timerValue": {
        "kind": "reporter",
        "method": "timerValue",
        "args": ["TIMER"]
      },
      "waitSeconds": {
        "kind": "command",
        "method": "waitSeconds",
        "args": ["TIME"]
      },
      "waitMillis": {
        "kind": "command",
        "method": "waitMillis",
        "args": ["TIME"]
      }
    }
  },
  "circuit": {
    "runtime": "circuit",
    "ops": {
      "nodevoltage": {
        "kind": "reporter",
        "method": "nodevoltage",
        "args": ["NET"]
      },
      "branchcurrent": {
        "kind": "reporter",
        "method": "branchcurrent",
        "args": ["PART"]
      },
      "resistance": {
        "kind": "reporter",
        "method": "resistance",
        "args": ["A", "B"]
      },
      "ledbrightness": {
        "kind": "reporter",
        "method": "ledbrightness",
        "args": ["PART"]
      },
      "buzzertone": {
        "kind": "reporter",
        "method": "buzzertone",
        "args": ["PART"]
      },
      "setcontrol": {
        "kind": "command",
        "method": "setcontrol",
        "args": ["CONTROL", "VALUE"]
      },
      "setpower": {
        "kind": "command",
        "method": "setpower",
        "args": ["STATE"]
      }
    }
  }
};
const RUNTIME_EXTENSION_URLS = {
  "universalgamepad": "https://crispstrobe.github.io/extensions/CrispStrobe/gamepad.js",
  "legoboostunified": "https://crispstrobe.github.io/extensions/CrispStrobe/legoboost_universal.js",
  "legopoweredup": "https://crispstrobe.github.io/extensions/CrispStrobe/lego_poweredup.js",
  "wedo2unified": "https://crispstrobe.github.io/extensions/CrispStrobe/lego_wedo2_universal.js",
  "legospikeprimeBLE": "https://crispstrobe.github.io/extensions/CrispStrobe/legospikeprime_ble.js",
  "spikeprimeble": "https://crispstrobe.github.io/extensions/CrispStrobe/legospike_ble.js",
  "spikeprimeBTC": "https://crispstrobe.github.io/extensions/CrispStrobe/legospikeprime_btc_scratchlink.js",
  "spikeprimeBridge": "https://crispstrobe.github.io/extensions/CrispStrobe/legospike_bridge.js",
  "ev3comprehensive": "https://crispstrobe.github.io/extensions/CrispStrobe/ev3_universal.js",
  "legoev3direct": "https://crispstrobe.github.io/extensions/CrispStrobe/ev3_direct.js",
  "legonxt": "https://crispstrobe.github.io/extensions/CrispStrobe/legonxt_transpile_universal.js",
  "spikeprime": "https://crispstrobe.github.io/extensions/CrispStrobe/legospike_turbowarp_transpile.js",
  "scratchtoev3": "https://crispstrobe.github.io/extensions/CrispStrobe/ev3dev_py_transpile.js",
  "ev3lms": "https://crispstrobe.github.io/extensions/CrispStrobe/ev3_lms_transpile.js",
  "circuit": "https://crispstrobe.github.io/extensions/CrispStrobe/circuit.js"
};

/***/ }),

/***/ "./src/lib/sb3-creator-scratchruntime.js":
/*!***********************************************!*\
  !*** ./src/lib/sb3-creator-scratchruntime.js ***!
  \***********************************************/
/*! exports provided: unq, OP_TO_ARRAYS, arraysCallToPseudo, OP_TO_SCRATCH, SCRATCH_METHODS, scratchCallToPseudo, spritePrefix, stripSpritePrefix, sanitizeIdent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "unq", function() { return unq; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "OP_TO_ARRAYS", function() { return OP_TO_ARRAYS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "arraysCallToPseudo", function() { return arraysCallToPseudo; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "OP_TO_SCRATCH", function() { return OP_TO_SCRATCH; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SCRATCH_METHODS", function() { return SCRATCH_METHODS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "scratchCallToPseudo", function() { return scratchCallToPseudo; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "spritePrefix", function() { return spritePrefix; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "stripSpritePrefix", function() { return stripSpritePrefix; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "sanitizeIdent", function() { return sanitizeIdent; });
// Single source of truth for the "scratch runtime" shim used by the Python/JavaScript
// code generators (blocks -> code) and the reverse parsers (code -> pseudocode).
//
// The algorithmic subset (variables, math, loops, lists) maps to plain Python/JS.
// Everything Scratch-specific (motion, looks, sensing, sound, pen, clones, broadcasts)
// used to be dropped to `# comments` / `None` / `False`, which made round-tripping code
// back to blocks destroy the project (sprites merged, costumes gone, collisions dead).
//
// Instead we emit those blocks as calls into a `scratch` runtime object —
// `scratch.go_to(px, py)`, `scratch.touching("Apple")` — exactly mirroring the pluggable
// hardware-driver convention. The calls are real (a shim makes the code runnable) and,
// crucially, reversible: this table drives both the generator and the parser, so every
// hop (pseudocode -> blocks -> js -> blocks -> python -> ...) preserves the project.
//
// Sprite/costume structure is carried by `scratch.sprite(...)` / `scratch.costume(...)`
// marker calls and `s<idx>_` prefixes on generated function names (see naming helpers).

// Strip a JSON string literal ("hero") back to its raw value (hero). Non-literals pass
// through unchanged (e.g. a dynamic costume expression).
function unq(s) {
  if (typeof s !== 'string') return s;
  const t = s.trim();
  if (t.length >= 2 && t[0] === '"' && t[t.length - 1] === '"') {
    try {
      return JSON.parse(t);
    } catch (_unused) {/* fall through */}
  }
  return t;
}
function lower(s) {
  return String(s).toLowerCase();
}
function dprop(p) {
  return p === 'costume #' ? 'costume number' : p === 'backdrop #' ? 'backdrop number' : p;
}

// Each entry: method name (same in Python and JS), the Scratch opcode it represents, its
// kind, how the generator builds its args, and how the parser rebuilds the pseudocode.
//   gen specs: {v:KEY} value input | {m:KEY} menu shadow | {f:KEY} field | {bc:KEY} broadcast
//   ps(a, u): a = arg strings (already pseudocode); u = unq helper for menu/field literals
const ENTRIES = [
// ---- motion (commands) ----
{
  m: 'move',
  op: 'motion_movesteps',
  gen: [{
    v: 'STEPS'
  }],
  ps: a => "move ".concat(a[0], " steps")
}, {
  m: 'turn_right',
  op: 'motion_turnright',
  gen: [{
    v: 'DEGREES'
  }],
  ps: a => "turn right ".concat(a[0], " degrees")
}, {
  m: 'turn_left',
  op: 'motion_turnleft',
  gen: [{
    v: 'DEGREES'
  }],
  ps: a => "turn left ".concat(a[0], " degrees")
}, {
  m: 'go_to_xy',
  op: 'motion_gotoxy',
  gen: [{
    v: 'X'
  }, {
    v: 'Y'
  }],
  ps: a => "go to x: ".concat(a[0], " y: ").concat(a[1])
}, {
  m: 'glide_to_xy',
  op: 'motion_glidesecstoxy',
  gen: [{
    v: 'SECS'
  }, {
    v: 'X'
  }, {
    v: 'Y'
  }],
  ps: a => "glide ".concat(a[0], " secs to x: ").concat(a[1], " y: ").concat(a[2])
}, {
  m: 'change_x',
  op: 'motion_changexby',
  gen: [{
    v: 'DX'
  }],
  ps: a => "change x by ".concat(a[0])
}, {
  m: 'change_y',
  op: 'motion_changeyby',
  gen: [{
    v: 'DY'
  }],
  ps: a => "change y by ".concat(a[0])
}, {
  m: 'set_x',
  op: 'motion_setx',
  gen: [{
    v: 'X'
  }],
  ps: a => "set x to ".concat(a[0])
}, {
  m: 'set_y',
  op: 'motion_sety',
  gen: [{
    v: 'Y'
  }],
  ps: a => "set y to ".concat(a[0])
}, {
  m: 'point_in_direction',
  op: 'motion_pointindirection',
  gen: [{
    v: 'DIRECTION'
  }],
  ps: a => "point in direction ".concat(a[0])
},
// ---- motion (reporters) ----
{
  m: 'x_position',
  op: 'motion_xposition',
  kind: 'reporter',
  gen: [],
  ps: () => 'x position'
}, {
  m: 'y_position',
  op: 'motion_yposition',
  kind: 'reporter',
  gen: [],
  ps: () => 'y position'
}, {
  m: 'direction',
  op: 'motion_direction',
  kind: 'reporter',
  gen: [],
  ps: () => 'direction'
},
// ---- looks (commands) ----
{
  m: 'say',
  op: 'looks_say',
  gen: [{
    v: 'MESSAGE'
  }],
  ps: a => "say ".concat(a[0])
}, {
  m: 'say',
  op: 'looks_sayforsecs',
  gen: [{
    v: 'MESSAGE'
  }, {
    v: 'SECS'
  }],
  ps: a => "say ".concat(a[0], " for ").concat(a[1], " seconds")
}, {
  m: 'think',
  op: 'looks_think',
  gen: [{
    v: 'MESSAGE'
  }],
  ps: a => "think ".concat(a[0])
}, {
  m: 'think',
  op: 'looks_thinkforsecs',
  gen: [{
    v: 'MESSAGE'
  }, {
    v: 'SECS'
  }],
  ps: a => "think ".concat(a[0], " for ").concat(a[1], " seconds")
}, {
  m: 'show',
  op: 'looks_show',
  gen: [],
  ps: () => 'show'
}, {
  m: 'hide',
  op: 'looks_hide',
  gen: [],
  ps: () => 'hide'
}, {
  m: 'switch_costume',
  op: 'looks_switchcostumeto',
  gen: [{
    m: 'COSTUME'
  }],
  ps: (a, u) => "switch costume to ".concat(u(a[0]))
}, {
  m: 'next_costume',
  op: 'looks_nextcostume',
  gen: [],
  ps: () => 'next costume'
}, {
  m: 'set_size',
  op: 'looks_setsizeto',
  gen: [{
    v: 'SIZE'
  }],
  ps: a => "set size to ".concat(a[0])
}, {
  m: 'change_size',
  op: 'looks_changesizeby',
  gen: [{
    v: 'CHANGE'
  }],
  ps: a => "change size by ".concat(a[0])
}, {
  m: 'set_effect',
  op: 'looks_seteffectto',
  gen: [{
    f: 'EFFECT'
  }, {
    v: 'VALUE'
  }],
  ps: (a, u) => "set ".concat(lower(u(a[0])), " effect to ").concat(a[1])
}, {
  m: 'change_effect',
  op: 'looks_changeeffectby',
  gen: [{
    f: 'EFFECT'
  }, {
    v: 'CHANGE'
  }],
  ps: (a, u) => "change ".concat(lower(u(a[0])), " effect by ").concat(a[1])
},
// ---- pen ----
{
  m: 'pen_clear',
  op: 'pen_clear',
  gen: [],
  ps: () => 'clear'
}, {
  m: 'stamp',
  op: 'pen_stamp',
  gen: [],
  ps: () => 'stamp'
}, {
  m: 'pen_down',
  op: 'pen_penDown',
  gen: [],
  ps: () => 'pen down'
}, {
  m: 'pen_up',
  op: 'pen_penUp',
  gen: [],
  ps: () => 'pen up'
}, {
  m: 'set_pen_color',
  op: 'pen_setPenColorToColor',
  gen: [{
    v: 'COLOR'
  }],
  ps: (a, u) => "set pen color to ".concat(u(a[0]))
}, {
  m: 'set_pen_size',
  op: 'pen_setPenSizeTo',
  gen: [{
    v: 'SIZE'
  }],
  ps: a => "set pen size to ".concat(a[0])
}, {
  m: 'change_pen_size',
  op: 'pen_changePenSizeBy',
  gen: [{
    v: 'SIZE'
  }],
  ps: a => "change pen size by ".concat(a[0])
}, {
  m: 'change_pen_param',
  op: 'pen_changePenColorParamBy',
  gen: [{
    m: 'COLOR_PARAM',
    field: 'colorParam'
  }, {
    v: 'VALUE'
  }],
  ps: (a, u) => "change pen ".concat(u(a[0]), " by ").concat(a[1])
}, {
  m: 'set_pen_param',
  op: 'pen_setPenColorParamTo',
  gen: [{
    m: 'COLOR_PARAM',
    field: 'colorParam'
  }, {
    v: 'VALUE'
  }],
  ps: (a, u) => "set pen ".concat(u(a[0]), " to ").concat(a[1])
},
// ---- sound ----
{
  m: 'play_sound',
  op: 'sound_play',
  gen: [{
    v: 'SOUND_MENU'
  }],
  ps: a => "play sound ".concat(a[0])
}, {
  m: 'play_sound_until_done',
  op: 'sound_playuntildone',
  gen: [{
    v: 'SOUND_MENU'
  }],
  ps: a => "play sound ".concat(a[0], " until done")
}, {
  m: 'stop_sounds',
  op: 'sound_stopallsounds',
  gen: [],
  ps: () => 'stop all sounds'
}, {
  m: 'set_volume',
  op: 'sound_setvolumeto',
  gen: [{
    v: 'VOLUME'
  }],
  ps: a => "set volume to ".concat(a[0])
}, {
  m: 'change_volume',
  op: 'sound_changevolumeby',
  gen: [{
    v: 'VOLUME'
  }],
  ps: a => "change volume by ".concat(a[0])
},
// ---- sensing (commands + reporters) ----
{
  m: 'reset_timer',
  op: 'sensing_resettimer',
  gen: [],
  ps: () => 'reset timer'
}, {
  m: 'mouse_x',
  op: 'sensing_mousex',
  kind: 'reporter',
  gen: [],
  ps: () => 'mouse x'
}, {
  m: 'mouse_y',
  op: 'sensing_mousey',
  kind: 'reporter',
  gen: [],
  ps: () => 'mouse y'
}, {
  m: 'timer',
  op: 'sensing_timer',
  kind: 'reporter',
  gen: [],
  ps: () => 'timer'
}, {
  m: 'loudness',
  op: 'sensing_loudness',
  kind: 'reporter',
  gen: [],
  ps: () => 'loudness'
}, {
  m: 'distance_to',
  op: 'sensing_distanceto',
  kind: 'reporter',
  gen: [{
    m: 'DISTANCETOMENU'
  }],
  ps: (a, u) => "distance to ".concat(u(a[0]))
}, {
  m: 'property_of',
  op: 'sensing_of',
  kind: 'reporter',
  gen: [{
    f: 'PROPERTY'
  }, {
    m: 'OBJECT'
  }],
  ps: (a, u) => "".concat(dprop(u(a[0])), " of ").concat(u(a[1]))
},
// ---- sensing (booleans) ----
{
  m: 'touching',
  op: 'sensing_touchingobject',
  kind: 'boolean',
  gen: [{
    m: 'TOUCHINGOBJECTMENU'
  }],
  ps: (a, u) => "touching ".concat(u(a[0]))
}, {
  m: 'touching_color',
  op: 'sensing_touchingcolor',
  kind: 'boolean',
  gen: [{
    v: 'COLOR'
  }],
  ps: (a, u) => "touching color ".concat(u(a[0]))
}, {
  m: 'key_pressed',
  op: 'sensing_keypressed',
  kind: 'boolean',
  gen: [{
    m: 'KEY_OPTION'
  }],
  ps: (a, u) => "key ".concat(u(a[0]), " pressed?")
}, {
  m: 'mouse_down',
  op: 'sensing_mousedown',
  kind: 'boolean',
  gen: [],
  ps: () => 'mouse down?'
},
// ---- control ----
// wait / wait_until are emitted explicitly by the generators (op:null — not opcode-driven),
// but need reverse entries so `scratch.wait(x)` / `scratch.wait_until(c)` map back.
{
  m: 'wait',
  op: null,
  gen: [{
    v: 'DURATION'
  }],
  ps: a => "wait ".concat(a[0], " seconds")
}, {
  m: 'wait_until',
  op: null,
  gen: [{
    v: 'COND'
  }],
  ps: a => "wait until ".concat(a[0])
},
// stop: 'this script' stays a plain return in codegen; 'all' / 'other scripts in
// sprite' come through here so the option round-trips (field value == pseudocode tail).
{
  m: 'stop',
  op: 'control_stop',
  gen: [{
    f: 'STOP_OPTION'
  }],
  ps: (a, u) => "stop ".concat(u(a[0]))
}, {
  m: 'create_clone',
  op: 'control_create_clone_of',
  gen: [{
    m: 'CLONE_OPTION'
  }],
  ps: (a, u) => "create clone of ".concat(u(a[0]))
}, {
  m: 'delete_clone',
  op: 'control_delete_this_clone',
  gen: [],
  ps: () => 'delete this clone'
},
// ---- data (monitor visibility) ----
{
  m: 'show_variable',
  op: 'data_showvariable',
  gen: [{
    f: 'VARIABLE'
  }],
  ps: (a, u) => "show variable ".concat(u(a[0]))
}, {
  m: 'hide_variable',
  op: 'data_hidevariable',
  gen: [{
    f: 'VARIABLE'
  }],
  ps: (a, u) => "hide variable ".concat(u(a[0]))
}, {
  m: 'show_list',
  op: 'data_showlist',
  gen: [{
    f: 'LIST'
  }],
  ps: (a, u) => "show list ".concat(u(a[0]))
}, {
  m: 'hide_list',
  op: 'data_hidelist',
  gen: [{
    f: 'LIST'
  }],
  ps: (a, u) => "hide list ".concat(u(a[0]))
},
// ---- events (broadcasts) ----
{
  m: 'broadcast',
  op: 'event_broadcast',
  gen: [{
    bc: 'BROADCAST_INPUT'
  }],
  ps: a => "broadcast ".concat(a[0])
}, {
  m: 'broadcast_and_wait',
  op: 'event_broadcastandwait',
  gen: [{
    bc: 'BROADCAST_INPUT'
  }],
  ps: a => "broadcast ".concat(a[0], " and wait")
}];

// ---- Arrays & Vectors extension (id `arrays`) ------------------------------------
// Same reversible-call convention, but on the `_arrays` registry object instead of
// `scratch`. Array NAME args arrive already quoted (v('NAME')), so pseudocode keeps the
// quotes exactly as decompile emits them (`new array "v"`). 0-based indices, verbatim.
const ARRAY_ENTRIES = [
// commands
{
  m: 'create1d',
  op: 'arrays_create1D',
  gen: [{
    v: 'NAME'
  }, {
    v: 'JSON'
  }],
  ps: (a, u) => "new array ".concat(a[0], " = ").concat(u(a[1]))
}, {
  m: 'create',
  op: 'arrays_createEmpty',
  gen: [{
    v: 'NAME'
  }],
  ps: a => "new array ".concat(a[0])
}, {
  m: 'create_range',
  op: 'arrays_createRange',
  gen: [{
    v: 'NAME'
  }, {
    v: 'START'
  }, {
    v: 'END'
  }],
  ps: a => "new array ".concat(a[0], " = range ").concat(a[1], " to ").concat(a[2])
}, {
  m: 'set',
  op: 'arrays_set',
  gen: [{
    v: 'NAME'
  }, {
    v: 'INDEX'
  }, {
    v: 'VALUE'
  }],
  ps: a => "set item ".concat(a[1], " of array ").concat(a[0], " to ").concat(a[2])
}, {
  m: 'push',
  op: 'arrays_push',
  gen: [{
    v: 'NAME'
  }, {
    v: 'VALUE'
  }],
  ps: a => "push ".concat(a[1], " to array ").concat(a[0])
}, {
  m: 'insert',
  op: 'arrays_insert',
  gen: [{
    v: 'NAME'
  }, {
    v: 'INDEX'
  }, {
    v: 'VALUE'
  }],
  ps: a => "insert ".concat(a[2], " at ").concat(a[1], " of array ").concat(a[0])
}, {
  m: 'remove',
  op: 'arrays_remove',
  gen: [{
    v: 'NAME'
  }, {
    v: 'INDEX'
  }],
  ps: a => "remove item ".concat(a[1], " of array ").concat(a[0])
}, {
  m: 'drop',
  op: 'arrays_delete',
  gen: [{
    v: 'NAME'
  }],
  ps: a => "delete array ".concat(a[0])
},
// reporters
{
  m: 'get',
  op: 'arrays_get',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }, {
    v: 'INDEX'
  }],
  ps: a => "item ".concat(a[1], " of array ").concat(a[0])
}, {
  m: 'pop',
  op: 'arrays_pop',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }],
  ps: a => "pop from array ".concat(a[0])
}, {
  m: 'length',
  op: 'arrays_length',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }],
  ps: a => "length of array ".concat(a[0])
}, {
  m: 'sum',
  op: 'arrays_sum',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }],
  ps: a => "sum of array ".concat(a[0])
}, {
  m: 'mean',
  op: 'arrays_mean',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }],
  ps: a => "mean of array ".concat(a[0])
}, {
  m: 'min',
  op: 'arrays_min',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }],
  ps: a => "smallest of array ".concat(a[0])
}, {
  m: 'max',
  op: 'arrays_max',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }],
  ps: a => "largest of array ".concat(a[0])
}, {
  m: 'index_of',
  op: 'arrays_indexOf',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }, {
    v: 'VALUE'
  }],
  ps: a => "index of ".concat(a[1], " in array ").concat(a[0])
}, {
  m: 'reverse',
  op: 'arrays_reverse',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }],
  ps: a => "reverse of array ".concat(a[0])
}, {
  m: 'flatten',
  op: 'arrays_flatten',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }],
  ps: a => "flatten of array ".concat(a[0])
}, {
  m: 'sort',
  op: 'arrays_sort',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }, {
    f: 'ORDER'
  }],
  ps: (a, u) => "sort of array ".concat(a[0], " ").concat(u(a[1]) || 'ascending')
}, {
  m: 'slice',
  op: 'arrays_slice',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }, {
    v: 'START'
  }, {
    v: 'END'
  }],
  ps: a => "slice of array ".concat(a[0], " from ").concat(a[1], " to ").concat(a[2])
}, {
  m: 'to_text',
  op: 'arrays_toJSON',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }],
  ps: a => "array ".concat(a[0], " as text")
},
// 2D / matrix ops
{
  m: 'create2d',
  op: 'arrays_create2D',
  gen: [{
    v: 'NAME'
  }, {
    v: 'JSON'
  }],
  ps: (a, u) => "new 2D array ".concat(a[0], " = ").concat(u(a[1]))
}, {
  m: 'get2d',
  op: 'arrays_get2D',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }, {
    v: 'ROW'
  }, {
    v: 'COL'
  }],
  ps: a => "item row ".concat(a[1], " col ").concat(a[2], " of array ").concat(a[0])
}, {
  m: 'set2d',
  op: 'arrays_set2D',
  gen: [{
    v: 'NAME'
  }, {
    v: 'ROW'
  }, {
    v: 'COL'
  }, {
    v: 'VALUE'
  }],
  ps: a => "set item row ".concat(a[1], " col ").concat(a[2], " of array ").concat(a[0], " to ").concat(a[3])
}, {
  m: 'transpose',
  op: 'arrays_transpose',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }],
  ps: a => "transpose of array ".concat(a[0])
}, {
  m: 'reshape',
  op: 'arrays_reshape',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }, {
    v: 'SHAPE'
  }],
  ps: (a, u) => "reshape array ".concat(a[0], " to ").concat(u(a[1]))
},
// functional ops -- FUNC stays a quoted JS-arrow string end-to-end (the runtime
// shim compiles it), so these round-trip through code hops like any other reporter.
{
  m: 'map',
  op: 'arrays_map',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }, {
    v: 'FUNC'
  }],
  ps: a => "map ".concat(a[1], " over array ").concat(a[0])
}, {
  m: 'filter',
  op: 'arrays_filter',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }, {
    v: 'FUNC'
  }],
  ps: a => "filter array ".concat(a[0], " by ").concat(a[1])
}, {
  m: 'reduce',
  op: 'arrays_reduce',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }, {
    v: 'FUNC'
  }, {
    v: 'INIT'
  }],
  ps: a => "reduce array ".concat(a[0], " with ").concat(a[1], " from ").concat(a[2])
},
// boolean
{
  m: 'contains',
  op: 'arrays_contains',
  kind: 'boolean',
  gen: [{
    v: 'NAME'
  }, {
    v: 'VALUE'
  }],
  ps: a => "array ".concat(a[0], " contains ").concat(a[1])
}];
const OP_TO_ARRAYS = {};
for (const e of ARRAY_ENTRIES) OP_TO_ARRAYS[e.op] = e;
OP_TO_ARRAYS.arrays_toString = OP_TO_ARRAYS.arrays_toJSON; // both decompile to `array N as text`
const ARRAY_METHODS = {};
for (const e of ARRAY_ENTRIES) (ARRAY_METHODS[e.m] || (ARRAY_METHODS[e.m] = [])).push(e);
function arraysCallToPseudo(method, args) {
  const cands = ARRAY_METHODS[method];
  if (!cands) return null;
  const e = cands.find(c => c.gen.length === args.length) || cands[0];
  return {
    text: e.ps(args, unq),
    kind: e.kind || 'command'
  };
}

// opcode -> entry (generator lookup); entries with op:null are reverse-only.
const OP_TO_SCRATCH = {};
for (const e of ENTRIES) if (e.op) OP_TO_SCRATCH[e.op] = e;

// method -> [entries] keyed by arg count (parser lookup; say/think overload by arity).
const SCRATCH_METHODS = {};
for (const e of ENTRIES) (SCRATCH_METHODS[e.m] || (SCRATCH_METHODS[e.m] = [])).push(e);

// Rebuild the pseudocode for a `scratch.<method>(args)` call, or null if unknown.
// `args` are already-translated pseudocode strings.
function scratchCallToPseudo(method, args) {
  const cands = SCRATCH_METHODS[method];
  if (!cands) return null;
  const e = cands.find(c => c.gen.length === args.length) || cands.find(c => c.gen.length <= args.length) || cands[0];
  return {
    text: e.ps(args, unq),
    kind: e.kind || 'command'
  };
}

// ---- generated-function naming (sprite disambiguation) ----------------------
// Generated hat/def function names are prefixed `s<idx>_` so every sprite's flag hat is a
// distinct Python/JS function. The parser strips the prefix (and any pyName `_N` dedup
// suffix) to recover the semantic name.
function spritePrefix(idx) {
  return "s".concat(idx, "_");
}
function stripSpritePrefix(name) {
  return String(name).replace(/^s\d+_/, '');
}

// Sanitize an arbitrary Scratch name (which may contain spaces/punctuation) into a valid
// Python/JS identifier. Single source of truth shared by the generator (SB3Creator.pyName)
// and the parser (to rebuild the original name via a rename map). No dedup here — callers
// that need uniqueness add it (pyName) or avoid collisions structurally (sprite prefixes).
const RESERVED = new Set(['for', 'while', 'if', 'else', 'elif', 'and', 'or', 'not', 'in', 'is', 'def', 'return', 'True', 'False', 'None', 'import', 'class', 'lambda', 'global', 'pass', 'break', 'continue', 'answer', 'function', 'var', 'let', 'const', 'null', 'undefined', 'new', 'delete', 'typeof', 'void', 'this', 'super', 'switch', 'case', 'default', 'try', 'catch', 'finally', 'throw', 'yield', 'await', 'async', 'do']);
function sanitizeIdent(name) {
  let id = String(name).trim().replace(/[^A-Za-z0-9_]+/g, '_').replace(/^_+|_+$/g, '') || 'v';
  if (/^[0-9]/.test(id)) id = 'v_' + id;
  if (RESERVED.has(id)) id += '_';
  return id;
}

/***/ }),

/***/ "./src/lib/sb3-creator.js":
/*!********************************!*\
  !*** ./src/lib/sb3-creator.js ***!
  \********************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var jszip__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jszip */ "./node_modules/jszip/dist/jszip.min.js");
/* harmony import */ var jszip__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(jszip__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _sb3_creator_runtime_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sb3-creator-runtime.js */ "./src/lib/sb3-creator-runtime.js");
/* harmony import */ var _sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./sb3-creator-scratchruntime.js */ "./src/lib/sb3-creator-scratchruntime.js");
/* harmony import */ var _sb3_creator_chostruntime_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./sb3-creator-chostruntime.js */ "./src/lib/sb3-creator-chostruntime.js");
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }

// Auto-generated hardware-extension registry (scripts/gen-runtime-registry.mjs). Covers all
// the LEGO/hardware extensions declaratively so the pluggable driver "works for all of them".

// Scratch-runtime shim table: maps graphical blocks (motion/looks/sensing/…) to
// reversible `scratch.<method>(...)` calls so Python/JS round-trips preserve the project.

// The host C target's runtime and shim naming (see cHostRuntime.js for why the
// shim is generated from OP_TO_SCRATCH rather than written out).


// Structured error classes
class SB3Error extends Error {
  constructor(message) {
    let type = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'SB3Error';
    super(message);
    this.name = type;
    this.isSB3Error = true;
  }
}
class ParseError extends SB3Error {
  constructor(message) {
    let line = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
    super(message, 'ParseError');
    this.line = line;
  }
}
class ValidationError extends SB3Error {
  constructor(message) {
    super(message, 'ValidationError');
  }
}
class AssetError extends SB3Error {
  constructor(message) {
    super(message, 'AssetError');
  }
}

/**
 * SB3 Creator: compiles the pseudocode language into a Scratch 3.0 project.
 */
class SB3Creator {
  constructor() {
    this.reset();
  }
  reset() {
    this.project = {
      targets: [],
      monitors: [],
      extensions: [],
      meta: {
        semver: "3.0.0",
        vm: "4.6.0",
        agent: "SB3 Creator/1.0.0"
      }
    };
    this.usedIds = new Set();
    this.variables = new Map(); // scope:name -> {id, name, isGlobal}
    this.lists = new Map(); // scope:name -> {id, name, isGlobal}
    this.broadcasts = new Map(); // name -> id
    this.assets = new Map(); // assetId -> {type, data, metadata}
    // Explicit scope declarations (GLOBAL / LOCAL / LIST) override the magic-name fallback.
    this.declaredGlobals = new Set(); // var names forced global
    this.declaredLocals = new Set(); // `${scope}:${name}` forced local
    this.declaredGlobalLists = new Set(); // list names forced global
    this.declaredLocalLists = new Set(); // `${scope}:${name}` forced local
    this.spriteColorIndex = 0;
    this.spriteColors = new Map(); // sprite name -> costume colour (for extra costumes)
    this.procedures = []; // registered custom blocks (for call-site matching)
    this.currentProcArgs = null; // param name -> {type} while parsing a definition body
    this.targetNames = new Set(['Stage']); // all sprite/stage names (for sensing_of)
    this.generatedSB3 = null;
    this.errors = [];
    this.warnings = [];
    this.scriptCount = 0;
    // Comments are the ground truth on the blocks, not the text: a `# comment`
    // line is attached as a Scratch block comment to the block that follows it,
    // so it survives compile → From-blocks (decompile) round-trips.
    this._pendingComment = '';
    this._commentSeq = 0;
  }

  // Use Scratch's character set for IDs
  generateId() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#%()*+,-./:;=?@[]^_`{|}~';
    let id;
    do {
      id = '';
      for (let i = 0; i < 20; i++) {
        id += chars[Math.floor(Math.random() * chars.length)];
      }
    } while (this.usedIds.has(id));
    this.usedIds.add(id);
    return id;
  }

  // Filesystem-safe id for asset filenames (mirrors Scratch's md5-hex names).
  // The full block-id alphabet contains '/' and '.', which JSZip path-normalizes
  // and would desync a costume's md5ext from its stored zip entry.
  generateAssetId() {
    const hex = '0123456789abcdef';
    let id;
    do {
      id = '';
      for (let i = 0; i < 32; i++) id += hex[Math.floor(Math.random() * 16)];
    } while (this.usedIds.has(id));
    this.usedIds.add(id);
    return id;
  }

  // Push a warning tagged with its 1-based source line number.
  warn(lineIndex, message) {
    this.warnings.push("Line ".concat(lineIndex + 1, ": ").concat(message));
  }

  // Strip a trailing `// comment` that is outside any double-quoted string.
  stripComment(line) {
    let inStr = false;
    for (let i = 0; i < line.length - 1; i++) {
      const c = line[i];
      if (c === '"') inStr = !inStr;else if (!inStr && c === '/' && line[i + 1] === '/') return line.slice(0, i);
    }
    return line;
  }

  // Reconcile project.extensions with the blocks that are actually used. Scratch
  // opcodes are `<category>_<name>`; any non-core category is an extension id. This
  // both AUTO-ADDS extensions the code needs (compile direction) and parses which
  // extensions are genuinely used in the blocks (read direction). Custom gallery
  // extensions also get an extensionURL so the VM can load them.
  // Source of truth for URLs: github.com/CrispStrobe/extensions (see reference/extensions/).
  syncExtensions() {
    let project = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : this.project;
    const CORE = SB3Creator.CORE_CATEGORIES;
    const used = new Set();
    for (const t of project.targets || []) {
      for (const b of Object.values(t.blocks || {})) {
        const op = b.opcode || '';
        const i = op.indexOf('_');
        if (i <= 0) continue;
        const prefix = op.slice(0, i);
        if (!CORE.has(prefix)) used.add(prefix);
      }
    }
    project.extensions = [...used];
    const urls = _objectSpread({}, project.extensionURLs || {});
    for (const id of used) if (SB3Creator.EXTENSION_URLS[id]) urls[id] = SB3Creator.EXTENSION_URLS[id];
    if (Object.keys(urls).length) project.extensionURLs = urls;
    return project.extensions;
  }

  // ---- Pluggable runtime/hardware extension convention (see RUNTIME_EXTENSIONS) ----

  // Look up an opcode in the runtime registry -> { runtime, method, kind, args, neutral }.
  runtimeOp(opcode) {
    const i = opcode.indexOf('_');
    if (i <= 0) return null;
    const reg = SB3Creator.RUNTIME_EXTENSIONS[opcode.slice(0, i)];
    const op = reg && reg.ops[opcode.slice(i + 1)];
    return op ? _objectSpread({
      runtime: reg.runtime
    }, op) : null;
  }

  // Resolve one runtime-op argument: a menu/dropdown shadow -> its field value (quoted);
  // a plain field -> the same; a value input -> the language value via `valFn(key)`.
  runtimeArg(b, key, blocks, valFn) {
    const input = b.inputs[key];
    // Blocks whose arguments are fields rather than inputs (the stc12 pin blocks are the
    // first) would otherwise resolve to a neutral value and lose the pin name entirely.
    if (!input && b.fields && b.fields[key]) return this.pyStr(String(b.fields[key][0]));
    if (!input) return valFn(key);
    const inner = input[1];
    if (!Array.isArray(inner)) {
      const shadow = blocks[inner];
      if (shadow && shadow.shadow && shadow.fields) {
        const fk = Object.keys(shadow.fields)[0];
        if (fk) return JSON.stringify(String(shadow.fields[fk][0]));
      }
    }
    return valFn(key);
  }

  // Build `_<runtime>.<method>(args)` for a runtime-extension block, or null. Records the
  // runtime as used so its driver shim gets emitted.
  runtimeCall(b, blocks, valFn) {
    const op = this.runtimeOp(b.opcode);
    if (!op) return null;
    if (!this._runtimesUsed) this._runtimesUsed = new Set();
    this._runtimesUsed.add(b.opcode.slice(0, b.opcode.indexOf('_')));
    const args = (op.args || []).map(k => this.runtimeArg(b, k, blocks, valFn));
    const call = "_".concat(op.runtime, ".").concat(op.method, "(").concat(args.join(', '), ")");
    return {
      kind: op.kind,
      call: this._async ? "await ".concat(call) : call
    };
  }

  // Emit a driver for a runtime extension. The program is driver-agnostic; this is the
  // single swap point. `mode` selects the backend:
  //   'shim'     — neutral no-op stub (default): runs anywhere, drives nothing.
  //   'remote'   — forwards each call to a Brickwright bridge over WebSocket
  //                (github.com/CrispStrobe/brickwright-bridges, e.g. universal_lego_bridge.py,
  //                normalized JSON {"command","args"} → device binary).
  //   'ondevice' — for on-brick code (ev3dev/pybricks); the per-hardware transpilers
  //                (github.com/CrispStrobe/extensions, ev3dev_py_transpile.js → real ev3dev2)
  //                are the source of truth — emit a header pointing there over the neutral base.
  // `lang` is 'py' or 'js'. See reference/runtime-drivers.md.
  runtimeShim(extId, lang) {
    let mode = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 'shim';
    const reg = SB3Creator.RUNTIME_EXTENSIONS[extId];
    if (!reg) return [];
    const rt = reg.runtime;
    const methods = new Map();
    for (const op of Object.values(reg.ops)) if (!methods.has(op.method)) methods.set(op.method, op);
    const cls = rt.charAt(0).toUpperCase() + rt.slice(1);
    // The simulated-board driver. Only the stc12 runtime has the pin table needed to
    // speak boundary A, so other runtimes fall back to the neutral stub.
    if (mode === 'simulator' && extId === 'stc12' && this._driverPins) {
      return this.stc12SimulatorDriver(lang, this._driverPins);
    }
    // The circuit extension talks directly to the board (boundary B).
    // Meter reporters sample at display rate (~60 Hz), not per edge.
    if (mode === 'simulator' && extId === 'circuit') {
      return this.circuitSimulatorDriver(lang);
    }
    const banner = {
      shim: 'neutral stub — drives nothing; implement to drive real hardware',
      simulator: 'simulated board — no board attached for this runtime, so neutral',
      remote: "forwards to a Brickwright bridge (brickwright-bridges) over WebSocket",
      ondevice: "on-brick target \u2014 see the per-hardware transpiler (extensions/CrispStrobe) for real ev3dev/pybricks code"
    }[mode] || 'neutral stub';
    if (lang === 'py') {
      const lines = ["# _".concat(rt, " driver \u2014 ").concat(banner)];
      if (mode === 'remote') {
        lines.push('# pip install websockets; run a bridge from github.com/CrispStrobe/brickwright-bridges');
        lines.push('import json');
        lines.push("class _".concat(cls, "Driver:"));
        lines.push('    def __init__(self, url="ws://localhost:8080"): self._url = url; self._ws = None');
        lines.push('    def _send(self, command, args):');
        lines.push("        payload = json.dumps({\"ext\": \"".concat(rt, "\", \"command\": command, \"args\": args})"));
        lines.push('        # send `payload` to the bridge (async websockets); the bridge maps it to the');
        lines.push('        # device per hub — see brickwright-bridges/universal_lego_bridge.py from_normalized.');
      } else {
        lines.push("class _".concat(cls, "Driver:"));
      }
      const df = this._async ? 'async def' : 'def'; // async so `await _boost.x()` works
      for (const _ref of methods) {
        var _ref2 = _slicedToArray(_ref, 2);
        const method = _ref2[0];
        const op = _ref2[1];
        if (mode === 'remote' && op.kind === 'command') {
          lines.push("    ".concat(df, " ").concat(method, "(self, *a): self._send(\"").concat(method, "\", list(a))"));
          continue;
        }
        const ret = op.kind === 'command' ? 'pass' : op.kind === 'boolean' ? 'return False' : "return ".concat(op.neutral || '0');
        lines.push("    ".concat(df, " ").concat(method, "(self, *a): ").concat(ret));
      }
      lines.push('    def on(self, event, handler): pass  # register an event-hat handler');
      lines.push("_".concat(rt, " = _").concat(cls, "Driver()"));
      return lines;
    }
    const entries = [...methods].map(_ref3 => {
      let _ref4 = _slicedToArray(_ref3, 2),
        method = _ref4[0],
        op = _ref4[1];
      if (mode === 'remote' && op.kind === 'command') return "".concat(method, ": (...a) => _").concat(rt, "_send(\"").concat(method, "\", a)");
      const ret = op.kind === 'command' ? '() => {}' : op.kind === 'boolean' ? '() => false' : "() => ".concat(op.neutral || '0');
      return "".concat(method, ": ").concat(ret);
    });
    entries.push('on: (event, handler) => {}'); // register an event-hat handler
    const out = ["// _".concat(rt, " driver \u2014 ").concat(banner)];
    if (mode === 'remote') {
      // Real WebSocket transport to a Brickwright bridge. The bridge maps
      // {ext, command, args} to the device (per hub, e.g. universal_lego_bridge.py
      // from_normalized). Point the URL at your running bridge (8080 / 20110).
      out.push("const _".concat(rt, "_ws = (typeof WebSocket !== 'undefined') ? new WebSocket(\"ws://localhost:8080\") : null;"));
      out.push("const _".concat(rt, "_send = (command, args) => { if (_").concat(rt, "_ws && _").concat(rt, "_ws.readyState === 1) _").concat(rt, "_ws.send(JSON.stringify({ ext: \"").concat(rt, "\", command, args })); };"));
    }
    out.push("const _".concat(rt, " = { ").concat(entries.join(', '), " };"));
    return out;
  }

  // The `simulator` driver for the stc12 runtime: turns the emitted program into the MCU
  // side of **boundary A** (see reference/simulation-contract.md), talking to a board layer.
  //
  // The program says `turn on led1`; the board needs `setPin("P1.0", mode, driveHigh)`. Only
  // the project knows that led1 is P1.0, is push-pull, and is wired ACTIVE LOW — so the pin
  // table is emitted as data beside the driver. That inversion (`on` -> a 0 on an active-low
  // pin) is the whole reason the board can then *show* why the naive wiring stays dark.
  //
  // The host supplies `bwBoard`; with none attached the driver stays neutral, so the program
  // still runs standalone.
  stc12SimulatorDriver(lang, pins) {
    const table = {};
    for (const p of pins) {
      table[p.name] = {
        pin: "P".concat(p.port, ".").concat(p.bit),
        dir: p.direction,
        low: !!p.activeLow
      };
    }
    const json = JSON.stringify(table);
    // `set high`/`set low` are levels; `turn on`/`off` are states and respect the polarity.
    const drive = 'const _drv = (p, st) => (st === "high" ? true : st === "low" ? false : ((st === "on") !== p.low));';
    const mode = 'const _mod = (p) => (p.dir === "output" ? "pushpull" : p.dir === "analog" ? "input" : "quasi");';
    // Boundary A is (pins, TIME). Driving pins without advancing the clock leaves the
    // board frozen: the 20 ms brightness integrator never samples, RC never charges, and
    // the buzzer has no edges to measure a period from. So a `wait` must move the clock —
    // which means overriding the neutral `scratch.wait` the stage shim installs.
    if (lang === 'py') {
      return ['# _stc12 driver — simulated board (boundary A). Supply `bw_board` to attach one.', 'import json', "_stc12_pins = json.loads(".concat(this.pyStr(json), ")"), 'class _Stc12Simulated:', '    def _p(self, name): return _stc12_pins.get(name)', '    def _mode(self, p): return "pushpull" if p["dir"] == "output" else ("input" if p["dir"] == "analog" else "quasi")', '    def _drive(self, p, st): return True if st == "high" else False if st == "low" else ((st == "on") != p["low"])', '    def setPin(self, name, state):', '        p = self._p(name)', '        if p and _board(): _board().setPin(p["pin"], self._mode(p), self._drive(p, state))', '    def writePin(self, name, v):', '        p = self._p(name)', '        if p and _board(): _board().setPin(p["pin"], self._mode(p), bool(int(v)))', '    def togglePin(self, name):', '        p = self._p(name)', '        if p and _board(): _board().setPin(p["pin"], self._mode(p), not _board().readPin(p["pin"]))', '    def readPin(self, name):', '        p = self._p(name)', '        if not p or not _board(): return 0', '        # An ANALOG pin reads volts from the board; the MCU scales to counts.', '        if p["dir"] == "analog": return int(_board().readAnalog(p["pin"]) / 5.0 * 1023)', '        return (not _board().readPin(p["pin"])) if p["low"] else _board().readPin(p["pin"])', '    def setPwm(self, name, value):', '        p = self._p(name)', '        if p and _board(): _board().setPwm(p["pin"], int(value))', '    def setTone(self, name, value):', '        p = self._p(name)', '        if p and _board(): _board().setTone(p["pin"], int(value))', '    def setPort(self, name, value): pass  # TODO: whole-port sim', '    def readPort(self, name): return 0  # TODO: whole-port sim', '    def setPart(self, name, value): pass  # TODO: shift-register sim', '    def print(self, value, mode):', '        if mode == "text": print(value)', '        else: print(int(value))', '    def on(self, event, handler): pass', 'def _board(): return globals().get("bw_board")', '_stc12 = _Stc12Simulated()', '', '# Simulated time. A wait advances the board clock; without this the board is frozen.', '_bw_t = [0]', 'def _bw_wait(secs, *_a):', '    _bw_t[0] += int(round(float(secs) * 1e9))', '    b = _board()', '    if b: b.advanceTo(_bw_t[0])', 'scratch.wait = _bw_wait'];
    }
    return ['// _stc12 driver — simulated board (boundary A). Supply `bwBoard` to attach one.', "const _stc12_pins = ".concat(json, ";"), drive, mode, 'const _board = () => (typeof bwBoard !== "undefined" ? bwBoard : null);', 'const _stc12 = {', '    setPin: (name, st) => { const p = _stc12_pins[name], b = _board();', '        if (p && b) b.setPin(p.pin, _mod(p), _drv(p, st)); },', '    writePin: (name, v) => { const p = _stc12_pins[name], b = _board();', '        if (p && b) b.setPin(p.pin, _mod(p), !!Number(v)); },', '    togglePin: (name) => { const p = _stc12_pins[name], b = _board();', '        if (p && b) b.setPin(p.pin, _mod(p), !b.readPin(p.pin)); },', '    readPin: (name) => { const p = _stc12_pins[name], b = _board();', '        if (!p || !b) return 0;', '        // An ANALOG pin reads volts from the board; the MCU scales to counts.', '        if (p.dir === "analog") return Math.round(b.readAnalog(p.pin) / 5.0 * 1023);', '        return p.low ? (b.readPin(p.pin) ? 0 : 1) : b.readPin(p.pin); },', '    setPwm: (name, v) => { const p = _stc12_pins[name], b = _board();', '        if (p && b && b.setPwm) b.setPwm(p.pin, Number(v)); },', '    setTone: (name, v) => { const p = _stc12_pins[name], b = _board();', '        if (p && b && b.setTone) b.setTone(p.pin, Number(v)); },', '    setPort: (name, v) => {},',
    // TODO: whole-port sim
    '    readPort: (name) => 0,',
    // TODO: whole-port sim
    '    setPart: (name, v) => {},',
    // TODO: shift-register sim
    '    print: (v, mode) => { console.log(mode === "text" ? v : Number(v)); },', '    on: (event, handler) => {}', '};', '', '// Simulated time. A wait advances the board clock; without this the board is frozen:', '// the brightness integrator never samples and the buzzer has no edges to measure.', 'let _bw_t = 0n;', 'scratch.wait = (secs) => { _bw_t += BigInt(Math.round(Number(secs) * 1e9));', '    const b = _board(); if (b) b.advanceTo(_bw_t); };', 'const _bw_now_ns = () => _bw_t;'];
  }

  // The circuit extension driver — boundary B exposed to Python/JS. Meter reporters
  // sample at display rate (~60 Hz), not per edge (measured constraint from bw-board).
  circuitSimulatorDriver(lang) {
    // No-board returns 'needs the simulator', not 0 — a voltmeter that reads
    // 0 V when disconnected is indistinguishable from a grounded-net reading.
    if (lang === 'py') {
      return ['# _circuit driver — board instruments (boundary B). Supply `bw_board` to attach one.', '# No-board reporters return "needs the simulator", never 0 — refuse with a reason.', 'class _CircuitSimulated:', '    def nodeVoltage(self, net):', '        b = _board()', '        return b.nodeVoltage(net) if b else "needs the simulator"', '    def branchCurrent(self, part):', '        b = _board()', '        return b.branchCurrent(part, "a") if b else "needs the simulator"', '    def resistance(self, a, b_net):', '        b = _board()', '        return b.resistance(a, b_net) if b else "needs the simulator"', '    def ledBrightness(self, part):', '        b = _board()', '        return b.ledBrightness(part) if b else "needs the simulator"', '    def buzzerTone(self, part):', '        b = _board()', '        if not b: return "needs the simulator"', '        r = b.buzzerTone(part)', '        return r.get("hz", 0) if r.get("on") else 0', '    def setControl(self, control, value):', '        b = _board()', '        if b: b.setControl(control, float(value))', '    def setPower(self, state):', '        b = _board()', '        if b: b.setPower(state == "on")', '_circuit = _CircuitSimulated()'];
    }
    return ['// _circuit driver — board instruments (boundary B). Supply `bwBoard` to attach one.', '// No-board reporters return "needs the simulator", never 0 — refuse with a reason.', 'const _circuit = {', '    nodeVoltage: (net) => { const b = _board(); return b ? b.nodeVoltage(net) : "needs the simulator"; },', '    branchCurrent: (part) => { const b = _board(); return b ? b.branchCurrent(part, "a") : "needs the simulator"; },', '    resistance: (a, bNet) => { const b = _board(); return b ? b.resistance(a, bNet) : "needs the simulator"; },', '    ledBrightness: (part) => { const b = _board(); return b ? b.ledBrightness(part) : "needs the simulator"; },', '    buzzerTone: (part) => { const b = _board(); if (!b) return "needs the simulator";', '        const r = b.buzzerTone(part); return r && r.on ? r.hz : 0; },', '    setControl: (control, v) => { const b = _board(); if (b) b.setControl(control, Number(v)); },', '    setPower: (state) => { const b = _board(); if (b) b.setPower(state === "on"); }', '};'];
  }

  // Attach any buffered `# comment` to a freshly created block as a Scratch block
  // comment (stored on the target, referenced by the block) so it survives to decompile.
  attachPendingComment(target, block, blockId) {
    if (!this._pendingComment || !block) return;
    const cid = "cmt_".concat(this._commentSeq++);
    if (!target.comments) target.comments = {};
    target.comments[cid] = {
      blockId,
      x: 0,
      y: 0,
      width: 200,
      height: 100,
      minimized: false,
      text: this._pendingComment
    };
    block.comment = cid;
    this._pendingComment = '';
  }

  // Determine if a variable should be global.
  // Explicit GLOBAL/LOCAL declarations win; otherwise fall back to the legacy
  // magic-name list (kept only for backwards compatibility) or Stage scope.
  isGlobalVariable(name, target) {
    if (this.declaredLocals.has("".concat(target.name, ":").concat(name))) return false;
    if (this.declaredGlobals.has(name)) return true;
    if (target.isStage) return true;
    const globalVars = ['health', 'score', 'game active', 'speed', 'lives', 'level', 'time', 'points'];
    return globalVars.includes(name.toLowerCase());
  }
  isGlobalList(name, target) {
    if (this.declaredLocalLists.has("".concat(target.name, ":").concat(name))) return false;
    if (this.declaredGlobalLists.has(name)) return true;
    return target.isStage;
  }
  getOrCreateVariable(name, target) {
    const isGlobal = this.isGlobalVariable(name, target);
    const scope = isGlobal ? 'Stage' : target.name;
    const key = "".concat(scope, ":").concat(name);
    if (!this.variables.has(key)) {
      const id = this.generateId();
      this.variables.set(key, {
        id,
        name,
        isGlobal
      });
      const varTarget = isGlobal ? this.project.targets.find(t => t.isStage) : target;
      if (varTarget) {
        if (!varTarget.variables) varTarget.variables = {};
        varTarget.variables[id] = [name, 0];

        // Create monitor for global variables
        if (isGlobal) {
          this.createMonitor(id, name, 'data_variable');
        }
      }
    }
    return this.variables.get(key);
  }
  getOrCreateList(name, target) {
    const isGlobal = this.isGlobalList(name, target);
    const scope = isGlobal ? 'Stage' : target.name;
    const key = "".concat(scope, ":").concat(name);
    if (!this.lists.has(key)) {
      const id = this.generateId();
      this.lists.set(key, {
        id,
        name,
        isGlobal
      });
      const listTarget = isGlobal ? this.project.targets.find(t => t.isStage) : target;
      if (listTarget) {
        if (!listTarget.lists) listTarget.lists = {};
        listTarget.lists[id] = [name, []];
        this.createMonitor(id, name, 'data_listcontents');
      }
    }
    return this.lists.get(key);
  }

  // Does a variable already exist in scope? Used to disambiguate reporter phrases
  // (e.g. `size`) from user variables of the same name.
  variableExists(name, target) {
    return this.variables.has("Stage:".concat(name)) || this.variables.has("".concat(target.name, ":").concat(name));
  }
  listExists(name, target) {
    return this.lists.has("Stage:".concat(name)) || this.lists.has("".concat(target.name, ":").concat(name));
  }
  getOrCreateBroadcast(name) {
    if (!this.broadcasts.has(name)) {
      const id = this.generateId();
      this.broadcasts.set(name, id);
      const stage = this.project.targets.find(t => t.isStage);
      if (stage) {
        if (!stage.broadcasts) stage.broadcasts = {};
        stage.broadcasts[id] = name;
      }
    }
    return {
      id: this.broadcasts.get(name),
      name
    };
  }

  // Set a monitor's initial on-stage visibility (used by show/hide commands so
  // the display state matches the author's intent from frame 0, not just after
  // the runtime show/hide block fires).
  setMonitorVisible(varId, visible) {
    const m = this.project.monitors.find(mon => mon.id === varId);
    if (m) m.visible = visible;
  }
  createMonitor(varId, varName) {
    let opcode = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 'data_variable';
    if (this.project.monitors.find(m => m.id === varId)) return;
    const isList = opcode === 'data_listcontents';
    const monitorY = 5 + this.project.monitors.length * 28;
    this.project.monitors.push({
      id: varId,
      mode: isList ? "list" : "default",
      opcode,
      params: isList ? {
        LIST: varName
      } : {
        VARIABLE: varName
      },
      spriteName: null,
      value: isList ? [] : 0,
      width: isList ? 100 : 0,
      height: isList ? 120 : 0,
      x: 5,
      y: monitorY,
      // Hidden by default — games use lots of internal state (loop counters,
      // board cells) that shouldn't clutter the stage. Use `show variable X`
      // / `show list X` to display one.
      visible: false,
      sliderMin: 0,
      sliderMax: 100,
      isDiscrete: true
    });
  }

  // Create shadow block for dropdown menus
  createShadowBlock(opcode, fieldName, value, parentId) {
    const shadowId = this.generateId();
    const shadowOpcode = this.getShadowOpcode(opcode, fieldName);
    return {
      id: shadowId,
      block: {
        opcode: shadowOpcode,
        next: null,
        parent: parentId,
        inputs: {},
        fields: {
          [fieldName]: [value, null]
        },
        shadow: true,
        topLevel: false
      }
    };
  }
  getShadowOpcode(parentOpcode, fieldName) {
    const shadowMap = {
      'KEY_OPTION': 'sensing_keyoptions',
      'TOUCHINGOBJECTMENU': 'sensing_touchingobjectmenu',
      'DISTANCETOMENU': 'sensing_distancetomenu',
      'BACKDROP': 'event_whenbackdropswitchesto_menu',
      'BROADCAST_OPTION': 'event_broadcast_menu',
      'STOP_OPTION': 'control_stop_menu',
      'CLONE_OPTION': 'control_create_clone_of_menu'
    };
    return shadowMap[fieldName] || parentOpcode + '_menu';
  }
  createBlock(opcode) {
    let options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    const id = this.generateId();
    const block = _objectSpread({
      opcode,
      next: null,
      parent: null,
      inputs: {},
      fields: {},
      shadow: false,
      topLevel: false
    }, options);
    return {
      id,
      block: {
        [id]: block
      }
    };
  }

  // ---- Expression engine helpers -------------------------------------------------

  // Register a reporter/boolean block and return its id.
  pushBlock(context, opcode) {
    let inputs = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    let fields = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {};
    const id = this.generateId();
    context.extraBlocks[id] = {
      opcode,
      parent: context.parentId,
      next: null,
      shadow: false,
      topLevel: false,
      inputs,
      fields
    };
    return id;
  }

  // Register a dropdown menu shadow block and return an input array [1, id].
  menuInput(context, opcode, field, value) {
    const id = this.generateId();
    context.extraBlocks[id] = {
      opcode,
      parent: context.parentId,
      next: null,
      shadow: true,
      topLevel: false,
      inputs: {},
      fields: {
        [field]: [value, null]
      }
    };
    return [1, id];
  }
  valueOfBlock(id) {
    return [3, id, [4, "0"]];
  }

  // Index of the ')' matching the '(' at position `open`, or -1.
  matchParen(s, open) {
    let depth = 0,
      inStr = false;
    for (let i = open; i < s.length; i++) {
      const c = s[i];
      if (c === '"') {
        inStr = !inStr;
        continue;
      }
      if (inStr) continue;
      if (c === '(') depth++;else if (c === ')') {
        depth--;
        if (depth === 0) return i;
      }
    }
    return -1;
  }
  stripOuterParens(s) {
    s = s.trim();
    while (s.startsWith('(') && this.matchParen(s, 0) === s.length - 1) {
      s = s.slice(1, -1).trim();
    }
    return s;
  }
  prevMeaningful(s, i) {
    for (let j = i - 1; j >= 0; j--) {
      if (s[j] !== ' ') return s[j];
    }
    return null;
  }

  // Split `s` at the rightmost top-level occurrence of any operator in `ops`
  // (left-associative). Respects parentheses and quotes. Returns {left,right,op} or null.
  splitBinary(s, ops) {
    let opts = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    const ci = !!opts.ci;
    let depth = 0,
      inStr = false,
      best = null;
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (ch === '"') {
        inStr = !inStr;
        continue;
      }
      if (inStr) continue;
      if (ch === '(') {
        depth++;
        continue;
      }
      if (ch === ')') {
        depth--;
        continue;
      }
      if (depth !== 0) continue;
      for (const op of ops) {
        const seg = s.substr(i, op.length);
        if (ci ? seg.toLowerCase() !== op.toLowerCase() : seg !== op) continue;
        if (op === '+' || op === '-') {
          const prev = this.prevMeaningful(s, i);
          if (prev === null || '+-*/(,'.includes(prev)) continue; // unary sign, not a binary op
        }
        if (op === '<' && s[i + 1] === '=') continue;
        if (op === '>' && s[i + 1] === '=') continue;
        if (op === '=' && (s[i - 1] === '<' || s[i - 1] === '>' || s[i + 1] === '=')) continue;
        if (!s.slice(0, i).trim() || !s.slice(i + op.length).trim()) continue;
        best = {
          index: i,
          op
        };
      }
    }
    if (!best) return null;
    return {
      left: s.slice(0, best.index).trim(),
      right: s.slice(best.index + best.op.length).trim(),
      op: best.op.trim()
    };
  }

  // Parse a numeric/string value expression into a Scratch input array.
  parseValue(valueStr, context) {
    let s = this.stripOuterParens((valueStr || '').trim());

    // Literals
    if (/^-?\d+(\.\d+)?$/.test(s)) return [1, [4, s]];
    // Hex, because a bit mask is unreadable in decimal and firmware is written in them.
    if (/^0[xX][0-9a-fA-F]+$/.test(s)) return [1, [4, String(parseInt(s, 16))]];
    if (s.length >= 2 && s.startsWith('"') && s.endsWith('"') && this.matchQuote(s) === s.length - 1) {
      return [1, [10, s.slice(1, -1)]];
    }
    if (/^(true|false)$/i.test(s)) return [1, [10, s.toLowerCase()]];
    if (/^#[0-9a-fA-F]{6}$/.test(s)) return [1, [9, s.toLowerCase()]];

    // Bounded reporters (item/letter/pick random) are recognized before operator
    // splitting: their trailing `of`/`to`/`in` keyword bounds an index/argument
    // expression that may itself contain operators (e.g. `item (r*8+c)+1 of board`).
    // Unbounded reporters (abs/round/…) stay after operators so that
    // `abs of vx * -1` keeps its `(abs of vx) * -1` meaning.
    if (/^(item|letter|pick random)\b/i.test(s)) {
      const early = this.parseReporter(s, context);
      if (early) return early;
    }

    // Binary operators, loosest binding first
    let sp;
    if (sp = this.splitBinary(s, [' join '])) {
      return this.valueOfBlock(this.pushBlock(context, 'operator_join', {
        STRING1: this.parseValue(sp.left, context),
        STRING2: this.parseValue(sp.right, context)
      }));
    }
    if (sp = this.splitBinary(s, ['+', '-'])) {
      const op = sp.op === '+' ? 'operator_add' : 'operator_subtract';
      return this.valueOfBlock(this.pushBlock(context, op, {
        NUM1: this.parseValue(sp.left, context),
        NUM2: this.parseValue(sp.right, context)
      }));
    }
    if (sp = this.splitBinary(s, ['*', '/', ' mod '])) {
      const op = sp.op === '*' ? 'operator_multiply' : sp.op === '/' ? 'operator_divide' : 'operator_mod';
      return this.valueOfBlock(this.pushBlock(context, op, {
        NUM1: this.parseValue(sp.left, context),
        NUM2: this.parseValue(sp.right, context)
      }));
    }

    // Unary minus applied to a non-literal (e.g. `-score`)
    if (s.startsWith('-') && s.length > 1) {
      return this.valueOfBlock(this.pushBlock(context, 'operator_subtract', {
        NUM1: [1, [4, "0"]],
        NUM2: this.parseValue(s.slice(1).trim(), context)
      }));
    }

    // Reporter phrases
    const reporter = this.parseReporter(s, context);
    if (reporter) return reporter;

    // Identifier -> list or variable reporter
    if (/^[a-zA-Z_][a-zA-Z0-9_\s]*$/.test(s)) {
      if (this.listExists(s, context.target)) {
        const list = this.getOrCreateList(s, context.target);
        return [3, [13, list.name, list.id], [10, ""]];
      }
      const variable = this.getOrCreateVariable(s, context.target);
      return [3, [12, variable.name, variable.id], [10, ""]];
    }

    // Fallback: string literal
    return [1, [10, s]];
  }
  matchQuote(s) {
    for (let i = 1; i < s.length; i++) {
      if (s[i] === '"') return i;
    }
    return -1;
  }

  // Reporter phrases (blocks that report a value). Returns an input array or null.
  parseReporter(s, context) {
    var _this = this;
    const B = function B(op) {
      let inputs = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      let fields = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
      return _this.valueOfBlock(_this.pushBlock(context, op, inputs, fields));
    };
    let m;

    // Custom-block parameters resolve to argument reporters inside their definition.
    if (this.currentProcArgs && this.currentProcArgs.has(s)) {
      const arg = this.currentProcArgs.get(s);
      const op = arg.type === 'b' ? 'argument_reporter_boolean' : 'argument_reporter_string_number';
      return B(op, {}, {
        VALUE: [s, null]
      });
    }

    // STC12 pin read: digital level, or the 10-bit ADC value for an ANALOG pin.
    if ((m = s.match(/^read\s+([A-Za-z_]\w*)$/i)) && this.stcPin(m[1])) {
      return B('stc12_read', {}, {
        PIN: [this.stcPin(m[1]).name, null]
      });
    }
    // STC12 port read: the whole 8-bit port value.
    if ((m = s.match(/^read\s+([A-Za-z_]\w*)$/i)) && this.stcPort(m[1])) {
      return B('stc12_readport', {}, {
        PORT: [this.stcPort(m[1]).name, null]
      });
    }
    // Circuit extension reporters (boundary B instruments).
    if (m = s.match(/^voltage at\s+(.+)$/i)) {
      return B('circuit_nodevoltage', {
        NET: this.parseValue(m[1], context)
      });
    }
    if (m = s.match(/^current through\s+(.+)$/i)) {
      return B('circuit_branchcurrent', {
        PART: this.parseValue(m[1], context)
      });
    }
    if (m = s.match(/^resistance between\s+(.+?)\s+and\s+(.+)$/i)) {
      return B('circuit_resistance', {
        A: this.parseValue(m[1], context),
        B: this.parseValue(m[2], context)
      });
    }
    if (m = s.match(/^brightness of\s+(.+)$/i)) {
      return B('circuit_ledbrightness', {
        PART: this.parseValue(m[1], context)
      });
    }
    if (m = s.match(/^tone of\s+(.+)$/i)) {
      return B('circuit_buzzertone', {
        PART: this.parseValue(m[1], context)
      });
    }
    if (m = s.match(/^pick random\s+(.+)$/i)) {
      const parts = this.splitBinary(m[1], [' to '], {
        ci: true
      });
      if (parts) {
        return B('operator_random', {
          FROM: this.parseValue(parts.left, context),
          TO: this.parseValue(parts.right, context)
        });
      }
    }
    if (m = s.match(/^round\s+(.+)$/i)) {
      return B('operator_round', {
        NUM: this.parseValue(m[1], context)
      });
    }
    // Bitwise. Scratch has none, and that absence is what made half the real 8051
    // firmware in the corpus untranslatable — masking a port, setting one bit, shifting
    // a reading. Worded like `mod` and `join` rather than punctuated, so pseudocode
    // still reads aloud.
    if (m = s.match(/^bitnot\s+(.+)$/i)) return B('bitops_not', {
      NUM: this.parseValue(m[1], context)
    });
    for (const _ref5 of [['bitand', 'and'], ['bitor', 'or'], ['bitxor', 'xor'], ['shiftleft', 'shl'], ['shiftright', 'shr']]) {
      var _ref6 = _slicedToArray(_ref5, 2);
      const word = _ref6[0];
      const op = _ref6[1];
      const sp = this.splitBinary(s, [" ".concat(word, " ")], {
        ci: true
      });
      if (sp) {
        return B("bitops_".concat(op), {
          NUM1: this.parseValue(sp.left, context),
          NUM2: this.parseValue(sp.right, context)
        });
      }
    }
    // Planète Maths distinctive reporters (no standard equivalent). syncExtensions
    // auto-declares the `planetemaths` extension from these opcodes.
    if (m = s.match(/^factorial of\s+(.+)$/i)) return B('planetemaths_factorial', {
      NUM1: this.parseValue(m[1], context)
    });
    if (m = s.match(/^sum of digits of\s+(.+)$/i)) return B('planetemaths_sommechiffres', {
      NUM1: this.parseValue(m[1], context)
    });
    if (m = s.match(/^min of\s+(.+?)\s+and\s+(.+)$/i)) return B('planetemaths_min', {
      NUM1: this.parseValue(m[1], context),
      NUM2: this.parseValue(m[2], context)
    });
    if (m = s.match(/^max of\s+(.+?)\s+and\s+(.+)$/i)) return B('planetemaths_max', {
      NUM1: this.parseValue(m[1], context),
      NUM2: this.parseValue(m[2], context)
    });
    if (m = s.match(/^(.+?)\s+to the power of\s+(.+)$/i)) return B('planetemaths_pow', {
      NUM1: this.parseValue(m[1], context),
      NUM2: this.parseValue(m[2], context)
    });
    if (/^pi$/i.test(s) && !this.variableExists('pi', context.target)) return B('planetemaths_nombre_pi', {});
    if (/^euler$/i.test(s) && !this.variableExists('euler', context.target)) return B('planetemaths_nombre_e', {});
    // Arrays & Vectors reporters (anchored on `array "NAME"`; 0-based).
    if (/\barray\s+"/.test(s)) {
      const aN = n => [1, [10, n]];
      // 2D / matrix reporters. get2D first, so `item row R col C of array` isn't
      // mis-parsed as a 1D `item <index> of array`.
      if (m = s.match(/^item\s+row\s+(.+?)\s+col\s+(.+?)\s+of array\s+"([^"]*)"$/i)) return B('arrays_get2D', {
        NAME: aN(m[3]),
        ROW: this.parseValue(m[1], context),
        COL: this.parseValue(m[2], context)
      });
      if (m = s.match(/^transpose of array\s+"([^"]*)"$/i)) return B('arrays_transpose', {
        NAME: aN(m[1])
      });
      if (m = s.match(/^reshape array\s+"([^"]*)"\s+to\s+(.+)$/i)) return B('arrays_reshape', {
        NAME: aN(m[1]),
        SHAPE: [1, [10, m[2].trim()]]
      });
      // functional reporters (FUNC is a quoted JS arrow string; emitted as a Python lambda / raw JS)
      if (m = s.match(/^map\s+"([^"]*)"\s+over array\s+"([^"]*)"$/i)) return B('arrays_map', {
        NAME: aN(m[2]),
        FUNC: [1, [10, m[1]]]
      });
      if (m = s.match(/^filter array\s+"([^"]*)"\s+by\s+"([^"]*)"$/i)) return B('arrays_filter', {
        NAME: aN(m[1]),
        FUNC: [1, [10, m[2]]]
      });
      if (m = s.match(/^reduce array\s+"([^"]*)"\s+with\s+"([^"]*)"\s+from\s+(.+)$/i)) return B('arrays_reduce', {
        NAME: aN(m[1]),
        FUNC: [1, [10, m[2]]],
        INIT: this.parseValue(m[3], context)
      });
      if (m = s.match(/^item\s+(.+?)\s+of array\s+"([^"]*)"$/i)) return B('arrays_get', {
        NAME: aN(m[2]),
        INDEX: this.parseValue(m[1], context)
      });
      if (m = s.match(/^pop from array\s+"([^"]*)"$/i)) return B('arrays_pop', {
        NAME: aN(m[1])
      });
      if (m = s.match(/^length of array\s+"([^"]*)"$/i)) return B('arrays_length', {
        NAME: aN(m[1])
      });
      if (m = s.match(/^sum of array\s+"([^"]*)"$/i)) return B('arrays_sum', {
        NAME: aN(m[1])
      });
      if (m = s.match(/^(?:mean|average) of array\s+"([^"]*)"$/i)) return B('arrays_mean', {
        NAME: aN(m[1])
      });
      if (m = s.match(/^smallest of array\s+"([^"]*)"$/i)) return B('arrays_min', {
        NAME: aN(m[1])
      });
      if (m = s.match(/^largest of array\s+"([^"]*)"$/i)) return B('arrays_max', {
        NAME: aN(m[1])
      });
      if (m = s.match(/^index of\s+(.+?)\s+in array\s+"([^"]*)"$/i)) return B('arrays_indexOf', {
        NAME: aN(m[2]),
        VALUE: this.parseValue(m[1], context)
      });
      if (m = s.match(/^reverse of array\s+"([^"]*)"$/i)) return B('arrays_reverse', {
        NAME: aN(m[1])
      });
      if (m = s.match(/^flatten of array\s+"([^"]*)"$/i)) return B('arrays_flatten', {
        NAME: aN(m[1])
      });
      if (m = s.match(/^sort of array\s+"([^"]*)"\s+(ascending|descending)$/i)) return B('arrays_sort', {
        NAME: aN(m[1])
      }, {
        ORDER: [m[2].toLowerCase(), null]
      });
      if (m = s.match(/^slice of array\s+"([^"]*)"\s+from\s+(.+?)\s+to\s+(.+)$/i)) return B('arrays_slice', {
        NAME: aN(m[1]),
        START: this.parseValue(m[2], context),
        END: this.parseValue(m[3], context)
      });
      if (m = s.match(/^array\s+"([^"]*)"\s+as text$/i)) return B('arrays_toJSON', {
        NAME: aN(m[1])
      });
    }
    if (m = s.match(/^(abs|floor|ceiling|sqrt|sin|cos|tan|asin|acos|atan|ln|log)\s+of\s+(.+)$/i)) {
      return B('operator_mathop', {
        NUM: this.parseValue(m[2], context)
      }, {
        OPERATOR: [m[1].toLowerCase(), null]
      });
    }
    if (m = s.match(/^letter\s+(.+?)\s+of\s+(.+)$/i)) {
      return B('operator_letter_of', {
        LETTER: this.parseValue(m[1], context),
        STRING: this.parseValue(m[2], context)
      });
    }
    if (m = s.match(/^item\s+#\s+of\s+(.+)\s+in\s+(.+)$/i)) {
      const list = this.getOrCreateList(m[2].trim(), context.target);
      return B('data_itemnumoflist', {
        ITEM: this.parseValue(m[1], context)
      }, {
        LIST: [list.name, list.id]
      });
    }
    if ((m = s.match(/^item\s+(.+?)\s+of\s+(.+)$/i)) && this.listExists(m[2].trim(), context.target)) {
      const list = this.getOrCreateList(m[2].trim(), context.target);
      return B('data_itemoflist', {
        INDEX: this.parseValue(m[1], context)
      }, {
        LIST: [list.name, list.id]
      });
    }
    if (m = s.match(/^length of\s+(.+)$/i)) {
      const arg = m[1].trim();
      if (this.listExists(arg, context.target)) {
        const list = this.getOrCreateList(arg, context.target);
        return B('data_lengthoflist', {}, {
          LIST: [list.name, list.id]
        });
      }
      return B('operator_length', {
        STRING: this.parseValue(arg, context)
      });
    }
    if (m = s.match(/^distance to\s+(.+)$/i)) {
      const target = /^mouse(-pointer)?$/i.test(m[1].trim()) ? '_mouse_' : m[1].trim();
      return B('sensing_distanceto', {
        DISTANCETOMENU: this.menuInput(context, 'sensing_distancetomenu', 'DISTANCETOMENU', target)
      });
    }

    // [property] of [Sprite|Stage] -> sensing_of (only when the object is a real target).
    if ((m = s.match(/^(.+?)\s+of\s+(.+)$/i)) && this.targetExists(m[2].trim())) {
      const objName = m[2].trim();
      const object = /^stage$/i.test(objName) ? '_stage_' : objName;
      const propMap = {
        'x position': 'x position',
        'y position': 'y position',
        'direction': 'direction',
        'costume number': 'costume #',
        'costume name': 'costume name',
        'size': 'size',
        'volume': 'volume',
        'backdrop number': 'backdrop #',
        'backdrop name': 'backdrop name'
      };
      const prop = propMap[m[1].trim().toLowerCase()] || m[1].trim();
      return B('sensing_of', {
        OBJECT: this.menuInput(context, 'sensing_of_object_menu', 'OBJECT', object)
      }, {
        PROPERTY: [prop, null]
      });
    }

    // current date/time
    if (m = s.match(/^current (year|month|date|hour|minute|second)$/i)) {
      return B('sensing_current', {}, {
        CURRENTMENU: [m[1].toUpperCase(), null]
      });
    }
    if (/^day of week$/i.test(s)) return B('sensing_current', {}, {
      CURRENTMENU: ['DAYOFWEEK', null]
    });

    // Zero-argument reporters. Single ambiguous words defer to an existing variable.
    const simple = {
      'x position': 'motion_xposition',
      'y position': 'motion_yposition',
      'mouse x': 'sensing_mousex',
      'mouse y': 'sensing_mousey',
      'days since 2000': 'sensing_dayssince2000'
    };
    const key = s.toLowerCase();
    if (simple[key]) return B(simple[key]);
    if (key === 'answer') return B('sensing_answer');
    if (key === 'timer') return B('sensing_timer');
    if (key === 'loudness') return B('sensing_loudness');
    if (key === 'username') return B('sensing_username');
    if (key === 'costume number') return B('looks_costumenumbername', {}, {
      NUMBER_NAME: ['number', null]
    });
    if (key === 'costume name') return B('looks_costumenumbername', {}, {
      NUMBER_NAME: ['name', null]
    });
    if (key === 'backdrop number') return B('looks_backdropnumbername', {}, {
      NUMBER_NAME: ['number', null]
    });
    if (key === 'backdrop name') return B('looks_backdropnumbername', {}, {
      NUMBER_NAME: ['name', null]
    });
    const ambiguous = {
      direction: 'motion_direction',
      size: 'looks_size',
      volume: 'sound_volume'
    };
    if (ambiguous[key] && !this.variableExists(s, context.target)) return B(ambiguous[key]);
    return null;
  }
  targetExists(name) {
    const lower = name.toLowerCase();
    for (const n of this.targetNames) if (n.toLowerCase() === lower) return true;
    return false;
  }

  // Normalize a key name for KEY_OPTION / WHEN key pressed menus.
  normalizeKey(key) {
    key = key.toLowerCase().trim();
    const keyMap = {
      'leftarrow': 'left arrow',
      'rightarrow': 'right arrow',
      'uparrow': 'up arrow',
      'downarrow': 'down arrow',
      'left': 'left arrow',
      'right': 'right arrow',
      'up': 'up arrow',
      'down': 'down arrow'
    };
    return keyMap[key] || key;
  }

  // ---- STC12 / 8051 target: the device model ------------------------------------
  // `DEVICE` / `CLOCK` / `PIN` are top-level declarations (like GLOBAL / COSTUME) and
  // live on `project.stc`, so they survive pseudocode ⇄ blocks and ride along inside
  // project.json. The spelling deliberately mirrors ../stc-compiler's pseudocode
  // dialect (`stc_pseudocode.py`), which is this target's reference implementation
  // and test oracle — see generateC().
  stcConfig() {
    let project = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : this.project;
    if (!project.stc) project.stc = {
      device: 'stc12c5a60s2',
      clock: 11059200,
      pins: [],
      ports: [],
      parts: []
    };
    const cfg = project.stc;
    if (!cfg.ports) cfg.ports = [];
    if (!cfg.parts) cfg.parts = [];
    return cfg;
  }

  // A declared pin by name (case-insensitive), or null. Pin commands only claim a line
  // when the name really is a pin, so `turn on led1` cannot shadow anything else.
  stcPin(name) {
    const cfg = this.project && this.project.stc;
    if (!cfg || !name) return null;
    const lower = String(name).trim().toLowerCase();
    return cfg.pins.find(p => p.name.toLowerCase() === lower) || null;
  }

  // A declared whole-port by name, or null.
  stcPort(name) {
    const cfg = this.project && this.project.stc;
    if (!cfg || !cfg.ports || !name) return null;
    const lower = String(name).trim().toLowerCase();
    return cfg.ports.find(p => p.name.toLowerCase() === lower) || null;
  }

  // A declared shift-register part by name, or null.
  stcPart(name) {
    const cfg = this.project && this.project.stc;
    if (!cfg || !cfg.parts || !name) return null;
    const lower = String(name).trim().toLowerCase();
    return cfg.parts.find(p => p.name.toLowerCase() === lower) || null;
  }

  // Parse a top-level DEVICE / CLOCK / PIN declaration. Returns true if the line was one.
  parseStcDeclaration(trimmed, lineIndex) {
    let m;
    if (m = trimmed.match(/^DEVICE\s+([\w-]+):?$/i)) {
      const device = m[1].toLowerCase();
      if (!SB3Creator.STC_PARTS[device]) {
        this.warn(lineIndex, "Unknown DEVICE \"".concat(m[1], "\"; known: ").concat(Object.keys(SB3Creator.STC_PARTS).sort().join(', ')));
        return true;
      }
      this.stcConfig().device = device;
      return true;
    }
    if (m = trimmed.match(/^CLOCK\s+([\d_]+)\s*(hz|mhz)?$/i)) {
      const value = Number(m[1].replace(/_/g, ''));
      this.stcConfig().clock = /^mhz$/i.test(m[2] || '') ? value * 1000000 : value;
      return true;
    }
    if (m = trimmed.match(/^PIN\s+([A-Za-z_]\w*)\s*=\s*P([0-4])\.([0-7])\s+(OUTPUT|INPUT|ANALOG|PWM|TONE)(?:\s+ACTIVE\s+(LOW|HIGH))?$/i)) {
      const _m = m,
        _m2 = _slicedToArray(_m, 6),
        name = _m2[1],
        port = _m2[2],
        bit = _m2[3],
        direction = _m2[4],
        active = _m2[5];
      const cfg = this.stcConfig();
      if (this.stcPin(name)) {
        this.warn(lineIndex, "Pin \"".concat(name, "\" declared twice"));
        return true;
      }
      // ADC channel n is physically P1.n — there is no mux to anywhere else.
      if (/^analog$/i.test(direction) && port !== '1') {
        this.warn(lineIndex, "ANALOG is only available on P1.0-P1.7 (ADC0-ADC7), not P".concat(port, ".").concat(bit));
        return true;
      }
      // PORT conflict: a PIN inside a declared PORT would be clobbered by every
      // port write, and neither declaration looks wrong on its own.
      if (cfg.ports.some(w => w.port === Number(port))) {
        const conflict = cfg.ports.find(w => w.port === Number(port));
        this.warn(lineIndex, "P".concat(port, " is already declared as the whole port \"").concat(conflict.name, "\"; a PORT write covers all eight bits and would clobber P").concat(port, ".").concat(bit));
        return true;
      }
      cfg.pins.push({
        name,
        port: Number(port),
        bit: Number(bit),
        direction: direction.toLowerCase(),
        activeLow: /^low$/i.test(active || '')
      });
      return true;
    }
    // PORT <name> = P<n> OUTPUT|INPUT [ACTIVE LOW|HIGH]
    if (m = trimmed.match(/^PORT\s+([A-Za-z_]\w*)\s*=\s*P([0-4])\s+(OUTPUT|INPUT)(?:\s+ACTIVE\s+(LOW|HIGH))?$/i)) {
      const _m3 = m,
        _m4 = _slicedToArray(_m3, 5),
        name = _m4[1],
        port = _m4[2],
        direction = _m4[3],
        active = _m4[4];
      const cfg = this.stcConfig();
      const portNum = Number(port);
      if (this.stcPort(name) || this.stcPin(name) || this.stcPart(name)) {
        this.warn(lineIndex, "\"".concat(name, "\" declared twice"));
        return true;
      }
      // Conflict: a PIN already uses a bit on this port.
      const conflict = cfg.pins.find(p => p.port === portNum);
      if (conflict) {
        this.warn(lineIndex, "P".concat(port, " is already used one bit at a time, by \"").concat(conflict.name, "\" (P").concat(conflict.port, ".").concat(conflict.bit, "); a PORT writes all eight at once and would clobber it"));
        return true;
      }
      // Two PORTs on the same physical port.
      if (cfg.ports.some(p => p.port === portNum)) {
        this.warn(lineIndex, "P".concat(port, " is already declared as \"").concat(cfg.ports.find(p => p.port === portNum).name, "\""));
        return true;
      }
      cfg.ports.push({
        name,
        port: portNum,
        direction: direction.toLowerCase(),
        activeLow: /^low$/i.test(active || '')
      });
      return true;
    }
    // PART <name> = 74HC595 data P<p>.<b> clock P<p>.<b> latch P<p>.<b> [ACTIVE LOW|HIGH]
    if (m = trimmed.match(/^PART\s+([A-Za-z_]\w*)\s*=\s*74HC595\s+data\s+P([0-4])\.([0-7])\s+clock\s+P([0-4])\.([0-7])\s+latch\s+P([0-4])\.([0-7])(?:\s+ACTIVE\s+(LOW|HIGH))?$/i)) {
      const _m5 = m,
        _m6 = _slicedToArray(_m5, 9),
        name = _m6[1],
        dp = _m6[2],
        db = _m6[3],
        cp = _m6[4],
        cb = _m6[5],
        lp = _m6[6],
        lb = _m6[7],
        active = _m6[8];
      const cfg = this.stcConfig();
      if (this.stcPin(name) || this.stcPort(name) || this.stcPart(name)) {
        this.warn(lineIndex, "\"".concat(name, "\" declared twice"));
        return true;
      }
      const claims = [[Number(dp), Number(db)], [Number(cp), Number(cb)], [Number(lp), Number(lb)]];
      const claimSet = new Set(claims.map(_ref7 => {
        let _ref8 = _slicedToArray(_ref7, 2),
          p = _ref8[0],
          b = _ref8[1];
        return "".concat(p, ".").concat(b);
      }));
      if (claimSet.size !== 3) {
        this.warn(lineIndex, "\"".concat(name, "\" names the same pin twice; data, clock and latch must be three different pins"));
        return true;
      }
      // Check conflicts with existing PINs, PORTs, PARTs.
      for (const _ref9 of claims) {
        var _ref0 = _slicedToArray(_ref9, 2);
        const p = _ref0[0];
        const b = _ref0[1];
        const pinConflict = cfg.pins.find(pin => pin.port === p && pin.bit === b);
        if (pinConflict) {
          this.warn(lineIndex, "P".concat(p, ".").concat(b, " is already declared as \"").concat(pinConflict.name, "\"; a PART claims its pins"));
          return true;
        }
        const portConflict = cfg.ports.find(w => w.port === p);
        if (portConflict) {
          this.warn(lineIndex, "P".concat(p, ".").concat(b, " is inside the whole port \"").concat(portConflict.name, "\", which would clobber it"));
          return true;
        }
        for (const prev of cfg.parts) {
          if (prev.claims.some(_ref1 => {
            let _ref10 = _slicedToArray(_ref1, 2),
              pp = _ref10[0],
              pb = _ref10[1];
            return pp === p && pb === b;
          })) {
            this.warn(lineIndex, "P".concat(p, ".").concat(b, " is already claimed by \"").concat(prev.name, "\""));
            return true;
          }
        }
      }
      cfg.parts.push({
        name,
        type: '74hc595',
        claims,
        data: {
          port: Number(dp),
          bit: Number(db)
        },
        clock: {
          port: Number(cp),
          bit: Number(cb)
        },
        latch: {
          port: Number(lp),
          bit: Number(lb)
        },
        activeLow: /^low$/i.test(active || '')
      });
      return true;
    }
    return false;
  }

  // Parse a boolean condition expression into a block id.
  parseCondition(conditionStr, context) {
    var _this2 = this,
      _this$currentProcArgs;
    let s = this.stripOuterParens((conditionStr || '').trim());
    const push = function push(op) {
      let inputs = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      let fields = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
      return _this2.pushBlock(context, op, inputs, fields);
    };

    // not / or / and (loosest binding first)
    if (/^not\s+/i.test(s)) {
      const child = this.parseCondition(s.replace(/^not\s+/i, ''), context);
      return push('operator_not', {
        OPERAND: [2, child]
      });
    }
    let sp;
    if (sp = this.splitBinary(s, [' or '], {
      ci: true
    })) {
      return push('operator_or', {
        OPERAND1: [2, this.parseCondition(sp.left, context)],
        OPERAND2: [2, this.parseCondition(sp.right, context)]
      });
    }
    if (sp = this.splitBinary(s, [' and '], {
      ci: true
    })) {
      return push('operator_and', {
        OPERAND1: [2, this.parseCondition(sp.left, context)],
        OPERAND2: [2, this.parseCondition(sp.right, context)]
      });
    }

    // Planète Maths distinctive boolean (extension `planetemaths`).
    let mm;
    if (mm = s.match(/^(.+?)\s+is multiple of\s+(.+)$/i)) {
      return push('planetemaths_multiple', {
        NUM1: this.parseValue(mm[1], context),
        NUM2: this.parseValue(mm[2], context)
      });
    }
    // Arrays & Vectors boolean: array "NAME" contains VALUE
    if (mm = s.match(/^array\s+"([^"]*)"\s+contains\s+(.+)$/i)) {
      return push('arrays_contains', {
        NAME: [1, [10, mm[1]]],
        VALUE: this.parseValue(mm[2], context)
      });
    }

    // Comparisons. Scratch 3.0 has no native <= / >=, so build them from not().
    if (sp = this.splitBinary(s, ['<='])) {
      const gt = push('operator_gt', {
        OPERAND1: this.parseValue(sp.left, context),
        OPERAND2: this.parseValue(sp.right, context)
      });
      return push('operator_not', {
        OPERAND: [2, gt]
      });
    }
    if (sp = this.splitBinary(s, ['>='])) {
      const lt = push('operator_lt', {
        OPERAND1: this.parseValue(sp.left, context),
        OPERAND2: this.parseValue(sp.right, context)
      });
      return push('operator_not', {
        OPERAND: [2, lt]
      });
    }
    for (const _ref11 of [['<', 'operator_lt'], ['>', 'operator_gt'], ['=', 'operator_equals']]) {
      var _ref12 = _slicedToArray(_ref11, 2);
      const sym = _ref12[0];
      const op = _ref12[1];
      if (sp = this.splitBinary(s, [sym])) {
        return push(op, {
          OPERAND1: this.parseValue(sp.left, context),
          OPERAND2: this.parseValue(sp.right, context)
        });
      }
    }

    // Predicates
    let m;
    // A bare `read <pin>` used as a condition is the pin's level (active-low aware).
    if ((m = s.match(/^read\s+([A-Za-z_]\w*)$/i)) && this.stcPin(m[1])) {
      return push('stc12_read', {}, {
        PIN: [this.stcPin(m[1]).name, null]
      });
    }
    if ((m = s.match(/^read\s+([A-Za-z_]\w*)$/i)) && this.stcPort(m[1])) {
      return push('stc12_readport', {}, {
        PORT: [this.stcPort(m[1]).name, null]
      });
    }
    if (m = s.match(/^touching color\s+(.+)$/i)) {
      const color = this.parseValue(m[1].trim(), context);
      return push('sensing_touchingcolor', {
        COLOR: color
      });
    }
    if (m = s.match(/^touching\s+(.+)$/i)) {
      let name = m[1].trim();
      if (/^edge$/i.test(name)) name = '_edge_';else if (/^mouse(-pointer)?$/i.test(name)) name = '_mouse_';
      return push('sensing_touchingobject', {
        TOUCHINGOBJECTMENU: this.menuInput(context, 'sensing_touchingobjectmenu', 'TOUCHINGOBJECTMENU', name)
      });
    }
    if (m = s.match(/^key\s+(.+?)\s+pressed\??$/i)) {
      return push('sensing_keypressed', {
        KEY_OPTION: this.menuInput(context, 'sensing_keyoptions', 'KEY_OPTION', this.normalizeKey(m[1]))
      });
    }
    if (/^mouse down\??$/i.test(s)) {
      return push('sensing_mousedown');
    }
    if (sp = this.splitBinary(s, [' contains '], {
      ci: true
    })) {
      const left = sp.left.trim();
      if (this.listExists(left, context.target)) {
        const list = this.getOrCreateList(left, context.target);
        return push('data_listcontainsitem', {
          ITEM: this.parseValue(sp.right, context)
        }, {
          LIST: [list.name, list.id]
        });
      }
      return push('operator_contains', {
        STRING1: this.parseValue(sp.left, context),
        STRING2: this.parseValue(sp.right, context)
      });
    }

    // A boolean custom-block parameter used directly as a condition.
    if (this.currentProcArgs && ((_this$currentProcArgs = this.currentProcArgs.get(s)) === null || _this$currentProcArgs === void 0 ? void 0 : _this$currentProcArgs.type) === 'b') {
      return push('argument_reporter_boolean', {}, {
        VALUE: [s, null]
      });
    }

    // Default: treat as a boolean-ish value compared to true.
    return push('operator_equals', {
      OPERAND1: this.parseValue(s, context),
      OPERAND2: [1, [10, 'true']]
    });
  }
  unquote(s) {
    s = s.trim();
    if (s.length >= 2 && s.startsWith('"') && s.endsWith('"')) return s.slice(1, -1);
    return s;
  }

  // Parse `DEFINE [FAST] <signature>:` into {proccode, argNames, argTypes, warp, regexParts}.
  parseSignature(headerLine) {
    let sig = headerLine.replace(/^DEFINE\s+/i, '').replace(/:\s*$/, '').trim();
    let warp = false;
    if (/^FAST\s+/i.test(sig)) {
      warp = true;
      sig = sig.replace(/^FAST\s+/i, '');
    }
    const tokens = sig.match(/\([^)]*\)|<[^>]*>|[^\s]+/g) || [];
    const procParts = [];
    const template = []; // per proccode word: { lit } or { arg: true }
    const argNames = [];
    const argTypes = [];
    for (const tok of tokens) {
      if (tok.startsWith('(') || tok.startsWith('<')) {
        const type = tok.startsWith('<') ? 'b' : 's';
        argNames.push(tok.slice(1, -1).trim());
        argTypes.push(type);
        procParts.push(type === 'b' ? '%b' : '%s');
        template.push({
          arg: true
        });
      } else {
        procParts.push(tok);
        template.push({
          lit: tok
        });
      }
    }
    return {
      proccode: procParts.join(' '),
      argNames,
      argTypes,
      warp,
      template
    };
  }

  // Split a line into top-level tokens: parenthesized groups and quoted strings
  // count as a single token, so custom-block args like `(pr + 1)` stay intact.
  tokenizeTop(s) {
    const tokens = [];
    let i = 0;
    s = s.trim();
    while (i < s.length) {
      if (s[i] === ' ') {
        i++;
        continue;
      }
      if (s[i] === '(') {
        let depth = 0,
          j = i;
        for (; j < s.length; j++) {
          if (s[j] === '(') depth++;else if (s[j] === ')') {
            depth--;
            if (depth === 0) {
              j++;
              break;
            }
          }
        }
        tokens.push(s.slice(i, j));
        i = j;
        continue;
      }
      if (s[i] === '"') {
        let j = i + 1;
        while (j < s.length && s[j] !== '"') j++;
        j++;
        tokens.push(s.slice(i, j));
        i = j;
        continue;
      }
      let j = i;
      while (j < s.length && s[j] !== ' ' && s[j] !== '(' && s[j] !== '"') j++;
      tokens.push(s.slice(i, j));
      i = j;
    }
    return tokens;
  }

  // First-pass registration so calls resolve even before the DEFINE appears.
  registerProcedure(headerLine) {
    const sig = this.parseSignature(headerLine);
    if (this.procedures.some(p => p.proccode === sig.proccode)) return;
    this.procedures.push({
      proccode: sig.proccode,
      argIds: sig.argNames.map(() => this.generateId()),
      argNames: sig.argNames,
      argTypes: sig.argTypes,
      warp: sig.warp,
      template: sig.template
    });
    // Longest templates first so a more specific signature wins call matching.
    this.procedures.sort((a, b) => b.template.length - a.template.length);
  }

  // Build the definition blocks. Returns { block, extraBlocks, args } where `args`
  // maps param names to their type so the body emits argument reporters.
  parseDefine(headerLine, target) {
    const context = {
      target,
      extraBlocks: {},
      parentId: null
    };
    const sig = this.parseSignature(headerLine);
    const proc = this.procedures.find(p => p.proccode === sig.proccode);
    const argIds = proc.argIds;
    const argDefaults = sig.argTypes.map(t => t === 'b' ? 'false' : '');
    const args = new Map();
    sig.argNames.forEach((name, i) => args.set(name, {
      type: sig.argTypes[i]
    }));
    const defId = this.generateId();
    const protoId = this.generateId();
    const protoInputs = {};
    sig.argNames.forEach((name, i) => {
      const repId = this.generateId();
      context.extraBlocks[repId] = {
        opcode: sig.argTypes[i] === 'b' ? 'argument_reporter_boolean' : 'argument_reporter_string_number',
        next: null,
        parent: protoId,
        inputs: {},
        fields: {
          VALUE: [name, null]
        },
        shadow: true,
        topLevel: false
      };
      protoInputs[argIds[i]] = [1, repId];
    });
    context.extraBlocks[protoId] = {
      opcode: 'procedures_prototype',
      next: null,
      parent: defId,
      inputs: protoInputs,
      fields: {},
      shadow: true,
      topLevel: false,
      mutation: {
        tagName: 'mutation',
        children: [],
        proccode: sig.proccode,
        argumentids: JSON.stringify(argIds),
        argumentnames: JSON.stringify(sig.argNames),
        argumentdefaults: JSON.stringify(argDefaults),
        warp: String(sig.warp)
      }
    };
    const block = {
      [defId]: {
        opcode: 'procedures_definition',
        next: null,
        parent: null,
        inputs: {
          custom_block: [1, protoId]
        },
        fields: {},
        shadow: false,
        topLevel: true
      }
    };
    return {
      block,
      extraBlocks: context.extraBlocks,
      args
    };
  }

  // Try to resolve a line as a call to a registered custom block, matching the
  // call's top-level tokens against the procedure's template token-for-token.
  tryProcedureCall(line, target) {
    const tokens = this.tokenizeTop(line);
    for (const proc of this.procedures) {
      if (proc.template.length !== tokens.length) continue;
      const rawArgs = [];
      let ok = true;
      for (let i = 0; i < proc.template.length; i++) {
        const t = proc.template[i];
        if (t.lit) {
          if (tokens[i] !== t.lit) {
            ok = false;
            break;
          }
        } else rawArgs.push(tokens[i]);
      }
      if (!ok) continue;
      const context = {
        target,
        extraBlocks: {},
        parentId: null
      };
      const _this$createBlock = this.createBlock('procedures_call'),
        id = _this$createBlock.id,
        block = _this$createBlock.block;
      context.parentId = id;
      const inputs = {};
      proc.argIds.forEach((argId, i) => {
        inputs[argId] = proc.argTypes[i] === 'b' ? [2, this.parseCondition(rawArgs[i], context)] : this.parseValue(rawArgs[i], context);
      });
      block[id].inputs = inputs;
      block[id].mutation = {
        tagName: 'mutation',
        children: [],
        proccode: proc.proccode,
        argumentids: JSON.stringify(proc.argIds),
        warp: String(proc.warp)
      };
      return {
        block,
        extraBlocks: context.extraBlocks
      };
    }
    return null;
  }
  parseCommand(line, target) {
    var _this3 = this;
    // Event hats reach here with their trailing ':' — strip it so the hat
    // patterns can anchor cleanly. Remember that it WAS a hat: an unrecognised
    // one must be refused rather than falling through to statement parsing,
    // which silently swallowed the whole script (see the guard below).
    let wasHat = false;
    if (/^when\b/i.test(line)) {
      wasHat = /:\s*$/.test(line);
      line = line.replace(/\s*:\s*$/, '');
    }
    const context = {
      target,
      extraBlocks: {},
      parentId: null
    };
    let match;

    // Create a stack command block and make it the parent for any reporter/menu
    // blocks parsed into its inputs.
    const cmd = function cmd(opcode) {
      let opts = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      const _this3$createBlock = _this3.createBlock(opcode, opts),
        id = _this3$createBlock.id,
        block = _this3$createBlock.block;
      context.parentId = id;
      return {
        id,
        block
      };
    };
    const ret = block => ({
      block,
      extraBlocks: context.extraBlocks
    });
    const ext = n => {
      if (!this.project.extensions.includes(n)) this.project.extensions.push(n);
    };
    const val = s => this.parseValue(s, context);

    // ---- Event hats (routed here from the main loop) ---------------------------
    if (/^when I start as a clone$/i.test(line)) {
      return {
        block: this.createBlock('control_start_as_clone', {
          topLevel: true
        }).block,
        extraBlocks: {}
      };
    }
    if (match = line.match(/^when I receive\s+(.+)$/i)) {
      const bc = this.getOrCreateBroadcast(this.unquote(match[1]));
      const _this$createBlock2 = this.createBlock('event_whenbroadcastreceived', {
          topLevel: true
        }),
        id = _this$createBlock2.id,
        block = _this$createBlock2.block;
      block[id].fields.BROADCAST_OPTION = [bc.name, bc.id];
      return {
        block,
        extraBlocks: {}
      };
    }
    if (/^when (this )?sprite clicked$/i.test(line)) {
      return {
        block: this.createBlock('event_whenthisspriteclicked', {
          topLevel: true
        }).block,
        extraBlocks: {}
      };
    }
    if (match = line.match(/^when\s+(.+?)\s+key\s+pressed$/i)) {
      const _this$createBlock3 = this.createBlock('event_whenkeypressed', {
          topLevel: true
        }),
        id = _this$createBlock3.id,
        block = _this$createBlock3.block;
      block[id].fields.KEY_OPTION = [this.normalizeKey(match[1]), null];
      return {
        block,
        extraBlocks: {}
      };
    }
    // `flag clicked`, `started` and `powered on` are one hat under three names.
    // stc-compiler's stc_pseudocode.py accepts all three and CANONICALISES to
    // `WHEN started:`, so refusing that spelling made this side unable to read
    // the other's own output — the scripts vanished and an empty main() compiled
    // clean. Both implementations now accept all three; each keeps its own
    // canonical spelling on the way out.
    if (line.includes('flag clicked') || /^when\s+started$/i.test(line) || /^when\s+powered\s+on$/i.test(line)) {
      return {
        block: this.createBlock('event_whenflagclicked', {
          topLevel: true
        }).block,
        extraBlocks: {}
      };
    }
    // STC12 event hat: `when <pin> pressed` / `when <pin> released` for INPUT pins.
    if ((match = line.match(/^when\s+([A-Za-z_]\w*)\s+(pressed|released)$/i)) && this.stcPin(match[1])) {
      const pin = this.stcPin(match[1]);
      if (pin.direction === 'input') {
        const _this$createBlock4 = this.createBlock('stc12_whenpin', {
            topLevel: true
          }),
          id = _this$createBlock4.id,
          block = _this$createBlock4.block;
        block[id].fields.PIN = [pin.name, null];
        block[id].fields.EDGE = [match[2].toLowerCase(), null];
        return {
          block,
          extraBlocks: {}
        };
      }
      // An OUTPUT/ANALOG/PWM/TONE pin has no edge to react to. Build the block
      // anyway so the script body is kept, but generateC will refuse it.
      this.warn(null, "\"".concat(pin.name, "\" is ").concat(pin.direction.toUpperCase(), ", not INPUT; a \"when ").concat(pin.name, " ").concat(match[2].toLowerCase(), "\" hat has no edge to react to"));
      const _this$createBlock5 = this.createBlock('stc12_whenpin', {
          topLevel: true
        }),
        id = _this$createBlock5.id,
        block = _this$createBlock5.block;
      block[id].fields.PIN = [pin.name, null];
      block[id].fields.EDGE = [match[2].toLowerCase(), null];
      return {
        block,
        extraBlocks: {}
      };
    }

    // Nothing above matched a line that arrived as `WHEN ...:`. Falling through
    // to statement parsing is what made an unknown hat silently drop its entire
    // script, so say so instead.
    if (wasHat) {
      throw new ParseError("Unknown event hat \"".concat(line, "\". Known hats: WHEN flag clicked / ") + "started / powered on, WHEN <key> key pressed, WHEN sprite clicked, " + "WHEN I receive \"<message>\", WHEN I start as a clone.");
    }

    // ---- STC12 / 8051 pin commands --------------------------------------------
    // Guarded on the name really being a declared PIN, so these never shadow
    // `turn right 15 degrees`, `set score to 0`, or a custom block called `toggle`.
    const stcSet = (pin, state) => {
      const _this$createBlock6 = this.createBlock('stc12_setpin'),
        id = _this$createBlock6.id,
        block = _this$createBlock6.block;
      block[id].fields.PIN = [pin.name, null];
      block[id].fields.STATE = [state, null];
      return {
        block,
        extraBlocks: {}
      };
    };
    if ((match = line.match(/^turn\s+(on|off)\s+([A-Za-z_]\w*)$/i)) && this.stcPin(match[2])) {
      return stcSet(this.stcPin(match[2]), match[1].toLowerCase());
    }
    if ((match = line.match(/^set\s+([A-Za-z_]\w*)\s+(high|low)$/i)) && this.stcPin(match[1])) {
      return stcSet(this.stcPin(match[1]), match[2].toLowerCase());
    }
    // `set <pin> to <n> percent` — PWM duty cycle. Must match BEFORE the generic
    // `set <pin> to <expr>` (writepin) below.
    if ((match = line.match(/^set\s+([A-Za-z_]\w*)\s+to\s+(.+?)\s*(?:percent|%)$/i)) && this.stcPin(match[1])) {
      const pin = this.stcPin(match[1]);
      if (pin.direction !== 'pwm') {
        this.warn(null, "\"".concat(pin.name, "\" is a ").concat(pin.direction.toUpperCase(), " pin; only a PWM pin takes a percentage"));
      }
      const _cmd = cmd('stc12_setpwm'),
        id = _cmd.id,
        block = _cmd.block;
      block[id].fields.PIN = [pin.name, null];
      block[id].inputs.VALUE = val(match[2]);
      return ret(block);
    }
    // `set <pin> to <n> hz` — tone frequency. Must match BEFORE the generic writepin.
    if ((match = line.match(/^set\s+([A-Za-z_]\w*)\s+to\s+(.+?)\s*(?:hz|hertz)$/i)) && this.stcPin(match[1])) {
      const pin = this.stcPin(match[1]);
      if (pin.direction !== 'tone') {
        this.warn(null, "\"".concat(pin.name, "\" is a ").concat(pin.direction.toUpperCase(), " pin; only a TONE pin takes a frequency"));
      }
      const _cmd2 = cmd('stc12_settone'),
        id = _cmd2.id,
        block = _cmd2.block;
      block[id].fields.PIN = [pin.name, null];
      block[id].inputs.VALUE = val(match[2]);
      return ret(block);
    }
    // `set <pin> to <expr>` writes a computed LEVEL. Distinct from `turn on/off`, which
    // are states and respect ACTIVE LOW; a level is a level, exactly like `set high`.
    // Placed before the generic variable assignment (and before motion's `set x to`) so a
    // declared pin always wins, consistent with the other pin statements.
    if ((match = line.match(/^set\s+([A-Za-z_]\w*)\s+to\s+(.+)$/i)) && this.stcPin(match[1])) {
      const _cmd3 = cmd('stc12_writepin'),
        id = _cmd3.id,
        block = _cmd3.block;
      block[id].fields.PIN = [this.stcPin(match[1]).name, null];
      block[id].inputs.VALUE = val(match[2]);
      return ret(block);
    }
    if ((match = line.match(/^toggle\s+([A-Za-z_]\w*)$/i)) && this.stcPin(match[1])) {
      const _this$createBlock7 = this.createBlock('stc12_toggle'),
        id = _this$createBlock7.id,
        block = _this$createBlock7.block;
      block[id].fields.PIN = [this.stcPin(match[1]).name, null];
      return {
        block,
        extraBlocks: {}
      };
    }
    // ---- STC12 / 8051 PORT and PART commands ------------------------------------
    // `set <port> to <n>` — writes the whole 8-bit port at once.
    if ((match = line.match(/^set\s+([A-Za-z_]\w*)\s+to\s+(.+)$/i)) && this.stcPort(match[1])) {
      const port = this.stcPort(match[1]);
      const _cmd4 = cmd('stc12_setport'),
        id = _cmd4.id,
        block = _cmd4.block;
      block[id].fields.PORT = [port.name, null];
      block[id].inputs.VALUE = val(match[2]);
      return ret(block);
    }
    // `set <part> to <n>` — shifts a byte out to a 74HC595.
    if ((match = line.match(/^set\s+([A-Za-z_]\w*)\s+to\s+(.+)$/i)) && this.stcPart(match[1])) {
      const part = this.stcPart(match[1]);
      const _cmd5 = cmd('stc12_setpart'),
        id = _cmd5.id,
        block = _cmd5.block;
      block[id].fields.PART = [part.name, null];
      block[id].inputs.VALUE = val(match[2]);
      return ret(block);
    }
    // ---- STC12 / 8051 print (program-wide, no declaration needed) ---------------
    if (match = line.match(/^print\s+"([^"]*)"\s*$/i)) {
      const _cmd6 = cmd('stc12_print'),
        id = _cmd6.id,
        block = _cmd6.block;
      block[id].inputs.VALUE = [1, [10, match[1]]];
      block[id].fields.MODE = ['text', null];
      return ret(block);
    }
    if (match = line.match(/^print\s+(.+)$/i)) {
      const _cmd7 = cmd('stc12_print'),
        id = _cmd7.id,
        block = _cmd7.block;
      block[id].inputs.VALUE = val(match[1]);
      block[id].fields.MODE = ['number', null];
      return ret(block);
    }
    // ---- Circuit extension commands (boundary B) --------------------------------
    if (match = line.match(/^turn power\s+(on|off)$/i)) {
      const _cmd8 = cmd('circuit_setpower'),
        id = _cmd8.id,
        block = _cmd8.block;
      block[id].fields.STATE = [match[1].toLowerCase(), null];
      return ret(block);
    }

    // ---- Arrays & Vectors extension commands (anchored on `array "NAME"`; 0-based) ----
    // syncExtensions() auto-declares the `arrays` extension from these opcodes.
    const aName = n => [1, [10, n]];
    if (match = line.match(/^new array\s+"([^"]*)"\s*=\s*range\s+(.+?)\s+to\s+(.+)$/i)) {
      const _cmd9 = cmd('arrays_createRange'),
        id = _cmd9.id,
        block = _cmd9.block;
      block[id].inputs.NAME = aName(match[1]);
      block[id].inputs.START = val(match[2]);
      block[id].inputs.END = val(match[3]);
      return ret(block);
    }
    if (match = line.match(/^new 2D array\s+"([^"]*)"\s*=\s*(.+)$/i)) {
      const _cmd0 = cmd('arrays_create2D'),
        id = _cmd0.id,
        block = _cmd0.block;
      block[id].inputs.NAME = aName(match[1]);
      block[id].inputs.JSON = [1, [10, match[2].trim()]];
      return ret(block);
    }
    if (match = line.match(/^new array\s+"([^"]*)"\s*=\s*(.+)$/i)) {
      const _cmd1 = cmd('arrays_create1D'),
        id = _cmd1.id,
        block = _cmd1.block;
      block[id].inputs.NAME = aName(match[1]);
      block[id].inputs.JSON = [1, [10, match[2].trim()]];
      return ret(block);
    }
    if (match = line.match(/^new array\s+"([^"]*)"$/i)) {
      const _cmd10 = cmd('arrays_createEmpty'),
        id = _cmd10.id,
        block = _cmd10.block;
      block[id].inputs.NAME = aName(match[1]);
      return ret(block);
    }
    if (match = line.match(/^push\s+(.+?)\s+to array\s+"([^"]*)"$/i)) {
      const _cmd11 = cmd('arrays_push'),
        id = _cmd11.id,
        block = _cmd11.block;
      block[id].inputs.NAME = aName(match[2]);
      block[id].inputs.VALUE = val(match[1]);
      return ret(block);
    }
    if (match = line.match(/^set item\s+row\s+(.+?)\s+col\s+(.+?)\s+of array\s+"([^"]*)"\s+to\s+(.+)$/i)) {
      const _cmd12 = cmd('arrays_set2D'),
        id = _cmd12.id,
        block = _cmd12.block;
      block[id].inputs.NAME = aName(match[3]);
      block[id].inputs.ROW = val(match[1]);
      block[id].inputs.COL = val(match[2]);
      block[id].inputs.VALUE = val(match[4]);
      return ret(block);
    }
    if (match = line.match(/^set item\s+(.+?)\s+of array\s+"([^"]*)"\s+to\s+(.+)$/i)) {
      const _cmd13 = cmd('arrays_set'),
        id = _cmd13.id,
        block = _cmd13.block;
      block[id].inputs.NAME = aName(match[2]);
      block[id].inputs.INDEX = val(match[1]);
      block[id].inputs.VALUE = val(match[3]);
      return ret(block);
    }
    if (match = line.match(/^insert\s+(.+?)\s+at\s+(.+?)\s+of array\s+"([^"]*)"$/i)) {
      const _cmd14 = cmd('arrays_insert'),
        id = _cmd14.id,
        block = _cmd14.block;
      block[id].inputs.NAME = aName(match[3]);
      block[id].inputs.INDEX = val(match[2]);
      block[id].inputs.VALUE = val(match[1]);
      return ret(block);
    }
    if (match = line.match(/^remove item\s+(.+?)\s+of array\s+"([^"]*)"$/i)) {
      const _cmd15 = cmd('arrays_remove'),
        id = _cmd15.id,
        block = _cmd15.block;
      block[id].inputs.NAME = aName(match[2]);
      block[id].inputs.INDEX = val(match[1]);
      return ret(block);
    }
    if (match = line.match(/^delete array\s+"([^"]*)"$/i)) {
      const _cmd16 = cmd('arrays_delete'),
        id = _cmd16.id,
        block = _cmd16.block;
      block[id].inputs.NAME = aName(match[1]);
      return ret(block);
    }

    // ---- Motion ----------------------------------------------------------------
    if (match = line.match(/^move\s+(.+)\s+steps?$/i)) {
      const _cmd17 = cmd('motion_movesteps'),
        id = _cmd17.id,
        block = _cmd17.block;
      block[id].inputs.STEPS = val(match[1]);
      return ret(block);
    }
    if (match = line.match(/^turn\s+(left|right)\s+(.+)\s+degrees?$/i)) {
      const _cmd18 = cmd(match[1].toLowerCase() === 'left' ? 'motion_turnleft' : 'motion_turnright'),
        id = _cmd18.id,
        block = _cmd18.block;
      block[id].inputs.DEGREES = val(match[2]);
      return ret(block);
    }
    if (match = line.match(/^turn\s+(.+)\s+degrees?$/i)) {
      const _cmd19 = cmd('motion_turnright'),
        id = _cmd19.id,
        block = _cmd19.block;
      block[id].inputs.DEGREES = val(match[1]);
      return ret(block);
    }
    if (match = line.match(/^go to x:\s*(.+?)\s+y:\s*(.+)$/i)) {
      const _cmd20 = cmd('motion_gotoxy'),
        id = _cmd20.id,
        block = _cmd20.block;
      block[id].inputs.X = val(match[1]);
      block[id].inputs.Y = val(match[2]);
      return ret(block);
    }
    if (match = line.match(/^glide\s+(.+?)\s+secs?\s+to x:\s*(.+?)\s+y:\s*(.+)$/i)) {
      const _cmd21 = cmd('motion_glidesecstoxy'),
        id = _cmd21.id,
        block = _cmd21.block;
      block[id].inputs.SECS = val(match[1]);
      block[id].inputs.X = val(match[2]);
      block[id].inputs.Y = val(match[3]);
      return ret(block);
    }
    if (match = line.match(/^glide\s+(.+?)\s+secs?\s+to\s+(.+)$/i)) {
      const _cmd22 = cmd('motion_glideto'),
        id = _cmd22.id,
        block = _cmd22.block;
      block[id].inputs.SECS = val(match[1]);
      block[id].inputs.TO = this.menuInput(context, 'motion_glideto_menu', 'TO', this.spriteMenuValue(match[2]));
      return ret(block);
    }
    if (match = line.match(/^go to\s+(.+)$/i)) {
      const _cmd23 = cmd('motion_goto'),
        id = _cmd23.id,
        block = _cmd23.block;
      block[id].inputs.TO = this.menuInput(context, 'motion_goto_menu', 'TO', this.spriteMenuValue(match[1]));
      return ret(block);
    }
    if (match = line.match(/^change x by\s+(.+)$/i)) {
      const _cmd24 = cmd('motion_changexby'),
        id = _cmd24.id,
        block = _cmd24.block;
      block[id].inputs.DX = val(match[1]);
      return ret(block);
    }
    if (match = line.match(/^change y by\s+(.+)$/i)) {
      const _cmd25 = cmd('motion_changeyby'),
        id = _cmd25.id,
        block = _cmd25.block;
      block[id].inputs.DY = val(match[1]);
      return ret(block);
    }
    if (match = line.match(/^set x to\s+(.+)$/i)) {
      const _cmd26 = cmd('motion_setx'),
        id = _cmd26.id,
        block = _cmd26.block;
      block[id].inputs.X = val(match[1]);
      return ret(block);
    }
    if (match = line.match(/^set y to\s+(.+)$/i)) {
      const _cmd27 = cmd('motion_sety'),
        id = _cmd27.id,
        block = _cmd27.block;
      block[id].inputs.Y = val(match[1]);
      return ret(block);
    }
    if (match = line.match(/^point in direction\s+(.+)$/i)) {
      const _cmd28 = cmd('motion_pointindirection'),
        id = _cmd28.id,
        block = _cmd28.block;
      block[id].inputs.DIRECTION = val(match[1]);
      return ret(block);
    }
    if (match = line.match(/^point towards\s+(.+)$/i)) {
      const _cmd29 = cmd('motion_pointtowards'),
        id = _cmd29.id,
        block = _cmd29.block;
      block[id].inputs.TOWARDS = this.menuInput(context, 'motion_pointtowards_menu', 'TOWARDS', this.spriteMenuValue(match[1]));
      return ret(block);
    }
    if (/^if on edge,?\s*bounce$/i.test(line)) {
      return {
        block: this.createBlock('motion_ifonedgebounce').block,
        extraBlocks: {}
      };
    }
    if (match = line.match(/^set rotation style\s+(.+)$/i)) {
      const _cmd30 = cmd('motion_setrotationstyle'),
        id = _cmd30.id,
        block = _cmd30.block;
      block[id].fields.STYLE = [match[1].trim(), null];
      return ret(block);
    }

    // ---- Looks -----------------------------------------------------------------
    if (match = line.match(/^say\s+(.+?)(?:\s+for\s+(.+)\s+seconds?)?$/i)) {
      const _cmd31 = cmd(match[2] ? 'looks_sayforsecs' : 'looks_say'),
        id = _cmd31.id,
        block = _cmd31.block;
      block[id].inputs.MESSAGE = val(match[1]);
      if (match[2]) block[id].inputs.SECS = val(match[2]);
      return ret(block);
    }
    if (match = line.match(/^think\s+(.+?)(?:\s+for\s+(.+)\s+seconds?)?$/i)) {
      const _cmd32 = cmd(match[2] ? 'looks_thinkforsecs' : 'looks_think'),
        id = _cmd32.id,
        block = _cmd32.block;
      block[id].inputs.MESSAGE = val(match[1]);
      if (match[2]) block[id].inputs.SECS = val(match[2]);
      return ret(block);
    }
    if (line.toLowerCase() === 'show') return {
      block: this.createBlock('looks_show').block,
      extraBlocks: {}
    };
    if (line.toLowerCase() === 'hide') return {
      block: this.createBlock('looks_hide').block,
      extraBlocks: {}
    };
    if (match = line.match(/^switch costume to\s+(.+)$/i)) {
      const arg = match[1].trim();
      const _cmd33 = cmd('looks_switchcostumeto'),
        id = _cmd33.id,
        block = _cmd33.block;
      // A parenthesised argument is a reporter expression (e.g. ("t" join v));
      // anything else is a literal costume NAME carried in a costume menu shadow
      // (a bare word must not become a variable reference).
      if (arg.startsWith('(')) {
        const rep = val(arg);
        const menu = this.menuInput(context, 'looks_costume', 'COSTUME', '');
        block[id].inputs.COSTUME = rep[0] === 3 ? [3, rep[1], menu[1]] : rep;
      } else {
        block[id].inputs.COSTUME = this.menuInput(context, 'looks_costume', 'COSTUME', this.unquote(arg));
      }
      return ret(block);
    }
    if (line.toLowerCase() === 'next costume') return {
      block: this.createBlock('looks_nextcostume').block,
      extraBlocks: {}
    };
    if (match = line.match(/^switch backdrop to\s+(.+)$/i)) {
      const _cmd34 = cmd('looks_switchbackdropto'),
        id = _cmd34.id,
        block = _cmd34.block;
      block[id].inputs.BACKDROP = this.menuInput(context, 'looks_backdrops', 'BACKDROP', this.unquote(match[1]));
      return ret(block);
    }
    if (line.toLowerCase() === 'next backdrop') return {
      block: this.createBlock('looks_nextbackdrop').block,
      extraBlocks: {}
    };
    if (match = line.match(/^change size by\s+(.+)$/i)) {
      const _cmd35 = cmd('looks_changesizeby'),
        id = _cmd35.id,
        block = _cmd35.block;
      block[id].inputs.CHANGE = val(match[1]);
      return ret(block);
    }
    if (match = line.match(/^set size to\s+(.+)$/i)) {
      const _cmd36 = cmd('looks_setsizeto'),
        id = _cmd36.id,
        block = _cmd36.block;
      block[id].inputs.SIZE = val(match[1]);
      return ret(block);
    }
    if (match = line.match(/^change\s+(color|fisheye|whirl|pixelate|mosaic|brightness|ghost)\s+effect by\s+(.+)$/i)) {
      const _cmd37 = cmd('looks_changeeffectby'),
        id = _cmd37.id,
        block = _cmd37.block;
      block[id].fields.EFFECT = [match[1].toUpperCase(), null];
      block[id].inputs.CHANGE = val(match[2]);
      return ret(block);
    }
    if (match = line.match(/^set\s+(color|fisheye|whirl|pixelate|mosaic|brightness|ghost)\s+effect to\s+(.+)$/i)) {
      const _cmd38 = cmd('looks_seteffectto'),
        id = _cmd38.id,
        block = _cmd38.block;
      block[id].fields.EFFECT = [match[1].toUpperCase(), null];
      block[id].inputs.VALUE = val(match[2]);
      return ret(block);
    }
    if (/^clear graphic effects$/i.test(line)) return {
      block: this.createBlock('looks_cleargraphiceffects').block,
      extraBlocks: {}
    };
    if (/^go to front$/i.test(line)) {
      const _this$createBlock8 = this.createBlock('looks_gotofrontback'),
        id = _this$createBlock8.id,
        block = _this$createBlock8.block;
      block[id].fields.FRONT_BACK = ['front', null];
      return {
        block,
        extraBlocks: {}
      };
    }
    if (/^go to back$/i.test(line)) {
      const _this$createBlock9 = this.createBlock('looks_gotofrontback'),
        id = _this$createBlock9.id,
        block = _this$createBlock9.block;
      block[id].fields.FRONT_BACK = ['back', null];
      return {
        block,
        extraBlocks: {}
      };
    }
    if (match = line.match(/^go (forward|backward|back)\s+(.+?)\s+layers?$/i)) {
      const _cmd39 = cmd('looks_goforwardbackwardlayers'),
        id = _cmd39.id,
        block = _cmd39.block;
      block[id].fields.FORWARD_BACKWARD = [match[1].toLowerCase() === 'forward' ? 'forward' : 'backward', null];
      block[id].inputs.NUM = val(match[2]);
      return ret(block);
    }

    // ---- Sound -----------------------------------------------------------------
    if (match = line.match(/^play sound\s+(.+)\s+until done$/i)) {
      const _cmd40 = cmd('sound_playuntildone'),
        id = _cmd40.id,
        block = _cmd40.block;
      block[id].inputs.SOUND_MENU = val(match[1]);
      return ret(block);
    }
    if (match = line.match(/^play sound\s+(.+)$/i)) {
      const _cmd41 = cmd('sound_play'),
        id = _cmd41.id,
        block = _cmd41.block;
      block[id].inputs.SOUND_MENU = val(match[1]);
      return ret(block);
    }
    if (line.toLowerCase() === 'stop all sounds') return {
      block: this.createBlock('sound_stopallsounds').block,
      extraBlocks: {}
    };
    if (match = line.match(/^change volume by\s+(.+)$/i)) {
      const _cmd42 = cmd('sound_changevolumeby'),
        id = _cmd42.id,
        block = _cmd42.block;
      block[id].inputs.VOLUME = val(match[1]);
      return ret(block);
    }
    if (match = line.match(/^set volume to\s+(.+)$/i)) {
      const _cmd43 = cmd('sound_setvolumeto'),
        id = _cmd43.id,
        block = _cmd43.block;
      block[id].inputs.VOLUME = val(match[1]);
      return ret(block);
    }

    // ---- Pen -------------------------------------------------------------------
    if (line.toLowerCase() === 'clear') {
      ext('pen');
      return {
        block: this.createBlock('pen_clear').block,
        extraBlocks: {}
      };
    }
    if (line.toLowerCase() === 'stamp') {
      ext('pen');
      return {
        block: this.createBlock('pen_stamp').block,
        extraBlocks: {}
      };
    }
    if (line.toLowerCase() === 'pen down') {
      ext('pen');
      return {
        block: this.createBlock('pen_penDown').block,
        extraBlocks: {}
      };
    }
    if (line.toLowerCase() === 'pen up') {
      ext('pen');
      return {
        block: this.createBlock('pen_penUp').block,
        extraBlocks: {}
      };
    }
    if (match = line.match(/^set pen color to\s+(.+)$/i)) {
      ext('pen');
      const _cmd44 = cmd('pen_setPenColorToColor'),
        id = _cmd44.id,
        block = _cmd44.block;
      block[id].inputs.COLOR = val(match[1]);
      return ret(block);
    }
    if (match = line.match(/^change pen (color|saturation|brightness|transparency) by\s+(.+)$/i)) {
      ext('pen');
      const _cmd45 = cmd('pen_changePenColorParamBy'),
        id = _cmd45.id,
        block = _cmd45.block;
      block[id].inputs.COLOR_PARAM = this.menuInput(context, 'pen_menu_colorParam', 'colorParam', match[1].toLowerCase());
      block[id].inputs.VALUE = val(match[2]);
      return ret(block);
    }
    if (match = line.match(/^set pen (color|saturation|brightness|transparency) to\s+(.+)$/i)) {
      ext('pen');
      const _cmd46 = cmd('pen_setPenColorParamTo'),
        id = _cmd46.id,
        block = _cmd46.block;
      block[id].inputs.COLOR_PARAM = this.menuInput(context, 'pen_menu_colorParam', 'colorParam', match[1].toLowerCase());
      block[id].inputs.VALUE = val(match[2]);
      return ret(block);
    }
    if (match = line.match(/^change pen size by\s+(.+)$/i)) {
      ext('pen');
      const _cmd47 = cmd('pen_changePenSizeBy'),
        id = _cmd47.id,
        block = _cmd47.block;
      block[id].inputs.SIZE = val(match[1]);
      return ret(block);
    }
    if (match = line.match(/^set pen size to\s+(.+)$/i)) {
      ext('pen');
      const _cmd48 = cmd('pen_setPenSizeTo'),
        id = _cmd48.id,
        block = _cmd48.block;
      block[id].inputs.SIZE = val(match[1]);
      return ret(block);
    }

    // ---- Sensing ---------------------------------------------------------------
    if (match = line.match(/^ask\s+(.+?)\s+and wait$/i)) {
      const _cmd49 = cmd('sensing_askandwait'),
        id = _cmd49.id,
        block = _cmd49.block;
      block[id].inputs.QUESTION = val(match[1]);
      return ret(block);
    }
    if (line.toLowerCase() === 'reset timer') return {
      block: this.createBlock('sensing_resettimer').block,
      extraBlocks: {}
    };
    if (match = line.match(/^set drag mode\s+(draggable|not draggable)$/i)) {
      const _this$createBlock0 = this.createBlock('sensing_setdragmode'),
        id = _this$createBlock0.id,
        block = _this$createBlock0.block;
      block[id].fields.DRAG_MODE = [match[1].toLowerCase(), null];
      return {
        block,
        extraBlocks: {}
      };
    }

    // ---- Music (extension) -----------------------------------------------------
    if (match = line.match(/^play note\s+(.+?)\s+for\s+(.+)\s+beats?$/i)) {
      ext('music');
      const _cmd50 = cmd('music_playNoteForBeats'),
        id = _cmd50.id,
        block = _cmd50.block;
      block[id].inputs.NOTE = val(match[1]);
      block[id].inputs.BEATS = val(match[2]);
      return ret(block);
    }
    if (match = line.match(/^play drum\s+(.+?)\s+for\s+(.+)\s+beats?$/i)) {
      ext('music');
      const _cmd51 = cmd('music_playDrumForBeats'),
        id = _cmd51.id,
        block = _cmd51.block;
      block[id].inputs.DRUM = this.menuInput(context, 'music_menu_DRUM', 'DRUM', match[1].trim());
      block[id].inputs.BEATS = val(match[2]);
      return ret(block);
    }
    if (match = line.match(/^rest for\s+(.+)\s+beats?$/i)) {
      ext('music');
      const _cmd52 = cmd('music_restForBeats'),
        id = _cmd52.id,
        block = _cmd52.block;
      block[id].inputs.BEATS = val(match[1]);
      return ret(block);
    }
    if (match = line.match(/^set tempo to\s+(.+)$/i)) {
      ext('music');
      const _cmd53 = cmd('music_setTempo'),
        id = _cmd53.id,
        block = _cmd53.block;
      block[id].inputs.TEMPO = val(match[1]);
      return ret(block);
    }
    if (match = line.match(/^change tempo by\s+(.+)$/i)) {
      ext('music');
      const _cmd54 = cmd('music_changeTempo'),
        id = _cmd54.id,
        block = _cmd54.block;
      block[id].inputs.TEMPO = val(match[1]);
      return ret(block);
    }

    // ---- Lists (before the generic variable set/change) ------------------------
    if ((match = line.match(/^add\s+(.+?)\s+to\s+(.+)$/i)) && this.isListTarget(match[2], target)) {
      const list = this.getOrCreateList(match[2].trim(), target);
      const _cmd55 = cmd('data_addtolist'),
        id = _cmd55.id,
        block = _cmd55.block;
      block[id].inputs.ITEM = val(match[1]);
      block[id].fields.LIST = [list.name, list.id];
      return ret(block);
    }
    if (match = line.match(/^delete all of\s+(.+)$/i)) {
      const list = this.getOrCreateList(match[1].trim(), target);
      const _this$createBlock1 = this.createBlock('data_deletealloflist'),
        id = _this$createBlock1.id,
        block = _this$createBlock1.block;
      block[id].fields.LIST = [list.name, list.id];
      return {
        block,
        extraBlocks: {}
      };
    }
    if ((match = line.match(/^delete\s+(.+?)\s+of\s+(.+)$/i)) && this.isListTarget(match[2], target)) {
      const list = this.getOrCreateList(match[2].trim(), target);
      const _cmd56 = cmd('data_deleteoflist'),
        id = _cmd56.id,
        block = _cmd56.block;
      block[id].inputs.INDEX = val(match[1]);
      block[id].fields.LIST = [list.name, list.id];
      return ret(block);
    }
    if (match = line.match(/^insert\s+(.+?)\s+at\s+(.+?)\s+of\s+(.+)$/i)) {
      const list = this.getOrCreateList(match[3].trim(), target);
      const _cmd57 = cmd('data_insertatlist'),
        id = _cmd57.id,
        block = _cmd57.block;
      block[id].inputs.ITEM = val(match[1]);
      block[id].inputs.INDEX = val(match[2]);
      block[id].fields.LIST = [list.name, list.id];
      return ret(block);
    }
    if (match = line.match(/^replace item\s+(.+?)\s+of\s+(.+?)\s+with\s+(.+)$/i)) {
      const list = this.getOrCreateList(match[2].trim(), target);
      const _cmd58 = cmd('data_replaceitemoflist'),
        id = _cmd58.id,
        block = _cmd58.block;
      block[id].inputs.INDEX = val(match[1]);
      block[id].inputs.ITEM = val(match[3]);
      block[id].fields.LIST = [list.name, list.id];
      return ret(block);
    }
    if (match = line.match(/^show list\s+(.+)$/i)) {
      const list = this.getOrCreateList(match[1].trim(), target);
      this.setMonitorVisible(list.id, true);
      const _this$createBlock10 = this.createBlock('data_showlist'),
        id = _this$createBlock10.id,
        block = _this$createBlock10.block;
      block[id].fields.LIST = [list.name, list.id];
      return {
        block,
        extraBlocks: {}
      };
    }
    if (match = line.match(/^hide list\s+(.+)$/i)) {
      const list = this.getOrCreateList(match[1].trim(), target);
      this.setMonitorVisible(list.id, false);
      const _this$createBlock11 = this.createBlock('data_hidelist'),
        id = _this$createBlock11.id,
        block = _this$createBlock11.block;
      block[id].fields.LIST = [list.name, list.id];
      return {
        block,
        extraBlocks: {}
      };
    }
    if (match = line.match(/^show variable\s+(.+)$/i)) {
      const v = this.getOrCreateVariable(match[1].trim(), target);
      this.setMonitorVisible(v.id, true);
      const _this$createBlock12 = this.createBlock('data_showvariable'),
        id = _this$createBlock12.id,
        block = _this$createBlock12.block;
      block[id].fields.VARIABLE = [v.name, v.id];
      return {
        block,
        extraBlocks: {}
      };
    }
    if (match = line.match(/^hide variable\s+(.+)$/i)) {
      const v = this.getOrCreateVariable(match[1].trim(), target);
      this.setMonitorVisible(v.id, false);
      const _this$createBlock13 = this.createBlock('data_hidevariable'),
        id = _this$createBlock13.id,
        block = _this$createBlock13.block;
      block[id].fields.VARIABLE = [v.name, v.id];
      return {
        block,
        extraBlocks: {}
      };
    }

    // ---- Control ---------------------------------------------------------------
    if (match = line.match(/^wait\s+(.+?)\s+(seconds?|secs?|s|ms|milliseconds?)$/i)) {
      const _cmd59 = cmd('control_wait'),
        id = _cmd59.id,
        block = _cmd59.block;
      const unit = match[2].toLowerCase();
      // Scratch stores duration in seconds; convert ms.
      if (unit === 'ms' || unit.startsWith('millisecond')) {
        const raw = match[1].trim();
        const n = Number(raw);
        block[id].inputs.DURATION = Number.isFinite(n) ? val(String(n / 1000)) : val("".concat(raw, " / 1000"));
      } else {
        block[id].inputs.DURATION = val(match[1]);
      }
      return ret(block);
    }
    if (match = line.match(/^wait until\s+(.+)$/i)) {
      const _cmd60 = cmd('control_wait_until'),
        id = _cmd60.id,
        block = _cmd60.block;
      block[id].inputs.CONDITION = [2, this.parseCondition(match[1], context)];
      return ret(block);
    }
    if (line.toLowerCase() === 'stop all') {
      const _this$createBlock14 = this.createBlock('control_stop'),
        id = _this$createBlock14.id,
        block = _this$createBlock14.block;
      block[id].fields.STOP_OPTION = ['all', null];
      block[id].mutation = {
        tagName: 'mutation',
        children: [],
        hasnext: 'false'
      };
      return {
        block,
        extraBlocks: {}
      };
    }
    if (/^stop this script$/i.test(line)) {
      const _this$createBlock15 = this.createBlock('control_stop'),
        id = _this$createBlock15.id,
        block = _this$createBlock15.block;
      block[id].fields.STOP_OPTION = ['this script', null];
      block[id].mutation = {
        tagName: 'mutation',
        children: [],
        hasnext: 'false'
      };
      return {
        block,
        extraBlocks: {}
      };
    }
    if (/^stop other scripts in sprite$/i.test(line)) {
      const _this$createBlock16 = this.createBlock('control_stop'),
        id = _this$createBlock16.id,
        block = _this$createBlock16.block;
      block[id].fields.STOP_OPTION = ['other scripts in sprite', null];
      block[id].mutation = {
        tagName: 'mutation',
        children: [],
        hasnext: 'true'
      };
      return {
        block,
        extraBlocks: {}
      };
    }
    if (match = line.match(/^create clone of\s+(.+)$/i)) {
      const _cmd61 = cmd('control_create_clone_of'),
        id = _cmd61.id,
        block = _cmd61.block;
      block[id].inputs.CLONE_OPTION = this.menuInput(context, 'control_create_clone_of_menu', 'CLONE_OPTION', this.cloneMenuValue(match[1]));
      return ret(block);
    }
    if (/^delete this clone$/i.test(line)) {
      return {
        block: this.createBlock('control_delete_this_clone').block,
        extraBlocks: {}
      };
    }

    // ---- Broadcasts ------------------------------------------------------------
    if (match = line.match(/^broadcast\s+(.+?)\s+and wait$/i)) {
      const bc = this.getOrCreateBroadcast(this.unquote(match[1]));
      const _cmd62 = cmd('event_broadcastandwait'),
        id = _cmd62.id,
        block = _cmd62.block;
      block[id].inputs.BROADCAST_INPUT = [1, [11, bc.name, bc.id]];
      return ret(block);
    }
    if (match = line.match(/^broadcast\s+(.+)$/i)) {
      const bc = this.getOrCreateBroadcast(this.unquote(match[1]));
      const _cmd63 = cmd('event_broadcast'),
        id = _cmd63.id,
        block = _cmd63.block;
      block[id].inputs.BROADCAST_INPUT = [1, [11, bc.name, bc.id]];
      return ret(block);
    }

    // ---- Custom block calls (before the generic variable fallback) -------------
    if (this.procedures.length) {
      const call = this.tryProcedureCall(line, target);
      if (call) return call;
    }

    // ---- Generic variable set / change (LAST so specific commands win) ---------
    if (match = line.match(/^set\s+(.+?)\s+to\s+(.+)$/i)) {
      const variable = this.getOrCreateVariable(match[1].trim(), target);
      const _cmd64 = cmd('data_setvariableto'),
        id = _cmd64.id,
        block = _cmd64.block;
      block[id].inputs.VALUE = val(match[2]);
      block[id].fields.VARIABLE = [variable.name, variable.id];
      return ret(block);
    }
    if (match = line.match(/^change\s+(.+?)\s+by\s+(.+)$/i)) {
      const variable = this.getOrCreateVariable(match[1].trim(), target);
      const _cmd65 = cmd('data_changevariableby'),
        id = _cmd65.id,
        block = _cmd65.block;
      block[id].inputs.VALUE = val(match[2]);
      block[id].fields.VARIABLE = [variable.name, variable.id];
      return ret(block);
    }
    throw new ParseError("Unknown command: \"".concat(line, "\""));
  }

  // Menu value helpers ------------------------------------------------------------
  spriteMenuValue(name) {
    name = this.unquote(name).trim();
    if (/^mouse(-pointer)?$/i.test(name)) return '_mouse_';
    if (/^random( position)?$/i.test(name)) return '_random_';
    return name;
  }
  cloneMenuValue(name) {
    name = this.unquote(name).trim();
    if (/^(myself|me|this sprite)$/i.test(name)) return '_myself_';
    return name;
  }
  // Only treat `add/delete X of Y` as a list op when Y is plausibly a list.
  isListTarget(name, target) {
    name = name.trim();
    return this.listExists(name, target) || this.declaredGlobalLists.has(name) || this.declaredLocalLists.has("".concat(target.name, ":").concat(name));
  }

  // Generate an audible 16-bit PCM mono WAV sine tone (with short fades to avoid clicks).
  // 22.05 kHz keeps a beep perfectly clear while roughly halving the file size.
  makeToneWav(freq, durationSec) {
    let rate = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 22050;
    const sampleCount = Math.max(1, Math.floor(rate * durationSec));
    const dataSize = sampleCount * 2;
    const buf = new ArrayBuffer(44 + dataSize);
    const dv = new DataView(buf);
    const writeStr = (off, s) => {
      for (let i = 0; i < s.length; i++) dv.setUint8(off + i, s.charCodeAt(i));
    };
    writeStr(0, 'RIFF');
    dv.setUint32(4, 36 + dataSize, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    dv.setUint32(16, 16, true);
    dv.setUint16(20, 1, true);
    dv.setUint16(22, 1, true);
    dv.setUint32(24, rate, true);
    dv.setUint32(28, rate * 2, true);
    dv.setUint16(32, 2, true);
    dv.setUint16(34, 16, true);
    writeStr(36, 'data');
    dv.setUint32(40, dataSize, true);
    const fade = Math.min(Math.floor(sampleCount / 8), 400);
    for (let i = 0; i < sampleCount; i++) {
      let amp = 0.35;
      if (i < fade) amp *= i / fade;else if (i > sampleCount - fade) amp *= (sampleCount - i) / fade;
      const s = Math.sin(2 * Math.PI * freq * i / rate) * amp;
      dv.setInt16(44 + i * 2, Math.max(-1, Math.min(1, s)) * 32767, true);
    }
    return {
      data: new Uint8Array(buf),
      sampleCount,
      rate
    };
  }

  // Register a generated tone as a sound asset and return its sound descriptor.
  registerSound(name, freq, durationSec) {
    const _this$makeToneWav = this.makeToneWav(freq, durationSec),
      data = _this$makeToneWav.data,
      sampleCount = _this$makeToneWav.sampleCount,
      rate = _this$makeToneWav.rate;
    const assetId = this.generateAssetId();
    this.assets.set(assetId, {
      type: 'wav',
      data,
      filename: "".concat(assetId, ".wav"),
      metadata: {}
    });
    return {
      assetId,
      name,
      dataFormat: 'wav',
      rate,
      sampleCount,
      md5ext: "".concat(assetId, ".wav")
    };
  }

  // Build a distinct costume SVG. `variant` slightly squishes the shape so cycling
  // through a sprite's costumes reads as a simple animation.
  buildCostume(spriteName, color, variant, costumeName) {
    const letter = (spriteName.trim()[0] || 'S').toUpperCase().replace(/[<>&"]/g, '');
    const ry = 36 - variant % 3 * 6; // bob up/down across frames
    const cy = 40 + variant % 3 * 3;
    const assetId = this.generateAssetId();
    const svg = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"80\" height=\"80\" viewBox=\"0 0 80 80\"><ellipse cx=\"40\" cy=\"".concat(cy, "\" rx=\"36\" ry=\"").concat(ry, "\" fill=\"").concat(color, "\" stroke=\"#000000\" stroke-width=\"3\"/><text x=\"40\" y=\"").concat(cy + 13, "\" font-size=\"40\" text-anchor=\"middle\" fill=\"#ffffff\" font-family=\"Helvetica, Arial, sans-serif\">").concat(letter, "</text></svg>");
    this.assets.set(assetId, {
      type: 'svg',
      data: svg,
      filename: "".concat(assetId, ".svg"),
      metadata: {
        width: 80,
        height: 80
      }
    });
    return {
      assetId,
      name: costumeName,
      md5ext: "".concat(assetId, ".svg"),
      dataFormat: 'svg',
      rotationCenterX: 40,
      rotationCenterY: 40
    };
  }

  // Build a "tile" costume: a rounded square (optionally filled) with centered
  // text — digits, letters, symbols. This is what lets grid games render real
  // numbers/marks (2048, minesweeper, tic-tac-toe) instead of recoloured blobs.
  buildTileCostume(text, bg, fg, costumeName) {
    const size = 80;
    const assetId = this.generateAssetId();
    const esc = String(text).replace(/[<>&"']/g, c => ({
      '<': '&lt;',
      '>': '&gt;',
      '&': '&amp;',
      '"': '&quot;',
      '\'': '&#39;'
    })[c]);
    const n = esc.replace(/&[a-z#0-9]+;/g, 'x').length;
    const fontSize = n >= 4 ? 24 : n === 3 ? 32 : n === 2 ? 40 : 48;
    const y = 40 + fontSize * 0.34;
    const bgRect = bg && bg !== 'none' ? "<rect x=\"3\" y=\"3\" width=\"74\" height=\"74\" rx=\"10\" fill=\"".concat(bg, "\" stroke=\"#00000033\" stroke-width=\"2\"/>") : '';
    const label = esc ? "<text x=\"40\" y=\"".concat(y, "\" font-size=\"").concat(fontSize, "\" text-anchor=\"middle\" fill=\"").concat(fg, "\" font-family=\"Helvetica, Arial, sans-serif\" font-weight=\"bold\">").concat(esc, "</text>") : '';
    const svg = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"".concat(size, "\" height=\"").concat(size, "\" viewBox=\"0 0 ").concat(size, " ").concat(size, "\">").concat(bgRect).concat(label, "</svg>");
    this.assets.set(assetId, {
      type: 'svg',
      data: svg,
      filename: "".concat(assetId, ".svg"),
      metadata: {
        width: size,
        height: size
      }
    });
    return {
      assetId,
      name: costumeName,
      md5ext: "".concat(assetId, ".svg"),
      dataFormat: 'svg',
      rotationCenterX: size / 2,
      rotationCenterY: size / 2
    };
  }

  // Split a COSTUME spec into tokens, keeping "quoted strings" as single tokens.
  tokenizeCostumeSpec(s) {
    const out = [];
    const re = /"([^"]*)"|(\S+)/g;
    let m;
    while ((m = re.exec(s)) !== null) out.push(m[1] !== undefined ? "\"".concat(m[1], "\"") : m[2]);
    return out;
  }

  // Build a solid-colour backdrop SVG.
  buildBackdrop(color, name) {
    const assetId = this.generateAssetId();
    const svg = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"480\" height=\"360\" viewBox=\"0 0 480 360\"><rect width=\"480\" height=\"360\" fill=\"".concat(color, "\"/></svg>");
    this.assets.set(assetId, {
      type: 'svg',
      data: svg,
      filename: "".concat(assetId, ".svg"),
      metadata: {
        width: 480,
        height: 360
      }
    });
    return {
      assetId,
      name,
      md5ext: "".concat(assetId, ".svg"),
      dataFormat: 'svg',
      rotationCenterX: 240,
      rotationCenterY: 180
    };
  }

  // Build a plain geometric costume at true size. Kinds: rect/square/circle/ellipse/
  // triangle, or `polygon` with an arbitrary list of x,y points (custom SVG art).
  buildShapeCostume(color, kind, dims) {
    const s = 2;
    let w, h, shape;
    if (kind === 'polygon') {
      const pts = [];
      for (let i = 0; i + 1 < dims.length; i += 2) pts.push([dims[i], dims[i + 1]]);
      while (pts.length < 3) pts.push([0, 0]);
      const xs = pts.map(p => p[0]),
        ys = pts.map(p => p[1]);
      const minX = Math.min(...xs),
        minY = Math.min(...ys);
      w = Math.max(...xs) - minX || 40;
      h = Math.max(...ys) - minY || 40;
      const pointsStr = pts.map(p => "".concat(p[0] - minX + s, ",").concat(p[1] - minY + s)).join(' ');
      const W0 = w + 2 * s,
        H0 = h + 2 * s;
      shape = "<polygon points=\"".concat(pointsStr, "\" fill=\"").concat(color, "\" stroke=\"#000000\" stroke-width=\"").concat(s, "\" stroke-linejoin=\"round\"/>");
      const svg0 = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"".concat(W0, "\" height=\"").concat(H0, "\" viewBox=\"0 0 ").concat(W0, " ").concat(H0, "\">").concat(shape, "</svg>");
      const assetId0 = this.generateAssetId();
      this.assets.set(assetId0, {
        type: 'svg',
        data: svg0,
        filename: "".concat(assetId0, ".svg"),
        metadata: {
          width: W0,
          height: H0
        }
      });
      return {
        assetId: assetId0,
        name: 'costume1',
        md5ext: "".concat(assetId0, ".svg"),
        dataFormat: 'svg',
        rotationCenterX: W0 / 2,
        rotationCenterY: H0 / 2
      };
    }
    if (kind === 'rect' || kind === 'ellipse') {
      w = dims[0] || 40;
      h = dims[1] || dims[0] || 40;
    } else {
      w = dims[0] || 40;
      h = w;
    } // square / circle / triangle
    const W = w + 2 * s,
      H = h + 2 * s;
    if (kind === 'circle') shape = "<circle cx=\"".concat(W / 2, "\" cy=\"").concat(H / 2, "\" r=\"").concat(w / 2, "\" fill=\"").concat(color, "\" stroke=\"#000000\" stroke-width=\"").concat(s, "\"/>");else if (kind === 'ellipse') shape = "<ellipse cx=\"".concat(W / 2, "\" cy=\"").concat(H / 2, "\" rx=\"").concat(w / 2, "\" ry=\"").concat(h / 2, "\" fill=\"").concat(color, "\" stroke=\"#000000\" stroke-width=\"").concat(s, "\"/>");else if (kind === 'triangle') shape = "<polygon points=\"".concat(W / 2, ",").concat(s, " ").concat(W - s, ",").concat(H - s, " ").concat(s, ",").concat(H - s, "\" fill=\"").concat(color, "\" stroke=\"#000000\" stroke-width=\"").concat(s, "\"/>");else shape = "<rect x=\"".concat(s, "\" y=\"").concat(s, "\" width=\"").concat(w, "\" height=\"").concat(h, "\" rx=\"3\" fill=\"").concat(color, "\" stroke=\"#000000\" stroke-width=\"").concat(s, "\"/>");
    const svg = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"".concat(W, "\" height=\"").concat(H, "\" viewBox=\"0 0 ").concat(W, " ").concat(H, "\">").concat(shape, "</svg>");
    const assetId = this.generateAssetId();
    this.assets.set(assetId, {
      type: 'svg',
      data: svg,
      filename: "".concat(assetId, ".svg"),
      metadata: {
        width: W,
        height: H
      }
    });
    return {
      assetId,
      name: 'costume1',
      md5ext: "".concat(assetId, ".svg"),
      dataFormat: 'svg',
      rotationCenterX: W / 2,
      rotationCenterY: H / 2
    };
  }

  // SHAPE <kind> <dims...> [#hex]: replace a sprite's first costume with a real shape.
  setShape(target, spec, lineIndex) {
    if (target.isStage) {
      this.warn(lineIndex, 'SHAPE has no effect on the Stage (use BACKDROP)');
      return;
    }
    const tokens = spec.split(/\s+/).filter(Boolean);
    const kind = (tokens[0] || '').toLowerCase();
    if (!['rect', 'square', 'circle', 'ellipse', 'triangle', 'polygon'].includes(kind)) {
      this.warn(lineIndex, "Unknown SHAPE \"".concat(tokens[0], "\" (use rect/square/circle/ellipse/triangle/polygon)"));
      return;
    }
    const hex = tokens.find(t => /^#[0-9a-fA-F]{6}$/.test(t));
    const dims = tokens.slice(1).filter(t => /^\d+(\.\d+)?$/.test(t)).map(Number);
    const color = hex ? hex.toLowerCase() : this.spriteColors.get(target.name) || '#4C97FF';
    const old = target.costumes[0];
    if (old && old.assetId) this.assets.delete(old.assetId);
    target.costumes[0] = this.buildShapeCostume(color, kind, dims.length ? dims : [40]);
    target.costumes[0]._shapeSpec = spec.trim(); // remember directive for lossless round-trip
  }

  // Add an extra costume/backdrop to a target (used by COSTUME / BACKDROP declarations).
  // Supported specs (sprites):
  //   COSTUME <name>                         legacy letter-in-a-circle frame
  //   COSTUME <name> tile "<txt>" <bg> [fg]  rounded square with centered text
  //   COSTUME <name> label "<txt>" [fg]      transparent centered text
  //   COSTUME <name> <shape> <dims..> [#hex] a real geometric costume (square/circle/…)
  addCostume(target, spec) {
    if (target.isStage) {
      const tks = this.tokenizeCostumeSpec(spec);
      const name = this.unquote(tks[0] || 'backdrop');
      const hex = tks.find(t => /^#[0-9a-fA-F]{6}$/.test(t));
      const palette = ['#576065', '#4a6fa5', '#8a5a83', '#3d7068', '#a5794a'];
      const color = hex || palette[(target.costumes.length - 1) % palette.length];
      const bd = this.buildBackdrop(color, name);
      bd._spec = spec.trim();
      target.costumes.push(bd);
      return;
    }
    const tokens = this.tokenizeCostumeSpec(spec);
    const name = this.unquote(tokens[0] || "costume".concat(target.costumes.length + 1));
    const kind = (tokens[1] || '').toLowerCase();
    let costume;
    if (kind === 'tile' || kind === 'label') {
      const text = this.unquote(tokens[2] || '');
      const colors = tokens.slice(3).filter(t => /^#[0-9a-fA-F]{6}$/.test(t));
      const bg = kind === 'tile' ? colors[0] || '#cccccc' : 'none';
      const fg = kind === 'tile' ? colors[1] || '#222222' : colors[0] || '#222222';
      costume = this.buildTileCostume(text, bg, fg, name);
    } else if (['rect', 'square', 'circle', 'ellipse', 'triangle', 'polygon'].includes(kind)) {
      const hex = tokens.find(t => /^#[0-9a-fA-F]{6}$/.test(t));
      const dims = tokens.slice(2).filter(t => /^\d+(\.\d+)?$/.test(t)).map(Number);
      const color = hex ? hex.toLowerCase() : this.spriteColors.get(target.name) || '#4C97FF';
      costume = this.buildShapeCostume(color, kind, dims.length ? dims : [40]);
      costume.name = name;
    } else {
      const color = this.spriteColors.get(target.name) || '#4C97FF';
      costume = this.buildCostume(target.name, color, target.costumes.length, name);
    }
    costume._spec = spec.trim(); // remember directive for lossless round-trip
    target.costumes.push(costume);
  }
  createStage() {
    return {
      isStage: true,
      name: "Stage",
      variables: {},
      lists: {},
      broadcasts: {},
      blocks: {},
      comments: {},
      currentCostume: 0,
      costumes: [{
        assetId: "cd21514d0531fdffb22204e0ec5ed84a",
        name: "backdrop1",
        md5ext: "cd21514d0531fdffb22204e0ec5ed84a.svg",
        dataFormat: "svg",
        rotationCenterX: 240,
        rotationCenterY: 180
      }],
      sounds: [this.registerSound('Pop', 800, 0.12)],
      volume: 100,
      layerOrder: 0,
      tempo: 60,
      videoTransparency: 50,
      videoState: "on",
      textToSpeechLanguage: null
    };
  }

  // Build a distinct colored first costume so sprites don't all render identically.
  createSpriteCostume(name) {
    const palette = ['#4C97FF', '#FF6680', '#59C059', '#FFAB19', '#9966FF', '#FF8C1A', '#0FBD8C', '#DB6E00'];
    const color = palette[this.spriteColorIndex++ % palette.length];
    this.spriteColors.set(name, color);
    return this.buildCostume(name, color, 0, 'costume1');
  }
  createSprite(name) {
    return {
      isStage: false,
      name,
      variables: {},
      lists: {},
      broadcasts: {},
      blocks: {},
      comments: {},
      currentCostume: 0,
      costumes: [this.createSpriteCostume(name)],
      sounds: [this.registerSound('Meow', 320, 0.25)],
      volume: 100,
      layerOrder: 1,
      visible: true,
      x: 0,
      y: 0,
      size: 100,
      direction: 90,
      draggable: false,
      rotationStyle: "all around"
    };
  }
  parse(pseudocode) {
    this.reset();
    if (!pseudocode.trim()) {
      throw new ParseError("Pseudocode is empty");
    }

    // Normalise line endings and expand leading tabs so tab- or CRLF-indented files
    // parse the same as space-indented ones.
    const lines = pseudocode.replace(/\r\n?/g, '\n').split('\n').map(raw => {
      const line = this.stripComment(raw);
      const lead = line.match(/^[ \t]*/)[0].replace(/\t/g, '  ');
      return lead + line.slice(line.match(/^[ \t]*/)[0].length);
    });
    const getIndent = s => s.match(/^\s*/)[0].length;
    // Indentation of the next non-blank line after `idx` (or -1 if none).
    const nextIndent = idx => {
      for (let j = idx + 1; j < lines.length; j++) {
        if (lines[j].trim()) return getIndent(lines[j]);
      }
      return -1;
    };
    // Child-block indent: the actual indent of the following line when it is deeper
    // than the block header, so any consistent indent step (2, 4, tab…) works.
    const childIndent = (idx, headerIndent) => {
      const ni = nextIndent(idx);
      return ni > headerIndent ? ni : headerIndent + 2;
    };
    const stage = this.createStage();
    this.project.targets.push(stage);
    let currentTarget = stage;
    const parseStructure = (startIndex, indentLevel, target) => {
      let i = startIndex;
      let firstBlockId = null;
      let lastBlockId = null;
      const allBlocks = {};
      const linkBlock = newBlockData => {
        if (!newBlockData || !newBlockData.block) return;
        const newId = Object.keys(newBlockData.block)[0];
        Object.assign(allBlocks, newBlockData.extraBlocks || {}, newBlockData.block);
        if (!firstBlockId) firstBlockId = newId;
        if (lastBlockId) {
          allBlocks[lastBlockId].next = newId;
          allBlocks[newId].parent = lastBlockId;
        }
        lastBlockId = newId;
        this.attachPendingComment(target, allBlocks[newId], newId);
      };
      while (i < lines.length) {
        const line = lines[i];
        if (!line.trim()) {
          i++;
          continue;
        }

        // A `# comment` line buffers onto the next block created (see linkBlock).
        if (line.trim().startsWith('#')) {
          const text = line.trim().replace(/^#+\s?/, '');
          this._pendingComment = this._pendingComment ? "".concat(this._pendingComment, "\n").concat(text) : text;
          i++;
          continue;
        }
        const currentIndent = getIndent(line);
        if (currentIndent < indentLevel) break;
        if (currentIndent > indentLevel) {
          this.warn(i, "Skipping line with unexpected indentation: \"".concat(line.trim(), "\""));
          i++;
          continue;
        }
        const trimmed = line.trim();
        if (trimmed.endsWith(':')) {
          let newBlockData;
          const context = {
            target,
            extraBlocks: {},
            parentId: null
          };
          // A comment written above `IF …:` belongs to the IF. The body is
          // parsed before the control block is linked, so without setting
          // the pending comment aside here the body's first statement
          // swallows it — and the decompiler then writes it one level in,
          // which is not what was written and does not survive a round trip.
          const ownComment = this._pendingComment;
          this._pendingComment = '';
          if (trimmed.startsWith('FOREVER')) {
            newBlockData = {
              block: this.createBlock('control_forever').block,
              extraBlocks: {}
            };
          } else if (/^REPEAT\s+UNTIL\b/i.test(trimmed)) {
            const m = trimmed.match(/^REPEAT\s+UNTIL\s+(.+):$/i);
            if (!m) {
              this.warn(i, "Malformed REPEAT UNTIL (expected \"REPEAT UNTIL <condition>:\"): \"".concat(trimmed, "\""));
              this._pendingComment = ownComment;
              i++;
              continue;
            }
            const _this$createBlock17 = this.createBlock('control_repeat_until'),
              id = _this$createBlock17.id,
              block = _this$createBlock17.block;
            context.parentId = id;
            block[id].inputs.CONDITION = [2, this.parseCondition(m[1], context)];
            newBlockData = {
              block,
              extraBlocks: context.extraBlocks
            };
          } else if (trimmed.startsWith('REPEAT')) {
            const m = trimmed.match(/REPEAT\s+(.+?):/i);
            if (!m) {
              this.warn(i, "Malformed REPEAT (expected \"REPEAT <count>:\"): \"".concat(trimmed, "\""));
              this._pendingComment = ownComment;
              i++;
              continue;
            }
            const _this$createBlock18 = this.createBlock('control_repeat'),
              id = _this$createBlock18.id,
              block = _this$createBlock18.block;
            context.parentId = id;
            block[id].inputs.TIMES = this.parseValue(m[1], context);
            newBlockData = {
              block,
              extraBlocks: context.extraBlocks
            };
          } else if (trimmed.startsWith('IF')) {
            const m = trimmed.match(/IF\s+(.+?)\s+THEN:/i);
            if (!m) {
              this.warn(i, "Malformed IF (expected \"IF <condition> THEN:\"): \"".concat(trimmed, "\""));
              this._pendingComment = ownComment;
              i++;
              continue;
            }
            const _this$createBlock19 = this.createBlock('control_if'),
              id = _this$createBlock19.id,
              block = _this$createBlock19.block;
            context.parentId = id;
            const condId = this.parseCondition(m[1], context);
            block[id].inputs.CONDITION = [2, condId];
            newBlockData = {
              block,
              extraBlocks: context.extraBlocks
            };
          } else if (trimmed.startsWith('ELSE')) {
            // Find the parent IF block to convert to IF_ELSE
            this._pendingComment = ownComment;
            if (lastBlockId && allBlocks[lastBlockId] && allBlocks[lastBlockId].opcode === 'control_if') {
              allBlocks[lastBlockId].opcode = 'control_if_else';
              const childResult = parseStructure(i + 1, childIndent(i, currentIndent), target);
              if (childResult.firstBlockId) {
                allBlocks[lastBlockId].inputs.SUBSTACK2 = [2, childResult.firstBlockId];
                childResult.blocks[childResult.firstBlockId].parent = lastBlockId;
                Object.assign(allBlocks, childResult.blocks);
              }
              i = childResult.endIndex;
              continue;
            } else {
              this.warn(i, 'ELSE block without matching IF block');
            }
          }
          if (newBlockData) {
            const childResult = parseStructure(i + 1, childIndent(i, currentIndent), target);
            const blockId = Object.keys(newBlockData.block)[0];
            if (childResult.firstBlockId) {
              newBlockData.block[blockId].inputs.SUBSTACK = [2, childResult.firstBlockId];
              childResult.blocks[childResult.firstBlockId].parent = blockId;
              Object.assign(newBlockData.extraBlocks, childResult.blocks);
            }
            this._pendingComment = ownComment; // …and hand it to the block it was written for
            linkBlock(newBlockData);
            i = childResult.endIndex;
            continue;
          }
        } else {
          try {
            linkBlock(this.parseCommand(trimmed, target));
          } catch (error) {
            if (error.isSB3Error) {
              this.warn(i, error.message);
            } else {
              throw error;
            }
          }
        }
        i++;
      }
      return {
        blocks: allBlocks,
        firstBlockId,
        endIndex: i
      };
    };

    // First pass: collect sprite names and register all custom-block signatures so
    // forward references (sensing_of a later sprite, calling a later DEFINE) resolve.
    for (const l of lines) {
      const t = l.trim();
      const sm = t.match(/^SPRITE\s+(.+?):/i);
      if (sm) this.targetNames.add(sm[1].trim());
      if (/^DEFINE\b/i.test(t)) this.registerProcedure(t);
    }
    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();
      if (!trimmed) {
        i++;
        continue;
      }
      // A `# comment` before a hat (or sprite) buffers onto the next block created.
      if (trimmed.startsWith('#')) {
        const text = trimmed.replace(/^#+\s?/, '');
        this._pendingComment = this._pendingComment ? "".concat(this._pendingComment, "\n").concat(text) : text;
        i++;
        continue;
      }

      // Explicit scope declarations
      let decl;
      if (decl = trimmed.match(/^(GLOBAL|LOCAL)\s+LIST\s+(.+)$/i)) {
        const name = decl[2].trim();
        if (decl[1].toUpperCase() === 'GLOBAL') this.declaredGlobalLists.add(name);else this.declaredLocalLists.add("".concat(currentTarget.name, ":").concat(name));
        this.getOrCreateList(name, currentTarget);
        i++;
        continue;
      }
      if (decl = trimmed.match(/^LIST\s+(.+)$/i)) {
        const name = decl[1].trim();
        if (currentTarget.isStage) this.declaredGlobalLists.add(name);else this.declaredLocalLists.add("".concat(currentTarget.name, ":").concat(name));
        this.getOrCreateList(name, currentTarget);
        i++;
        continue;
      }
      if (decl = trimmed.match(/^(GLOBAL|LOCAL)\s+(.+)$/i)) {
        const name = decl[2].trim();
        if (decl[1].toUpperCase() === 'GLOBAL') this.declaredGlobals.add(name);else this.declaredLocals.add("".concat(currentTarget.name, ":").concat(name));
        this.getOrCreateVariable(name, currentTarget);
        i++;
        continue;
      }

      // STC12 / 8051 target declarations (DEVICE / CLOCK / PIN / PORT / PART). Inert
      // for every other target; generateC() is the only consumer.
      if (/^(DEVICE|CLOCK|PIN|PORT|PART)\b/i.test(trimmed) && this.parseStcDeclaration(trimmed, i)) {
        i++;
        continue;
      }

      // Asset declarations: shape, extra costumes (animation frames), backdrops, sounds.
      if (decl = trimmed.match(/^SHAPE\s+(.+)$/i)) {
        this.setShape(currentTarget, decl[1].trim(), i);
        i++;
        continue;
      }
      if (decl = trimmed.match(/^COSTUME\s+(.+)$/i)) {
        this.addCostume(currentTarget, decl[1].trim());
        i++;
        continue;
      }
      if (decl = trimmed.match(/^BACKDROP\s+(.+)$/i)) {
        this.addCostume(stage, decl[1].trim());
        i++;
        continue;
      }
      if (decl = trimmed.match(/^SOUND\s+(.+?)(?:\s+(\d+))?$/i)) {
        const freq = decl[2] ? Number(decl[2]) : 440;
        currentTarget.sounds.push(this.registerSound(this.unquote(decl[1].trim()), freq, 0.3));
        i++;
        continue;
      }
      if (trimmed.startsWith('SPRITE') || trimmed.startsWith('STAGE')) {
        if (trimmed.startsWith('SPRITE')) {
          const m = trimmed.match(/SPRITE\s+(.+?):/i);
          if (!m) {
            this.warn(i, "Malformed SPRITE header (expected \"SPRITE <name>:\"): \"".concat(trimmed, "\""));
            i++;
            continue;
          }
          const spriteName = m[1].trim();
          if (this.project.targets.some(t => !t.isStage && t.name === spriteName)) {
            this.warn(i, "Duplicate sprite name \"".concat(spriteName, "\" \u2014 sprite names must be unique"));
          }
          currentTarget = this.createSprite(spriteName);
          this.project.targets.push(currentTarget);
        } else {
          currentTarget = stage;
        }
        i++;
      } else if (trimmed.startsWith('WHEN')) {
        try {
          const eventData = this.parseCommand(trimmed, currentTarget);
          const eventId = Object.keys(eventData.block)[0];
          eventData.block[eventId].topLevel = true;
          eventData.block[eventId].x = 50 + this.scriptCount % 3 * 350;
          eventData.block[eventId].y = 50 + Math.floor(this.scriptCount / 3) * 300;
          this.scriptCount++;
          this.attachPendingComment(currentTarget, eventData.block[eventId], eventId);
          const nextLineIndent = i + 1 < lines.length ? getIndent(lines[i + 1]) : 0;
          const result = parseStructure(i + 1, nextLineIndent, currentTarget);
          if (result.firstBlockId) {
            eventData.block[eventId].next = result.firstBlockId;
            result.blocks[result.firstBlockId].parent = eventId;
          }
          Object.assign(currentTarget.blocks, eventData.block, eventData.extraBlocks || {}, result.blocks);
          i = result.endIndex;
        } catch (error) {
          if (error.isSB3Error) {
            this.warn(i, "Error in \"".concat(trimmed, "\": ").concat(error.message));
            i++;
          } else {
            throw error;
          }
        }
      } else if (trimmed.startsWith('DEFINE')) {
        try {
          const defData = this.parseDefine(trimmed, currentTarget);
          const defId = Object.keys(defData.block)[0];
          defData.block[defId].x = 50 + this.scriptCount % 3 * 350;
          defData.block[defId].y = 50 + Math.floor(this.scriptCount / 3) * 300;
          this.scriptCount++;
          this.currentProcArgs = defData.args;
          const nextLineIndent = i + 1 < lines.length ? getIndent(lines[i + 1]) : 0;
          const result = parseStructure(i + 1, nextLineIndent, currentTarget);
          if (result.firstBlockId) {
            defData.block[defId].next = result.firstBlockId;
            result.blocks[result.firstBlockId].parent = defId;
          }
          Object.assign(currentTarget.blocks, defData.block, defData.extraBlocks || {}, result.blocks);
          this.currentProcArgs = null;
          i = result.endIndex;
        } catch (error) {
          this.currentProcArgs = null;
          if (error.isSB3Error) {
            this.warn(i, "Error in DEFINE \"".concat(trimmed, "\": ").concat(error.message));
            i++;
          } else {
            throw error;
          }
        }
      } else {
        this.warn(i, "Ignoring line not associated with a script: \"".concat(trimmed, "\""));
        i++;
      }
    }
    this.validateReferences();
    this.syncExtensions();
    for (const t of this.project.targets) this.layoutScripts(t);
    return this.project;
  }

  // Lay a target's top-level scripts out so they don't overlap in the editor. The parse-time
  // grid uses fixed 350×300 cells, so tall scripts (a big `DEFINE`) collide with the next row.
  // This masonry pass measures each script (block count → height) and drops it into whichever
  // column currently ends highest, giving a compact, collision-free arrangement.
  layoutScripts(target) {
    const blocks = target.blocks || {};
    const tops = Object.entries(blocks).filter(_ref13 => {
      let _ref14 = _slicedToArray(_ref13, 2),
        b = _ref14[1];
      return b.topLevel && !b.shadow;
    });
    if (!tops.length) return;
    const MARGIN = 40,
      GAP = 48,
      COL_W = 600,
      ROW_H = 48;
    const nCols = Math.min(3, Math.max(1, Math.ceil(Math.sqrt(tops.length))));
    const colY = new Array(nCols).fill(MARGIN);
    // Estimate a script's pixel height from the number of blocks it contains (incl. nested).
    const heightOf = hatId => {
      let count = 0;
      const walk = id => {
        while (id && blocks[id]) {
          count++;
          const inp = blocks[id].inputs || {};
          for (const k of ['SUBSTACK', 'SUBSTACK2']) if (Array.isArray(inp[k])) walk(inp[k][1]);
          id = blocks[id].next;
        }
      };
      walk(blocks[hatId].next);
      return ROW_H * (count + 1) + 24; // hat + stacked blocks + padding
    };
    for (const _ref15 of tops) {
      var _ref16 = _slicedToArray(_ref15, 2);
      const id = _ref16[0];
      const b = _ref16[1];
      let col = 0;
      for (let k = 1; k < nCols; k++) if (colY[k] < colY[col]) col = k;
      b.x = MARGIN + col * COL_W;
      b.y = colY[col];
      colY[col] += heightOf(id) + GAP;
    }
  }

  // Warn about menu blocks (touching, clone of, ... of, point/go towards) that name a
  // sprite which doesn't exist — usually a typo that would silently do nothing.
  validateReferences() {
    const MENUS = {
      sensing_touchingobjectmenu: ['TOUCHINGOBJECTMENU', ['_edge_', '_mouse_']],
      control_create_clone_of_menu: ['CLONE_OPTION', ['_myself_']],
      sensing_of_object_menu: ['OBJECT', ['_stage_']],
      motion_pointtowards_menu: ['TOWARDS', ['_mouse_', '_random_']],
      motion_goto_menu: ['TO', ['_mouse_', '_random_']],
      motion_glideto_menu: ['TO', ['_mouse_', '_random_']],
      sensing_distancetomenu: ['DISTANCETOMENU', ['_mouse_']]
    };
    const known = new Set([...this.targetNames].map(n => n.toLowerCase()));
    const seen = new Set();
    // Every sound name defined anywhere (a sprite may reference by shared name).
    const allSounds = new Set();
    for (const t of this.project.targets) for (const s of t.sounds || []) allSounds.add(s.name);

    // Literal string value of an input like COSTUME / SOUND_MENU (else null).
    const literal = input => Array.isArray(input) && input[0] === 1 && Array.isArray(input[1]) && input[1][0] === 10 ? input[1][1] : null;
    for (const target of this.project.targets) {
      const costumeNames = new Set((target.costumes || []).map(c => c.name));
      for (const block of Object.values(target.blocks || {})) {
        const menu = MENUS[block.opcode];
        if (menu) {
          var _block$fields, _block$fields$field;
          const _menu = _slicedToArray(menu, 2),
            field = _menu[0],
            allowed = _menu[1];
          const value = (_block$fields = block.fields) === null || _block$fields === void 0 ? void 0 : (_block$fields$field = _block$fields[field]) === null || _block$fields$field === void 0 ? void 0 : _block$fields$field[0];
          if (typeof value === 'string' && !allowed.includes(value) && !known.has(value.toLowerCase()) && !seen.has(value)) {
            seen.add(value);
            this.warnings.push("References unknown sprite \"".concat(value, "\" (not a defined sprite)"));
          }
        }
        if (block.opcode === 'looks_switchcostumeto') {
          var _block$inputs;
          const inp = (_block$inputs = block.inputs) === null || _block$inputs === void 0 ? void 0 : _block$inputs.COSTUME;
          // Read the name from the costume menu shadow; reporter forms
          // ([3, reporterId, shadowId]) are dynamic, so skip them.
          let name = literal(inp);
          if (name === null && Array.isArray(inp) && inp[0] === 1) {
            var _shadow$fields;
            const shadow = target.blocks[inp[1]];
            name = shadow && (_shadow$fields = shadow.fields) !== null && _shadow$fields !== void 0 && _shadow$fields.COSTUME ? shadow.fields.COSTUME[0] : null;
          }
          if (name && !/^\d+$/.test(name) && !costumeNames.has(name) && !seen.has('c:' + name)) {
            seen.add('c:' + name);
            this.warnings.push("Switches to unknown costume \"".concat(name, "\" (declare it with COSTUME ").concat(name, ")"));
          }
        }
        if (block.opcode === 'sound_play' || block.opcode === 'sound_playuntildone') {
          var _block$inputs2;
          const name = literal((_block$inputs2 = block.inputs) === null || _block$inputs2 === void 0 ? void 0 : _block$inputs2.SOUND_MENU);
          if (name && !allSounds.has(name) && !seen.has('s:' + name)) {
            seen.add('s:' + name);
            this.warnings.push("Plays unknown sound \"".concat(name, "\" (declare it with SOUND ").concat(name, ")"));
          }
        }
      }
    }
  }
  async generateSB3() {
    if (!this.project) {
      throw new ValidationError('No project to generate');
    }

    // Auto-declare the extensions the blocks actually use (and their URLs) so the
    // VM loads them — covers blocks that arrived via any path (compile / injected).
    this.syncExtensions();
    const zip = new jszip__WEBPACK_IMPORTED_MODULE_0___default.a();
    zip.file('project.json', JSON.stringify(this.project));

    // The Stage's default backdrop is the one fixed asset id (a soft gradient).
    // Everything else — sprite costumes, extra costumes/backdrops, and the generated
    // tone sounds — is produced on the fly and lives in `this.assets`.
    const stageAsset = "<svg version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" width=\"480\" height=\"360\" viewBox=\"0,0,480,360\"><defs><linearGradient id=\"bg\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" style=\"stop-color:#87CEEB;stop-opacity:1\" /><stop offset=\"100%\" style=\"stop-color:#98FB98;stop-opacity:1\" /></linearGradient></defs><rect width=\"480\" height=\"360\" fill=\"url(#bg)\"/></svg>";
    zip.file('cd21514d0531fdffb22204e0ec5ed84a.svg', stageAsset);
    for (const assetData of this.assets.values()) {
      zip.file(assetData.filename, assetData.data);
    }
    this.generatedSB3 = await zip.generateAsync({
      type: 'blob'
    });
    return this.generatedSB3;
  }
  validate() {
    this.errors = [];

    // Check for sprites without costumes
    for (const target of this.project.targets) {
      if (!target.costumes || target.costumes.length === 0) {
        this.errors.push("".concat(target.name, " has no costumes"));
      }
    }

    // Check for scripts
    const scriptsFound = this.project.targets.reduce((acc, t) => acc + Object.values(t.blocks || {}).filter(b => b.topLevel).length, 0);
    if (scriptsFound === 0 && this.errors.length === 0) {
      this.warnings.push("No scripts found. Scripts must start with 'WHEN'.");
    }
    return {
      isValid: this.errors.length === 0,
      errors: this.errors,
      parsingWarnings: this.warnings,
      scriptsFound,
      variablesCreated: this.variables.size,
      targets: this.project.targets.length
    };
  }

  // Deep referential-integrity check of the generated project graph.
  // Returns an array of human-readable problems (empty === healthy).
  checkIntegrity() {
    let project = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : this.project;
    const issues = [];
    const allVarIds = new Set();
    const allListIds = new Set();
    const broadcastIds = new Set();
    for (const t of project.targets) {
      for (const id of Object.keys(t.variables || {})) allVarIds.add(id);
      for (const id of Object.keys(t.lists || {})) allListIds.add(id);
      if (t.isStage) for (const id of Object.keys(t.broadcasts || {})) broadcastIds.add(id);
    }
    for (const t of project.targets) {
      const blocks = t.blocks || {};
      const ids = new Set(Object.keys(blocks));
      const where = bid => "".concat(t.isStage ? 'Stage' : t.name, "/").concat(bid);
      const checkInput = (bid, key, input) => {
        if (!Array.isArray(input)) return;
        const shadowType = input[0];
        const check = (ref, kind) => {
          if (typeof ref === 'string') {
            if (!ids.has(ref)) issues.push("".concat(where(bid), " input ").concat(key, " references missing ").concat(kind, " block ").concat(ref));
          } else if (Array.isArray(ref)) {
            if (ref[0] === 12 && !allVarIds.has(ref[2])) issues.push("".concat(where(bid), " input ").concat(key, " references undeclared variable ").concat(ref[1]));
            if (ref[0] === 13 && !allListIds.has(ref[2])) issues.push("".concat(where(bid), " input ").concat(key, " references undeclared list ").concat(ref[1]));
            if (ref[0] === 11 && !broadcastIds.has(ref[2])) issues.push("".concat(where(bid), " input ").concat(key, " references undeclared broadcast ").concat(ref[1]));
          }
        };
        if (shadowType === 2 || shadowType === 3) check(input[1], 'block'); // boolean/obscured value
        if (shadowType === 1) check(input[1], 'shadow'); // shadow primitive or menu id
        if (shadowType === 3 && input[2] !== undefined) check(input[2], 'shadow');
      };
      for (const _ref17 of Object.entries(blocks)) {
        var _ref18 = _slicedToArray(_ref17, 2);
        const bid = _ref18[0];
        const b = _ref18[1];
        if (b.next && !ids.has(b.next)) issues.push("".concat(where(bid), " .next points to missing block ").concat(b.next));
        if (b.parent && !ids.has(b.parent)) issues.push("".concat(where(bid), " .parent points to missing block ").concat(b.parent));
        for (const _ref19 of Object.entries(b.inputs || {})) {
          var _ref20 = _slicedToArray(_ref19, 2);
          const key = _ref20[0];
          const input = _ref20[1];
          checkInput(bid, key, input);
        }
        for (const _ref21 of Object.entries(b.fields || {})) {
          var _ref22 = _slicedToArray(_ref21, 2);
          const fname = _ref22[0];
          const fval = _ref22[1];
          if (fname === 'VARIABLE' && Array.isArray(fval) && !allVarIds.has(fval[1])) issues.push("".concat(where(bid), " field VARIABLE references undeclared variable ").concat(fval[0]));
          if (fname === 'LIST' && Array.isArray(fval) && !allListIds.has(fval[1])) issues.push("".concat(where(bid), " field LIST references undeclared list ").concat(fval[0]));
          if (fname === 'BROADCAST_OPTION' && Array.isArray(fval) && !broadcastIds.has(fval[1])) issues.push("".concat(where(bid), " field BROADCAST_OPTION references undeclared broadcast ").concat(fval[0]));
        }
      }

      // Every referenced costume/sound asset must be present in the project.
      for (const c of t.costumes || []) {
        if (!c.assetId || !c.md5ext) issues.push("".concat(where('costume'), " ").concat(c.name, " missing asset id"));
      }
    }
    return issues;
  }

  // Add method to handle SVG uploads
  async addSVGAsset(file, name) {
    let targetIndex = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 1;
    if (!file.type.includes('svg')) {
      throw new AssetError('File must be an SVG');
    }
    const svgText = await file.text();
    const parser = new DOMParser();
    const svgDoc = parser.parseFromString(svgText, 'image/svg+xml');
    const svgElement = svgDoc.querySelector('svg');
    if (!svgElement) {
      throw new AssetError('Invalid SVG file');
    }

    // Extract dimensions
    const width = parseFloat(svgElement.getAttribute('width')) || 240;
    const height = parseFloat(svgElement.getAttribute('height')) || 180;
    const assetId = this.generateAssetId();
    const filename = "".concat(assetId, ".svg");

    // Store asset data
    this.assets.set(assetId, {
      type: 'svg',
      data: svgText,
      filename,
      metadata: {
        width,
        height
      }
    });

    // Create costume object
    const costume = {
      assetId,
      name,
      md5ext: filename,
      dataFormat: 'svg',
      rotationCenterX: width / 2,
      rotationCenterY: height / 2
    };

    // Add to target
    if (this.project.targets[targetIndex]) {
      this.project.targets[targetIndex].costumes.push(costume);
    }
    return {
      assetId,
      costume
    };
  }

  // Read width/height from raw SVG text (attributes first, then viewBox), no DOM.
  svgDimensions(svgText) {
    const wm = svgText.match(/\bwidth\s*=\s*"([\d.]+)/i);
    const hm = svgText.match(/\bheight\s*=\s*"([\d.]+)/i);
    let w = wm ? parseFloat(wm[1]) : 0;
    let h = hm ? parseFloat(hm[1]) : 0;
    if (!w || !h) {
      const vb = svgText.match(/viewBox\s*=\s*"\s*[-\d.]+\s+[-\d.]+\s+([\d.]+)\s+([\d.]+)/i);
      if (vb) {
        w = w || parseFloat(vb[1]);
        h = h || parseFloat(vb[2]);
      }
    }
    return {
      width: w || 80,
      height: h || 80
    };
  }

  // Bake a user-supplied SVG in as a named sprite's costume (replacing costume 1).
  // Returns true if the sprite exists. Used by the app's SVG-upload feature.
  applyCustomSVG(spriteName, svgText) {
    const target = this.project.targets.find(t => !t.isStage && t.name === spriteName);
    if (!target) return false;
    const _this$svgDimensions = this.svgDimensions(svgText),
      width = _this$svgDimensions.width,
      height = _this$svgDimensions.height;
    const assetId = this.generateAssetId();
    this.assets.set(assetId, {
      type: 'svg',
      data: svgText,
      filename: "".concat(assetId, ".svg"),
      metadata: {
        width,
        height
      }
    });
    const old = target.costumes[0];
    if (old && old.assetId) this.assets.delete(old.assetId);
    target.costumes[0] = {
      assetId,
      name: 'costume1',
      md5ext: "".concat(assetId, ".svg"),
      dataFormat: 'svg',
      rotationCenterX: width / 2,
      rotationCenterY: height / 2
    };
    return true;
  }

  // ===== Decompiler: project blocks -> pseudocode (inverse of the parser) =========

  // Decompile a whole project back into pseudocode.
  decompile() {
    let project = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : this.project;
    const out = [];
    const stage = project.targets.find(t => t.isStage);
    // STC12 / 8051 device declarations first — they are read before any script.
    if (project.stc) {
      const cfg = project.stc;
      out.push("DEVICE ".concat(String(cfg.device || 'stc12c5a60s2').toUpperCase()));
      out.push("CLOCK ".concat(cfg.clock || 11059200));
      for (const p of cfg.pins || []) {
        out.push("PIN ".concat(p.name, " = P").concat(p.port, ".").concat(p.bit, " ").concat(p.direction.toUpperCase()).concat(p.activeLow ? ' ACTIVE LOW' : ''));
      }
      for (const p of cfg.ports || []) {
        out.push("PORT ".concat(p.name, " = P").concat(p.port, " ").concat(p.direction.toUpperCase()).concat(p.activeLow ? ' ACTIVE LOW' : ''));
      }
      for (const p of cfg.parts || []) {
        out.push("PART ".concat(p.name, " = 74HC595 data P").concat(p.data.port, ".").concat(p.data.bit, " clock P").concat(p.clock.port, ".").concat(p.clock.bit, " latch P").concat(p.latch.port, ".").concat(p.latch.bit).concat(p.activeLow ? ' ACTIVE LOW' : ''));
      }
      out.push('');
    }
    for (const v of Object.values(stage.variables || {})) out.push("GLOBAL ".concat(v[0]));
    for (const l of Object.values(stage.lists || {})) out.push("GLOBAL LIST ".concat(l[0]));
    for (const bd of (stage.costumes || []).slice(1)) out.push("BACKDROP ".concat(bd._spec || bd.name));
    for (const snd of (stage.sounds || []).slice(1)) out.push("SOUND ".concat(snd.name));
    if (out.length) out.push('');
    for (const t of project.targets) {
      const scripts = this.decompileTargetScripts(t);
      if (t.isStage) {
        if (scripts.length) {
          out.push('STAGE:');
          out.push(...scripts.map(l => l ? "  ".concat(l) : l));
          out.push('');
        }
      } else {
        out.push("SPRITE ".concat(t.name, ":"));
        if (t.costumes && t.costumes[0] && t.costumes[0]._shapeSpec) out.push("  SHAPE ".concat(t.costumes[0]._shapeSpec));
        for (const v of Object.values(t.variables || {})) out.push("  LOCAL ".concat(v[0]));
        for (const l of Object.values(t.lists || {})) out.push("  LOCAL LIST ".concat(l[0]));
        for (const cos of (t.costumes || []).slice(1)) out.push("  COSTUME ".concat(cos._spec || cos.name));
        for (const snd of (t.sounds || []).slice(1)) out.push("  SOUND ".concat(snd.name));
        out.push(...scripts.map(l => l ? "  ".concat(l) : l));
        out.push('');
      }
    }
    return out.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
  }
  decompileTargetScripts(target) {
    const blocks = target.blocks || {};
    const lines = [];
    // Reverse-map blockId -> comment text so blocks can re-emit their `# comment`.
    this._blockComments = {};
    for (const c of Object.values(target.comments || {})) if (c && c.blockId) this._blockComments[c.blockId] = c.text;
    const tops = Object.entries(blocks).filter(_ref23 => {
      let _ref24 = _slicedToArray(_ref23, 2),
        b = _ref24[1];
      return b.topLevel && !b.shadow;
    });
    for (const _ref25 of tops) {
      var _ref26 = _slicedToArray(_ref25, 2);
      const id = _ref26[0];
      const b = _ref26[1];
      const hat = this.decompileHat(b, blocks);
      if (hat === null) continue;
      lines.push(...this.commentLines(id, 0));
      lines.push(hat);
      lines.push(...this.decompileStackFrom(b.next, blocks, 1));
      lines.push('');
    }
    return lines;
  }

  // `# comment` lines (indented to `level`) for a block that carries a comment.
  commentLines(blockId, level) {
    const text = this._blockComments && this._blockComments[blockId];
    if (!text) return [];
    return String(text).split('\n').map(l => "".concat('  '.repeat(level), "# ").concat(l));
  }
  decompileStackFrom(firstId, blocks, level) {
    const lines = [];
    let id = firstId;
    while (id && blocks[id]) {
      lines.push(...this.commentLines(id, level));
      lines.push(...this.decompileStackBlock(blocks[id], blocks, level));
      id = blocks[id].next;
    }
    return lines;
  }

  // Decompile a value input -> pseudocode expression. Compound reporters are wrapped
  // in parens so the result is always a single top-level token.
  dval(input, blocks) {
    if (!Array.isArray(input)) return '';
    const inner = input[1];
    if (Array.isArray(inner)) {
      const _inner = _slicedToArray(inner, 2),
        type = _inner[0],
        a = _inner[1];
      if (type === 10) return "\"".concat(a, "\""); // string
      if (type === 11) return "\"".concat(a, "\""); // broadcast
      // number (4), color (9), variable (12), list (13) — emit the raw value
      return String(a);
    }
    // block reference (a reporter)
    return "(".concat(this.drep(blocks[inner], blocks), ")");
  }

  // Decompile a reporter block (without outer parens).
  drep(b, blocks) {
    if (!b) return '';
    const v = k => this.dval(b.inputs[k], blocks);
    const f = k => b.fields[k] ? b.fields[k][0] : '';
    switch (b.opcode) {
      case 'operator_add':
        return "".concat(v('NUM1'), " + ").concat(v('NUM2'));
      case 'operator_subtract':
        return "".concat(v('NUM1'), " - ").concat(v('NUM2'));
      case 'operator_multiply':
        return "".concat(v('NUM1'), " * ").concat(v('NUM2'));
      case 'operator_divide':
        return "".concat(v('NUM1'), " / ").concat(v('NUM2'));
      case 'operator_mod':
        return "".concat(v('NUM1'), " mod ").concat(v('NUM2'));
      case 'bitops_and':
        return "".concat(v('NUM1'), " bitand ").concat(v('NUM2'));
      case 'bitops_or':
        return "".concat(v('NUM1'), " bitor ").concat(v('NUM2'));
      case 'bitops_xor':
        return "".concat(v('NUM1'), " bitxor ").concat(v('NUM2'));
      case 'bitops_shl':
        return "".concat(v('NUM1'), " shiftleft ").concat(v('NUM2'));
      case 'bitops_shr':
        return "".concat(v('NUM1'), " shiftright ").concat(v('NUM2'));
      case 'bitops_not':
        return "bitnot ".concat(v('NUM'));
      case 'operator_random':
        return "pick random ".concat(v('FROM'), " to ").concat(v('TO'));
      case 'operator_round':
        return "round ".concat(v('NUM'));
      case 'operator_mathop':
        return "".concat(f('OPERATOR'), " of ").concat(v('NUM'));
      case 'operator_join':
        return "".concat(v('STRING1'), " join ").concat(v('STRING2'));
      case 'operator_letter_of':
        return "letter ".concat(v('LETTER'), " of ").concat(v('STRING'));
      case 'operator_length':
        return "length of ".concat(v('STRING'));
      case 'operator_contains':
        return "".concat(v('STRING1'), " contains ").concat(v('STRING2'));
      case 'data_itemoflist':
        return "item ".concat(v('INDEX'), " of ").concat(f('LIST'));
      case 'data_itemnumoflist':
        return "item # of ".concat(v('ITEM'), " in ").concat(f('LIST'));
      case 'data_lengthoflist':
        return "length of ".concat(f('LIST'));
      case 'data_listcontainsitem':
        return "".concat(f('LIST'), " contains ").concat(v('ITEM'));
      case 'motion_xposition':
        return 'x position';
      case 'motion_yposition':
        return 'y position';
      case 'motion_direction':
        return 'direction';
      case 'looks_size':
        return 'size';
      case 'looks_costumenumbername':
        return "costume ".concat(f('NUMBER_NAME'));
      case 'looks_backdropnumbername':
        return "backdrop ".concat(f('NUMBER_NAME'));
      case 'sound_volume':
        return 'volume';
      case 'sensing_answer':
        return 'answer';
      case 'sensing_timer':
        return 'timer';
      case 'sensing_mousex':
        return 'mouse x';
      case 'sensing_mousey':
        return 'mouse y';
      case 'sensing_loudness':
        return 'loudness';
      case 'sensing_username':
        return 'username';
      case 'sensing_dayssince2000':
        return 'days since 2000';
      case 'sensing_distanceto':
        return "distance to ".concat(this.dmenu(b.inputs.DISTANCETOMENU, blocks, 'DISTANCETOMENU'));
      case 'sensing_current':
        return f('CURRENTMENU') === 'DAYOFWEEK' ? 'day of week' : "current ".concat(f('CURRENTMENU').toLowerCase());
      case 'sensing_of':
        return "".concat(this.dprop(f('PROPERTY')), " of ").concat(this.dmenu(b.inputs.OBJECT, blocks, 'OBJECT'));
      case 'argument_reporter_string_number':
      case 'argument_reporter_boolean':
        return f('VALUE');
      // Planète Maths reporters. Ops with a standard equivalent decompile to
      // standard pseudocode (execution-preserved); the distinctive ones get their
      // own readable phrase that parses back to the extension block.
      case 'planetemaths_add':
        return "".concat(v('NUM1'), " + ").concat(v('NUM2'));
      case 'planetemaths_substract':
        return "".concat(v('NUM1'), " - ").concat(v('NUM2'));
      case 'planetemaths_multiply':
        return "".concat(v('NUM1'), " * ").concat(v('NUM2'));
      case 'planetemaths_divide':
        return "".concat(v('NUM1'), " / ").concat(v('NUM2'));
      case 'planetemaths_oppose':
        return "0 - ".concat(v('NUM1'));
      case 'planetemaths_inverse':
        return "1 / ".concat(v('NUM1'));
      case 'planetemaths_pourcent':
        return "".concat(v('NUM1'), " / 100");
      case 'planetemaths_join':
        return "".concat(v('STRING1'), " join ").concat(v('STRING2'));
      case 'planetemaths_letterOf':
        return "letter ".concat(v('LETTER'), " of ").concat(v('STRING'));
      case 'planetemaths_length':
        return "length of ".concat(v('STRING'));
      case 'planetemaths_random':
        return "pick random ".concat(v('NUM1'), " to ").concat(v('NUM2'));
      case 'planetemaths_pow':
        return "".concat(v('NUM1'), " to the power of ").concat(v('NUM2'));
      case 'planetemaths_factorial':
        return "factorial of ".concat(v('NUM1'));
      case 'planetemaths_sommechiffres':
        return "sum of digits of ".concat(v('NUM1'));
      case 'planetemaths_min':
        return "min of ".concat(v('NUM1'), " and ").concat(v('NUM2'));
      case 'planetemaths_max':
        return "max of ".concat(v('NUM1'), " and ").concat(v('NUM2'));
      case 'planetemaths_nombre_pi':
        return 'pi';
      case 'planetemaths_nombre_e':
        return 'euler';
      // Arrays & Vectors reporters (v('NAME') yields the quoted name).
      case 'arrays_get':
        return "item ".concat(v('INDEX'), " of array ").concat(v('NAME'));
      case 'arrays_pop':
        return "pop from array ".concat(v('NAME'));
      case 'arrays_length':
        return "length of array ".concat(v('NAME'));
      case 'arrays_sum':
        return "sum of array ".concat(v('NAME'));
      case 'arrays_mean':
        return "mean of array ".concat(v('NAME'));
      case 'arrays_min':
        return "smallest of array ".concat(v('NAME'));
      case 'arrays_max':
        return "largest of array ".concat(v('NAME'));
      case 'arrays_indexOf':
        return "index of ".concat(v('VALUE'), " in array ").concat(v('NAME'));
      case 'arrays_reverse':
        return "reverse of array ".concat(v('NAME'));
      case 'arrays_flatten':
        return "flatten of array ".concat(v('NAME'));
      case 'arrays_sort':
        return "sort of array ".concat(v('NAME'), " ").concat(f('ORDER') || 'ascending');
      case 'arrays_slice':
        return "slice of array ".concat(v('NAME'), " from ").concat(v('START'), " to ").concat(v('END'));
      case 'arrays_toJSON':
      case 'arrays_toString':
        return "array ".concat(v('NAME'), " as text");
      case 'arrays_get2D':
        return "item row ".concat(v('ROW'), " col ").concat(v('COL'), " of array ").concat(v('NAME'));
      case 'arrays_transpose':
        return "transpose of array ".concat(v('NAME'));
      case 'arrays_reshape':
        return "reshape array ".concat(v('NAME'), " to ").concat(this.dval(b.inputs.SHAPE, blocks).replace(/^"|"$/g, ''));
      case 'arrays_map':
        return "map ".concat(this.dval(b.inputs.FUNC, blocks), " over array ").concat(v('NAME'));
      case 'arrays_filter':
        return "filter array ".concat(v('NAME'), " by ").concat(this.dval(b.inputs.FUNC, blocks));
      case 'arrays_reduce':
        return "reduce array ".concat(v('NAME'), " with ").concat(this.dval(b.inputs.FUNC, blocks), " from ").concat(v('INIT'));
      // STC12 / 8051 pin read (digital level or ADC value).
      case 'stc12_read':
        return "read ".concat(f('PIN'));
      case 'stc12_readport':
        return "read ".concat(f('PORT'));
      // circuit extension reporters
      case 'circuit_nodevoltage':
        return "voltage at ".concat(v('NET'));
      case 'circuit_branchcurrent':
        return "current through ".concat(v('PART'));
      case 'circuit_resistance':
        return "resistance between ".concat(v('A'), " and ").concat(v('B'));
      case 'circuit_ledbrightness':
        return "brightness of ".concat(v('PART'));
      case 'circuit_buzzertone':
        return "tone of ".concat(v('PART'));
      default:
        return b.opcode;
    }
  }
  dprop(p) {
    return p === 'costume #' ? 'costume number' : p === 'backdrop #' ? 'backdrop number' : p;
  }

  // Decompile a boolean input/block -> condition text.
  dcond(ref, blocks) {
    const b = typeof ref === 'string' ? blocks[ref] : blocks[ref];
    if (!b) return '';
    const v = k => this.dval(b.inputs[k], blocks);
    const c = k => this.dcond(b.inputs[k][1], blocks);
    switch (b.opcode) {
      case 'operator_gt':
        return "".concat(v('OPERAND1'), " > ").concat(v('OPERAND2'));
      case 'operator_lt':
        return "".concat(v('OPERAND1'), " < ").concat(v('OPERAND2'));
      case 'operator_equals':
        return "".concat(v('OPERAND1'), " = ").concat(v('OPERAND2'));
      case 'operator_and':
        return "(".concat(c('OPERAND1'), ") and (").concat(c('OPERAND2'), ")");
      case 'operator_or':
        return "(".concat(c('OPERAND1'), ") or (").concat(c('OPERAND2'), ")");
      case 'operator_not':
        return "not (".concat(c('OPERAND'), ")");
      case 'operator_contains':
        return "".concat(v('STRING1'), " contains ").concat(v('STRING2'));
      case 'data_listcontainsitem':
        return "".concat(b.fields.LIST[0], " contains ").concat(v('ITEM'));
      case 'sensing_touchingobject':
        return "touching ".concat(this.dmenu(b.inputs.TOUCHINGOBJECTMENU, blocks, 'TOUCHINGOBJECTMENU'));
      case 'sensing_touchingcolor':
        return "touching color ".concat(v('COLOR'));
      case 'sensing_keypressed':
        return "key ".concat(this.dmenu(b.inputs.KEY_OPTION, blocks, 'KEY_OPTION'), " pressed?");
      case 'sensing_mousedown':
        return 'mouse down?';
      case 'argument_reporter_boolean':
        return b.fields.VALUE[0];
      // Planète Maths booleans (semantics from the implementation: gt = NUM1 < NUM2).
      case 'planetemaths_gt':
        return "".concat(v('NUM1'), " < ").concat(v('NUM2'));
      case 'planetemaths_gte':
        return "".concat(v('NUM1'), " <= ").concat(v('NUM2'));
      case 'planetemaths_lt':
        return "".concat(v('NUM1'), " > ").concat(v('NUM2'));
      case 'planetemaths_lte':
        return "".concat(v('NUM1'), " >= ").concat(v('NUM2'));
      case 'planetemaths_equals':
        return "".concat(v('NUM1'), " = ").concat(v('NUM2'));
      case 'planetemaths_and':
        return "(".concat(c('OPERAND1'), ") and (").concat(c('OPERAND2'), ")");
      case 'planetemaths_or':
        return "(".concat(c('OPERAND1'), ") or (").concat(c('OPERAND2'), ")");
      case 'planetemaths_not':
        return "not (".concat(c('OPERAND1'), ")");
      case 'planetemaths_contains':
        return "".concat(v('STRING1'), " contains ").concat(v('STRING2'));
      case 'planetemaths_multiple':
        return "".concat(v('NUM1'), " is multiple of ").concat(v('NUM2'));
      case 'arrays_contains':
        return "array ".concat(v('NAME'), " contains ").concat(v('VALUE'));
      default:
        return this.drep(b, blocks);
    }
  }

  // Read a dropdown menu shadow's value and map internal names back to pseudocode.
  dmenu(input, blocks, field) {
    if (!Array.isArray(input)) return '';
    const shadow = blocks[input[1]];
    const val = shadow && shadow.fields && shadow.fields[field] ? shadow.fields[field][0] : '';
    const map = {
      _edge_: 'edge',
      _mouse_: 'mouse-pointer',
      _myself_: 'myself',
      _random_: 'random position',
      _stage_: 'Stage'
    };
    return map[val] || val;
  }
  decompileHat(b, blocks) {
    const f = k => b.fields[k] ? b.fields[k][0] : '';
    switch (b.opcode) {
      case 'event_whenflagclicked':
        return 'WHEN flag clicked:';
      case 'event_whenkeypressed':
        return "WHEN ".concat(f('KEY_OPTION'), " key pressed:");
      case 'event_whenthisspriteclicked':
        return 'WHEN sprite clicked:';
      case 'event_whenbroadcastreceived':
        return "WHEN I receive \"".concat(f('BROADCAST_OPTION'), "\":");
      case 'control_start_as_clone':
        return 'WHEN I start as a clone:';
      case 'stc12_whenpin':
        return "WHEN ".concat(f('PIN'), " ").concat(f('EDGE'), ":");
      case 'procedures_definition':
        {
          const proto = blocks[b.inputs.custom_block[1]];
          const m = proto.mutation;
          const names = JSON.parse(m.argumentnames || '[]');
          let ai = 0;
          const sig = m.proccode.replace(/%[sb]/g, tok => {
            const nm = names[ai++];
            return tok === '%b' ? "<".concat(nm, ">") : "(".concat(nm, ")");
          });
          return "DEFINE ".concat(m.warp === 'true' ? 'FAST ' : '').concat(sig, ":");
        }
      default:
        return null;
    }
  }

  // Decompile a stack block (and any nested substacks) into pseudocode lines.
  decompileStackBlock(b, blocks, level) {
    const pad = '  '.repeat(level);
    const v = k => this.dval(b.inputs[k], blocks);
    const f = k => b.fields[k] ? b.fields[k][0] : '';
    const sub = (k, lvl) => b.inputs[k] ? this.decompileStackFrom(b.inputs[k][1], blocks, lvl) : [];
    const line = txt => [pad + txt];
    switch (b.opcode) {
      // ---- control structures ----
      case 'control_forever':
        return [pad + 'FOREVER:', ...sub('SUBSTACK', level + 1)];
      case 'control_repeat':
        return [pad + "REPEAT ".concat(v('TIMES'), ":"), ...sub('SUBSTACK', level + 1)];
      case 'control_repeat_until':
        return [pad + "REPEAT UNTIL ".concat(this.dcond(b.inputs.CONDITION[1], blocks), ":"), ...sub('SUBSTACK', level + 1)];
      case 'control_if':
        return [pad + "IF ".concat(this.dcond(b.inputs.CONDITION[1], blocks), " THEN:"), ...sub('SUBSTACK', level + 1)];
      case 'control_if_else':
        return [pad + "IF ".concat(this.dcond(b.inputs.CONDITION[1], blocks), " THEN:"), ...sub('SUBSTACK', level + 1), pad + 'ELSE:', ...sub('SUBSTACK2', level + 1)];
      case 'control_wait':
        return line("wait ".concat(v('DURATION'), " seconds"));
      case 'control_wait_until':
        return line("wait until ".concat(this.dcond(b.inputs.CONDITION[1], blocks)));
      case 'control_stop':
        return line(f('STOP_OPTION') === 'all' ? 'stop all' : f('STOP_OPTION') === 'this script' ? 'stop this script' : 'stop other scripts in sprite');
      case 'control_create_clone_of':
        return line("create clone of ".concat(this.dmenu(b.inputs.CLONE_OPTION, blocks, 'CLONE_OPTION')));
      case 'control_delete_this_clone':
        return line('delete this clone');
      // ---- motion ----
      case 'motion_movesteps':
        return line("move ".concat(v('STEPS'), " steps"));
      case 'motion_turnright':
        return line("turn right ".concat(v('DEGREES'), " degrees"));
      case 'motion_turnleft':
        return line("turn left ".concat(v('DEGREES'), " degrees"));
      case 'motion_gotoxy':
        return line("go to x: ".concat(v('X'), " y: ").concat(v('Y')));
      case 'motion_glidesecstoxy':
        return line("glide ".concat(v('SECS'), " secs to x: ").concat(v('X'), " y: ").concat(v('Y')));
      case 'motion_glideto':
        return line("glide ".concat(v('SECS'), " secs to ").concat(this.dmenu(b.inputs.TO, blocks, 'TO')));
      case 'motion_goto':
        return line("go to ".concat(this.dmenu(b.inputs.TO, blocks, 'TO')));
      case 'motion_changexby':
        return line("change x by ".concat(v('DX')));
      case 'motion_changeyby':
        return line("change y by ".concat(v('DY')));
      case 'motion_setx':
        return line("set x to ".concat(v('X')));
      case 'motion_sety':
        return line("set y to ".concat(v('Y')));
      case 'motion_pointindirection':
        return line("point in direction ".concat(v('DIRECTION')));
      case 'motion_pointtowards':
        return line("point towards ".concat(this.dmenu(b.inputs.TOWARDS, blocks, 'TOWARDS')));
      case 'motion_ifonedgebounce':
        return line('if on edge bounce');
      case 'motion_setrotationstyle':
        return line("set rotation style ".concat(f('STYLE')));
      // ---- looks ----
      case 'looks_sayforsecs':
        return line("say ".concat(v('MESSAGE'), " for ").concat(v('SECS'), " seconds"));
      case 'looks_say':
        return line("say ".concat(v('MESSAGE')));
      case 'looks_thinkforsecs':
        return line("think ".concat(v('MESSAGE'), " for ").concat(v('SECS'), " seconds"));
      case 'looks_think':
        return line("think ".concat(v('MESSAGE')));
      case 'looks_show':
        return line('show');
      case 'looks_hide':
        return line('hide');
      case 'looks_switchcostumeto':
        {
          const inp = b.inputs.COSTUME;
          if (Array.isArray(inp) && inp[0] === 3) return line("switch costume to (".concat(this.drep(blocks[inp[1]], blocks), ")"));
          return line("switch costume to ".concat(this.dmenu(inp, blocks, 'COSTUME')));
        }
      case 'looks_nextcostume':
        return line('next costume');
      case 'looks_switchbackdropto':
        return line("switch backdrop to ".concat(this.dmenu(b.inputs.BACKDROP, blocks, 'BACKDROP')));
      case 'looks_nextbackdrop':
        return line('next backdrop');
      case 'looks_changesizeby':
        return line("change size by ".concat(v('CHANGE')));
      case 'looks_setsizeto':
        return line("set size to ".concat(v('SIZE')));
      case 'looks_changeeffectby':
        return line("change ".concat(f('EFFECT').toLowerCase(), " effect by ").concat(v('CHANGE')));
      case 'looks_seteffectto':
        return line("set ".concat(f('EFFECT').toLowerCase(), " effect to ").concat(v('VALUE')));
      case 'looks_cleargraphiceffects':
        return line('clear graphic effects');
      case 'looks_gotofrontback':
        return line(f('FRONT_BACK') === 'back' ? 'go to back' : 'go to front');
      case 'looks_goforwardbackwardlayers':
        return line("go ".concat(f('FORWARD_BACKWARD'), " ").concat(v('NUM'), " layers"));
      // ---- sound / pen / sensing / music ----
      case 'sound_playuntildone':
        return line("play sound ".concat(v('SOUND_MENU'), " until done"));
      case 'sound_play':
        return line("play sound ".concat(v('SOUND_MENU')));
      case 'sound_stopallsounds':
        return line('stop all sounds');
      case 'sound_changevolumeby':
        return line("change volume by ".concat(v('VOLUME')));
      case 'sound_setvolumeto':
        return line("set volume to ".concat(v('VOLUME')));
      case 'pen_clear':
        return line('clear');
      case 'pen_stamp':
        return line('stamp');
      case 'pen_penDown':
        return line('pen down');
      case 'pen_penUp':
        return line('pen up');
      case 'pen_setPenColorToColor':
        return line("set pen color to ".concat(v('COLOR')));
      case 'pen_changePenColorParamBy':
        return line("change pen ".concat(this.dmenu(b.inputs.COLOR_PARAM, blocks, 'colorParam'), " by ").concat(v('VALUE')));
      case 'pen_setPenColorParamTo':
        return line("set pen ".concat(this.dmenu(b.inputs.COLOR_PARAM, blocks, 'colorParam'), " to ").concat(v('VALUE')));
      case 'pen_changePenSizeBy':
        return line("change pen size by ".concat(v('SIZE')));
      case 'pen_setPenSizeTo':
        return line("set pen size to ".concat(v('SIZE')));
      case 'sensing_askandwait':
        return line("ask ".concat(v('QUESTION'), " and wait"));
      case 'sensing_resettimer':
        return line('reset timer');
      case 'sensing_setdragmode':
        return line("set drag mode ".concat(f('DRAG_MODE')));
      case 'music_playNoteForBeats':
        return line("play note ".concat(v('NOTE'), " for ").concat(v('BEATS'), " beats"));
      case 'music_playDrumForBeats':
        return line("play drum ".concat(this.dmenu(b.inputs.DRUM, blocks, 'DRUM'), " for ").concat(v('BEATS'), " beats"));
      case 'music_restForBeats':
        return line("rest for ".concat(v('BEATS'), " beats"));
      case 'music_setTempo':
        return line("set tempo to ".concat(v('TEMPO')));
      case 'music_changeTempo':
        return line("change tempo by ".concat(v('TEMPO')));
      // ---- data ----
      case 'data_setvariableto':
        return line("set ".concat(f('VARIABLE'), " to ").concat(v('VALUE')));
      case 'data_changevariableby':
        return line("change ".concat(f('VARIABLE'), " by ").concat(v('VALUE')));
      case 'data_addtolist':
        return line("add ".concat(v('ITEM'), " to ").concat(f('LIST')));
      case 'data_deleteoflist':
        return line("delete ".concat(v('INDEX'), " of ").concat(f('LIST')));
      case 'data_deletealloflist':
        return line("delete all of ".concat(f('LIST')));
      case 'data_insertatlist':
        return line("insert ".concat(v('ITEM'), " at ").concat(v('INDEX'), " of ").concat(f('LIST')));
      case 'data_replaceitemoflist':
        return line("replace item ".concat(v('INDEX'), " of ").concat(f('LIST'), " with ").concat(v('ITEM')));
      // Arrays & Vectors commands (v('NAME') yields the quoted name).
      case 'arrays_create1D':
        return line("new array ".concat(v('NAME'), " = ").concat(this.dval(b.inputs.JSON, blocks).replace(/^"|"$/g, '')));
      case 'arrays_create2D':
        return line("new 2D array ".concat(v('NAME'), " = ").concat(this.dval(b.inputs.JSON, blocks).replace(/^"|"$/g, '')));
      case 'arrays_set2D':
        return line("set item row ".concat(v('ROW'), " col ").concat(v('COL'), " of array ").concat(v('NAME'), " to ").concat(v('VALUE')));
      case 'arrays_createEmpty':
        return line("new array ".concat(v('NAME')));
      case 'arrays_createRange':
        return line("new array ".concat(v('NAME'), " = range ").concat(v('START'), " to ").concat(v('END')));
      case 'arrays_push':
        return line("push ".concat(v('VALUE'), " to array ").concat(v('NAME')));
      case 'arrays_set':
        return line("set item ".concat(v('INDEX'), " of array ").concat(v('NAME'), " to ").concat(v('VALUE')));
      case 'arrays_insert':
        return line("insert ".concat(v('VALUE'), " at ").concat(v('INDEX'), " of array ").concat(v('NAME')));
      case 'arrays_remove':
        return line("remove item ".concat(v('INDEX'), " of array ").concat(v('NAME')));
      case 'arrays_delete':
        return line("delete array ".concat(v('NAME')));
      // ---- STC12 / 8051 pins ----
      case 'stc12_setpin':
        {
          const state = f('STATE');
          return line(state === 'on' || state === 'off' ? "turn ".concat(state, " ").concat(f('PIN')) : "set ".concat(f('PIN'), " ").concat(state));
        }
      case 'stc12_writepin':
        return line("set ".concat(f('PIN'), " to ").concat(v('VALUE')));
      case 'stc12_toggle':
        return line("toggle ".concat(f('PIN')));
      case 'stc12_setpwm':
        return line("set ".concat(f('PIN'), " to ").concat(v('VALUE'), " percent"));
      case 'stc12_settone':
        return line("set ".concat(f('PIN'), " to ").concat(v('VALUE'), " hz"));
      case 'stc12_setport':
        return line("set ".concat(f('PORT'), " to ").concat(v('VALUE')));
      case 'stc12_setpart':
        return line("set ".concat(f('PART'), " to ").concat(v('VALUE')));
      case 'stc12_print':
        {
          const mode = f('MODE');
          if (mode === 'text') return line("print \"".concat(this.dval(b.inputs.VALUE, blocks).replace(/^"|"$/g, ''), "\""));
          return line("print ".concat(v('VALUE')));
        }
      // circuit extension commands
      case 'circuit_setcontrol':
        return line("set ".concat(v('CONTROL'), " to ").concat(v('VALUE')));
      case 'circuit_setpower':
        return line("turn power ".concat(f('STATE')));
      case 'data_showlist':
        return line("show list ".concat(f('LIST')));
      case 'data_hidelist':
        return line("hide list ".concat(f('LIST')));
      case 'data_showvariable':
        return line("show variable ".concat(f('VARIABLE')));
      case 'data_hidevariable':
        return line("hide variable ".concat(f('VARIABLE')));
      // ---- broadcasts ----
      case 'event_broadcast':
        return line("broadcast ".concat(this.dbroadcast(b.inputs.BROADCAST_INPUT)));
      case 'event_broadcastandwait':
        return line("broadcast ".concat(this.dbroadcast(b.inputs.BROADCAST_INPUT), " and wait"));
      // ---- custom block calls ----
      case 'procedures_call':
        {
          const m = b.mutation;
          const argIds = JSON.parse(m.argumentids || '[]');
          let ai = 0;
          const text = m.proccode.replace(/%[sb]/g, tok => {
            const input = b.inputs[argIds[ai++]];
            if (tok === '%b') return "(".concat(this.dcond(input[1], blocks), ")");
            return this.dval(input, blocks);
          });
          return line(text);
        }
      default:
        return line("# unsupported: ".concat(b.opcode));
    }
  }
  dbroadcast(input) {
    if (Array.isArray(input) && Array.isArray(input[1]) && input[1][0] === 11) return "\"".concat(input[1][1], "\"");
    return '"message1"';
  }

  // ---- Python code generation (blocks -> readable Python 3) --------------------
  // Phase 1 of multi-target codegen (see PLAN §22): the algorithmic subset
  // (variables, math, loops, if/else, lists, say->print, ask->input) emits
  // runnable Python; sprite/graphics blocks are emitted as `# ...` comments.
  isHat(op) {
    return ['event_whenflagclicked', 'event_whenkeypressed', 'event_whenthisspriteclicked', 'event_whenbroadcastreceived', 'control_start_as_clone', 'procedures_definition', 'stc12_whenpin'].includes(op);
  }
  pyName(name) {
    if (!this._pyNames) this._pyNames = new Map();
    if (this._pyNames.has(name)) return this._pyNames.get(name);
    const id = Object(_sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_2__["sanitizeIdent"])(name);
    const used = new Set(this._pyNames.values());
    let final = id,
      n = 2;
    while (used.has(final)) final = id + '_' + n++;
    this._pyNames.set(name, final);
    return final;
  }
  pyProcName(proccode) {
    return this.pyName('do_' + proccode.replace(/%[sb]/g, '').trim());
  }
  pyStr(s) {
    return JSON.stringify(String(s));
  }
  pyVal(input, blocks) {
    if (!Array.isArray(input)) return 'None';
    const inner = input[1];
    if (Array.isArray(inner)) {
      const _inner2 = _slicedToArray(inner, 2),
        type = _inner2[0],
        a = _inner2[1];
      if (type === 10 || type === 11) {
        return /^-?\d+(\.\d+)?$/.test(String(a)) ? String(a) : this.pyStr(a);
      }
      if (type === 12 || type === 13) return this.varRef(a);
      return /^-?\d+(\.\d+)?$/.test(String(a)) ? String(a) : this.pyStr(a);
    }
    return this.pyRep(blocks[inner], blocks);
  }
  pyMathop(op, x) {
    const need = ['floor', 'ceiling', 'sqrt', 'sin', 'cos', 'tan', 'ln', 'log', 'e ^', '10 ^'];
    if (need.includes(op)) this._pyUses.math = true;
    const m = {
      abs: "abs(".concat(x, ")"),
      floor: "math.floor(".concat(x, ")"),
      ceiling: "math.ceil(".concat(x, ")"),
      sqrt: "math.sqrt(".concat(x, ")"),
      sin: "math.sin(math.radians(".concat(x, "))"),
      cos: "math.cos(math.radians(".concat(x, "))"),
      tan: "math.tan(math.radians(".concat(x, "))"),
      ln: "math.log(".concat(x, ")"),
      log: "math.log10(".concat(x, ")"),
      'e ^': "math.exp(".concat(x, ")"),
      '10 ^': "(10 ** (".concat(x, "))")
    };
    return m[op] || "abs(".concat(x, ")");
  }
  pyRep(b, blocks) {
    if (!b) return 'None';
    const v = k => this.pyVal(b.inputs[k], blocks);
    const f = k => b.fields[k] ? b.fields[k][0] : '';
    switch (b.opcode) {
      case 'operator_add':
        return "(".concat(v('NUM1'), " + ").concat(v('NUM2'), ")");
      case 'operator_subtract':
        return "(".concat(v('NUM1'), " - ").concat(v('NUM2'), ")");
      case 'operator_multiply':
        return "(".concat(v('NUM1'), " * ").concat(v('NUM2'), ")");
      case 'operator_divide':
        return "(".concat(v('NUM1'), " / ").concat(v('NUM2'), ")");
      case 'operator_mod':
        return "(".concat(v('NUM1'), " % ").concat(v('NUM2'), ")");
      case 'bitops_and':
        return "(int(".concat(v('NUM1'), ") & int(").concat(v('NUM2'), "))");
      case 'bitops_or':
        return "(int(".concat(v('NUM1'), ") | int(").concat(v('NUM2'), "))");
      case 'bitops_xor':
        return "(int(".concat(v('NUM1'), ") ^ int(").concat(v('NUM2'), "))");
      case 'bitops_shl':
        return "(int(".concat(v('NUM1'), ") << int(").concat(v('NUM2'), "))");
      case 'bitops_shr':
        return "(int(".concat(v('NUM1'), ") >> int(").concat(v('NUM2'), "))");
      case 'bitops_not':
        return "(~int(".concat(v('NUM'), "))");
      case 'operator_random':
        this._pyUses.random = true;
        return "random.randint(".concat(v('FROM'), ", ").concat(v('TO'), ")");
      case 'operator_round':
        return "round(".concat(v('NUM'), ")");
      case 'operator_mathop':
        return this.pyMathop(f('OPERATOR'), v('NUM'));
      case 'operator_join':
        return "(str(".concat(v('STRING1'), ") + str(").concat(v('STRING2'), "))");
      case 'operator_letter_of':
        return "str(".concat(v('STRING'), ")[int(").concat(v('LETTER'), ") - 1]");
      case 'operator_length':
        return "len(str(".concat(v('STRING'), "))");
      case 'operator_contains':
        return "(str(".concat(v('STRING2'), ") in str(").concat(v('STRING1'), "))");
      case 'data_itemoflist':
        return "".concat(this.varRef(f('LIST')), "[int(").concat(v('INDEX'), ") - 1]");
      case 'data_lengthoflist':
        return "len(".concat(this.varRef(f('LIST')), ")");
      case 'data_listcontainsitem':
        return "(".concat(v('ITEM'), " in ").concat(this.varRef(f('LIST')), ")");
      case 'sensing_answer':
        this._pyUses.answer = true;
        return 'answer';
      case 'argument_reporter_string_number':
      case 'argument_reporter_boolean':
        return this.pyName(f('VALUE'));
      // Planète Maths extension (id `planetemaths`) — pure math, maps 1:1.
      case 'planetemaths_add':
        return "(".concat(v('NUM1'), " + ").concat(v('NUM2'), ")");
      case 'planetemaths_substract':
        return "(".concat(v('NUM1'), " - ").concat(v('NUM2'), ")");
      case 'planetemaths_multiply':
        return "(".concat(v('NUM1'), " * ").concat(v('NUM2'), ")");
      case 'planetemaths_divide':
        return "(".concat(v('NUM1'), " / ").concat(v('NUM2'), ")");
      case 'planetemaths_pow':
        return "(".concat(v('NUM1'), " ** ").concat(v('NUM2'), ")");
      case 'planetemaths_oppose':
        return "(0 - ".concat(v('NUM1'), ")");
      case 'planetemaths_inverse':
        return "(1 / ".concat(v('NUM1'), ")");
      case 'planetemaths_pourcent':
        return "(".concat(v('NUM1'), " / 100)");
      case 'planetemaths_nombre_pi':
        this._pyUses.math = true;
        return 'math.pi';
      case 'planetemaths_nombre_e':
        this._pyUses.math = true;
        return 'math.e';
      case 'planetemaths_factorial':
        this._pyUses.math = true;
        return "math.factorial(int(".concat(v('NUM1'), "))");
      case 'planetemaths_min':
        return "min(".concat(v('NUM1'), ", ").concat(v('NUM2'), ")");
      case 'planetemaths_max':
        return "max(".concat(v('NUM1'), ", ").concat(v('NUM2'), ")");
      case 'planetemaths_random':
        this._pyUses.random = true;
        return "random.randint(".concat(v('NUM1'), ", ").concat(v('NUM2'), ")");
      case 'planetemaths_join':
        return "(str(".concat(v('STRING1'), ") + str(").concat(v('STRING2'), "))");
      case 'planetemaths_letterOf':
        return "str(".concat(v('STRING'), ")[int(").concat(v('LETTER'), ") - 1]");
      case 'planetemaths_length':
        return "len(str(".concat(v('STRING'), "))");
      case 'planetemaths_sommechiffres':
        this._pyUses.sumdigits = true;
        return "_sumdigits(".concat(v('NUM1'), ")");
      // Arrays & Vectors reporters (0-based; `_arrays` registry).
      // Scratch-runtime reporters (x position, mouse x, timer, …) -> scratch.<method>().
      default:
        {
          const ac = this.arraysCall(b, blocks, this.pyVal);
          if (ac) return ac.call;
          const sc = this.scratchCall(b, blocks, this.pyVal);
          if (sc) return sc.call;
          const rc = this.runtimeCall(b, blocks, v); // pluggable runtime/hardware extensions
          if (rc) return rc.call;
          return 'None';
        }
    }
  }
  pyCond(ref, blocks) {
    const b = blocks[ref];
    if (!b) return 'False';
    const v = k => this.pyVal(b.inputs[k], blocks);
    const c = k => this.pyCond(b.inputs[k][1], blocks);
    switch (b.opcode) {
      case 'operator_gt':
        return "(".concat(v('OPERAND1'), " > ").concat(v('OPERAND2'), ")");
      case 'operator_lt':
        return "(".concat(v('OPERAND1'), " < ").concat(v('OPERAND2'), ")");
      case 'operator_equals':
        this._pyUses.eq = true;
        return "_eq(".concat(v('OPERAND1'), ", ").concat(v('OPERAND2'), ")");
      case 'operator_and':
        return "(".concat(c('OPERAND1'), " and ").concat(c('OPERAND2'), ")");
      case 'operator_or':
        return "(".concat(c('OPERAND1'), " or ").concat(c('OPERAND2'), ")");
      case 'operator_not':
        return "(not ".concat(c('OPERAND'), ")");
      case 'operator_contains':
        return "(str(".concat(v('STRING2'), ") in str(").concat(v('STRING1'), "))");
      case 'data_listcontainsitem':
        return "(".concat(v('ITEM'), " in ").concat(this.varRef(b.fields.LIST[0]), ")");
      case 'argument_reporter_boolean':
        return this.pyName(b.fields.VALUE[0]);
      // Planète Maths booleans — semantics from the implementation (opcode names
      // are internal misnomers: `gt` computes compare<0, i.e. NUM1 < NUM2).
      case 'planetemaths_gt':
        return "(".concat(v('NUM1'), " < ").concat(v('NUM2'), ")");
      case 'planetemaths_gte':
        return "(".concat(v('NUM1'), " <= ").concat(v('NUM2'), ")");
      case 'planetemaths_lt':
        return "(".concat(v('NUM1'), " > ").concat(v('NUM2'), ")");
      case 'planetemaths_lte':
        return "(".concat(v('NUM1'), " >= ").concat(v('NUM2'), ")");
      case 'planetemaths_equals':
        this._pyUses.eq = true;
        return "_eq(".concat(v('NUM1'), ", ").concat(v('NUM2'), ")");
      case 'planetemaths_and':
        return "(".concat(c('OPERAND1'), " and ").concat(c('OPERAND2'), ")");
      case 'planetemaths_or':
        return "(".concat(c('OPERAND1'), " or ").concat(c('OPERAND2'), ")");
      case 'planetemaths_not':
        return "(not ".concat(c('OPERAND1'), ")");
      case 'planetemaths_contains':
        return "(str(".concat(v('STRING2'), ") in str(").concat(v('STRING1'), "))");
      case 'planetemaths_multiple':
        this._pyUses.multiple = true;
        return "_multiple(".concat(v('NUM1'), ", ").concat(v('NUM2'), ")");
      // Scratch-runtime predicates (touching, key pressed?, mouse down?) -> scratch.<method>().
      default:
        {
          const ac = this.arraysCall(b, blocks, this.pyVal);
          if (ac) return ac.call;
          const sc = this.scratchCall(b, blocks, this.pyVal);
          if (sc) return sc.call;
          const rc = this.runtimeCall(b, blocks, v);
          if (rc) return rc.call;
          return 'False';
        }
    }
  }

  // Project-wide blockId -> comment text map for codegen. Block ids are unique
  // across targets, so one merged map is safe.
  _buildCodeComments(targets) {
    this._codeComments = {};
    for (const t of targets || []) {
      for (const c of Object.values(t.comments || {})) {
        if (c && c.blockId) this._codeComments[c.blockId] = c.text;
      }
    }
  }

  // `#` / `//` comment lines (indented to `pad`) for a block carrying a Scratch
  // block comment, so a native comment survives blocks -> Python/JS. Mirrors the
  // decompiler's commentLines(); reads the project-wide _codeComments map built
  // in generatePython/generateJavaScript.
  codeCommentLines(blockId, pad, marker) {
    if (this._emitComments === false) return [];
    const text = this._codeComments && this._codeComments[blockId];
    if (!text) return [];
    return String(text).split('\n').map(l => "".concat(pad).concat(marker, " ").concat(l));
  }
  pyStackFrom(firstId, blocks, level) {
    const lines = [];
    let id = firstId;
    const pad = '    '.repeat(level);
    while (id && blocks[id]) {
      lines.push(...this.codeCommentLines(id, pad, '#'));
      lines.push(...this.pyStackBlock(blocks[id], blocks, level));
      id = blocks[id].next;
    }
    return lines;
  }
  pyStackBlock(b, blocks, level) {
    const pad = '    '.repeat(level);
    const v = k => this.pyVal(b.inputs[k], blocks);
    const f = k => b.fields[k] ? b.fields[k][0] : '';
    // A Python block needs a real statement; a body of only `# comments`
    // (sprite ops we don't run) still needs a `pass`.
    const body = k => {
      const s = b.inputs[k] ? this.pyStackFrom(b.inputs[k][1], blocks, level + 1) : [];
      const real = s.some(l => {
        const t = l.trim();
        return t && !t.startsWith('#');
      });
      return real ? s : [...s, pad + '    pass'];
    };
    const line = t => [pad + t];
    switch (b.opcode) {
      case 'control_forever':
        return [pad + 'while True:', ...body('SUBSTACK')];
      case 'control_repeat':
        return [pad + "for _ in range(int(".concat(v('TIMES'), ")):"), ...body('SUBSTACK')];
      case 'control_repeat_until':
        return [pad + "while not (".concat(this.pyCond(b.inputs.CONDITION[1], blocks), "):"), ...body('SUBSTACK')];
      case 'control_if':
        return [pad + "if ".concat(this.pyCond(b.inputs.CONDITION[1], blocks), ":"), ...body('SUBSTACK')];
      case 'control_if_else':
        return [pad + "if ".concat(this.pyCond(b.inputs.CONDITION[1], blocks), ":"), ...body('SUBSTACK'), pad + 'else:', ...body('SUBSTACK2')];
      case 'control_wait':
        this._pyUses.time = true;
        return line("time.sleep(".concat(v('DURATION'), ")"));
      case 'control_wait_until':
        return [pad + "while not (".concat(this.pyCond(b.inputs.CONDITION[1], blocks), "):"), pad + '    pass'];
      // 'this script' -> return (halts the Python function); 'all'/'other' -> scratch.stop().
      case 'control_stop':
        return f('STOP_OPTION') === 'this script' ? line('return') : line(this.scratchCall(b, blocks, this.pyVal).call);
      case 'sensing_askandwait':
        this._pyUses.answer = true;
        return line("answer = input(str(".concat(v('QUESTION'), ") + \" \")"));
      case 'data_setvariableto':
        return line("".concat(this.varRef(f('VARIABLE')), " = ").concat(v('VALUE')));
      case 'data_changevariableby':
        return line("".concat(this.varRef(f('VARIABLE')), " += ").concat(v('VALUE')));
      case 'data_addtolist':
        return line("".concat(this.varRef(f('LIST')), ".append(").concat(v('ITEM'), ")"));
      case 'data_deleteoflist':
        return line("del ".concat(this.varRef(f('LIST')), "[int(").concat(v('INDEX'), ") - 1]"));
      case 'data_deletealloflist':
        return line("".concat(this.varRef(f('LIST')), ".clear()"));
      case 'data_insertatlist':
        return line("".concat(this.varRef(f('LIST')), ".insert(int(").concat(v('INDEX'), ") - 1, ").concat(v('ITEM'), ")"));
      case 'data_replaceitemoflist':
        return line("".concat(this.varRef(f('LIST')), "[int(").concat(v('INDEX'), ") - 1] = ").concat(v('ITEM')));
      // Arrays & Vectors extension (id `arrays`) — a named-array registry (`_arrays`),
      // 0-based indexing (matches the extension). Command blocks:
      case 'procedures_call':
        {
          const m = b.mutation;
          const argIds = JSON.parse(m.argumentids || '[]');
          let ai = 0;
          const args = [];
          m.proccode.replace(/%[sb]/g, tok => {
            const input = b.inputs[argIds[ai++]];
            args.push(tok === '%b' ? this.pyCond(input[1], blocks) : this.pyVal(input, blocks));
            return '';
          });
          const fn = this.pyName(this._curPrefix + this.pyProcRaw(m.proccode));
          return line("".concat(this._async ? 'await ' : '').concat(fn, "(").concat(args.join(', '), ")"));
        }
      default:
        {
          const ac = this.arraysCall(b, blocks, this.pyVal);
          if (ac) return line(ac.call);
          const sc = this.scratchCall(b, blocks, this.pyVal); // motion/looks/sensing/pen/… -> scratch.<method>()
          if (sc) return line(sc.call);
          const rc = this.runtimeCall(b, blocks, v); // pluggable runtime/hardware commands
          if (rc) return line(rc.call);
          const ps = (this.decompileStackBlock(b, blocks, 0)[0] || b.opcode).trim();
          return line("# ".concat(ps));
        }
    }
  }
  pyAssigned(firstId, blocks, acc) {
    let id = firstId;
    while (id && blocks[id]) {
      const b = blocks[id];
      if (b.opcode === 'data_setvariableto' || b.opcode === 'data_changevariableby') acc.add(b.fields.VARIABLE[0]);
      if (b.opcode === 'sensing_askandwait') acc.add(' answer');
      for (const k of ['SUBSTACK', 'SUBSTACK2']) if (b.inputs[k]) this.pyAssigned(b.inputs[k][1], blocks, acc);
      id = b.next;
    }
    return acc;
  }
  pyHatName(b) {
    const f = k => b.fields[k] ? b.fields[k][0] : '';
    switch (b.opcode) {
      case 'event_whenflagclicked':
        return 'when_flag_clicked';
      case 'event_whenkeypressed':
        return this.pyName('when_' + f('KEY_OPTION') + '_key');
      case 'event_whenthisspriteclicked':
        return 'when_clicked';
      case 'event_whenbroadcastreceived':
        return this.pyName('on_' + f('BROADCAST_OPTION'));
      case 'control_start_as_clone':
        return 'when_clone_starts';
      default:
        return this.pyName('handler');
    }
  }
  pyFunc(header, firstId, blocks, argNames) {
    if (this._async) header = 'async ' + header; // await runtime/hardware calls
    const assigned = this.pyAssigned(firstId, blocks, new Set());
    const globals = [];
    for (const a of assigned) {
      if (a === ' answer') {
        globals.push('answer');
        this._pyUses.answer = true;
      } else {
        const nm = this.varRef(a);
        if (!argNames.includes(nm)) globals.push(nm);
      }
    }
    const bodyLines = this.pyStackFrom(firstId, blocks, 1);
    const out = [header];
    if (globals.length) out.push('    global ' + [...new Set(globals)].join(', '));
    out.push(...bodyLines);
    // Ensure a real statement (a `global` line counts; a body of only comments does not).
    const hasStmt = globals.length > 0 || bodyLines.some(l => {
      const t = l.trim();
      return t && !t.startsWith('#');
    });
    if (!hasStmt) out.push('    pass');
    return out.join('\n');
  }

  // ---- scratch-runtime shim helpers (shared by Python + JS codegen) -----------
  // Prefix-aware variable/list reference: sprite-local names are prefixed `s<idx>_`
  // (so same-named locals in different sprites stay distinct in the flat module);
  // globals (Stage) and anything else use their plain sanitized name.
  varRef(name) {
    if (this._curLocals && this._curLocals.has(name)) return this._curPrefix + this.pyName(name);
    return this.pyName(name);
  }
  scratchCall(b, blocks, valFn) {
    return this.runtimeObjCall(b, blocks, valFn, _sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_2__["OP_TO_SCRATCH"], 'scratch');
  }
  arraysCall(b, blocks, valFn) {
    if (!_sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_2__["OP_TO_ARRAYS"][b.opcode]) return null;
    if (this._pyUses) {
      this._pyUses.arrays = true;
      this._pyUses.json = true;
    }
    if (this._jsUses) this._jsUses.arrays = true;
    return this.runtimeObjCall(b, blocks, valFn, _sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_2__["OP_TO_ARRAYS"], '_arrays');
  }

  // Build an `<obj>.<method>(args)` call for a block from a reversible-op table, or null.
  // `valFn` is pyVal or jsVal (value inputs); menu/field args become string literals,
  // broadcasts pass through quoted. Used for both `scratch` and the `_arrays` registry.
  runtimeObjCall(b, blocks, valFn, table, obj) {
    const e = table[b.opcode];
    if (!e) return null;
    const args = e.gen.map(g => {
      if (g.v) return valFn.call(this, b.inputs[g.v], blocks);
      // A menu input can be obscured by a reporter (e.g. `switch costume to (join …)`);
      // then emit the expression, otherwise the dropdown value as a string literal.
      if (g.m) {
        const inp = b.inputs[g.m];
        if (Array.isArray(inp) && inp[0] === 3) return valFn.call(this, inp, blocks);
        return this.pyStr(this.dmenu(inp, blocks, g.field || g.m));
      }
      if (g.f) return this.pyStr(b.fields[g.f] ? b.fields[g.f][0] : '');
      if (g.bc) return this.dbroadcast(b.inputs[g.bc]);
      return 'None';
    });
    return {
      kind: e.kind || 'command',
      call: "".concat(obj, ".").concat(e.m, "(").concat(args.join(', '), ")")
    };
  }

  // A guaranteed-unique sanitized identifier (unlike pyName, which memoizes by input, so
  // two same-named hats — e.g. a sprite with two `when flag clicked` — would collide).
  pyFreshName(base) {
    let id = String(base).replace(/[^A-Za-z0-9_]+/g, '_').replace(/^_+|_+$/g, '') || 'f';
    if (/^[0-9]/.test(id)) id = 'v_' + id;
    const used = new Set(this._pyNames.values());
    let final = id,
      n = 2;
    while (used.has(final)) final = id + '_' + n++;
    this._pyNames.set(Symbol(base), final); // reserve the value (Symbol key never matches a name lookup)
    return final;
  }

  // Custom-block base name (unprefixed) and hat base name — used with the sprite prefix.
  pyProcRaw(proccode) {
    return 'do_' + String(proccode).replace(/%[sb]/g, '').trim();
  }
  pyHatBase(b) {
    const f = k => b.fields[k] ? b.fields[k][0] : '';
    switch (b.opcode) {
      case 'event_whenflagclicked':
        return 'when_flag_clicked';
      case 'event_whenkeypressed':
        return 'when_' + f('KEY_OPTION') + '_key';
      case 'event_whenthisspriteclicked':
        return 'when_clicked';
      case 'event_whenbroadcastreceived':
        return 'on_' + f('BROADCAST_OPTION');
      case 'control_start_as_clone':
        return 'when_clone_starts';
      default:
        return 'handler';
    }
  }

  // DEVICE / CLOCK / PIN as reversible marker calls. Without these the Python
  // and JavaScript targets emitted the pin-driver shim and the setPin() calls
  // but nothing that says what the pins ARE, so a hardware project came back
  // from either of them with `_stc12` as a variable and no pins at all.
  stcStructMarkers(project) {
    const stc = project && project.stc;
    if (!stc || !stc.pins || !stc.pins.length) return [];
    const q = v => this.pyStr(v);
    const lines = ["scratch.device(".concat(q(stc.device), ", ").concat(stc.clock, ")")];
    for (const pin of stc.pins) {
      lines.push("scratch.pin(".concat(q(pin.name), ", ").concat(q("P".concat(pin.port, ".").concat(pin.bit)), ", ") + "".concat(q(pin.direction), ", ").concat(pin.activeLow ? 1 : 0, ")"));
    }
    return lines;
  }

  // The pseudocode structure markers for one target: scratch.sprite/stage + local + costume.
  // `quote` = this.pyStr (JSON strings work in both Python and JS).
  scratchStructMarkers(t) {
    const q = s => this.pyStr(s);
    const lines = [];
    if (t.isStage) lines.push('scratch.stage()');else {
      const shape = t.costumes && t.costumes[0] && t.costumes[0]._shapeSpec;
      lines.push(shape ? "scratch.sprite(".concat(q(t.name), ", ").concat(q(shape), ")") : "scratch.sprite(".concat(q(t.name), ")"));
    }
    for (const v of Object.values(t.variables || {})) if (!t.isStage) lines.push("scratch.local(".concat(q(v[0]), ")"));
    for (const l of Object.values(t.lists || {})) if (!t.isStage) lines.push("scratch.local_list(".concat(q(l[0]), ")"));
    for (const cos of (t.costumes || []).slice(1)) lines.push("scratch.costume(".concat(q(cos._spec || cos.name), ")"));
    for (const snd of (t.sounds || []).slice(1)) lines.push("scratch.sound(".concat(q(snd.name), ")"));
    return lines;
  }
  generatePython() {
    let project = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : this.project;
    let opts = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    this._driverPins = project.stc && project.stc.pins || null;
    this._pyNames = new Map();
    this._pyUses = {
      random: false,
      math: false,
      time: false,
      eq: false,
      answer: false,
      arrays: false,
      json: false,
      sumdigits: false
    };
    this._runtimesUsed = new Set();
    this._async = !!(opts && opts.async);
    this._events = !!(opts && opts.events);
    this._emitComments = !(opts && opts.comments === false); // default: include block comments as #/// lines
    const targets = project.targets || [];
    this._buildCodeComments(targets);
    const stage = targets.find(t => t.isStage);
    // Stage variables are globals; sprite variables are locals (prefixed per sprite).
    const gScalars = stage ? Object.values(stage.variables || {}).map(v => v[0]) : [];
    const gLists = stage ? Object.values(stage.lists || {}).map(l => l[0]) : [];
    for (const n of gScalars) this.pyName(n);
    for (const n of gLists) this.pyName(n);

    // Sections in emission order (Stage only if it has scripts). The section's POSITION
    // is its sprite index for prefixing — matching how the parser counts markers back.
    const sections = targets.filter(t => !t.isStage || Object.values(t.blocks || {}).some(b => b.topLevel));
    const stateDecls = []; // module-level `name = 0/[]` (globals + all locals)
    const bodyBlocks = []; // [{markers, defs}] in emission order
    const flagCalls = [],
      eventRegs = [];
    for (const n of gScalars) stateDecls.push("".concat(this.pyName(n), " = 0"));
    for (const n of gLists) stateDecls.push("".concat(this.pyName(n), " = []"));
    sections.forEach((t, idx) => {
      const pfx = Object(_sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_2__["spritePrefix"])(idx);
      const localScalars = t.isStage ? [] : Object.values(t.variables || {}).map(v => v[0]);
      const localLists = t.isStage ? [] : Object.values(t.lists || {}).map(l => l[0]);
      this._curPrefix = pfx;
      this._curLocals = new Set([...localScalars, ...localLists]);
      for (const n of localScalars) stateDecls.push("".concat(pfx).concat(this.pyName(n), " = 0"));
      for (const n of localLists) stateDecls.push("".concat(pfx).concat(this.pyName(n), " = []"));
      const defs = [];
      const blocks = t.blocks || {};
      for (const b of Object.values(blocks)) {
        if (!b.topLevel) continue;
        const rop = this.runtimeOp(b.opcode);
        if (rop && rop.kind === 'hat') {
          if (this._events) {
            this._runtimesUsed.add(b.opcode.slice(0, b.opcode.indexOf('_')));
            const hn = this.pyFreshName(pfx + 'on_' + b.opcode.slice(b.opcode.indexOf('_') + 1));
            defs.push(this.pyFunc("def ".concat(hn, "():"), b.next, blocks, []));
            eventRegs.push("_".concat(rop.runtime, ".on(").concat(this.pyStr(b.opcode), ", ").concat(hn, ")"));
          }
          continue;
        }
        if (!this.isHat(b.opcode)) continue;
        if (b.opcode === 'procedures_definition') {
          const proto = blocks[b.inputs.custom_block[1]];
          const m = proto.mutation;
          const argNames = JSON.parse(m.argumentnames || '[]').map(n => this.pyName(n));
          const fn = this.pyName(pfx + this.pyProcRaw(m.proccode));
          // Marker preserves the exact proccode (arg positions interleave with label
          // words) + warp flag, which the flat function name can't encode.
          const marker = "scratch.defblock(".concat(this.pyStr(m.proccode), ", ").concat(m.warp === 'true' ? 1 : 0, ")");
          defs.push(marker + '\n' + this.pyFunc("def ".concat(fn, "(").concat(argNames.join(', '), "):"), b.next, blocks, argNames));
        } else {
          const name = this.pyFreshName(pfx + this.pyHatBase(b));
          const isFlag = b.opcode === 'event_whenflagclicked';
          // A comment on the hat belongs to the script, and was being dropped.
          const note = this.codeCommentLines(Object.keys(blocks).find(k => blocks[k] === b), '', '#');
          let code = this.pyFunc("def ".concat(name, "():"), b.next, blocks, []);
          if (note.length) code = note.join('\n') + '\n' + code;
          if (!isFlag) code = "# ".concat(this.decompileHat(b, blocks), "  (event handler \u2014 call it when that event happens)\n") + code;
          defs.push(code);
          if (isFlag) flagCalls.push("".concat(name, "()"));
        }
      }
      bodyBlocks.push({
        markers: this.scratchStructMarkers(t),
        defs
      });
    });
    this._curPrefix = '';
    this._curLocals = null;
    const out = [];
    out.push('# Generated by PotentiaMod — blocks → Python.');
    out.push('# Scratch blocks (motion/looks/sensing/…) map to a `scratch` runtime object;');
    out.push('# sprite structure is marked by scratch.sprite()/costume() so it round-trips to blocks.');
    out.push('');
    if (this._pyUses.random) out.push('import random');
    if (this._pyUses.math) out.push('import math');
    if (this._pyUses.time) out.push('import time');
    if (this._pyUses.json) out.push('import json');
    if (this._async) out.push('import asyncio');
    if (this._pyUses.random || this._pyUses.math || this._pyUses.time || this._pyUses.json || this._async) out.push('');
    out.push(...this.scratchShimPy());
    out.push('');
    if (this._pyUses.arrays) {
      out.push(...this.arraysShimPy());
      out.push('');
    }
    if (this._pyUses.sumdigits) {
      out.push('def _sumdigits(n): return sum(int(d) for d in str(n) if d.isdigit())');
      out.push('');
    }
    if (this._pyUses.multiple) {
      out.push('def _multiple(a, b):  # `is multiple of`, kept distinct from `mod … = 0`');
      out.push('    return float(b) != 0 and float(a) % float(b) == 0');
      out.push('');
    }
    if (this._pyUses.eq) {
      out.push('def _eq(a, b):  # Scratch-style loose equality');
      out.push('    try:');
      out.push('        return float(a) == float(b)');
      out.push('    except (ValueError, TypeError):');
      out.push('        return str(a).lower() == str(b).lower()');
      out.push('');
    }
    // Pluggable driver shim(s) for any runtime/hardware extensions used.
    for (const extId of this._runtimesUsed) {
      out.push(...this.runtimeShim(extId, 'py', opts.driver || 'shim'));
      out.push('');
    }
    // module state
    if (this._pyUses.answer) stateDecls.push('answer = ""');
    if (stateDecls.length) {
      out.push(...stateDecls);
      out.push('');
    }
    // Hardware declarations first: they are the project's header in pseudocode too.
    const stcMarkers = this.stcStructMarkers(project);
    if (stcMarkers.length) {
      out.push(...stcMarkers);
      out.push('');
    }
    // Global-name markers (carry original names so the parser un-mangles identifiers).
    for (const n of gScalars) out.push("scratch.global_var(".concat(this.pyStr(n), ")"));
    for (const n of gLists) out.push("scratch.global_list(".concat(this.pyStr(n), ")"));
    if (gScalars.length || gLists.length) out.push('');
    for (const _ref27 of bodyBlocks) {
      const markers = _ref27.markers;
      const defs = _ref27.defs;
      out.push(...markers);
      out.push('');
      for (const d of defs) {
        out.push(d);
        out.push('');
      }
    }
    if (eventRegs.length || flagCalls.length) {
      out.push('# run');
      out.push(...eventRegs);
      out.push(...flagCalls.map(c => this._async ? "asyncio.run(".concat(c, ")") : c));
    }
    return out.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
  }

  // A tiny no-op `scratch` runtime so the generated Python runs headless. It is the swap
  // point: implement these to drive a real stage. Reporters return neutral values.
  scratchShimPy() {
    return ['class _Scratch:', '    """No-op Scratch stage shim (swap for a real renderer). Reporters return neutral values."""', '    def say(self, msg, *_a): print(msg)', '    def think(self, msg, *_a): print(msg)', '    def __getattr__(self, _name):', '        def _op(*_a, **_k): return 0', '        return _op', 'scratch = _Scratch()'];
  }

  // ---- JavaScript code generation (same walker, JS templates) -----------------
  // JS closures mean functions read the outer `let` state directly (no `global`),
  // and empty `{}` is valid (no `pass` needed). Runs in a browser (console/prompt).
  jsVal(input, blocks) {
    if (!Array.isArray(input)) return 'undefined';
    const inner = input[1];
    if (Array.isArray(inner)) {
      const _inner3 = _slicedToArray(inner, 2),
        type = _inner3[0],
        a = _inner3[1];
      if (type === 12 || type === 13) return this.varRef(a);
      return /^-?\d+(\.\d+)?$/.test(String(a)) ? String(a) : this.pyStr(a);
    }
    return this.jsRep(blocks[inner], blocks);
  }
  jsMathop(op, x) {
    const m = {
      abs: "Math.abs(".concat(x, ")"),
      floor: "Math.floor(".concat(x, ")"),
      ceiling: "Math.ceil(".concat(x, ")"),
      sqrt: "Math.sqrt(".concat(x, ")"),
      sin: "Math.sin((".concat(x, ") * Math.PI / 180)"),
      cos: "Math.cos((".concat(x, ") * Math.PI / 180)"),
      tan: "Math.tan((".concat(x, ") * Math.PI / 180)"),
      ln: "Math.log(".concat(x, ")"),
      log: "Math.log10(".concat(x, ")"),
      'e ^': "Math.exp(".concat(x, ")"),
      '10 ^': "(10 ** (".concat(x, "))")
    };
    return m[op] || "Math.abs(".concat(x, ")");
  }
  jsRep(b, blocks) {
    if (!b) return 'undefined';
    const v = k => this.jsVal(b.inputs[k], blocks);
    const f = k => b.fields[k] ? b.fields[k][0] : '';
    const L = k => this.varRef(f(k));
    switch (b.opcode) {
      case 'operator_add':
        return "(".concat(v('NUM1'), " + ").concat(v('NUM2'), ")");
      case 'operator_subtract':
        return "(".concat(v('NUM1'), " - ").concat(v('NUM2'), ")");
      case 'operator_multiply':
        return "(".concat(v('NUM1'), " * ").concat(v('NUM2'), ")");
      case 'operator_divide':
        return "(".concat(v('NUM1'), " / ").concat(v('NUM2'), ")");
      case 'operator_mod':
        return "(".concat(v('NUM1'), " % ").concat(v('NUM2'), ")");
      case 'bitops_and':
        return "((".concat(v('NUM1'), ") & (").concat(v('NUM2'), "))");
      case 'bitops_or':
        return "((".concat(v('NUM1'), ") | (").concat(v('NUM2'), "))");
      case 'bitops_xor':
        return "((".concat(v('NUM1'), ") ^ (").concat(v('NUM2'), "))");
      case 'bitops_shl':
        return "((".concat(v('NUM1'), ") << (").concat(v('NUM2'), "))");
      case 'bitops_shr':
        return "((".concat(v('NUM1'), ") >> (").concat(v('NUM2'), "))");
      case 'bitops_not':
        return "(~(".concat(v('NUM'), "))");
      case 'operator_random':
        this._jsUses.rand = true;
        return "_rand(".concat(v('FROM'), ", ").concat(v('TO'), ")");
      case 'operator_round':
        return "Math.round(".concat(v('NUM'), ")");
      case 'operator_mathop':
        return this.jsMathop(f('OPERATOR'), v('NUM'));
      case 'operator_join':
        return "(String(".concat(v('STRING1'), ") + String(").concat(v('STRING2'), "))");
      case 'operator_letter_of':
        return "String(".concat(v('STRING'), ")[Number(").concat(v('LETTER'), ") - 1]");
      case 'operator_length':
        return "String(".concat(v('STRING'), ").length");
      case 'operator_contains':
        return "String(".concat(v('STRING1'), ").includes(String(").concat(v('STRING2'), "))");
      case 'data_itemoflist':
        return "".concat(L('LIST'), "[Number(").concat(v('INDEX'), ") - 1]");
      case 'data_lengthoflist':
        return "".concat(L('LIST'), ".length");
      case 'data_listcontainsitem':
        return "".concat(L('LIST'), ".includes(").concat(v('ITEM'), ")");
      case 'sensing_answer':
        this._jsUses.answer = true;
        return 'answer';
      case 'argument_reporter_string_number':
      case 'argument_reporter_boolean':
        return this.pyName(f('VALUE'));
      // Planète Maths extension (id `planetemaths`) — source of truth:
      // github.com/CrispStrobe/extensions (extensions/CrispStrobe/planetemaths.js).
      case 'planetemaths_add':
        return "(".concat(v('NUM1'), " + ").concat(v('NUM2'), ")");
      case 'planetemaths_substract':
        return "(".concat(v('NUM1'), " - ").concat(v('NUM2'), ")");
      case 'planetemaths_multiply':
        return "(".concat(v('NUM1'), " * ").concat(v('NUM2'), ")");
      case 'planetemaths_divide':
        return "(".concat(v('NUM1'), " / ").concat(v('NUM2'), ")");
      case 'planetemaths_pow':
        return "Math.pow(".concat(v('NUM1'), ", ").concat(v('NUM2'), ")");
      case 'planetemaths_oppose':
        return "(0 - ".concat(v('NUM1'), ")");
      case 'planetemaths_inverse':
        return "(1 / ".concat(v('NUM1'), ")");
      case 'planetemaths_pourcent':
        return "(".concat(v('NUM1'), " / 100)");
      case 'planetemaths_nombre_pi':
        return 'Math.PI';
      case 'planetemaths_nombre_e':
        return 'Math.E';
      case 'planetemaths_factorial':
        this._jsUses.fact = true;
        return "_fact(".concat(v('NUM1'), ")");
      case 'planetemaths_min':
        return "Math.min(".concat(v('NUM1'), ", ").concat(v('NUM2'), ")");
      case 'planetemaths_max':
        return "Math.max(".concat(v('NUM1'), ", ").concat(v('NUM2'), ")");
      case 'planetemaths_random':
        this._jsUses.rand = true;
        return "_rand(".concat(v('NUM1'), ", ").concat(v('NUM2'), ")");
      case 'planetemaths_join':
        return "(String(".concat(v('STRING1'), ") + String(").concat(v('STRING2'), "))");
      case 'planetemaths_letterOf':
        return "String(".concat(v('STRING'), ")[Number(").concat(v('LETTER'), ") - 1]");
      case 'planetemaths_length':
        return "String(".concat(v('STRING'), ").length");
      case 'planetemaths_sommechiffres':
        this._jsUses.sumdigits = true;
        return "_sumdigits(".concat(v('NUM1'), ")");
      // Arrays & Vectors reporters (0-based; `_arrays` registry).
      default:
        {
          const ac = this.arraysCall(b, blocks, this.jsVal);
          if (ac) return ac.call;
          const sc = this.scratchCall(b, blocks, this.jsVal); // scratch-runtime reporters
          if (sc) return sc.call;
          const rc = this.runtimeCall(b, blocks, v); // pluggable runtime/hardware extensions
          if (rc) return rc.call;
          return 'undefined';
        }
    }
  }
  jsCond(ref, blocks) {
    const b = blocks[ref];
    if (!b) return 'false';
    const v = k => this.jsVal(b.inputs[k], blocks);
    const c = k => this.jsCond(b.inputs[k][1], blocks);
    switch (b.opcode) {
      case 'operator_gt':
        return "(".concat(v('OPERAND1'), " > ").concat(v('OPERAND2'), ")");
      case 'operator_lt':
        return "(".concat(v('OPERAND1'), " < ").concat(v('OPERAND2'), ")");
      case 'operator_equals':
        this._jsUses.eq = true;
        return "_eq(".concat(v('OPERAND1'), ", ").concat(v('OPERAND2'), ")");
      case 'operator_and':
        return "(".concat(c('OPERAND1'), " && ").concat(c('OPERAND2'), ")");
      case 'operator_or':
        return "(".concat(c('OPERAND1'), " || ").concat(c('OPERAND2'), ")");
      case 'operator_not':
        return "(!".concat(c('OPERAND'), ")");
      case 'operator_contains':
        return "String(".concat(v('STRING1'), ").includes(String(").concat(v('STRING2'), "))");
      case 'data_listcontainsitem':
        return "".concat(this.varRef(b.fields.LIST[0]), ".includes(").concat(v('ITEM'), ")");
      case 'argument_reporter_boolean':
        return this.pyName(b.fields.VALUE[0]);
      // Planète Maths booleans (semantics from the implementation, not the labels).
      case 'planetemaths_gt':
        return "(".concat(v('NUM1'), " < ").concat(v('NUM2'), ")");
      case 'planetemaths_gte':
        return "(".concat(v('NUM1'), " <= ").concat(v('NUM2'), ")");
      case 'planetemaths_lt':
        return "(".concat(v('NUM1'), " > ").concat(v('NUM2'), ")");
      case 'planetemaths_lte':
        return "(".concat(v('NUM1'), " >= ").concat(v('NUM2'), ")");
      case 'planetemaths_equals':
        this._jsUses.eq = true;
        return "_eq(".concat(v('NUM1'), ", ").concat(v('NUM2'), ")");
      case 'planetemaths_and':
        return "(".concat(c('OPERAND1'), " && ").concat(c('OPERAND2'), ")");
      case 'planetemaths_or':
        return "(".concat(c('OPERAND1'), " || ").concat(c('OPERAND2'), ")");
      case 'planetemaths_not':
        return "(!".concat(c('OPERAND1'), ")");
      case 'planetemaths_contains':
        return "String(".concat(v('STRING1'), ").includes(String(").concat(v('STRING2'), "))");
      case 'planetemaths_multiple':
        this._jsUses.multiple = true;
        return "_multiple(".concat(v('NUM1'), ", ").concat(v('NUM2'), ")");
      default:
        {
          const ac = this.arraysCall(b, blocks, this.jsVal);
          if (ac) return ac.call;
          const sc = this.scratchCall(b, blocks, this.jsVal); // scratch-runtime predicates
          if (sc) return sc.call;
          const rc = this.runtimeCall(b, blocks, v);
          if (rc) return rc.call;
          return 'false';
        }
    }
  }
  jsStackFrom(firstId, blocks, level) {
    const lines = [];
    let id = firstId;
    const pad = '  '.repeat(level);
    while (id && blocks[id]) {
      lines.push(...this.codeCommentLines(id, pad, '//'));
      lines.push(...this.jsStackBlock(blocks[id], blocks, level));
      id = blocks[id].next;
    }
    return lines;
  }
  jsStackBlock(b, blocks, level) {
    const pad = '  '.repeat(level);
    const v = k => this.jsVal(b.inputs[k], blocks);
    const f = k => b.fields[k] ? b.fields[k][0] : '';
    const L = k => this.varRef(f(k));
    const sub = k => b.inputs[k] ? this.jsStackFrom(b.inputs[k][1], blocks, level + 1) : [];
    const line = t => [pad + t];
    const block = (head, k) => [pad + head, ...sub(k), pad + '}'];
    const cond = () => this.jsCond(b.inputs.CONDITION[1], blocks);
    switch (b.opcode) {
      case 'control_forever':
        return block('while (true) {', 'SUBSTACK');
      case 'control_repeat':
        return block("for (let _i".concat(level, " = 0; _i").concat(level, " < ").concat(v('TIMES'), "; _i").concat(level, "++) {"), 'SUBSTACK');
      case 'control_repeat_until':
        return block("while (!(".concat(cond(), ")) {"), 'SUBSTACK');
      case 'control_if':
        return block("if (".concat(cond(), ") {"), 'SUBSTACK');
      case 'control_if_else':
        return [pad + "if (".concat(cond(), ") {"), ...sub('SUBSTACK'), pad + '} else {', ...sub('SUBSTACK2'), pad + '}'];
      case 'control_wait':
        return line("scratch.wait(".concat(v('DURATION'), ");"));
      case 'control_wait_until':
        return line("scratch.wait_until(".concat(cond(), ");"));
      case 'control_stop':
        return f('STOP_OPTION') === 'this script' ? line('return;') : line(this.scratchCall(b, blocks, this.jsVal).call + ';');
      case 'sensing_askandwait':
        this._jsUses.answer = true;
        return line("answer = prompt(String(".concat(v('QUESTION'), "));"));
      case 'data_setvariableto':
        return line("".concat(this.varRef(f('VARIABLE')), " = ").concat(v('VALUE'), ";"));
      case 'data_changevariableby':
        return line("".concat(this.varRef(f('VARIABLE')), " += ").concat(v('VALUE'), ";"));
      case 'data_addtolist':
        return line("".concat(L('LIST'), ".push(").concat(v('ITEM'), ");"));
      case 'data_deleteoflist':
        return line("".concat(L('LIST'), ".splice(Number(").concat(v('INDEX'), ") - 1, 1);"));
      case 'data_deletealloflist':
        return line("".concat(L('LIST'), ".length = 0;"));
      case 'data_insertatlist':
        return line("".concat(L('LIST'), ".splice(Number(").concat(v('INDEX'), ") - 1, 0, ").concat(v('ITEM'), ");"));
      case 'data_replaceitemoflist':
        return line("".concat(L('LIST'), "[Number(").concat(v('INDEX'), ") - 1] = ").concat(v('ITEM'), ";"));
      // Arrays & Vectors extension (id `arrays`) — `_arrays` registry, 0-based.
      case 'procedures_call':
        {
          const m = b.mutation;
          const argIds = JSON.parse(m.argumentids || '[]');
          let ai = 0;
          const args = [];
          m.proccode.replace(/%[sb]/g, tok => {
            const input = b.inputs[argIds[ai++]];
            args.push(tok === '%b' ? this.jsCond(input[1], blocks) : this.jsVal(input, blocks));
            return '';
          });
          const fn = this.pyName(this._curPrefix + this.pyProcRaw(m.proccode));
          return line("".concat(this._async ? 'await ' : '').concat(fn, "(").concat(args.join(', '), ");"));
        }
      default:
        {
          const ac = this.arraysCall(b, blocks, this.jsVal);
          if (ac) return line(ac.call + ';');
          const sc = this.scratchCall(b, blocks, this.jsVal); // motion/looks/sensing/pen/… -> scratch.<method>()
          if (sc) return line(sc.call + ';');
          const rc = this.runtimeCall(b, blocks, v); // pluggable runtime/hardware commands
          if (rc) return line(rc.call + ';');
          const ps = (this.decompileStackBlock(b, blocks, 0)[0] || b.opcode).trim();
          return line("// ".concat(ps));
        }
    }
  }
  generateJavaScript() {
    let project = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : this.project;
    let opts = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    this._driverPins = project.stc && project.stc.pins || null;
    this._pyNames = new Map();
    this._jsUses = {
      rand: false,
      eq: false,
      answer: false,
      fact: false,
      arrays: false,
      sumdigits: false,
      multiple: false
    };
    this._runtimesUsed = new Set();
    this._async = !!(opts && opts.async);
    this._events = !!(opts && opts.events);
    this._emitComments = !(opts && opts.comments === false); // default: include block comments as #/// lines
    const targets = project.targets || [];
    this._buildCodeComments(targets);
    const stage = targets.find(t => t.isStage);
    const gScalars = stage ? Object.values(stage.variables || {}).map(v => v[0]) : [];
    const gLists = stage ? Object.values(stage.lists || {}).map(l => l[0]) : [];
    for (const n of gScalars) this.pyName(n);
    for (const n of gLists) this.pyName(n);
    const sections = targets.filter(t => !t.isStage || Object.values(t.blocks || {}).some(b => b.topLevel));
    const stateDecls = [];
    const bodyBlocks = [];
    const flagCalls = [],
      eventRegs = [];
    for (const n of gScalars) stateDecls.push("let ".concat(this.pyName(n), " = 0;"));
    for (const n of gLists) stateDecls.push("let ".concat(this.pyName(n), " = [];"));
    sections.forEach((t, idx) => {
      const pfx = Object(_sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_2__["spritePrefix"])(idx);
      const localScalars = t.isStage ? [] : Object.values(t.variables || {}).map(v => v[0]);
      const localLists = t.isStage ? [] : Object.values(t.lists || {}).map(l => l[0]);
      this._curPrefix = pfx;
      this._curLocals = new Set([...localScalars, ...localLists]);
      for (const n of localScalars) stateDecls.push("let ".concat(pfx).concat(this.pyName(n), " = 0;"));
      for (const n of localLists) stateDecls.push("let ".concat(pfx).concat(this.pyName(n), " = [];"));
      const defs = [];
      const blocks = t.blocks || {};
      const af = this._async ? 'async ' : '';
      for (const b of Object.values(blocks)) {
        if (!b.topLevel) continue;
        const rop = this.runtimeOp(b.opcode);
        if (rop && rop.kind === 'hat') {
          if (this._events) {
            this._runtimesUsed.add(b.opcode.slice(0, b.opcode.indexOf('_')));
            const hn = this.pyFreshName(pfx + 'on_' + b.opcode.slice(b.opcode.indexOf('_') + 1));
            defs.push(["".concat(af, "function ").concat(hn, "() {"), ...this.jsStackFrom(b.next, blocks, 1), '}'].join('\n'));
            eventRegs.push("_".concat(rop.runtime, ".on(").concat(this.pyStr(b.opcode), ", ").concat(hn, ");"));
          }
          continue;
        }
        if (!this.isHat(b.opcode)) continue;
        if (b.opcode === 'procedures_definition') {
          const proto = blocks[b.inputs.custom_block[1]];
          const m = proto.mutation;
          const argNames = JSON.parse(m.argumentnames || '[]').map(n => this.pyName(n));
          const fn = this.pyName(pfx + this.pyProcRaw(m.proccode));
          const marker = "scratch.defblock(".concat(this.pyStr(m.proccode), ", ").concat(m.warp === 'true' ? 1 : 0, ");");
          defs.push([marker, "".concat(af, "function ").concat(fn, "(").concat(argNames.join(', '), ") {"), ...this.jsStackFrom(b.next, blocks, 1), '}'].join('\n'));
        } else {
          const name = this.pyFreshName(pfx + this.pyHatBase(b));
          const isFlag = b.opcode === 'event_whenflagclicked';
          // A comment on the hat belongs to the script, and was being dropped.
          const note = this.codeCommentLines(Object.keys(blocks).find(k => blocks[k] === b), '', '//');
          let code = [...note, "".concat(af, "function ").concat(name, "() {"), ...this.jsStackFrom(b.next, blocks, 1), '}'].join('\n');
          if (!isFlag) code = "// ".concat(this.decompileHat(b, blocks), "  (event handler \u2014 call it when that event happens)\n") + code;
          defs.push(code);
          if (isFlag) flagCalls.push("".concat(name, "();"));
        }
      }
      bodyBlocks.push({
        markers: this.scratchStructMarkers(t).map(l => l + ';'),
        defs
      });
    });
    this._curPrefix = '';
    this._curLocals = null;
    const out = [];
    out.push('// Generated by PotentiaMod — blocks → JavaScript.');
    out.push('// Scratch blocks (motion/looks/sensing/…) map to a `scratch` runtime object;');
    out.push('// sprite structure is marked by scratch.sprite()/costume() so it round-trips to blocks.');
    out.push('');
    // `is multiple of` gets its own function: `x % y === 0` is a different
    // block that means the same thing, and the way back cannot guess which.
    if (this._jsUses.multiple) out.push('function _multiple(a, b) { return Number(b) !== 0 && Number(a) % Number(b) === 0; }');
    if (this._jsUses.eq) out.push('function _eq(a, b) { const x = Number(a), y = Number(b); if (!Number.isNaN(x) && !Number.isNaN(y)) return x === y; return String(a).toLowerCase() === String(b).toLowerCase(); }');
    if (this._jsUses.rand) out.push('function _rand(a, b) { a = Number(a); b = Number(b); return Math.floor(Math.random() * (b - a + 1)) + a; }');
    if (this._jsUses.fact) out.push('function _fact(n) { n = Number(n); let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; }');
    if (this._jsUses.sumdigits) out.push("function _sumdigits(n) { return String(n).split('').filter(d => d >= '0' && d <= '9').reduce((s, d) => s + Number(d), 0); }");
    if (this._jsUses.eq || this._jsUses.rand || this._jsUses.fact || this._jsUses.sumdigits) out.push('');
    out.push(...this.scratchShimJs());
    out.push('');
    if (this._jsUses.arrays) {
      out.push(...this.arraysShimJs());
      out.push('');
    }
    // Pluggable driver shim(s) for any runtime/hardware extensions used.
    for (const extId of this._runtimesUsed) {
      out.push(...this.runtimeShim(extId, 'js', opts.driver || 'shim'));
      out.push('');
    }
    if (this._jsUses.answer) stateDecls.push('let answer = "";');
    if (stateDecls.length) {
      out.push(...stateDecls);
      out.push('');
    }
    const stcMarkers = this.stcStructMarkers(project).map(l => l + ';');
    if (stcMarkers.length) {
      out.push(...stcMarkers);
      out.push('');
    }
    for (const n of gScalars) out.push("scratch.global_var(".concat(this.pyStr(n), ");"));
    for (const n of gLists) out.push("scratch.global_list(".concat(this.pyStr(n), ");"));
    if (gScalars.length || gLists.length) out.push('');
    for (const _ref28 of bodyBlocks) {
      const markers = _ref28.markers;
      const defs = _ref28.defs;
      out.push(...markers);
      out.push('');
      for (const d of defs) {
        out.push(d);
        out.push('');
      }
    }
    if (eventRegs.length || flagCalls.length) {
      out.push('// run');
      out.push(...eventRegs);
      out.push(...flagCalls.map(c => this._async ? "(async () => { await ".concat(c, " })();") : c));
    }
    return out.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
  }

  // A tiny no-op `scratch` runtime so the generated JavaScript runs headless. `say`/`think`
  // log to the console (so existing behaviour tests keep working); other ops are no-ops
  // and reporters return 0. Swap for a real renderer to actually drive a stage.
  scratchShimJs() {
    return ['const scratch = new Proxy({', '    say: (m) => console.log(m), think: (m) => console.log(m)', '}, { get: (t, k) => (k in t ? t[k] : () => 0) });  // no-op stage shim; reporters -> 0'];
  }

  // ---- C code generation (blocks -> C for the STC12 / 8051) --------------------
  //
  // The fifth target. It is emit-only *for now*: there is no C -> blocks front end yet,
  // so C is excluded from the two-way convergence invariant (it must not break the
  // others). Both directions ARE the intent, and two thirds of the way back already
  // exist in ../stc-compiler: `keil2sdcc.py` (POST /translate, /translate-project)
  // reads arbitrary third-party C at 546/597 on an 86-repo corpus, and `stc_disasm.py`
  // (POST /disassemble) takes an Intel HEX image back to 8051 assembly, 380/380
  // byte-exact over 349 images with reassembly as its oracle. What is missing is the
  // C -> pseudocode/blocks lift on top of them, not the ability to read C.
  //
  // `../stc-compiler/stc_pseudocode.py` is the reference implementation AND the test
  // oracle — the same AST shape, one language over. `cStackBlock` ports its `stmts_c`,
  // `cTaskBlock` its `stmts_task`, `generateC` its `emit_c`. Three decisions come from
  // there unchanged (they are settled; do not redesign them here):
  //
  //  1. **Scheduling.** Several `when green flag clicked` scripts compile to cooperative
  //     tasks: a Timer-0 ISR advances a millisecond counter and does nothing else, and
  //     each script becomes a Duff's-device state machine that yields at every wait AND
  //     at every loop back-edge — Scratch's own contract, and what stops a busy FOREVER
  //     starving the others. Deadlines are wraparound-safe 16-bit compares behind an
  //     interrupt-safe read, because a 16-bit load is not atomic on an 8051. A single
  //     script keeps straight-line emission in main().
  //  2. **Timing.** Everything hangs off Timer 0 at FOSC/12 — the one mode a 12T STC89
  //     and a 1T STC12/STC15 count identically, so one program is timing-correct on any
  //     supported part. NEVER emit a cycle-counted delay loop: on a 1T part it runs
  //     6-12x too fast, the classic drop-in-socket bug (`../stc/README.md` §8.1).
  //  3. **Active-low pins.** A quasi-bidirectional 8051 pin sinks 20 mA but sources only
  //     ~230 µA, so LEDs are wired active-low and `turn on` must write a 0.
  //
  // Numbers are 16-bit ints (Scratch's integers without the float tail). Blocks with no
  // meaning on bare metal — motion, looks, sound, lists — become /* comments */ and a
  // warning, exactly as the Python back end turns them into `#` lines.

  // A unique, valid C identifier for a Scratch name. Memoized like pyName, but with its
  // own map so C keywords and the Python/JS names never interfere.
  cName(name) {
    if (!this._cNames) this._cNames = new Map();
    if (this._cNames.has(name)) return this._cNames.get(name);
    let id = Object(_sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_2__["sanitizeIdent"])(name);
    if (SB3Creator.C_RESERVED.has(id)) id += '_';
    const used = new Set(this._cNames.values());
    let final = id,
      n = 2;
    while (used.has(final)) final = id + '_' + n++;
    this._cNames.set(name, final);
    return final;
  }

  // Prefix-aware variable reference (sprite locals are `s<idx>_`-prefixed, as in Python/JS).
  cRef(name) {
    if (this._curLocals && this._curLocals.has(name)) return this.cName(this._curPrefix + name);
    return this.cName(name);
  }

  // Make arbitrary text safe to drop inside a /* ... */ comment.
  cComment(text) {
    return String(text).replace(/\*\//g, '* /').replace(/\/\*/g, '/ *');
  }

  // A marker-header token that must survive the trip byte for byte — a block id.
  // cComment is the wrong tool for those: Scratch's id alphabet contains both `*`
  // and `/` (see generateId, and generateAssetId which already exists to dodge the
  // same alphabet for filenames), so roughly one id in 400 contains `*/` and would
  // close the comment the header lives in. cComment would then rewrite it to `* /`
  // and silently hand back a DIFFERENT id, which is worse than a broken comment.
  // encodeURIComponent leaves `*` alone but escapes `/`, so escape `*` too; what is
  // left has no `/`, no `*` and no whitespace, and decodeURIComponent is exact.
  cMark(text) {
    return encodeURIComponent(String(text)).replace(/\*/g, '%2A');
  }
  cWarn(message) {
    if (!this._cWarnings) this._cWarnings = [];
    if (!this._cWarnings.includes(message)) this._cWarnings.push(message);
  }
  cPin(name) {
    if (!this._cPins || name === undefined || name === null) return null;
    return this._cPins.get(String(name).toLowerCase()) || null;
  }

  // Scratch values are strings/numbers; C variables here are ints, so a literal is
  // truncated (as the oracle's `int(node.value)` does) and a non-number becomes 0.
  cNum(value) {
    const n = Number(value);
    if (!Number.isFinite(n)) return "0 /* ".concat(this.cComment(value), " */");
    return String(Math.trunc(n));
  }
  cInit(value) {
    const n = Number(value);
    return Number.isFinite(n) ? String(Math.trunc(n)) : '0';
  }
  cVal(input, blocks) {
    if (!Array.isArray(input)) return '0';
    const inner = input[1];
    if (Array.isArray(inner)) {
      const _inner4 = _slicedToArray(inner, 2),
        type = _inner4[0],
        a = _inner4[1];
      if (type === 12) return this.cRef(a);
      if (type === 13) {
        this.cWarn('lists have no C equivalent — emitted as 0');
        return '0';
      }
      return this.cNum(a);
    }
    return this.cRep(blocks[inner], blocks);
  }

  // The SFR bit name for a driveable pin (`P1_0`), or null with a warning.
  cSfr(name) {
    const pin = this.cPin(name);
    if (!pin) {
      this.cWarn("undeclared pin \"".concat(name, "\" \u2014 declare it with e.g. PIN ").concat(name, " = P1.0 OUTPUT"));
      return null;
    }
    if (pin.direction !== 'output') {
      this.cWarn("\"".concat(pin.name, "\" is an ").concat(pin.direction.toUpperCase(), " pin and cannot be driven"));
      return null;
    }
    return "P".concat(pin.port, "_").concat(pin.bit);
  }

  // Reading a pin: the ADC for an ANALOG pin, otherwise the level — inverted when the
  // pin is wired ACTIVE LOW, so the pseudocode never has to know about the polarity.
  cPinRead(name) {
    const pin = this.cPin(name);
    if (!pin) {
      this.cWarn("read of undeclared pin \"".concat(name, "\" \u2014 emitted as 0"));
      return "0 /* read ".concat(this.cComment(name), " */");
    }
    if (pin.direction === 'analog') {
      this._cUses.adc = true;
      return "adc_read(".concat(pin.bit, ")"); // ADC channel n is physically P1.n
    }
    const sfr = "P".concat(pin.port, "_").concat(pin.bit);
    return pin.activeLow ? "!".concat(sfr) : sfr;
  }

  // `turn on` writes a 0 on an ACTIVE LOW pin. That inversion is the whole point.
  cSetPin(name, state) {
    const sfr = this.cSfr(name);
    if (!sfr) return "/* set ".concat(this.cComment(name), " ").concat(this.cComment(state), " */");
    const pin = this.cPin(name);
    const high = state === 'high' ? true : state === 'low' ? false : state === 'on' !== !!pin.activeLow;
    return "".concat(sfr, " = ").concat(high ? 1 : 0, ";");
  }
  cRep(b, blocks) {
    if (!b) return '0';
    const v = k => this.cVal(b.inputs[k], blocks);
    const f = k => b.fields[k] ? b.fields[k][0] : '';
    switch (b.opcode) {
      case 'operator_add':
      case 'planetemaths_add':
        return "(".concat(v('NUM1'), " + ").concat(v('NUM2'), ")");
      case 'operator_subtract':
      case 'planetemaths_substract':
        return "(".concat(v('NUM1'), " - ").concat(v('NUM2'), ")");
      case 'operator_multiply':
      case 'planetemaths_multiply':
        return "(".concat(v('NUM1'), " * ").concat(v('NUM2'), ")");
      case 'operator_divide':
      case 'planetemaths_divide':
        return "(".concat(v('NUM1'), " / ").concat(v('NUM2'), ")");
      case 'operator_mod':
        return "(".concat(v('NUM1'), " % ").concat(v('NUM2'), ")");
      // Native on the chip, and the reason these exist: masking a port, setting one
      // bit, shifting an ADC reading.
      case 'bitops_and':
        return "(".concat(v('NUM1'), " & ").concat(v('NUM2'), ")");
      case 'bitops_or':
        return "(".concat(v('NUM1'), " | ").concat(v('NUM2'), ")");
      case 'bitops_xor':
        return "(".concat(v('NUM1'), " ^ ").concat(v('NUM2'), ")");
      case 'bitops_shl':
        return "(".concat(v('NUM1'), " << ").concat(v('NUM2'), ")");
      case 'bitops_shr':
        return "(".concat(v('NUM1'), " >> ").concat(v('NUM2'), ")");
      case 'bitops_not':
        return "(~".concat(v('NUM'), ")");
      case 'operator_round':
        return v('NUM');
      // integer arithmetic already
      case 'planetemaths_oppose':
        return "(0 - ".concat(v('NUM1'), ")");
      case 'planetemaths_pourcent':
        return "(".concat(v('NUM1'), " / 100)");
      case 'stc12_read':
        return this.cPinRead(f('PIN'));
      case 'stc12_readport':
        {
          const portCfg = this.project && this.project.stc && (this.project.stc.ports || []).find(p => p.name.toLowerCase() === f('PORT').toLowerCase());
          return portCfg ? "P".concat(portCfg.port) : "0 /* read ".concat(this.cComment(f('PORT')), " */");
        }
      case 'argument_reporter_string_number':
      case 'argument_reporter_boolean':
        return this.cName(f('VALUE'));
      default:
        {
          const text = this.drep(b, blocks) || b.opcode;
          this.cWarn("no C equivalent for \"".concat(text, "\" \u2014 emitted as 0"));
          return "0 /* ".concat(this.cComment(text), " */");
        }
    }
  }
  cCond(ref, blocks) {
    const b = typeof ref === 'string' ? blocks[ref] : null;
    if (!b) return '0';
    const v = k => this.cVal(b.inputs[k], blocks);
    const f = k => b.fields[k] ? b.fields[k][0] : '';
    const c = k => this.cCond(b.inputs[k] ? b.inputs[k][1] : null, blocks);
    switch (b.opcode) {
      case 'operator_gt':
        return "(".concat(v('OPERAND1'), " > ").concat(v('OPERAND2'), ")");
      case 'operator_lt':
        return "(".concat(v('OPERAND1'), " < ").concat(v('OPERAND2'), ")");
      case 'operator_equals':
        {
          // `IF <boolean-ish> THEN:` parses to `x = true`; on a chip that is just `x`.
          const lit = k => {
            const inner = Array.isArray(b.inputs[k]) ? b.inputs[k][1] : null;
            return Array.isArray(inner) && (inner[0] === 10 || inner[0] === 4) ? String(inner[1]) : null;
          };
          const l = lit('OPERAND1'),
            r = lit('OPERAND2');
          if (/^true$/i.test(r || '')) return "(".concat(v('OPERAND1'), ")");
          if (/^false$/i.test(r || '')) return "(!(".concat(v('OPERAND1'), "))");
          if (/^true$/i.test(l || '')) return "(".concat(v('OPERAND2'), ")");
          if (/^false$/i.test(l || '')) return "(!(".concat(v('OPERAND2'), "))");
          return "(".concat(v('OPERAND1'), " == ").concat(v('OPERAND2'), ")");
        }
      case 'planetemaths_equals':
        return "(".concat(v('NUM1'), " == ").concat(v('NUM2'), ")");
      // The planetemaths boolean opcode NAMES are misnomers; map by the implementation.
      case 'planetemaths_gt':
        return "(".concat(v('NUM1'), " < ").concat(v('NUM2'), ")");
      case 'planetemaths_gte':
        return "(".concat(v('NUM1'), " <= ").concat(v('NUM2'), ")");
      case 'planetemaths_lt':
        return "(".concat(v('NUM1'), " > ").concat(v('NUM2'), ")");
      case 'planetemaths_lte':
        return "(".concat(v('NUM1'), " >= ").concat(v('NUM2'), ")");
      case 'operator_and':
      case 'planetemaths_and':
        return "(".concat(c('OPERAND1'), " && ").concat(c('OPERAND2'), ")");
      case 'operator_or':
      case 'planetemaths_or':
        return "(".concat(c('OPERAND1'), " || ").concat(c('OPERAND2'), ")");
      case 'operator_not':
        return "(!".concat(c('OPERAND'), ")");
      case 'planetemaths_not':
        return "(!".concat(c('OPERAND1'), ")");
      case 'planetemaths_multiple':
        return "((".concat(v('NUM1'), " % ").concat(v('NUM2'), ") == 0)");
      case 'stc12_read':
        return this.cPinRead(f('PIN'));
      case 'stc12_readport':
        {
          const portCfg = this.project && this.project.stc && (this.project.stc.ports || []).find(p => p.name.toLowerCase() === f('PORT').toLowerCase());
          return portCfg ? "P".concat(portCfg.port) : "0 /* read ".concat(this.cComment(f('PORT')), " */");
        }
      case 'argument_reporter_boolean':
        return this.cName(f('VALUE'));
      default:
        return "(".concat(this.cRep(b, blocks), ")");
    }
  }

  // A `wait` duration (seconds, as Scratch spells it) in milliseconds, folded to a
  // constant where it can be — everything downstream counts whole milliseconds.
  cMs(input, blocks) {
    const inner = Array.isArray(input) ? input[1] : null;
    if (Array.isArray(inner)) {
      const n = Number(inner[1]);
      if (inner[0] !== 12 && inner[0] !== 13 && Number.isFinite(n)) return String(Math.round(n * 1000));
    }
    return "(unsigned int)((".concat(this.cVal(input, blocks), ") * 1000)");
  }

  // Block comments as real C comments (the Python/JS emitters use `#` / `//`).
  cCommentLines(blockId, pad) {
    if (this._emitComments === false) return [];
    const text = this._codeComments && this._codeComments[blockId];
    if (!text) return [];
    return String(text).split('\n').map(l => "".concat(pad, "/* ").concat(this.cComment(l), " */"));
  }
  cProcCall(b, blocks) {
    const m = b.mutation;
    const argIds = JSON.parse(m.argumentids || '[]');
    let ai = 0;
    const args = [];
    m.proccode.replace(/%[sb]/g, tok => {
      const input = b.inputs[argIds[ai++]];
      args.push(tok === '%b' ? this.cCond(input ? input[1] : null, blocks) : this.cVal(input, blocks));
      return '';
    });
    return "".concat(this.cName(this._curPrefix + this.pyProcRaw(m.proccode)), "(").concat(args.join(', '), ");");
  }
  cStackFrom(firstId, blocks, level) {
    const lines = [];
    let id = firstId;
    const pad = '    '.repeat(level);
    while (id && blocks[id]) {
      lines.push(...this.cCommentLines(id, pad));
      lines.push(...this.cStackBlock(blocks[id], blocks, level));
      id = blocks[id].next;
    }
    return lines;
  }

  // Straight-line statements — the single-script case, and every custom block's body.
  // (Custom blocks run to completion, so a `wait` inside one really does block.)
  cStackBlock(b, blocks, level) {
    var _this4 = this;
    const pad = '    '.repeat(level);
    const v = k => this.cVal(b.inputs[k], blocks);
    const f = k => b.fields[k] ? b.fields[k][0] : '';
    const sub = function sub(k) {
      let lvl = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : level + 1;
      return b.inputs[k] ? _this4.cStackFrom(b.inputs[k][1], blocks, lvl) : [];
    };
    const cond = () => this.cCond(b.inputs.CONDITION ? b.inputs.CONDITION[1] : null, blocks);
    const line = t => [pad + t];
    switch (b.opcode) {
      case 'control_forever':
        return [pad + 'for (;;) {', ...sub('SUBSTACK'), pad + '}'];
      case 'control_repeat':
        {
          // The counter is scoped to its own block so nested REPEATs never collide,
          // and declared up front because C89 wants declarations before statements.
          const i = "_i".concat(++this._cCounter);
          return [pad + "{ unsigned int ".concat(i, ";"), pad + "    for (".concat(i, " = 0; ").concat(i, " < (").concat(v('TIMES'), "); ").concat(i, "++) {"), ...sub('SUBSTACK', level + 2), pad + '    }', pad + '}'];
        }
      case 'control_repeat_until':
        return [pad + "while (!(".concat(cond(), ")) {"), ...sub('SUBSTACK'), pad + '}'];
      case 'control_if':
        return [pad + "if (".concat(cond(), ") {"), ...sub('SUBSTACK'), pad + '}'];
      case 'control_if_else':
        return [pad + "if (".concat(cond(), ") {"), ...sub('SUBSTACK'), pad + '} else {', ...sub('SUBSTACK2'), pad + '}'];
      case 'control_wait':
        {
          if (this._cTasks) {
            this._cUses.blockDelay = true;
            return line("bw_block_ms(".concat(this.cMs(b.inputs.DURATION, blocks), ");"));
          }
          this._cUses.delay = true;
          return line("delay_ms(".concat(this.cMs(b.inputs.DURATION, blocks), ");"));
        }
      case 'control_wait_until':
        return line("while (!(".concat(cond(), ")) ;"));
      case 'control_stop':
        {
          const option = f('STOP_OPTION');
          if (option === 'this script') return line('return;');
          // Straight-line emission means there is exactly one script, so "stop other
          // scripts" has nothing to stop; only "stop all" halts the chip.
          if (option === 'other scripts in sprite') return line('/* stop other scripts in sprite — there are none */');
          return line('for (;;) ;   /* stop all */');
        }
      case 'data_setvariableto':
        return line("".concat(this.cRef(f('VARIABLE')), " = ").concat(v('VALUE'), ";"));
      case 'data_changevariableby':
        return line("".concat(this.cRef(f('VARIABLE')), " += ").concat(v('VALUE'), ";"));
      case 'stc12_setpin':
        return line(this.cSetPin(f('PIN'), f('STATE')));
      case 'stc12_writepin':
        {
          const sfr = this.cSfr(f('PIN'));
          // A computed value is a LEVEL, so ACTIVE LOW does not invert it — the same
          // rule `set high` / `set low` already follow.
          return line(sfr ? "".concat(sfr, " = (").concat(v('VALUE'), ") ? 1 : 0;") : "/* set ".concat(this.cComment(f('PIN')), " */"));
        }
      case 'stc12_toggle':
        {
          const sfr = this.cSfr(f('PIN'));
          return line(sfr ? "".concat(sfr, " = !").concat(sfr, ";") : "/* toggle ".concat(this.cComment(f('PIN')), " */"));
        }
      case 'stc12_setpwm':
        {
          this._cUses.pwm = true;
          const pin = this._cPins && this._cPins.get(f('PIN').toLowerCase());
          const module = pin ? "".concat(pin.port * 8 + pin.bit) : '0';
          return line("pwm_set(".concat(module, ", ").concat(v('VALUE'), ");"));
        }
      case 'stc12_settone':
        {
          this._cUses.tone = true;
          return line("tone_set(".concat(v('VALUE'), ");"));
        }
      case 'stc12_setport':
        {
          const port = f('PORT');
          const portCfg = this.project && this.project.stc && (this.project.stc.ports || []).find(p => p.name.toLowerCase() === port.toLowerCase());
          const sfr = portCfg ? "P".concat(portCfg.port) : "/* ".concat(this.cComment(port), " */");
          return line("".concat(sfr, " = (unsigned char)(").concat(v('VALUE'), ");"));
        }
      case 'stc12_setpart':
        {
          this._cUses.shiftOut = true;
          const part = f('PART');
          const partCfg = this.project && this.project.stc && (this.project.stc.parts || []).find(p => p.name.toLowerCase() === part.toLowerCase());
          if (!partCfg) return line("/* set ".concat(this.cComment(part), " \u2014 undeclared PART */"));
          const data = partCfg.data,
            clock = partCfg.clock,
            latch = partCfg.latch;
          return line("shift_out(P".concat(data.port, "_").concat(data.bit, ", P").concat(clock.port, "_").concat(clock.bit, ", P").concat(latch.port, "_").concat(latch.bit, ", ").concat(partCfg.activeLow ? '1' : '0', ", (unsigned char)(").concat(v('VALUE'), "));"));
        }
      case 'stc12_print':
        {
          this._cUses.print = true;
          const mode = f('MODE');
          if (mode === 'text') {
            const text = this.dval(b.inputs.VALUE, blocks).replace(/^"|"$/g, '');
            return line("bw_print(\"".concat(this.cComment(text), "\");"));
          }
          return line("bw_print_num(".concat(v('VALUE'), ");"));
        }
      case 'procedures_call':
        return line(this.cProcCall(b, blocks));
      default:
        {
          const text = (this.decompileStackBlock(b, blocks, 0)[0] || b.opcode).trim();
          this.cWarn("no C equivalent for \"".concat(text, "\" \u2014 emitted as a comment"));
          return line("/* ".concat(this.cComment(text), " */"));
        }
    }
  }

  // Does this stack contain a `wait`? Only then does its task need a deadline slot.
  cHasWait(firstId, blocks) {
    let id = firstId;
    while (id && blocks[id]) {
      const b = blocks[id];
      if (b.opcode === 'control_wait') return true;
      for (const k of ['SUBSTACK', 'SUBSTACK2']) {
        if (b.inputs[k] && this.cHasWait(b.inputs[k][1], blocks)) return true;
      }
      id = b.next;
    }
    return false;
  }
  cTaskFrom(firstId, blocks, level, ctx) {
    const lines = [];
    let id = firstId;
    const pad = '    '.repeat(level);
    while (id && blocks[id]) {
      lines.push(...this.cCommentLines(id, pad));
      lines.push(...this.cTaskBlock(blocks[id], blocks, level, ctx, id));
      id = blocks[id].next;
    }
    return lines;
  }

  // Record a yield point: `<task>_state == state` means "about to run this block".
  // The state number is minted here so the map can never disagree with the `case`
  // labels — they come from the same counter, in the same order.
  cYield(ctx, blockId, kind) {
    const state = ++ctx.state;
    ctx.yields.push({
      task: ctx.task,
      state,
      block: blockId,
      kind
    });
    return state;
  }

  // One task's statements as the interior of a Duff's-device state machine. The switch
  // sits in the caller; case labels land inside whatever nesting the statements build,
  // which C allows as long as no inner switch appears (we emit none). Every wait AND
  // every loop back-edge is a numbered yield — the latter is Scratch's own scheduling
  // contract, and it is what makes a busy FOREVER unable to starve the other tasks.
  cTaskBlock(b, blocks, level, ctx, blockId) {
    const pad = '    '.repeat(level);
    const v = k => this.cVal(b.inputs[k], blocks);
    const f = k => b.fields[k] ? b.fields[k][0] : '';
    const sub = (k, lvl) => b.inputs[k] ? this.cTaskFrom(b.inputs[k][1], blocks, lvl, ctx) : [];
    const cond = () => this.cCond(b.inputs.CONDITION ? b.inputs.CONDITION[1] : null, blocks);
    const task = ctx.task;
    switch (b.opcode) {
      case 'control_wait':
        {
          this._cUses.now = true;
          const s = this.cYield(ctx, blockId, 'wait');
          return ["".concat(pad).concat(task, "_until = bw_now() + (").concat(this.cMs(b.inputs.DURATION, blocks), ");"), "".concat(pad).concat(task, "_state = ").concat(s, ";"), "".concat(pad, "case ").concat(s, ":"), "".concat(pad, "if ((int)(bw_now() - ").concat(task, "_until) < 0) return;")];
        }
      case 'control_wait_until':
        {
          const s = this.cYield(ctx, blockId, 'wait-until');
          return ["".concat(pad).concat(task, "_state = ").concat(s, ";"), "".concat(pad, "case ").concat(s, ":"), "".concat(pad, "if (!(").concat(cond(), ")) return;")];
        }
      case 'control_forever':
        {
          const s = this.cYield(ctx, blockId, 'forever');
          return ["".concat(pad).concat(task, "_state = ").concat(s, ";"), "".concat(pad, "case ").concat(s, ":"), ...sub('SUBSTACK', level), "".concat(pad).concat(task, "_state = ").concat(s, ";"), "".concat(pad, "return;")];
        }
      case 'control_repeat':
        {
          // The counter has to survive the yield, so it is a static, not a local.
          const name = "bw_i".concat(++this._cCounter);
          ctx.statics.push(name);
          const s = this.cYield(ctx, blockId, 'repeat');
          return ["".concat(pad).concat(name, " = (").concat(v('TIMES'), ");"), "".concat(pad).concat(task, "_state = ").concat(s, ";"), "".concat(pad, "case ").concat(s, ":"), "".concat(pad, "if (").concat(name, ") {"), ...sub('SUBSTACK', level + 1), "".concat(pad, "    ").concat(name, "--;"), "".concat(pad, "    ").concat(task, "_state = ").concat(s, ";"), "".concat(pad, "    return;"), "".concat(pad, "}")];
        }
      case 'control_repeat_until':
        {
          const s = this.cYield(ctx, blockId, 'repeat-until');
          return ["".concat(pad).concat(task, "_state = ").concat(s, ";"), "".concat(pad, "case ").concat(s, ":"), "".concat(pad, "if (!(").concat(cond(), ")) {"), ...sub('SUBSTACK', level + 1), "".concat(pad, "    ").concat(task, "_state = ").concat(s, ";"), "".concat(pad, "    return;"), "".concat(pad, "}")];
        }
      case 'control_if':
        return ["".concat(pad, "if (").concat(cond(), ") {"), ...sub('SUBSTACK', level + 1), "".concat(pad, "}")];
      case 'control_if_else':
        return ["".concat(pad, "if (").concat(cond(), ") {"), ...sub('SUBSTACK', level + 1), "".concat(pad, "} else {"), ...sub('SUBSTACK2', level + 1), "".concat(pad, "}")];
      case 'control_stop':
        {
          const option = f('STOP_OPTION');
          const others = option === 'this script' ? [task] : option === 'other scripts in sprite' ? ctx.tasks.filter(t => t !== task) : ctx.tasks;
          const out = others.map(t => "".concat(pad).concat(t, "_state = 0xFFFF;"));
          if (option !== 'other scripts in sprite') out.push("".concat(pad, "return;"));
          return out;
        }
      // Everything else is the same statement in either mode (it cannot yield).
      default:
        return this.cStackBlock(b, blocks, level);
    }
  }

  // ================== host C target =========================================
  // The second C target. `generateC` emits bare metal for the 8051, where a
  // `move 10 steps` block has no meaning and saying so is correct. A project
  // that moves a sprite needs the other one: a portable C99 program that runs
  // the project the way `generatePython` does, against the shim in
  // cHostRuntime.js. Which target a project gets is decided by the project —
  // declared pins mean the chip, everything else means the host.
  //
  // These walkers mirror the PYTHON ones, not the device ones, because
  // Python's are already total: every block either has a case here or falls
  // through to the same OP_TO_SCRATCH lookup that gives Python its coverage.

  hcStr(s) {
    return "bw_str(".concat(JSON.stringify(String(s)), ")");
  }

  // A variable or list reference: sprite locals carry their sprite prefix, so
  // two sprites with a `count` each stay distinct in one flat C file.
  hcVar(name) {
    const base = this._curLocals && this._curLocals.has(name) ? this._curPrefix + name : name;
    return this.cName(base);
  }

  // Unique C identifier for a function (two `when flag clicked` hats in one
  // sprite would otherwise collide, exactly as pyFreshName guards against).
  hcFresh(base) {
    let id = Object(_sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_2__["sanitizeIdent"])(base) || 'f';
    if (SB3Creator.C_RESERVED.has(id)) id += '_';
    const used = new Set(this._cNames ? this._cNames.values() : []);
    let final = id,
      n = 2;
    while (used.has(final)) final = id + '_' + n++;
    if (!this._cNames) this._cNames = new Map();
    this._cNames.set(Symbol(base), final);
    return final;
  }
  hcVal(input, blocks) {
    if (!Array.isArray(input)) return 'bw_num(0)';
    const inner = input[1];
    if (Array.isArray(inner)) {
      const _inner5 = _slicedToArray(inner, 2),
        type = _inner5[0],
        a = _inner5[1];
      if (type === 12 || type === 13) return this.hcVar(a);
      return /^-?\d+(\.\d+)?$/.test(String(a)) ? "bw_num(".concat(Number(a), ")") : this.hcStr(a);
    }
    return this.hcRep(blocks[inner], blocks);
  }

  // `scratch.<method>(...)` from the shared table, spelled for C. Mirrors
  // runtimeObjCall rather than calling it, because the separator and the
  // arity-disambiguated names (say / say_for) are C's problem alone.
  hcScratchCall(b, blocks) {
    const e = _sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_2__["OP_TO_SCRATCH"][b.opcode];
    if (!e) return null;
    const args = e.gen.map(g => {
      if (g.v) return this.hcVal(b.inputs[g.v], blocks);
      if (g.m) {
        const inp = b.inputs[g.m];
        if (Array.isArray(inp) && inp[0] === 3) return this.hcVal(inp, blocks);
        return this.hcStr(this.dmenu(inp, blocks, g.field || g.m));
      }
      if (g.f) return this.hcStr(b.fields[g.f] ? b.fields[g.f][0] : '');
      if (g.bc) return this.hcStr(this.dbroadcast(b.inputs[g.bc]).replace(/^"|"$/g, ''));
      return 'bw_num(0)';
    });
    return "".concat(Object(_sb3_creator_chostruntime_js__WEBPACK_IMPORTED_MODULE_3__["cShimName"])(e.m, args.length), "(").concat(args.join(', '), ")");
  }

  // The Arrays & Vectors registry, the same shape as hcScratchCall. The 2-D and
  // functional blocks have no C implementation, so using one warns rather than
  // quietly returning 0 — the C would otherwise disagree with Python in silence.
  hcArraysCall(b, blocks) {
    const e = _sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_2__["OP_TO_ARRAYS"][b.opcode];
    if (!e) return null;
    if (SB3Creator.C_ARRAYS_UNIMPLEMENTED.has(e.m)) {
      this.hcWarn(b, blocks);
      return null;
    }
    const args = e.gen.map(g => {
      if (g.v) return this.hcVal(b.inputs[g.v], blocks);
      if (g.m) {
        const inp = b.inputs[g.m];
        if (Array.isArray(inp) && inp[0] === 3) return this.hcVal(inp, blocks);
        return this.hcStr(this.dmenu(inp, blocks, g.field || g.m));
      }
      if (g.f) return this.hcStr(b.fields[g.f] ? b.fields[g.f][0] : '');
      return 'bw_num(0)';
    });
    return "arrays_".concat(e.m, "(").concat(args.join(', '), ")");
  }
  hcRep(b, blocks) {
    if (!b) return 'bw_num(0)';
    const v = k => this.hcVal(b.inputs[k], blocks);
    const n = k => "bw_n(".concat(this.hcVal(b.inputs[k], blocks), ")");
    const f = k => b.fields[k] ? b.fields[k][0] : '';
    const list = k => "&".concat(this.hcVar(f(k)));
    switch (b.opcode) {
      case 'operator_add':
        return "bw_num(".concat(n('NUM1'), " + ").concat(n('NUM2'), ")");
      case 'operator_subtract':
        return "bw_num(".concat(n('NUM1'), " - ").concat(n('NUM2'), ")");
      case 'operator_multiply':
        return "bw_num(".concat(n('NUM1'), " * ").concat(n('NUM2'), ")");
      case 'operator_divide':
        return "bw_num(".concat(n('NUM1'), " / ").concat(n('NUM2'), ")");
      case 'operator_mod':
        return "bw_mod(".concat(v('NUM1'), ", ").concat(v('NUM2'), ")");
      case 'bitops_and':
        return "bw_num((double)((long)".concat(n('NUM1'), " & (long)").concat(n('NUM2'), "))");
      case 'bitops_or':
        return "bw_num((double)((long)".concat(n('NUM1'), " | (long)").concat(n('NUM2'), "))");
      case 'bitops_xor':
        return "bw_num((double)((long)".concat(n('NUM1'), " ^ (long)").concat(n('NUM2'), "))");
      case 'bitops_shl':
        return "bw_num((double)((long)".concat(n('NUM1'), " << (long)").concat(n('NUM2'), "))");
      case 'bitops_shr':
        return "bw_num((double)((long)".concat(n('NUM1'), " >> (long)").concat(n('NUM2'), "))");
      case 'bitops_not':
        return "bw_num((double)(~(long)".concat(n('NUM'), "))");
      case 'operator_random':
        return "bw_random(".concat(v('FROM'), ", ").concat(v('TO'), ")");
      case 'operator_round':
        return "bw_num(round(".concat(n('NUM'), "))");
      case 'operator_mathop':
        return "bw_mathop(".concat(JSON.stringify(f('OPERATOR')), ", ").concat(v('NUM'), ")");
      case 'operator_join':
        return "bw_join(".concat(v('STRING1'), ", ").concat(v('STRING2'), ")");
      case 'operator_letter_of':
        return "bw_letter(".concat(v('STRING'), ", ").concat(v('LETTER'), ")");
      case 'operator_length':
        return "bw_length(".concat(v('STRING'), ")");
      case 'operator_contains':
        return "bw_contains(".concat(v('STRING1'), ", ").concat(v('STRING2'), ")");
      case 'data_itemoflist':
        return "bw_list_item(".concat(list('LIST'), ", (int)").concat(n('INDEX'), ")");
      case 'data_itemnumoflist':
        return "bw_list_index(".concat(list('LIST'), ", ").concat(v('ITEM'), ")");
      case 'data_lengthoflist':
        return "bw_list_length(".concat(list('LIST'), ")");
      case 'data_listcontainsitem':
        return "bw_list_contains(".concat(list('LIST'), ", ").concat(v('ITEM'), ")");
      case 'sensing_answer':
        this._hcUses.answer = true;
        return 'bw_answer';
      case 'argument_reporter_string_number':
      case 'argument_reporter_boolean':
        return this.cName(f('VALUE'));
      case 'planetemaths_add':
        return "bw_num(".concat(n('NUM1'), " + ").concat(n('NUM2'), ")");
      case 'planetemaths_substract':
        return "bw_num(".concat(n('NUM1'), " - ").concat(n('NUM2'), ")");
      case 'planetemaths_multiply':
        return "bw_num(".concat(n('NUM1'), " * ").concat(n('NUM2'), ")");
      case 'planetemaths_divide':
        return "bw_num(".concat(n('NUM1'), " / ").concat(n('NUM2'), ")");
      case 'planetemaths_pow':
        return "bw_num(pow(".concat(n('NUM1'), ", ").concat(n('NUM2'), "))");
      case 'planetemaths_oppose':
        return "bw_num(0 - ".concat(n('NUM1'), ")");
      case 'planetemaths_inverse':
        return "bw_num(1 / ".concat(n('NUM1'), ")");
      case 'planetemaths_pourcent':
        return "bw_num(".concat(n('NUM1'), " / 100)");
      case 'planetemaths_nombre_pi':
        return 'bw_pi()';
      case 'planetemaths_nombre_e':
        return 'bw_e()';
      case 'planetemaths_factorial':
        return "bw_num(tgamma(".concat(n('NUM1'), " + 1))");
      case 'planetemaths_min':
        return "bw_num(fmin(".concat(n('NUM1'), ", ").concat(n('NUM2'), "))");
      case 'planetemaths_max':
        return "bw_num(fmax(".concat(n('NUM1'), ", ").concat(n('NUM2'), "))");
      case 'planetemaths_random':
        return "bw_random(".concat(v('NUM1'), ", ").concat(v('NUM2'), ")");
      case 'planetemaths_join':
        return "bw_join(".concat(v('STRING1'), ", ").concat(v('STRING2'), ")");
      case 'planetemaths_letterOf':
        return "bw_letter(".concat(v('STRING'), ", ").concat(v('LETTER'), ")");
      case 'planetemaths_length':
        return "bw_length(".concat(v('STRING'), ")");
      case 'planetemaths_sommechiffres':
        return "bw_sumdigits(".concat(v('NUM1'), ")");
      default:
        {
          const ac = this.hcArraysCall(b, blocks);
          if (ac) return ac;
          const sc = this.hcScratchCall(b, blocks);
          if (sc) return sc;
          this.hcWarn(b, blocks);
          return 'bw_num(0)';
        }
    }
  }
  hcCond(ref, blocks) {
    const b = blocks[ref];
    if (!b) return '0';
    const v = k => this.hcVal(b.inputs[k], blocks);
    const c = k => b.inputs[k] ? this.hcCond(b.inputs[k][1], blocks) : '0';
    const truthy = e => "(bw_n(".concat(e, ") != 0)");
    switch (b.opcode) {
      case 'operator_gt':
        return "(bw_cmp(".concat(v('OPERAND1'), ", ").concat(v('OPERAND2'), ") > 0)");
      case 'operator_lt':
        return "(bw_cmp(".concat(v('OPERAND1'), ", ").concat(v('OPERAND2'), ") < 0)");
      case 'operator_equals':
        return "(bw_cmp(".concat(v('OPERAND1'), ", ").concat(v('OPERAND2'), ") == 0)");
      case 'operator_and':
        return "(".concat(c('OPERAND1'), " && ").concat(c('OPERAND2'), ")");
      case 'operator_or':
        return "(".concat(c('OPERAND1'), " || ").concat(c('OPERAND2'), ")");
      case 'operator_not':
        return "(!".concat(c('OPERAND'), ")");
      case 'operator_contains':
        return truthy("bw_contains(".concat(v('STRING1'), ", ").concat(v('STRING2'), ")"));
      case 'data_listcontainsitem':
        return truthy("bw_list_contains(&".concat(this.hcVar(b.fields.LIST[0]), ", ").concat(v('ITEM'), ")"));
      case 'argument_reporter_boolean':
        return truthy(this.cName(b.fields.VALUE[0]));
      case 'planetemaths_gt':
        return "(bw_cmp(".concat(v('NUM1'), ", ").concat(v('NUM2'), ") < 0)");
      case 'planetemaths_gte':
        return "(bw_cmp(".concat(v('NUM1'), ", ").concat(v('NUM2'), ") <= 0)");
      case 'planetemaths_lt':
        return "(bw_cmp(".concat(v('NUM1'), ", ").concat(v('NUM2'), ") > 0)");
      case 'planetemaths_lte':
        return "(bw_cmp(".concat(v('NUM1'), ", ").concat(v('NUM2'), ") >= 0)");
      case 'planetemaths_equals':
        return "(bw_cmp(".concat(v('NUM1'), ", ").concat(v('NUM2'), ") == 0)");
      case 'planetemaths_and':
        return "(".concat(c('OPERAND1'), " && ").concat(c('OPERAND2'), ")");
      case 'planetemaths_or':
        return "(".concat(c('OPERAND1'), " || ").concat(c('OPERAND2'), ")");
      case 'planetemaths_not':
        return "(!".concat(c('OPERAND1'), ")");
      case 'planetemaths_contains':
        return truthy("bw_contains(".concat(v('STRING1'), ", ").concat(v('STRING2'), ")"));
      case 'planetemaths_multiple':
        // Its own helper: `x mod y = 0` is a different block that happens
        // to mean the same thing, and the way back cannot guess which.
        return "bw_multiple(".concat(v('NUM1'), ", ").concat(v('NUM2'), ")");
      default:
        {
          const ac = this.hcArraysCall(b, blocks);
          if (ac) return truthy(ac);
          const sc = this.hcScratchCall(b, blocks);
          if (sc) return truthy(sc);
          this.hcWarn(b, blocks);
          return '0';
        }
    }
  }

  // A block with no host-C form. Unlike the device target this should stay
  // empty for ordinary projects — if it fills up, the table and the walkers
  // have drifted apart and that is worth knowing.
  hcWarn(b, blocks) {
    const text = (this.decompileStackBlock(b, blocks, 0)[0] || b.opcode).trim();
    const msg = "no host-C form for \"".concat(text, "\"");
    if (!this._hcWarnings.includes(msg)) this._hcWarnings.push(msg);
  }
  hcStackFrom(firstId, blocks, level) {
    const out = [];
    let id = firstId;
    while (id && blocks[id]) {
      out.push(...this.codeCommentLines(id, '    '.repeat(level), '//'));
      out.push(...this.hcStackBlock(blocks[id], blocks, level));
      id = blocks[id].next;
    }
    return out;
  }
  hcStackBlock(b, blocks, level) {
    const pad = '    '.repeat(level);
    const v = k => this.hcVal(b.inputs[k], blocks);
    const n = k => "bw_n(".concat(this.hcVal(b.inputs[k], blocks), ")");
    const f = k => b.fields[k] ? b.fields[k][0] : '';
    const list = k => "&".concat(this.hcVar(f(k)));
    const cond = k => b.inputs[k] ? this.hcCond(b.inputs[k][1], blocks) : '0';
    const body = k => b.inputs[k] ? this.hcStackFrom(b.inputs[k][1], blocks, level + 1) : [];
    const line = t => [pad + t];
    switch (b.opcode) {
      case 'control_forever':
        return ["".concat(pad, "for (;;) {"), ...body('SUBSTACK'), "".concat(pad, "}")];
      case 'control_repeat':
        {
          const i = "bw_i".concat(++this._hcCounter);
          // A C99 for-init declaration, so the whole construct is one line
          // going out and one line coming back.
          return ["".concat(pad, "for (long ").concat(i, " = (long)").concat(n('TIMES'), "; ").concat(i, "-- > 0; ) {"), ...body('SUBSTACK'), "".concat(pad, "}")];
        }
      case 'control_repeat_until':
        return ["".concat(pad, "while (!").concat(cond('CONDITION'), ") {"), ...body('SUBSTACK'), "".concat(pad, "}")];
      case 'control_while':
        return ["".concat(pad, "while (").concat(cond('CONDITION'), ") {"), ...body('SUBSTACK'), "".concat(pad, "}")];
      case 'control_if':
        return ["".concat(pad, "if (").concat(cond('CONDITION'), ") {"), ...body('SUBSTACK'), "".concat(pad, "}")];
      case 'control_if_else':
        return ["".concat(pad, "if (").concat(cond('CONDITION'), ") {"), ...body('SUBSTACK'), "".concat(pad, "} else {"), ...body('SUBSTACK2'), "".concat(pad, "}")];
      case 'control_wait':
        return line("bw_wait(".concat(v('DURATION'), ");"));
      case 'control_wait_until':
        return line("while (!".concat(cond('CONDITION'), ") ;"));
      case 'control_stop':
        return f('STOP_OPTION') === 'this script' ? line('return;') : line("".concat(this.hcScratchCall(b, blocks), ";"));
      case 'sensing_askandwait':
        this._hcUses.answer = true;
        return line("bw_answer = bw_ask(".concat(v('QUESTION'), ");"));
      case 'data_setvariableto':
        return line("".concat(this.hcVar(f('VARIABLE')), " = ").concat(v('VALUE'), ";"));
      case 'data_changevariableby':
        // Not `x = bw_num(bw_n(x) + …)`: that is byte-identical to what
        // `set x to x + 1` emits, and the way back could not tell the two
        // blocks apart. A named helper keeps the distinction.
        return line("bw_change(&".concat(this.hcVar(f('VARIABLE')), ", ").concat(v('VALUE'), ");"));
      case 'data_addtolist':
        return line("bw_list_add(".concat(list('LIST'), ", ").concat(v('ITEM'), ");"));
      case 'data_deleteoflist':
        return line("bw_list_delete(".concat(list('LIST'), ", (int)").concat(n('INDEX'), ");"));
      case 'data_deletealloflist':
        return line("bw_list_delete_all(".concat(list('LIST'), ");"));
      case 'data_insertatlist':
        return line("bw_list_insert(".concat(list('LIST'), ", (int)").concat(n('INDEX'), ", ").concat(v('ITEM'), ");"));
      case 'data_replaceitemoflist':
        return line("bw_list_replace(".concat(list('LIST'), ", (int)").concat(n('INDEX'), ", ").concat(v('ITEM'), ");"));
      case 'procedures_call':
        {
          const m = b.mutation;
          const argIds = JSON.parse(m.argumentids || '[]');
          let ai = 0;
          const args = [];
          m.proccode.replace(/%[sb]/g, tok => {
            const input = b.inputs[argIds[ai++]];
            args.push(tok === '%b' ? "bw_bool(".concat(this.hcCond(input[1], blocks), ")") : this.hcVal(input, blocks));
            return '';
          });
          return line("".concat(this.cName(this._curPrefix + this.pyProcRaw(m.proccode)), "(").concat(args.join(', '), ");"));
        }
      default:
        {
          const ac = this.hcArraysCall(b, blocks);
          if (ac) return line(ac + ';');
          const sc = this.hcScratchCall(b, blocks);
          if (sc) return line(sc + ';');
          this.hcWarn(b, blocks);
          const ps = (this.decompileStackBlock(b, blocks, 0)[0] || b.opcode).trim();
          return line("/* ".concat(ps, " */"));
        }
    }
  }

  // The whole program. Mirrors generatePython's shape — global state, one
  // function per script, structural markers so the project round-trips —
  // with C's constraints: markers must live inside a function, and every
  // function needs a prototype before it is called.
  // Everything the extension offers has a C form now: the value model grew a
  // list kind for reverse/sort/slice/transpose/reshape, and map/filter/reduce
  // evaluate their lambda text with a small parser over the subset those
  // blocks contain. The set stays as the place to name a block that has no C
  // form, so one reappearing is a warning rather than a silent zero.

  generateHostC() {
    let project = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : this.project;
    let opts = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    this._cNames = new Map();
    this._hcWarnings = [];
    this._hcUses = {
      answer: false
    };
    this._hcCounter = 0;
    this._emitComments = opts.comments !== false;
    const targets = project.targets || [];
    this._buildCodeComments(targets);
    const stage = targets.find(t => t.isStage);
    const gScalars = stage ? Object.values(stage.variables || {}).map(v => v[0]) : [];
    const gLists = stage ? Object.values(stage.lists || {}).map(l => l[0]) : [];
    const sections = targets.filter(t => !t.isStage || Object.values(t.blocks || {}).some(b => b.topLevel));
    const decls = []; // file-scope state
    const protos = []; // every function, declared before use
    const defs = []; // the functions themselves
    const structure = []; // marker calls, for the round trip
    const flagCalls = [];
    for (const name of gScalars) decls.push("static bw_val ".concat(this.cName(name), ";"));
    for (const name of gLists) decls.push("static bw_list ".concat(this.cName(name), ";"));
    for (const name of gScalars) structure.push("    scratch_global_var(".concat(this.hcStr(name), ");"));
    for (const name of gLists) structure.push("    scratch_global_list(".concat(this.hcStr(name), ");"));
    sections.forEach((t, idx) => {
      const pfx = Object(_sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_2__["spritePrefix"])(idx);
      const localScalars = t.isStage ? [] : Object.values(t.variables || {}).map(v => v[0]);
      const localLists = t.isStage ? [] : Object.values(t.lists || {}).map(l => l[0]);
      this._curPrefix = pfx;
      this._curLocals = new Set([...localScalars, ...localLists]);
      for (const name of localScalars) decls.push("static bw_val ".concat(this.hcVar(name), ";"));
      for (const name of localLists) decls.push("static bw_list ".concat(this.hcVar(name), ";"));
      if (t.isStage) structure.push('    scratch_stage();');else {
        const shape = t.costumes && t.costumes[0] && t.costumes[0]._shapeSpec;
        structure.push(shape ? "    scratch_sprite_shape(".concat(this.hcStr(t.name), ", ").concat(this.hcStr(shape), ");") : "    scratch_sprite(".concat(this.hcStr(t.name), ");"));
      }
      for (const name of localScalars) structure.push("    scratch_local(".concat(this.hcStr(name), ");"));
      for (const name of localLists) structure.push("    scratch_local_list(".concat(this.hcStr(name), ");"));
      for (const cos of (t.costumes || []).slice(1)) {
        structure.push("    scratch_costume(".concat(this.hcStr(cos._spec || cos.name), ");"));
      }
      for (const snd of (t.sounds || []).slice(1)) {
        structure.push("    scratch_sound(".concat(this.hcStr(snd.name), ");"));
      }
      const blocks = t.blocks || {};
      for (const b of Object.values(blocks)) {
        if (!b.topLevel || !this.isHat(b.opcode)) continue;
        if (b.opcode === 'procedures_definition') {
          const proto = blocks[b.inputs.custom_block[1]];
          const m = proto.mutation;
          const argNames = JSON.parse(m.argumentnames || '[]').map(a => this.cName(a));
          const fn = this.cName(pfx + this.pyProcRaw(m.proccode));
          const params = argNames.length ? argNames.map(a => "bw_val ".concat(a)).join(', ') : 'void';
          // External linkage on purpose: a custom block or an event handler
          // that nothing calls is still meaningful -- it is an entry point for
          // whatever drives the shim -- and `static` would make an uncalled one
          // a warning under -Werror.
          protos.push("void ".concat(fn, "(").concat(params, ");"));
          // The marker keeps the exact proccode and warp flag, which a flat
          // C name cannot encode — the same reason Python emits defblock().
          defs.push(["/* DEFINE ".concat(m.proccode, " */"), "void ".concat(fn, "(").concat(params, ")"), '{', "    scratch_defblock(".concat(this.hcStr(m.proccode), ", bw_num(").concat(m.warp === 'true' ? 1 : 0, "));"), ...this.hcStackFrom(b.next, blocks, 1), '}'].join('\n'));
        } else {
          const fn = this.hcFresh(pfx + this.pyHatBase(b));
          protos.push("void ".concat(fn, "(void);"));
          // A comment attached to the hat belongs to the script; `//` so
          // the way back can tell it from the emitter's own /* notes */.
          const note = this.codeCommentLines(b.id || Object.keys(blocks).find(k => blocks[k] === b), '', '//');
          const head = b.opcode === 'event_whenflagclicked' ? [] : ["/* ".concat(this.decompileHat(b, blocks), " \u2014 call when that happens */")];
          defs.push([...note, ...head, "void ".concat(fn, "(void)"), '{', ...this.hcStackFrom(b.next, blocks, 1), '}'].join('\n'));
          if (b.opcode === 'event_whenflagclicked') flagCalls.push("    ".concat(fn, "();"));
        }
      }
    });
    this._curPrefix = '';
    this._curLocals = null;
    const program = [];
    if (decls.length) program.push(...decls, '');
    if (this._hcUses.answer) program.push('static bw_val bw_answer;', '');
    if (protos.length) program.push(...protos, '');
    if (structure.length) {
      program.push('/* Project structure, so the C reads back as the same blocks. */', 'static void bw_structure(void)', '{', ...structure, '}', '');
    }
    for (const d of defs) program.push(d, '');
    program.push('int main(void)', '{');
    if (structure.length) program.push('    bw_structure();');
    program.push(...flagCalls, '    return 0;', '}');
    const body = program.join('\n');
    const out = ['/* Generated by PotentiaMod — blocks → C (host).', ' * Scratch blocks map to a `scratch_*` shim you can point at a real renderer;', ' * the structure calls in bw_structure() are what make this read back as the', ' * same project. For the STC12/8051 this is the WRONG target — declare pins', ' * and you get bare metal instead. */', '#define _POSIX_C_SOURCE 199309L   /* nanosleep, struct timespec */', ..._sb3_creator_chostruntime_js__WEBPACK_IMPORTED_MODULE_3__["C_HOST_INCLUDES"].map(h => "#include <".concat(h, ">")), '', Object(_sb3_creator_chostruntime_js__WEBPACK_IMPORTED_MODULE_3__["cHostRuntime"])(body), '/* @bw-program — everything above is runtime; the project starts here. */', body, ''];
    return out.join('\n');
  }
  generateC() {
    let project = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : this.project;
    let opts = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    // Which C? The project decides. Declared pins mean the chip and bare
    // metal; anything else is a Scratch program, and emitting 8051 register
    // writes for it produced the 390 "no C equivalent" warnings this split
    // exists to end. `opts.target` overrides for the rare case of wanting
    // the other one on purpose.
    const hasPins = !!(project && project.stc && project.stc.pins && project.stc.pins.length);
    const want = opts.target || (hasPins ? 'device' : 'host');
    if (want === 'host') return this.generateHostC(project, opts);
    this._cNames = new Map();
    this._cCounter = 0;
    this._cWarnings = [];
    this._cUses = {
      adc: false,
      delay: false,
      blockDelay: false,
      now: false
    };
    this._emitComments = !(opts && opts.comments === false);
    const targets = project.targets || [];
    this._buildCodeComments(targets);
    const stored = project.stc || {};
    const device = String(opts.device || stored.device || 'stc12c5a60s2').toLowerCase();
    const clock = Number(opts.clock || stored.clock || 11059200);
    const pins = opts.pins || stored.pins || [];
    const part = SB3Creator.STC_PARTS[device];
    if (!part) this.cWarn("unknown DEVICE \"".concat(device, "\" \u2014 emitting for stc12c5a60s2"));
    const chip = part || SB3Creator.STC_PARTS.stc12c5a60s2;
    this._cPins = new Map(pins.map(p => [String(p.name).toLowerCase(), p]));
    const stage = targets.find(t => t.isStage);
    // Same section rule as the Python/JS back ends, so sprite prefixes line up.
    const sections = targets.filter(t => !t.isStage || Object.values(t.blocks || {}).some(b => b.topLevel));

    // Pass 1 — count scripts that become tasks. Several means the cooperative
    // scheduler; exactly one `when green flag clicked` keeps straight-line code in
    // main(). A `when X pressed` hat ALWAYS forces the scheduler — there is no
    // straight-line form of something that has to be sampled.
    let scriptCount = 0;
    let hasEventHat = false;
    for (const t of sections) {
      for (const b of Object.values(t.blocks || {})) {
        if (!b.topLevel) continue;
        if (b.opcode === 'event_whenflagclicked') scriptCount++;
        if (b.opcode === 'stc12_whenpin') {
          const pn = b.fields.PIN ? b.fields.PIN[0] : '';
          const pc = this._cPins && this._cPins.get(pn.toLowerCase());
          if (pc && pc.direction === 'input') {
            scriptCount++;
            hasEventHat = true;
          }
        }
      }
    }
    // `{debug: true}` forces the scheduler even for one script. Straight-line code in
    // main() has no `<task>_state`, so it has no Level 1 position — and a debugger that
    // cannot say where it is in the commonest beginner project (a single WHEN) is not
    // worth having. The cooperative form costs the Timer-0 ISR and a dispatch loop and
    // changes nothing semantically: a lone task that yields simply re-enters at once.
    // Release builds are untouched. See reference/debugger-ui.md §7.
    // Event hats always force the scheduler — a polled task has no straight-line form.
    const debug = !!(opts && opts.debug);
    this._cTasks = scriptCount > 1 || hasEventHat || scriptCount > 0 && debug;
    const taskNames = Array.from({
      length: scriptCount
    }, (_, n) => "bw_task".concat(n));
    const yieldMap = []; // only emitted for a debug build — see the marker header below

    // Pass 2 — declare state. Names are claimed here so a custom block's parameter can
    // never quietly take a variable's identifier.
    const stateDecls = [];
    const markVars = [],
      markProcs = [],
      markScripts = [];
    for (const entry of Object.values(stage && stage.variables || {})) {
      stateDecls.push("static int ".concat(this.cName(entry[0]), " = ").concat(this.cInit(entry[1]), ";"));
      markVars.push("var ".concat(this.cName(entry[0]), " ").concat(this.pyStr(entry[0])));
    }
    sections.forEach((t, idx) => {
      if (t.isStage) return;
      const pfx = Object(_sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_2__["spritePrefix"])(idx);
      for (const entry of Object.values(t.variables || {})) {
        stateDecls.push("static int ".concat(this.cName(pfx + entry[0]), " = ").concat(this.cInit(entry[1]), ";   /* ").concat(this.cComment(t.name), ": ").concat(this.cComment(entry[0]), " */"));
        markVars.push("var ".concat(this.cName(pfx + entry[0]), " ").concat(this.pyStr(entry[0]), " sprite ").concat(this.pyStr(t.name)));
      }
    });

    // Pass 3 — walk the scripts.
    const procProtos = [],
      procDefs = [],
      taskDefs = [];
    const statics = [];
    let mainBody = [];
    let mainNote = []; // a comment on the single script's hat
    let taskIndex = 0;
    sections.forEach((t, idx) => {
      const pfx = Object(_sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_2__["spritePrefix"])(idx);
      this._curPrefix = pfx;
      this._curLocals = t.isStage ? new Set() : new Set([...Object.values(t.variables || {}).map(v => v[0]), ...Object.values(t.lists || {}).map(l => l[0])]);
      const blocks = t.blocks || {};
      for (const _ref29 of Object.entries(blocks)) {
        var _ref30 = _slicedToArray(_ref29, 2);
        const topId = _ref30[0];
        const b = _ref30[1];
        if (!b || !b.topLevel) continue;
        if (b.opcode === 'procedures_definition') {
          const proto = blocks[b.inputs.custom_block[1]];
          const m = proto.mutation;
          const argNames = JSON.parse(m.argumentnames || '[]').map(a => this.cName(a));
          const fn = this.cName(pfx + this.pyProcRaw(m.proccode));
          const params = argNames.length ? argNames.map(a => "int ".concat(a)).join(', ') : 'void';
          procProtos.push("static void ".concat(fn, "(").concat(params, ");"));
          markProcs.push("proc ".concat(fn, " ").concat(this.pyStr(m.proccode), " warp=").concat(m.warp === 'true' ? 1 : 0));
          procDefs.push("/* ".concat(this.cComment(m.proccode.replace(/%[sb]/g, '').trim()), " */"), "static void ".concat(fn, "(").concat(params, ")"), '{', ...this.cStackFrom(b.next, blocks, 1), '}', '');
        } else if (b.opcode === 'event_whenflagclicked') {
          const n = taskIndex++;
          const task = taskNames[n];
          const where = t.isStage ? '' : ", ".concat(this.cComment(t.name));
          // A comment on the hat belongs to the script. The host target
          // carries it; this one was dropping it, which is the only thing
          // that stopped a device round trip from being a fixed point.
          const hatNote = this.codeCommentLines(topId, '', '//');
          markScripts.push("script ".concat(this._cTasks ? task : 'main', " ").concat(n) + (t.isStage ? ' stage' : " sprite ".concat(this.pyStr(t.name))));
          if (!this._cTasks) {
            mainNote = hatNote;
            mainBody = this.cStackFrom(b.next, blocks, 1);
            continue;
          }
          // State 0 is `case 0:` — the task has not started, so the block to point
          // at is the hat itself. That is what Scratch shows for a script that has
          // not run, and it means the map covers every reachable state.
          const ctx = {
            task,
            state: 0,
            statics,
            tasks: taskNames,
            yields: debug ? yieldMap : []
          };
          if (debug) yieldMap.push({
            task,
            state: 0,
            block: topId,
            kind: 'hat'
          });
          const body = this.cTaskFrom(b.next, blocks, 1, ctx);
          taskDefs.push("static unsigned int ".concat(task, "_state;"));
          if (this.cHasWait(b.next, blocks)) taskDefs.push("static unsigned int ".concat(task, "_until;"));
          taskDefs.push(...hatNote, "/* when green flag clicked (script ".concat(n + 1).concat(where, ") */"), "static void ".concat(task, "(void)"), '{', "    switch (".concat(task, "_state) {"), '    case 0:', ...body, '    }', "    ".concat(task, "_state = 0xFFFF;   /* ran to the end */"), '}', '');
        } else if (b.opcode === 'stc12_whenpin') {
          const pinName = b.fields.PIN ? b.fields.PIN[0] : '';
          const edge = b.fields.EDGE ? b.fields.EDGE[0] : 'pressed';
          const pin = this._cPins && this._cPins.get(pinName.toLowerCase());
          if (!pin) {
            this.cWarn("\"when ".concat(pinName, " ").concat(edge, "\" \u2014 undeclared pin; script skipped"));
          } else if (pin.direction !== 'input') {
            this.cWarn("\"when ".concat(pinName, " ").concat(edge, "\" \u2014 ").concat(pinName, " is ").concat(pin.direction.toUpperCase(), ", not INPUT; script skipped"));
          } else {
            const n = taskIndex++;
            const task = taskNames[n];
            const where = t.isStage ? '' : ", ".concat(this.cComment(t.name));
            const hatNote = this.codeCommentLines(topId, '', '//');
            markScripts.push("script ".concat(task, " ").concat(n) + (t.isStage ? ' stage' : " sprite ".concat(this.pyStr(t.name))));
            const ctx = {
              task,
              state: 0,
              statics,
              tasks: taskNames,
              yields: debug ? yieldMap : []
            };
            if (debug) yieldMap.push({
              task,
              state: 0,
              block: topId,
              kind: 'hat'
            });
            // Body starts at case 1 — case 0 is the edge test.
            ctx.state = 1;
            const body = this.cTaskFrom(b.next, blocks, 1, ctx);
            // The polarity-aware LOGICAL level — same rule as cPinRead: ACTIVE
            // LOW means pressed = pin low, so `!Px_y` reads as 1 when pressed.
            const sfr = "P".concat(pin.port, "_").concat(pin.bit);
            const level = pin.activeLow ? "!".concat(sfr) : sfr;
            const test = edge === 'pressed' ? "now && !".concat(task, "_prev") : "!now && ".concat(task, "_prev");
            taskDefs.push("static unsigned int ".concat(task, "_state;"));
            if (this.cHasWait(b.next, blocks)) taskDefs.push("static unsigned int ".concat(task, "_until;"));
            taskDefs.push("static unsigned char ".concat(task, "_prev;"));
            taskDefs.push(...hatNote, "/* WHEN ".concat(this.cComment(pinName), " ").concat(edge, ": (script ").concat(n + 1).concat(where, ")"), ' *', " * Polled once per dispatch and EDGE-triggered: `_prev` is updated on every", " * pass, so a held button runs the body once rather than every millisecond,", " * and a release during the body does not queue a second run. The level read", " * is the LOGICAL one, so an ACTIVE LOW button reads as pressed when the pin", " * is low. */", "static void ".concat(task, "(void)"), '{', "    unsigned char now   = (".concat(level, ") ? 1 : 0;"), "    unsigned char fired = (".concat(test, ") ? 1 : 0;"), "    ".concat(task, "_prev = now;"), '', "    switch (".concat(task, "_state) {"), '    case 0:', '        if (!fired)', '            return;', "        ".concat(task, "_state = 1;"), '    case 1:', ...body, '    }', "    ".concat(task, "_state = 0;   /* ready for the next edge */"), '}', '');
          }
        } else if (this.isHat(b.opcode) || this.runtimeOp(b.opcode)) {
          this.cWarn("\"".concat(this.decompileHat(b, blocks) || b.opcode, "\" has no meaning on the chip \u2014 script skipped"));
        }
      }
    });
    this._curPrefix = '';
    this._curLocals = null;
    if (this._cUses.adc && !chip.adc) this.cWarn("ANALOG pins need an ADC, and the ".concat(device, " has none"));

    // ---- assemble ----------------------------------------------------------------
    const hex = n => n.toString(16).toUpperCase().padStart(2, '0');
    const out = ['/* Generated by PotentiaMod — blocks → C for the STC12 / 8051.', ' * Hand edits will be lost; change the project instead.'];
    // closed either by the not-an-STC12-program diagnostic below, or here
    if (!(pins.length === 0 && this._cWarnings.length > 3)) out.push(' */');
    // A Scratch program compiled to C produces one "no equivalent" warning per block —
    // 52 of them for a Minesweeper, which reads as a broken tool rather than as the
    // honest answer, which is that a sprite has no meaning on a microcontroller. Lead
    // with that once, then summarise. Only projects that declare pins get the detail.
    const noPins = !pins.length;
    if (noPins && this._cWarnings.length > 3) {
      out.push(' *', ' * THIS PROJECT IS NOT AN STC12 PROGRAM. It declares no pins, and' + " ".concat(this._cWarnings.length, " of its blocks have no meaning on a"), ' * microcontroller (sprites, lists, sounds and the like). What follows will' + ' compile,', ' * but it does nothing on hardware.', ' *', ' * To target the chip, declare what is wired to it and drive it — see the' + ' stc_blink', ' * example, or write:  DEVICE STC12C5A60S2 / PIN led = P1.0 OUTPUT ACTIVE' + ' LOW / turn on led', ' */');
      const shown = this._cWarnings.slice(0, 3);
      for (const w of shown) out.push("/* warning: ".concat(this.cComment(w), " */"));
      out.push("/* warning: \u2026and ".concat(this._cWarnings.length - shown.length, " more of the same kind. */"));
    } else {
      for (const w of this._cWarnings) out.push("/* warning: ".concat(this.cComment(w), " */"));
    }

    // The marker header: everything the flat C form cannot say for itself, stated by the
    // emitter instead of left to be inferred. Same device as `scratch.defblock(...)` /
    // `scratch.sprite(...)` in the Python and JS back ends, and for the same reason — it
    // is what makes a C -> blocks front end a bounded parser rather than a guessing game.
    // `#include <stc12.h>` cannot distinguish stc12c5a60s2 from stc15f2k60s2; `cName`
    // mangling is not reversible; a proccode's %s/%b positions are lost in the C name;
    // and the Duff's-device form hides where one script ends and the next begins.
    // Suppress with `{markers: false}` if you only want the C.
    if (!(opts && opts.markers === false)) {
      const marks = ["device ".concat(device), "clock ".concat(clock), ...pins.map(p => "pin ".concat(p.name, " P").concat(p.port, ".").concat(p.bit, " ").concat(p.direction).concat(p.activeLow ? ' active-low' : '')), ...markVars, ...markProcs, ...markScripts,
      // The yield map: `<task>_state == N` means "about to run this block". It is
      // the only thing that turns a Level 1 position into something the block
      // editor can point at, and only the emitter knows it — the C form has lost
      // it by the time stc_symtab or either emulator sees the file.
      //
      // Debug builds only, and that is not squeamishness: block ids are minted
      // afresh by every parse, so emitting them unconditionally would make
      // generateC's output differ run to run for the same program. That breaks
      // the `C -> pseudocode -> C` fixed point the other three languages hold
      // themselves to, and makes emitted C undiffable. A debugger asks for
      // {debug: true} anyway — it needs the scheduler form regardless.
      // reference/debugger-ui.md §7 is the normative spec.
      ...yieldMap.map(y => "yield ".concat(y.task, " ").concat(y.state, " ").concat(this.cMark(y.block), " ").concat(y.kind))];
      out.push('/* @bw-begin — machine-readable; do not hand-edit.');
      for (const m of marks) out.push(" * @bw ".concat(this.cComment(m)));
      out.push(' * @bw-end */');
    }
    out.push("#include <".concat(chip.header, ">"), '');
    out.push("#define FOSC_HZ ".concat(clock, "UL"), '');
    out.push('/* Timer 0, mode 1, clocked at FOSC/12 — accuracy depends only on FOSC, and', ' * every supported family counts this mode identically, so the same program is', ' * timing-correct on a 12T STC89 and a 1T STC12 or STC15. Nothing generated here', ' * ever busy-waits on a cycle count. */', '#define T0_RELOAD (65536UL - (FOSC_HZ / 12UL / 1000UL))', '');
    if (this._cTasks) {
      out.push('/* One script = one cooperative task. Timer 0 interrupts every millisecond;', ' * tasks yield at every wait and at every loop iteration (Scratch\'s own', ' * scheduling contract), so no task can starve the others. */', 'static volatile unsigned int bw_ms;', '', 'void bw_tick(void) __interrupt(1)', '{', '    TL0 = (unsigned char)(T0_RELOAD & 0xFF);', '    TH0 = (unsigned char)(T0_RELOAD >> 8);', '    bw_ms++;', '}', '');
      if (this._cUses.now || this._cUses.blockDelay) {
        out.push('/* A 16-bit read is not atomic on an 8051; hold the tick off. */', 'static unsigned int bw_now(void)', '{', '    unsigned int t;', '    ET0 = 0;', '    t = bw_ms;', '    ET0 = 1;', '    return t;', '}', '');
      }
      if (this._cUses.blockDelay) {
        out.push('/* A wait inside a custom block: those run to completion in Scratch too, so', ' * this one really does block — but on the tick, never on a cycle count. */', 'static void bw_block_ms(unsigned int ms)', '{', '    unsigned int start = bw_now();', '    while ((int)(bw_now() - start - ms) < 0) ;', '}', '');
      }
    } else if (this._cUses.delay) {
      out.push('static void delay_ms(unsigned int ms)', '{', '    while (ms--) {', '        TL0 = (unsigned char)(T0_RELOAD & 0xFF);', '        TH0 = (unsigned char)(T0_RELOAD >> 8);', '        TF0 = 0;', '        TR0 = 1;', '        while (!TF0) ;', '        TR0 = 0;', '        TF0 = 0;', '    }', '}', '');
    }
    if (this._cUses.adc) {
      out.push('/* 10-bit ADC, polled. Channel n is on P1.n; the channel is selected and the', ' * conversion started in one write, as STC\'s own examples do. */', 'static unsigned int adc_read(unsigned char channel)', '{', '    unsigned char settle;', '    ADC_CONTR = (unsigned char)(0xE8 | channel);  /* power|fast|start|chan */', '    for (settle = 0; settle < 8; settle++) ;      /* let the mux settle */', '    while (!(ADC_CONTR & 0x10)) ;                 /* wait for ADC_FLAG */', '    ADC_CONTR &= ~0x10;                           /* clear it by hand */', '    return ((unsigned int)ADC_RES << 2) | (ADC_RESL & 0x03);', '}', '');
    }
    if (stateDecls.length) {
      out.push('/* Variables (16-bit signed, like Scratch\'s integers). */', ...stateDecls, '');
    }
    if (procProtos.length) out.push(...procProtos, '');
    if (procDefs.length) out.push(...procDefs);
    if (statics.length) {
      out.push('/* REPEAT counters live across yields. */', ...statics.map(n => "static unsigned int ".concat(n, ";")), '');
    }
    if (taskDefs.length) out.push(...taskDefs);
    const setup = [];
    out.push('/* Register setup: ports, ADC, Timer 0. Kept out of main() so the program', ' * body stands alone — a C -> blocks reader can then tell them apart. */', 'static void bw_setup(void)', '{');
    void setup;
    const outputs = {};
    for (const p of pins) if (p.direction === 'output') outputs[p.port] = (outputs[p.port] || 0) | 1 << p.bit;
    if (chip.portModes) {
      for (const port of Object.keys(outputs).sort()) {
        out.push("    P".concat(port, "M1 &= ~0x").concat(hex(outputs[port]), ";   /* push-pull */"), "    P".concat(port, "M0 |=  0x").concat(hex(outputs[port]), ";"));
      }
    }
    // On a quasi-bidirectional-only part (STC89) there is nothing to set up: the
    // active-low wiring sinks the LED current either way.
    for (const p of pins) {
      if (p.direction === 'output') out.push("    P".concat(p.port, "_").concat(p.bit, " = ").concat(p.activeLow ? 1 : 0, ";   /* ").concat(this.cComment(p.name), " off */"));
    }
    let analog = 0;
    for (const p of pins) if (p.direction === 'analog') analog |= 1 << p.bit;
    if (analog) {
      out.push('', "    P1ASF = 0x".concat(hex(analog), ";                 /* analog function on P1 */"), "    P1M1 |=  0x".concat(hex(analog), ";                /* high-impedance input */"), "    P1M0 &= ~0x".concat(hex(analog), ";"), '    ADC_CONTR = 0xE0;              /* ADC on, fastest conversion */');
    }
    out.push('');
    if (chip.aux1T) out.push('    AUXR &= ~0x80;                 /* Timer 0 at FOSC/12 */');
    out.push('    TMOD  = (TMOD & 0xF0) | 0x01;  /* Timer 0, mode 1 */');
    out.push('}', '', 'void main(void)', '{', '    bw_setup();');
    if (this._cTasks) {
      out.push('    TL0 = (unsigned char)(T0_RELOAD & 0xFF);', '    TH0 = (unsigned char)(T0_RELOAD >> 8);', '    ET0 = 1;                       /* millisecond tick */', '    EA  = 1;', '    TR0 = 1;', '', '    for (;;) {', ...taskNames.map(n => "        ".concat(n, "();")), '    }');
    } else {
      out.push('');
      out.push(...mainNote.map(l => "    ".concat(l)));
      out.push(...mainBody);
    }
    out.push('}', '');
    return out.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
  }

  // Functional shims for the Arrays & Vectors extension (id `arrays`) so the generated
  // code runs standalone. The block surface maps 1:1 to these methods (0-based indices).
  arraysShimPy() {
    return ['class _Arrays:  # Arrays & Vectors extension (github.com/CrispStrobe/extensions), as plain Python', '    def __init__(self): self._d = {}', '    def create1d(self, n, j): self._d[n] = json.loads(j) if isinstance(j, str) else list(j)', '    def create(self, n): self._d[n] = []', '    def create_range(self, n, s, e): self._d[n] = list(range(int(s), int(e) + 1))', '    def set(self, n, i, v): self._d[n][int(i)] = v', '    def push(self, n, v): self._d[n].append(v)', '    def insert(self, n, i, v): self._d[n].insert(int(i), v)', '    def remove(self, n, i): del self._d[n][int(i)]', '    def drop(self, n): self._d.pop(n, None)', '    def get(self, n, i): return self._d[n][int(i)]', '    def pop(self, n): return self._d[n].pop()', '    def length(self, n): return len(self._d[n])', '    def sum(self, n): return sum(self._d[n])', '    def mean(self, n): return sum(self._d[n]) / len(self._d[n])', '    def min(self, n): return min(self._d[n])', '    def max(self, n): return max(self._d[n])', '    def index_of(self, n, v): return self._d[n].index(v) if v in self._d[n] else -1', '    def reverse(self, n): return list(reversed(self._d[n]))', '    def flatten(self, n): return [x for row in self._d[n] for x in (row if isinstance(row, list) else [row])]', '    def sort(self, n, o="ascending"): return sorted(self._d[n], reverse=(o != "ascending"))', '    def slice(self, n, s, e): return self._d[n][int(s):int(e)]', '    def to_text(self, n): return json.dumps(self._d[n])', '    def contains(self, n, v): return v in self._d[n]', '    def create2d(self, n, j): self._d[n] = json.loads(j) if isinstance(j, str) else [list(r) for r in j]', '    def get2d(self, n, r, c): return self._d[n][int(r)][int(c)]', '    def set2d(self, n, r, c, v):', '        row = self._d[n]', '        while len(row) <= int(r): row.append([])', '        while len(row[int(r)]) <= int(c): row[int(r)].append(0)', '        row[int(r)][int(c)] = v', '    def transpose(self, n): return [list(x) for x in zip(*self._d[n])]', '    def _flat(self, a): return [y for x in a for y in (self._flat(x) if isinstance(x, list) else [x])]', '    def reshape(self, n, shp):', '        dims = json.loads(shp) if isinstance(shp, str) else shp', '        flat = self._flat(self._d[n])', '        def rs(i=0):', '            if i == len(dims) - 1: return [flat.pop(0) for _ in range(int(dims[i]))]', '            return [rs(i + 1) for _ in range(int(dims[i]))]', '        return rs()', '    def _fn(self, f):', '        if callable(f): return f', '        s = str(f)', '        i = s.find("=>")', '        if i < 0: return lambda *a: None', '        return eval("lambda " + s[:i].strip().strip("()").strip() + ": " + s[i + 2:].strip())', '    def map(self, n, f):', '        g = self._fn(f)', '        return [g(x) for x in self._d[n]]', '    def filter(self, n, f):', '        g = self._fn(f)', '        return [x for x in self._d[n] if g(x)]', '    def reduce(self, n, f, init):', '        g = self._fn(f)', '        acc = init', '        for x in self._d[n]: acc = g(acc, x)', '        return acc', '_arrays = _Arrays()'];
  }
  arraysShimJs() {
    return ['const _arrays = (() => {  // Arrays & Vectors extension (github.com/CrispStrobe/extensions), as plain JS', '    const d = {};', '    const _fn = (f) => typeof f === "function" ? f : new Function("return (" + f + ")")();  // compile a "x => …" FUNC string', '    return {', '        create1d: (n, j) => { d[n] = typeof j === "string" ? JSON.parse(j) : Array.from(j); },', '        create: (n) => { d[n] = []; }, create_range: (n, s, e) => { d[n] = Array.from({length: Number(e) - Number(s) + 1}, (_, i) => Number(s) + i); },', '        set: (n, i, v) => { d[n][Number(i)] = v; }, push: (n, v) => { d[n].push(v); },', '        insert: (n, i, v) => { d[n].splice(Number(i), 0, v); }, remove: (n, i) => { d[n].splice(Number(i), 1); }, drop: (n) => { delete d[n]; },', '        get: (n, i) => d[n][Number(i)], pop: (n) => d[n].pop(), length: (n) => d[n].length,', '        sum: (n) => d[n].reduce((a, b) => a + Number(b), 0), mean: (n) => d[n].reduce((a, b) => a + Number(b), 0) / d[n].length,', '        min: (n) => Math.min(...d[n]), max: (n) => Math.max(...d[n]), index_of: (n, v) => d[n].indexOf(v),', '        reverse: (n) => d[n].slice().reverse(), flatten: (n) => d[n].flat(Infinity),', '        sort: (n, o = "ascending") => d[n].slice().sort((a, b) => o === "ascending" ? a - b : b - a),', '        slice: (n, s, e) => d[n].slice(Number(s), Number(e)), to_text: (n) => JSON.stringify(d[n]), contains: (n, v) => d[n].includes(v),', '        create2d: (n, j) => { d[n] = typeof j === "string" ? JSON.parse(j) : j; },', '        get2d: (n, r, c) => d[n][Number(r)][Number(c)],', '        set2d: (n, r, c, v) => { if (!d[n][Number(r)]) d[n][Number(r)] = []; d[n][Number(r)][Number(c)] = v; },', '        transpose: (n) => d[n][0].map((_, i) => d[n].map((row) => row[i])),', '        reshape: (n, shp) => { const dims = typeof shp === "string" ? JSON.parse(shp) : shp; const flat = d[n].flat(Infinity); const rs = (i = 0) => i === dims.length - 1 ? flat.splice(0, Number(dims[i])) : Array.from({length: Number(dims[i])}, () => rs(i + 1)); return rs(); },', '        map: (n, f) => d[n].map(_fn(f)), filter: (n, f) => d[n].filter(_fn(f)), reduce: (n, f, init) => d[n].reduce(_fn(f), init)', '    };', '})();'];
  }

  // Append a user-supplied SVG as an extra costume (animation frame) on a sprite.
  addCustomSVGCostume(spriteName, svgText, costumeName) {
    const target = this.project.targets.find(t => !t.isStage && t.name === spriteName);
    if (!target) return false;
    const _this$svgDimensions2 = this.svgDimensions(svgText),
      width = _this$svgDimensions2.width,
      height = _this$svgDimensions2.height;
    const assetId = this.generateAssetId();
    this.assets.set(assetId, {
      type: 'svg',
      data: svgText,
      filename: "".concat(assetId, ".svg"),
      metadata: {
        width,
        height
      }
    });
    target.costumes.push({
      assetId,
      name: costumeName || "costume".concat(target.costumes.length + 1),
      md5ext: "".concat(assetId, ".svg"),
      dataFormat: 'svg',
      rotationCenterX: width / 2,
      rotationCenterY: height / 2
    });
    return true;
  }
}

// Core Scratch block categories (everything else is an extension id, see syncExtensions).
_defineProperty(SB3Creator, "C_ARRAYS_UNIMPLEMENTED", new Set([]));
SB3Creator.CORE_CATEGORIES = new Set(['motion', 'looks', 'sound', 'event', 'control', 'sensing', 'operator', 'data', 'procedures', 'argument']);

// URLs for custom gallery extensions so the VM can load them when a project uses them.
// Source of truth: github.com/CrispStrobe/extensions; the fork loads the registry from
// crispstrobe.github.io/extensions/generated-metadata/extensions-v0.json (slug -> `${slug}.js`).
SB3Creator.EXTENSION_URLS = _objectSpread({
  planetemaths: 'https://crispstrobe.github.io/extensions/CrispStrobe/planetemaths.js',
  arrays: 'https://crispstrobe.github.io/extensions/CrispStrobe/arrays.js',
  // Without this line a hardware project carries `extensions: ["stc12"]` and no URL
  // for it, so a TurboWarp-based host has nowhere to fetch the blocks from and the
  // project fails to open at all: "Unknown extension: stc12". A host that has the
  // extension built in (brickwright-lite does) checks that first and ignores the URL.
  stc12: 'https://crispstrobe.github.io/extensions/CrispStrobe/stc12.js'
}, _sb3_creator_runtime_js__WEBPACK_IMPORTED_MODULE_1__["RUNTIME_EXTENSION_URLS"]);

// Pluggable-driver convention for runtime/hardware extensions (gamepad, LEGO, …).
// The transpiled program is driver-agnostic: it calls `_<runtime>.<method>(args)`.
// A driver object is emitted at the top — a neutral no-op "shim" by default — which is
// the single swap point: implement its methods to drive real hardware on-brick (ev3dev/
// pybricks) or remotely (USB/BLE/BTC). Adding an extension = one declarative entry here,
// not new emitter code. Each op: { kind: 'command'|'reporter'|'boolean', method, args?,
// neutral? }. Source of truth for the block surface: github.com/CrispStrobe/extensions.
// All runtime/hardware extensions (Gamepad + Boost, PoweredUp, WeDo, Spike, EV3, …) are
// auto-generated from their block surfaces (scripts/gen-runtime-registry.mjs) so the
// pluggable-driver convention works for every one of them.
SB3Creator.RUNTIME_EXTENSIONS = _objectSpread(_objectSpread({}, _sb3_creator_runtime_js__WEBPACK_IMPORTED_MODULE_1__["RUNTIME_EXTENSIONS"]), {}, {
  // The STC12 pin surface. Declared here rather than special-cased in the walkers, which is
  // the convention's own promise: adding hardware is one registry entry, not new emitter code.
  //
  // This is what lets the CHEAP simulation tier reach the chip blocks. Emitted Python/JS now
  // calls `_stc12.setPin("led1", "on")` instead of dropping a `# comment`, so swapping in a
  // driver that pokes a board layer simulates an STC12 program with no emitter change at all
  // — the same swap point that already serves shim / remote / on-brick. See
  // reference/simulation.md (tier 1). `generateC` does NOT come through here: on the chip
  // these are direct SFR writes.
  stc12: {
    runtime: 'stc12',
    ops: {
      setpin: {
        kind: 'command',
        method: 'setPin',
        args: ['PIN', 'STATE']
      },
      toggle: {
        kind: 'command',
        method: 'togglePin',
        args: ['PIN']
      },
      writepin: {
        kind: 'command',
        method: 'writePin',
        args: ['PIN', 'VALUE']
      },
      read: {
        kind: 'reporter',
        method: 'readPin',
        args: ['PIN'],
        neutral: '0'
      },
      setpwm: {
        kind: 'command',
        method: 'setPwm',
        args: ['PIN', 'VALUE']
      },
      settone: {
        kind: 'command',
        method: 'setTone',
        args: ['PIN', 'VALUE']
      },
      setport: {
        kind: 'command',
        method: 'setPort',
        args: ['PORT', 'VALUE']
      },
      readport: {
        kind: 'reporter',
        method: 'readPort',
        args: ['PORT'],
        neutral: '0'
      },
      setpart: {
        kind: 'command',
        method: 'setPart',
        args: ['PART', 'VALUE']
      },
      print: {
        kind: 'command',
        method: 'print',
        args: ['VALUE', 'MODE']
      }
    }
  },
  // The circuit extension — board instruments and controls (simulation-only reporters).
  // Overrides the generated entry with camelCase method names (matching the simulator
  // driver and boundary B) and neutral values (resistance alone refuses with a reason).
  // The generated entry from circuit.js provides the opcode shape and the gallery URL.
  circuit: {
    runtime: 'circuit',
    ops: {
      nodevoltage: {
        kind: 'reporter',
        method: 'nodeVoltage',
        args: ['NET'],
        neutral: '"needs the simulator"'
      },
      branchcurrent: {
        kind: 'reporter',
        method: 'branchCurrent',
        args: ['PART'],
        neutral: '"needs the simulator"'
      },
      resistance: {
        kind: 'reporter',
        method: 'resistance',
        args: ['A', 'B'],
        neutral: '"needs the simulator"'
      },
      ledbrightness: {
        kind: 'reporter',
        method: 'ledBrightness',
        args: ['PART'],
        neutral: '"needs the simulator"'
      },
      buzzertone: {
        kind: 'reporter',
        method: 'buzzerTone',
        args: ['PART'],
        neutral: '"needs the simulator"'
      },
      setcontrol: {
        kind: 'command',
        method: 'setControl',
        args: ['CONTROL', 'VALUE']
      },
      setpower: {
        kind: 'command',
        method: 'setPower',
        args: ['STATE']
      }
    }
  }
});

// ---- STC12 / 8051 target (generateC) ---------------------------------------------
// What the C emitter must know about a chip family. The point of keeping this explicit:
// an STC12C5A60S2 drops into an STC89C52 socket pin-for-pin, but its 1T core runs
// software delay loops 6-12x too fast. Generated code never busy-waits on a cycle count
// — every delay and every scheduler tick is Timer 0 at FOSC/12, which both families
// count identically — so the same project is timing-correct on either chip.
// Register addresses are datasheet facts; the header is SDCC's own.
// Mirrors the PARTS table in ../stc-compiler/stc_pseudocode.py.
//   header     — the SDCC header carrying this family's registers
//   portModes  — PxM0/PxM1 exist (STC12/STC15); the STC89 is quasi-bidirectional only
//   aux1T      — AUXR.7 selects Timer 0's 1T mode and must be cleared
//   adc        — 10-bit ADC on P1
// The STC15 borrows stc12.h deliberately: every register this emitter touches (P0-P3,
// PxM0/PxM1, AUXR, Timer 0, P1ASF, the ADC block) sits at the same address on an
// STC15F2K60S2. Its famous divergences (Timer 2 at 0xD6/0xD7, S3CON…) are registers
// nothing here ever writes.
SB3Creator.STC_PARTS = {
  stc12c5a60s2: {
    header: 'stc12.h',
    portModes: true,
    aux1T: true,
    adc: true
  },
  stc12c5a16s2: {
    header: 'stc12.h',
    portModes: true,
    aux1T: true,
    adc: true
  },
  stc89c52rc: {
    header: '8052.h',
    portModes: false,
    aux1T: false,
    adc: false
  },
  stc89c52: {
    header: '8052.h',
    portModes: false,
    aux1T: false,
    adc: false
  },
  stc15f2k60s2: {
    header: 'stc12.h',
    portModes: true,
    aux1T: true,
    adc: true
  }
};

// C keywords a sanitized Scratch name could collide with (sanitizeIdent only guards the
// Python/JS ones). SDCC's own storage-class keywords are included.
SB3Creator.C_RESERVED = new Set(['auto', 'break', 'case', 'char', 'const', 'continue', 'default', 'do', 'double', 'else', 'enum', 'extern', 'float', 'for', 'goto', 'if', 'inline', 'int', 'long', 'register', 'restrict', 'return', 'short', 'signed', 'sizeof', 'static', 'struct', 'switch', 'typedef', 'union', 'unsigned', 'void', 'volatile', 'while', 'bit', 'sbit', 'sfr', 'sfr16', 'data', 'idata', 'xdata', 'pdata', 'code', 'bdata', 'at', 'interrupt', 'using', 'reentrant', 'naked', 'main']);
/* harmony default export */ __webpack_exports__["default"] = (SB3Creator);

/***/ })

}]);
//# sourceMappingURL=sb3-creator.js.map