<!DOCTYPE html>
<html lang="fr">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0" />
        <title inertia>SRM-immogest</title>
        <link rel="icon" type="image/png" href="{{ asset('cropped_circle_image.png') }}" />
        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.jsx'])
        @inertiaHead
    </head>
    <body class="font-sans antialiased bg-[#F5F7FA] text-slate-800">
        @inertia
    </body>
</html>
