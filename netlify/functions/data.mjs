import { getStore } from '@netlify/blobs';

const store = getStore('dev-learning-students');
const headers = { 'content-type': 'application/json; charset=utf-8', 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type', 'access-control-allow-methods': 'GET,POST,OPTIONS' };
const reply = (data, status=200) => new Response(JSON.stringify(data), { status, headers });
const cleanName = s => String(s || '').trim().replace(/\s+/g,' ').slice(0,40);

export default async (req) => {
  if (req.method === 'OPTIONS') return new Response('', {status:204, headers});
  try {
    if (req.method === 'GET') {
      const url = new URL(req.url);
      if (url.searchParams.get('action') === 'admin') {
        const { blobs = [] } = await store.list();
        const students = [];
        for (const b of blobs) {
          const item = await store.get(b.key, { type: 'json' });
          if (item) students.push(item);
        }
        return reply({ students: students.sort((a,b)=>a.name.localeCompare(b.name)) });
      }
      const name = cleanName(url.searchParams.get('name'));
      if (!name) return reply({error:'Name required'},400);
      const key = `student-${encodeURIComponent(name.toLowerCase())}`;
      let student = await store.get(key,{type:'json'});
      if (!student) student = { name, order: [], progress: null, history: [], updatedAt: new Date().toISOString() };
      return reply({student});
    }
    if (req.method === 'POST') {
      const body = await req.json();
      const name = cleanName(body.name);
      if (!name) return reply({error:'Name required'},400);
      const key = `student-${encodeURIComponent(name.toLowerCase())}`;
      const existing = await store.get(key,{type:'json'}) || {name,order:[],progress:null,history:[]};
      const next = {...existing, ...body.student, name, updatedAt:new Date().toISOString()};
      await store.setJSON(key,next);
      return reply({ok:true,student:next});
    }
    return reply({error:'Method not allowed'},405);
  } catch (e) { return reply({error:'Storage error', detail:String(e?.message || e)},500); }
};
