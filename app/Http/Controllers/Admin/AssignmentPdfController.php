<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Affectation;
use App\Services\AssignmentPdfService;
use Illuminate\Http\Response;

class AssignmentPdfController extends Controller
{
    public function __construct(private readonly AssignmentPdfService $pdfService)
    {
    }

    public function preview(Affectation $affectation): Response
    {
        $pdf = $this->pdfService->generate($affectation);

        return $pdf->stream($this->pdfService->filename($affectation));
    }

    public function download(Affectation $affectation): Response
    {
        $pdf = $this->pdfService->generate($affectation);

        return $pdf->download($this->pdfService->filename($affectation));
    }
}
