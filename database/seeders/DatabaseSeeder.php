<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        User::create([
            'name' => 'Admin User',
            'email' => 'admin@skillbridge.in',
            'password' => bcrypt('admin123'),
            'role' => 'admin',
        ]);

        User::create([
            'name' => 'Demo Learner',
            'email' => 'learner@skillbridge.in',
            'password' => bcrypt('learner123'),
            'role' => 'learner',
        ]);

        $courses = [
            ['title' => 'Python for Beginners', 'category' => 'Technology', 'duration_hours' => 20, 'instructor_name' => 'Anjali Sharma', 'description' => 'Learn Python basics.'],
            ['title' => 'Digital Marketing Basics', 'category' => 'Technology', 'duration_hours' => 15, 'instructor_name' => 'Rohan Mehta', 'description' => 'Basics of digital marketing.'],
            ['title' => 'Welding & Fabrication', 'category' => 'Trades', 'duration_hours' => 30, 'instructor_name' => 'Suresh Kumar', 'description' => 'Learn welding techniques.'],
            ['title' => 'Organic Farming Techniques', 'category' => 'Agriculture', 'duration_hours' => 25, 'instructor_name' => 'Priya Nair', 'description' => 'Organic farming methods.'],
            ['title' => 'Financial Literacy for Youth', 'category' => 'Finance', 'duration_hours' => 10, 'instructor_name' => 'Vikram Gupta', 'description' => 'Basic financial skills.'],
            ['title' => 'Effective Communication', 'category' => 'Soft Skills', 'duration_hours' => 8, 'instructor_name' => 'Neha Joshi', 'description' => 'Improve communication skills.'],
        ];

        foreach ($courses as $course) {
            \App\Models\Course::create($course);
        }

        $jobs = [
            ['title' => 'Junior Python Developer', 'company' => 'TechIndia Pvt Ltd', 'location' => 'Bangalore', 'type' => 'full-time', 'salary_range' => '3-5 LPA', 'description' => 'Python developer role', 'skills_required' => 'Python, Django'],
            ['title' => 'Social Media Manager', 'company' => 'GrowFast Agency', 'location' => 'Remote', 'type' => 'remote', 'salary_range' => '2.5-4 LPA', 'description' => 'Manage social media handles', 'skills_required' => 'Marketing, SMM'],
            ['title' => 'CNC Machine Operator', 'company' => 'Bharat Industries', 'location' => 'Pune', 'type' => 'full-time', 'salary_range' => '2-3 LPA', 'description' => 'Operate CNC machines', 'skills_required' => 'CNC, Machining'],
            ['title' => 'Field Agriculture Officer', 'company' => 'KisanTech', 'location' => 'Nagpur', 'type' => 'full-time', 'salary_range' => '2-3.5 LPA', 'description' => 'Field duties in agriculture', 'skills_required' => 'Farming, Agronomy'],
            ['title' => 'Finance Associate', 'company' => 'MoneyWise India', 'location' => 'Mumbai', 'type' => 'full-time', 'salary_range' => '3.5-6 LPA', 'description' => 'Handle financial queries', 'skills_required' => 'Finance, Accounting'],
        ];

        foreach ($jobs as $job) {
            \App\Models\Job::create($job);
        }
    }
}
