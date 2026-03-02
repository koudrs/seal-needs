# PRS Dashboard & Tracking

Dashboard de analíticas y portales de tracking para PRS Delivery y 28Tracking.

## Stack Tecnológico

- **React 19** - UI framework nativo (sin Next.js)
- **Vite** - Build tool y dev server
- **TypeScript** - Tipado estático
- **React Router v7** - Client-side routing
- **Tailwind CSS v4** - Estilos
- **Recharts** - Gráficas
- **Framer Motion** - Animaciones
- **shadcn/ui** - Componentes UI

## Rutas

- `/` - Dashboard de Seal Analytics, muestra métricas de paquetes, viajes, drivers, etc.
- `/tv` - Mismo dashboard pero optimizado para verse en una TV (auto-rotación de slides)
- `/landing` - Página de PRS Delivery donde los clientes pueden rastrear sus paquetes
- `/28tracking` - Portal de tracking de 28Tracking (español e inglés)

## Cómo funciona el dashboard

El dashboard lee los datos de un archivo JSON (`front/src/data/analytics.json`). Este archivo tiene toda la info:

- **summary**: totales generales (paquetes, viajes, drivers, etc.)
- **monthly_data**: datos mes a mes para las gráficas
- **province_totals**: datos por provincia

Si quieres cambiar los números que se muestran, solo edita ese JSON.

## Desarrollo

```bash
cd front
npm install
npm run dev
```

Abre en http://localhost:5173

## Producción

```bash
npm run build
npm run preview  # Para ver el build localmente
```

Los archivos se generan en `front/dist/`

## Estructura del proyecto

```
front/
├── src/
│   ├── components/
│   │   ├── dashboard/    # Componentes del dashboard principal
│   │   ├── tv/           # Componentes optimizados para TV
│   │   ├── landing/      # Componentes del landing PRS
│   │   ├── 28tracking/   # Componentes del portal 28Tracking
│   │   └── ui/           # Componentes shadcn
│   ├── pages/            # Páginas principales
│   ├── data/             # JSON con datos
│   └── lib/              # Utils y tipos
├── public/               # Assets estáticos (imágenes)
└── dist/                 # Build de producción
```
