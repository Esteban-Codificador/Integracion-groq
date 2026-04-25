<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class ChatController extends Controller
{
    public function index()
    {
        return view('chat');
    }

    public function send(Request $request)
    {
        $request->validate([
            'message' => 'required|string|max:2000',
        ]);

        $apiKey = config('services.groq.api_key');

        if (empty($apiKey)) {
            return response()->json([
                'error' => 'API key no configurada. Agrega GROQ_API_KEY en tu archivo .env',
            ], 500);
        }

        $response = Http::withHeaders([
            'Authorization' => 'Bearer ' . $apiKey,
        ])->post('https://api.groq.com/openai/v1/chat/completions', [
            'model' => 'llama-3.3-70b-versatile',
            'max_tokens' => 1024,
            'messages' => [
                ['role' => 'user', 'content' => $request->input('message')],
            ],
        ]);

        if ($response->failed()) {
            $body = $response->json();
            return response()->json([
                'error' => $body['error']['message'] ?? 'Error al conectar con Groq',
            ], $response->status());
        }

        $data = $response->json();
        $text = $data['choices'][0]['message']['content'] ?? 'Sin respuesta';

        return response()->json([
            'reply' => $text,
            'model' => $data['model'],
            'usage' => [
                'input_tokens' => $data['usage']['prompt_tokens'],
                'output_tokens' => $data['usage']['completion_tokens'],
            ],
        ]);
    }
}
