<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

// Ayuda a los agentes de IA a entender la portada: si piden Markdown reciben el
// resumen de public/llms.txt, y la página normal anuncia dónde está ese resumen.
class DescubrimientoAgentes
{
    public function handle(Request $request, Closure $next): Response
    {
        $respuesta = $request->prefers(['text/html', 'text/markdown']) === 'text/markdown'
            ? response(file_get_contents(public_path('llms.txt')), 200, ['Content-Type' => 'text/markdown; charset=UTF-8'])
            : $next($request);

        $respuesta->headers->set('Link', '</llms.txt>; rel="alternate"; type="text/plain"', false);
        $respuesta->setVary('Accept', false);

        return $respuesta;
    }
}
