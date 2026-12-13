# DIOPEDIA

Proyecto web inicial de DIOPEDIA construido con Next.js y Supabase.

## Requisitos
- Node.js 20 o superior
- Proyecto Supabase

## Configuración local
1. Copia `.env.example` a `.env.local`.
2. Introduce `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
3. Ejecuta `npm install` y `npm run dev`.

## Despliegue en Vercel
Configura las mismas variables en Project Settings → Environment Variables y vuelve a desplegar.

No incluyas claves `service_role` ni archivos `.env` en GitHub.

## Estado
Esta es la primera base visual y de acceso. La publicación de artículos, carga de imágenes y moderación se incorporarán en la siguiente fase tras verificar la estructura real de las tablas de Supabase.
