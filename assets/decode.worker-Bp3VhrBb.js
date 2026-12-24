(function(){"use strict";const s=self;s.onmessage=async({data:{id:t,blob:e}})=>{try{const a=await createImageBitmap(e);s.postMessage({id:t,bmp:a},[a])}catch{s.postMessage({id:t})}}})();
