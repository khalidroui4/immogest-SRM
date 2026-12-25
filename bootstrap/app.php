<?php

use Illuminate\Database\QueryException;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->web(append: [
            \App\Http\Middleware\HandleInertiaRequests::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*') || $request->expectsJson(),
        );

        $exceptions->render(function (QueryException $e, Request $request) {
            if ($request->is('api/*') || $request->expectsJson()) {
                return null;
            }

            $sqlState = $e->errorInfo[0] ?? $e->getCode();
            $message = match ((string) $sqlState) {
                '23001', '23503' => "Impossible de supprimer ou modifier cet élément car il est lié à d'autres enregistrements.",
                '23505' => 'Cette valeur existe déjà.',
                '23502' => 'Un champ obligatoire est manquant.',
                default => null,
            };

            if ($message !== null) {
                return back()->with('error', $message);
            }

            return null;
        });
    })->create();
