<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Certificate of Completion</title>
    <style>
        body {
            font-family: 'Helvetica', 'Arial', sans-serif;
            margin: 0;
            padding: 0;
            text-align: center;
        }
        .container {
            border: 10px solid #003087;
            padding: 20px;
            margin: 20px;
            position: relative;
        }
        .tricolor-banner {
            width: 100%;
            height: 15px;
            background: linear-gradient(to right, #FF9933 33%, #FFFFFF 33%, #FFFFFF 66%, #138808 66%);
            margin-bottom: 30px;
            border: 1px solid #ccc;
        }
        .heading {
            font-size: 48px;
            font-weight: bold;
            color: #FF6600;
            margin-bottom: 10px;
        }
        .subheading {
            font-size: 24px;
            color: #003087;
            margin-bottom: 50px;
        }
        .body-text {
            font-size: 20px;
            line-height: 1.6;
            color: #333;
            margin-bottom: 60px;
        }
        .user-name {
            font-size: 32px;
            font-weight: bold;
            color: #003087;
            text-decoration: underline;
        }
        .course-title {
            font-size: 28px;
            font-weight: bold;
            color: #FF6600;
        }
        .footer {
            margin-top: 50px;
            font-size: 12px;
            color: #777;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="tricolor-banner"></div>
        <div class="heading">Certificate of Completion</div>
        <div class="subheading">Skill India &mdash; SkillBridge Platform</div>
        
        <div class="body-text">
            This certifies that <br>
            <span class="user-name">{{ $user_name }}</span> <br><br>
            has successfully completed the course <br>
            <span class="course-title">{{ $course_title }}</span> <br><br>
            on {{ $date }}
        </div>
        
        <div class="footer">
            Certificate Number: {{ $cert_number }}
        </div>
    </div>
</body>
</html>
