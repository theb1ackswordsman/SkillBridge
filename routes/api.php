<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CourseController;
use App\Http\Controllers\JobController;
use App\Http\Controllers\EnrollmentController;
use App\Http\Controllers\CertificateController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::get('/courses', [CourseController::class, 'index']);
Route::get('/courses/{id}', [CourseController::class, 'show']);

Route::get('/jobs', [JobController::class, 'index']);
Route::get('/jobs/{id}', [JobController::class, 'show']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    
    Route::post('/enroll/{courseId}', [EnrollmentController::class, 'enroll']);
    Route::get('/my-enrollments', [EnrollmentController::class, 'myEnrollments']);
    Route::put('/enrollment/{id}/progress', [EnrollmentController::class, 'updateProgress']);
    
    Route::post('/apply/{jobId}', [JobController::class, 'apply']);
    Route::get('/my-applications', [JobController::class, 'myApplications']);
    
    Route::get('/my-certificates', [CertificateController::class, 'myCertificates']);
    Route::get('/certificates/{id}/download', [CertificateController::class, 'download']);
});
