const {app,BrowserWindow,shell}=require('electron');const path=require('path');
app.whenReady().then(()=>{const w=new BrowserWindow({width:1320,height:860,minWidth:900,minHeight:600,autoHideMenuBar:true,backgroundColor:'#070D1C',title:'StudyDeskPro',icon:path.join(__dirname,'icon.ico')});
w.webContents.setWindowOpenHandler(({url})=>{shell.openExternal(url);return{action:'deny'}});
w.webContents.on('will-navigate',(e,url)=>{if(!url.startsWith('file:')){e.preventDefault();shell.openExternal(url)}});
w.loadFile(path.join(__dirname,'index.html'))});
app.on('window-all-closed',()=>app.quit());
