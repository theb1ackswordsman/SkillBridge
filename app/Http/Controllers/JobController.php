<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Job;
use App\Models\JobApplication;

class JobController extends Controller
{
    public function index()
    {
        $jobs = Job::all();
        return response()->json([
            'success' => true,
            'data' => $jobs,
            'message' => 'Jobs retrieved successfully'
        ]);
    }

    public function show($id)
    {
        $job = Job::find($id);
        if (!$job) {
            return response()->json(['success' => false, 'message' => 'Job not found'], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $job,
            'message' => 'Job retrieved successfully'
        ]);
    }

    public function apply(Request $request, $jobId)
    {
        $job = Job::find($jobId);
        if (!$job) {
            return response()->json(['success' => false, 'message' => 'Job not found'], 404);
        }

        $user = $request->user();

        $existing = JobApplication::where('user_id', $user->id)->where('job_id', $jobId)->first();
        if ($existing) {
            return response()->json(['success' => false, 'message' => 'Already applied for this job'], 409);
        }

        $application = JobApplication::create([
            'user_id' => $user->id,
            'job_id' => $jobId,
            'status' => 'applied'
        ]);

        return response()->json([
            'success' => true,
            'data' => $application,
            'message' => 'Applied successfully'
        ]);
    }

    public function myApplications(Request $request)
    {
        $applications = JobApplication::with('job')->where('user_id', $request->user()->id)->get();
        return response()->json([
            'success' => true,
            'data' => $applications,
            'message' => 'Applications retrieved successfully'
        ]);
    }
}
