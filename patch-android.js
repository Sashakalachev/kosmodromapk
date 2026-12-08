// Делает игру полноэкранной и горизонтальной, включает иммерсивный режим
const fs=require('fs'),path=require('path');
const m=path.join('android','app','src','main','AndroidManifest.xml');
let s=fs.readFileSync(m,'utf8');
if(!s.includes('screenOrientation')){s=s.replace('<activity','<activity android:screenOrientation="sensorLandscape" android:hardwareAccelerated="true"');}
fs.writeFileSync(m,s);
const st=path.join('android','app','src','main','res','values','styles.xml');
if(fs.existsSync(st)){let x=fs.readFileSync(st,'utf8');
 if(!x.includes('windowFullscreen'))x=x.replace(/(<style name="AppTheme.NoActionBar"[^>]*>)/,'$1\n        <item name="android:windowFullscreen">true</item>\n        <item name="android:windowLayoutInDisplayCutoutMode">shortEdges</item>');
 fs.writeFileSync(st,x);}
const ma=path.join('android','app','src','main','java');
function walk(d){for(const f of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,f.name);if(f.isDirectory())walk(p);else if(f.name==='MainActivity.java'){
 let j=fs.readFileSync(p,'utf8');if(!j.includes('SYSTEM_UI')&&!j.includes('setSystemUiVisibility')){
  j=j.replace(/public class MainActivity extends BridgeActivity \{[\s\S]*?\}/,`public class MainActivity extends BridgeActivity {
    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) getWindow().getDecorView().setSystemUiVisibility(
            android.view.View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | android.view.View.SYSTEM_UI_FLAG_FULLSCREEN
            | android.view.View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | android.view.View.SYSTEM_UI_FLAG_LAYOUT_STABLE
            | android.view.View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | android.view.View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }
}`);fs.writeFileSync(p,j)}}}}
if(fs.existsSync(ma))walk(ma);
console.log('Android-проект настроен: горизонтальная ориентация, полный экран');
