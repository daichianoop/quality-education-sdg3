-- Insert sample courses
INSERT INTO public.courses (
  title, 
  description, 
  short_description,
  price, 
  duration_hours, 
  level, 
  category, 
  instructor_name, 
  instructor_bio,
  youtube_video_id,
  features,
  learning_outcomes,
  requirements,
  is_featured
) VALUES 
(
  'Complete Web Development Bootcamp',
  'Master modern web development with HTML, CSS, JavaScript, React, Node.js, and more. This comprehensive course takes you from beginner to professional developer with hands-on projects and real-world applications.',
  'Learn full-stack web development from scratch with modern technologies',
  299.99,
  120,
  'Beginner',
  'Web Development',
  'Sarah Johnson',
  'Senior Full-Stack Developer with 8+ years of experience at top tech companies',
  'dQw4w9WgXcQ',
  ARRAY['Lifetime Access', 'Certificate of Completion', '50+ Projects', '24/7 Support'],
  ARRAY['Build responsive websites', 'Create dynamic web applications', 'Master React and Node.js', 'Deploy applications to production'],
  ARRAY['Basic computer skills', 'No programming experience required'],
  true
),
(
  'Data Science with Python',
  'Dive deep into data science using Python. Learn pandas, numpy, matplotlib, scikit-learn, and machine learning algorithms. Work with real datasets and build predictive models.',
  'Master data science and machine learning with Python',
  399.99,
  80,
  'Intermediate',
  'Data Science',
  'Dr. Michael Chen',
  'PhD in Computer Science, Data Scientist at Fortune 500 companies',
  'dQw4w9WgXcQ',
  ARRAY['Real Dataset Projects', 'Industry Tools', 'Career Guidance', 'Community Access'],
  ARRAY['Analyze complex datasets', 'Build machine learning models', 'Create data visualizations', 'Make data-driven decisions'],
  ARRAY['Basic Python knowledge', 'High school mathematics'],
  true
),
(
  'Digital Marketing Mastery',
  'Complete digital marketing course covering SEO, social media marketing, Google Ads, content marketing, email marketing, and analytics. Learn to create effective marketing campaigns.',
  'Master all aspects of digital marketing and grow any business online',
  199.99,
  60,
  'Beginner',
  'Marketing',
  'Emma Rodriguez',
  'Digital Marketing Expert with 10+ years helping businesses grow online',
  'dQw4w9WgXcQ',
  ARRAY['Marketing Templates', 'Case Studies', 'Tools & Resources', 'Expert Support'],
  ARRAY['Create effective marketing strategies', 'Master Google Ads and Facebook Ads', 'Build brand awareness', 'Generate leads and sales'],
  ARRAY['Basic internet knowledge', 'No marketing experience required'],
  false
),
(
  'Mobile App Development with React Native',
  'Build cross-platform mobile applications using React Native. Learn to create iOS and Android apps with a single codebase, integrate APIs, and publish to app stores.',
  'Create professional mobile apps for iOS and Android',
  349.99,
  90,
  'Intermediate',
  'Mobile Development',
  'Alex Thompson',
  'Mobile App Developer with 50+ published apps and 6 years of experience',
  'dQw4w9WgXcQ',
  ARRAY['App Store Publishing Guide', 'Source Code Included', 'Mentorship Sessions', 'Job Placement Assistance'],
  ARRAY['Build native mobile apps', 'Integrate third-party APIs', 'Implement user authentication', 'Publish apps to stores'],
  ARRAY['JavaScript knowledge', 'Basic React experience'],
  false
);

-- Insert sample course modules
INSERT INTO public.course_modules (course_id, title, description, order_index, duration_minutes)
SELECT 
  c.id,
  module_data.title,
  module_data.description,
  module_data.order_index,
  module_data.duration_minutes
FROM public.courses c
CROSS JOIN (
  VALUES 
    ('Introduction to Web Development', 'Overview of web technologies and development environment setup', 1, 45),
    ('HTML Fundamentals', 'Learn HTML structure, elements, and semantic markup', 2, 60),
    ('CSS Styling and Layout', 'Master CSS for styling and responsive design', 3, 90),
    ('JavaScript Basics', 'Programming fundamentals with JavaScript', 4, 120),
    ('React Framework', 'Build dynamic user interfaces with React', 5, 150),
    ('Backend Development', 'Server-side programming with Node.js', 6, 180),
    ('Database Integration', 'Working with databases and APIs', 7, 120),
    ('Deployment and Production', 'Deploy applications to the cloud', 8, 90)
) AS module_data(title, description, order_index, duration_minutes)
WHERE c.title = 'Complete Web Development Bootcamp';
