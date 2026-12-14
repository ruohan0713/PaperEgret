window.mockState={counter:0,fallbacks:0};
const blocked=()=>{window.mockState.fallbacks++;return Promise.reject(new Error('OS clipboard access blocked for test'))};
Object.defineProperty(navigator,'clipboard',{value:{isMock:true,write:blocked,writeText:blocked,read:blocked,readText:blocked}});
const mockCopy=cmd=>{
  if(cmd!=='copy')throw Error('Unexpected command '+cmd);
  const data=new DataTransfer();
  const event=new ClipboardEvent('copy',{bubbles:true,cancelable:true,clipboardData:data});
  document.dispatchEvent(event);
  window.clipPayload=data.getData('text/html');
  window.plainPayload=data.getData('text/plain');
  window.mockState.counter++;
  return event.defaultPrevented;
};
mockCopy.isMock=true;
Object.defineProperty(document,'execCommand',{value:mockCopy});
