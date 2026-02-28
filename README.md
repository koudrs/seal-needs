# PRS Dashboard & Tracking

Dashboard de analíticas y portales de tracking para PRS Delivery y 28Tracking.

## Qué hay aquí

- `/` - Dashboard de Seal Analytics, muestra métricas de paquetes, viajes, drivers, etc.
- `/tv` - Mismo dashboard pero optimizado para verse en una TV
- `/landing` - Página de PRS Delivery donde los clientes pueden rastrear sus paquetes
- `/28tracking` - Portal de tracking de 28Tracking (español e inglés)

## Cómo funciona el dashboard

El dashboard lee los datos de un archivo JSON (`front/app/data/analytics.json`). Este archivo tiene toda la info:

- **summary**: totales generales (paquetes, viajes, drivers, etc.)
- **monthly_data**: datos mes a mes para las gráficas
- **province_data**: datos por provincia

Si quieres cambiar los números que se muestran, solo edita ese JSON.

## Cómo correrlo

```bash
cd front
pnpm install
pnpm dev
```

Va a abrir en http://localhost:3000

## Para producción

```bash
pnpm build
```

## Carpetas importantes

- `front/app/data/` - el JSON con los datos
- `front/public/` - las imágenes del landing (webp)
- `front/components/` - todos los componentes
