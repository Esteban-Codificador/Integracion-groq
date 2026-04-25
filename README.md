# Chat con IA - Laravel + React + Groq

Aplicacion web de chat en tiempo real que conecta con la API de Groq (Llama 3.3 70B) usando Laravel como backend y React como frontend.

## Tech Stack

- **Backend:** Laravel 12 + PHP 8.4
- **Frontend:** React 19 + Vite + Tailwind CSS
- **IA:** Groq API (modelo Llama 3.3 70B Versatile)
- **Base de datos:** SQLite

## Preview

La app presenta un chat sencillo donde escribes un mensaje y recibes respuesta de la IA. Muestra el consumo de tokens por cada mensaje.

## Requisitos

- PHP 8.2+
- Node.js 18+
- Composer
- Una API Key de [Groq](https://console.groq.com) (gratis)

## Instalacion

1. Clonar el repositorio:

```bash
git clone https://github.com/TU_USUARIO/integracion-claude.git
cd integracion-claude
```

2. Instalar dependencias:

```bash
composer install
npm install
```

3. Configurar el entorno:

```bash
cp .env.example .env
php artisan key:generate
```

4. Agregar tu API Key de Groq en el archivo `.env`:

```
GROQ_API_KEY=gsk_tu_api_key_aqui
```

5. Crear la base de datos y ejecutar migraciones:

```bash
touch database/database.sqlite
php artisan migrate
```

6. Levantar el proyecto:

```bash
# Terminal 1 - Backend
php artisan serve

# Terminal 2 - Frontend (Vite)
npm run dev
```

7. Abrir `http://localhost:8000` en el navegador.

## Estructura del proyecto

```
app/Http/Controllers/ChatController.php  -> Controlador que llama a Groq
config/services.php                      -> Configuracion de API keys
routes/web.php                           -> Rutas (GET / y POST /chat)
resources/views/chat.blade.php           -> Vista Blade que carga React
resources/js/app.jsx                     -> Entry point de React
resources/js/components/ChatApp.jsx      -> Componente del chat
```

## Como funciona

1. El usuario escribe un mensaje en el frontend (React)
2. Se envia un POST a `/chat` con el mensaje
3. Laravel recibe el mensaje y llama a la API de Groq
4. Groq responde con la respuesta del modelo Llama 3.3
5. Laravel devuelve la respuesta al frontend
6. React muestra la respuesta en el chat

## Limites del free tier de Groq

| Recurso | Limite |
|---------|--------|
| Requests por minuto | 30 |
| Tokens por minuto | 6,000 |
| Requests por dia | 14,400 |
| Tokens por dia | 500,000 |

## Licencia

MIT
