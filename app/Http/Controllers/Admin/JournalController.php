<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use Inertia\Inertia;
use Inertia\Response;

class JournalController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Journal', [
            'logs' => AuditLog::with('user')->latest()->limit(100)->get(),
        ]);
    }
}
