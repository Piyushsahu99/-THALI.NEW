import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
const config={apiBase:process.env.THALI_API_BASE||'',cognitoDomain:process.env.THALI_COGNITO_DOMAIN||'',clientId:process.env.THALI_COGNITO_CLIENT_ID||''};
for(const key of ['apiBase','cognitoDomain']) if(config[key]&&!/^https:\/\/[A-Za-z0-9.-]+(?:\/[A-Za-z0-9._/-]*)?$/.test(config[key]))throw new Error('Invalid public '+key);
if(config.clientId&&!/^[A-Za-z0-9]+$/.test(config.clientId))throw new Error('Invalid client ID');
if(Object.values(config).some(Boolean)&&!Object.values(config).every(Boolean))throw new Error('Configure all three public values together or leave all empty for preview.');
rmSync('dist',{recursive:true,force:true});
mkdirSync('dist');
cpSync('web','dist',{recursive:true});
if(config.apiBase) for(const file of ['index.html','team.html']){
  const path='dist/'+file;
  const origins=[new URL(config.apiBase).origin,new URL(config.cognitoDomain).origin].join(' ');
  writeFileSync(path,readFileSync(path,'utf8').replace("connect-src 'self';","connect-src 'self' "+origins+";"));
}
writeFileSync('dist/config.js','window.THALI_CONFIG = '+JSON.stringify(config)+';\n');
console.log(config.apiBase?'Built connected frontend.':'Built session-only preview.');
