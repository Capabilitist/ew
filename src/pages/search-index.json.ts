import type { APIRoute } from 'astro';
import { articles } from '../content/articles';
export const GET: APIRoute = () => new Response(JSON.stringify(articles.map(({slug,title,subtitle,category,tags,minutes,date})=>({slug,title,subtitle,category,tags,minutes,date}))),{headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'public, max-age=3600'}});
