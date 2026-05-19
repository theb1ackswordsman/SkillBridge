<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Certificate;
use Illuminate\Support\Facades\Storage;

class CertificateController extends Controller
{
    public function myCertificates(Request $request)
    {
        $certificates = Certificate::with('course')->where('user_id', $request->user()->id)->get();
        return response()->json([
            'success' => true,
            'data' => $certificates,
            'message' => 'Certificates retrieved successfully'
        ]);
    }

    public function download(Request $request, $id)
    {
        $certificate = Certificate::find($id);
        
        if (!$certificate) {
            return response()->json(['success' => false, 'message' => 'Certificate not found'], 404);
        }
        
        if (!Storage::disk('public')->exists($certificate->pdf_path)) {
            return response()->json(['success' => false, 'message' => 'PDF file not found'], 404);
        }

        return Storage::disk('public')->download($certificate->pdf_path);
    }
}
