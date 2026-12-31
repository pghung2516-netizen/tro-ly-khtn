#!/usr/bin/env node
// Tạo lối tắt ngoài màn hình nền Windows để cô khỏi tìm thư mục: node cong-cu/loi-tat.mjs
import{spawnSync}from'node:child_process';import{fileURLToPath}from'node:url';import{join,resolve}from'node:path';
const G=resolve(fileURLToPath(new URL('..',import.meta.url)));
if(process.platform!=='win32'){console.log('Máy này không phải Windows nên không tạo lối tắt.');process.exit(0)}
const b=s=>Buffer.from(s,'utf8').toString('base64'),ds=[['Bài mới của cô','BAI-CUA-CO\\3-bai-moi'],['Bài cũ của cô','BAI-CUA-CO\\1-bai-cu'],['Hướng dẫn trợ lý','HUONG-DAN-CHO-CO.pdf']];
// Chữ Việt đi qua base64 vì PowerShell cũ của Windows dễ làm vỡ dấu; đường dẫn đặt qua GetLink vì WScript.Shell không nhận chữ có dấu
const ps=`$ErrorActionPreference='Stop';function D($x){[Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($x))};$ban=[Environment]::GetFolderPath('Desktop');$w=New-Object -ComObject WScript.Shell;$s=New-Object -ComObject Shell.Application;$tm=Join-Path $env:PUBLIC 'Documents';
foreach($x in @(${ds.map(([t,p])=>`@('${b(t)}','${b(join(G,p))}')`).join(',')})){$n='khtn-'+[guid]::NewGuid().ToString('N')+'.lnk';$f=Join-Path $tm $n;$l=$w.CreateShortcut($f);$l.TargetPath=$env:SystemRoot;$l.Save();$k=$s.NameSpace($tm).ParseName($n).GetLink;$k.Path=(D $x[1]);$k.Save();Move-Item -LiteralPath $f -Destination (Join-Path $ban ((D $x[0])+'.lnk')) -Force};
[IO.File]::WriteAllText((Join-Path $ban ((D '${b('Soạn bài mới')}')+'.url')),"[InternetShortcut]\`r\`nURL=codex://new?path=${encodeURIComponent(G)}\`r\`n",[Text.Encoding]::ASCII)`;
const r=spawnSync('powershell.exe',['-NoProfile','-NonInteractive','-Command',ps],{encoding:'utf8'});
if(r.status){console.error('Chưa tạo được lối tắt: '+(r.stderr||r.error||'').toString().slice(0,600));process.exit(1)}
console.log('Đã tạo 4 lối tắt ngoài màn hình nền: Soạn bài mới, '+ds.map(x=>x[0]).join(', '));
