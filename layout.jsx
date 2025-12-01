import AdSenseScript from '@/components/AdSenseScript';
import '../styles/index.css';

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata = {
  title: 'HealthConnect Portal - Tu Bienestar, Nuestra Prioridad',
  description: 'Conecta con profesionales de la salud, accede a contenido médico personalizado y únete a una comunidad comprometida con el bienestar.',
  icons: {
    icon: [
      { url: '/favicon.ico', type: 'image/x-icon' }
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <AdSenseScript />

        <script type="module" async src="https://static.rocket.new/rocket-web.js?_cfg=https%3A%2F%2Fhealthconn2980back.builtwithrocket.new&_be=https%3A%2F%2Fapplication.rocket.new&_v=0.1.10" />
        <script type="module" defer src="https://static.rocket.new/rocket-shot.js?v=0.0.1" /></head>
      <body>
        {children}
      </body>
    </html>
  );
}