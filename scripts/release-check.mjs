import {existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {profile} from '../src/data/profile.ts';
import {publicOrigin,isPublicRelease,contentConfirmed,socialImage} from '../src/data/site.ts';
export function releaseIssues(env, profile, exists=existsSync) {
 if(!isPublicRelease(env)) return [];
 const issues=[];
 try{publicOrigin(env)}catch{issues.push('Set a real HTTPS SITE_URL.');}
 if(!contentConfirmed(env))issues.push('Confirm public content and disclosures before release.');
 if(!exists(resolve('public','.'+socialImage.path)))issues.push('Provide the social preview PNG.');
 if(!/^https:\/\/([a-z]{2,3}\.)?linkedin\.com\/in\/[A-Za-z0-9_%.-]+\/?$/.test(profile.linkedin||''))issues.push('Set the verified LinkedIn profile URL.');
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email||''))issues.push('Set the approved public professional email.');
 if(!/^\/images\/[A-Za-z0-9_.-]+\.(webp|png|jpe?g|avif)$/i.test(profile.portrait||'')||!exists(resolve('public', '.'+profile.portrait)))issues.push('Provide the approved optimized portrait under public/images/.');
 return issues;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 const issues=releaseIssues(process.env,profile);
 if(issues.length){console.error('Public release blocked:\n'+issues.map(s=>' - '+s).join('\n'));process.exitCode=1;}else console.log(isPublicRelease()?'Release inputs present; run remaining quality gates.':'Preview mode: search indexing disabled.');
}
