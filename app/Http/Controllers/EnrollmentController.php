<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Course;
use App\Models\Enrollment;
use App\Models\Certificate;
use Illuminate\Support\Str;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\Storage;
use Carbon\Carbon;

class EnrollmentController extends Controller
{
    public function enroll(Request $request, $courseId)
    {
        $course = Course::find($courseId);
        if (!$course) {
            return response()->json(['success' => false, 'message' => 'Course not found'], 404);
        }

        $user = $request->user();

        $existing = Enrollment::where('user_id', $user->id)->where('course_id', $courseId)->first();
        if ($existing) {
            return response()->json(['success' => false, 'message' => 'Already enrolled'], 409);
        }

        $enrollment = Enrollment::create([
            'user_id' => $user->id,
            'course_id' => $courseId,
            'progress' => 0
        ]);

        return response()->json([
            'success' => true,
            'data' => $enrollment,
            'message' => 'Enrolled successfully'
        ]);
    }

    public function myEnrollments(Request $request)
    {
        $enrollments = Enrollment::with('course')->where('user_id', $request->user()->id)->get();
        return response()->json([
            'success' => true,
            'data' => $enrollments,
            'message' => 'Enrollments retrieved successfully'
        ]);
    }

    public function updateProgress(Request $request, $id)
    {
        $request->validate([
            'progress' => 'required|integer|min:0|max:100'
        ]);

        $enrollment = Enrollment::where('id', $id)->where('user_id', $request->user()->id)->first();
        if (!$enrollment) {
            return response()->json(['success' => false, 'message' => 'Enrollment not found'], 404);
        }

        $enrollment->progress = $request->progress;
        $certificate = null;

        if ($enrollment->progress == 100 && is_null($enrollment->completed_at)) {
            $enrollment->completed_at = Carbon::now();
            
            // Generate Certificate
            $user = $request->user();
            $course = Course::find($enrollment->course_id);
            $year = date('Y');
            $random = strtoupper(Str::random(4));
            $certNumber = "SKILL-{$year}-{$user->id}-{$course->id}-{$random}";

            $pdfData = [
                'user_name' => $user->name,
                'course_title' => $course->title,
                'date' => Carbon::now()->format('F j, Y'),
                'cert_number' => $certNumber
            ];

            $pdf = Pdf::loadView('certificate', $pdfData);
            
            $fileName = "certificates/{$certNumber}.pdf";
            Storage::disk('public')->put($fileName, $pdf->output());

            $certificate = Certificate::create([
                'user_id' => $user->id,
                'course_id' => $course->id,
                'certificate_number' => $certNumber,
                'issued_at' => Carbon::now(),
                'pdf_path' => $fileName
            ]);
        }

        $enrollment->save();

        $response = [
            'enrollment' => $enrollment
        ];
        
        if ($certificate) {
            $response['certificate'] = $certificate;
        }

        return response()->json([
            'success' => true,
            'data' => $response,
            'message' => 'Progress updated successfully'
        ]);
    }
}
