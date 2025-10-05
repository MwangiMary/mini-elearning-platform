const COURSES_DATA = [
    {
        id: 1,
        title: "Web Development Fundamentals",
        description: "Learn the basics of HTML, CSS, and JavaScript to build modern websites.",
        instructor: "Sarah Johnson",
        duration: "8 weeks",
        difficulty: "beginner",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400",
        tags: ["HTML", "CSS", "JavaScript"],
        lessons: [
            { id: 1, title: "Introduction to HTML", duration: "45 min", completed: false },
            { id: 2, title: "CSS Basics", duration: "60 min", completed: false },
            { id: 3, title: "JavaScript Fundamentals", duration: "90 min", completed: false }
        ],
        enrolled: false,
        completed: false,
        progress: 0
    },
    {
        id: 2,
        title: "Python Programming",
        description: "Master Python programming from basics to advanced concepts.",
        instructor: "Michael Chen",
        duration: "12 weeks",
        difficulty: "intermediate",
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400",
        tags: ["Python", "Programming"],
        lessons: [
            { id: 1, title: "Python Basics", duration: "60 min", completed: false },
            { id: 2, title: "Data Structures", duration: "75 min", completed: false },
            { id: 3, title: "OOP", duration: "90 min", completed: false }
        ],
        enrolled: false,
        completed: false,
        progress: 0
    },
    {
        id: 3,
        title: "Digital Marketing Mastery",
        description: "Learn modern digital marketing strategies and tools.",
        instructor: "Emily Rodriguez",
        duration: "6 weeks",
        difficulty: "beginner",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400",
        tags: ["Marketing", "SEO"],
        lessons: [
            { id: 1, title: "Digital Marketing Intro", duration: "30 min", completed: false },
            { id: 2, title: "SEO Fundamentals", duration: "60 min", completed: false }
        ],
        enrolled: false,
        completed: false,
        progress: 0
    },
    {
        id: 4,
        title: "Data Science with R",
        description: "Explore data analysis and visualization using R programming.",
        instructor: "Dr. James Wilson",
        duration: "10 weeks",
        difficulty: "advanced",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400",
        tags: ["R", "Data Science"],
        lessons: [
            { id: 1, title: "R Programming Basics", duration: "60 min", completed: false },
            { id: 2, title: "Data Manipulation", duration: "90 min", completed: false }
        ],
        enrolled: false,
        completed: false,
        progress: 0
    },
    {
        id: 5,
        title: "Mobile App Development",
        description: "Build cross-platform mobile apps with React Native.",
        instructor: "Lisa Park",
        duration: "14 weeks",
        difficulty: "intermediate",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400",
        tags: ["React Native", "Mobile"],
        lessons: [
            { id: 1, title: "React Native Setup", duration: "45 min", completed: false },
            { id: 2, title: "Components", duration: "60 min", completed: false }
        ],
        enrolled: false,
        completed: false,
        progress: 0
    },
    {
        id: 6,
        title: "UI/UX Design Principles",
        description: "Learn the fundamentals of user interface and experience design.",
        instructor: "Alex Thompson",
        duration: "8 weeks",
        difficulty: "beginner",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400",
        tags: ["Design", "UI", "UX"],
        lessons: [
            { id: 1, title: "Design Thinking", duration: "45 min", completed: false },
            { id: 2, title: "Color Theory", duration: "30 min", completed: false }
        ],
        enrolled: false,
        completed: false,
        progress: 0
    }
];

let currentUser = null;
let authMode = 'login';
let selectedCourse = null;
let currentFilter = 'all';
let courses = JSON.parse(JSON.stringify(COURSES_DATA));

window.addEventListener('DOMContentLoaded', function() {
    loadUserData();
});

function loadUserData() {
    const saved = localStorage.getItem('edulearn_current_user');
    if (saved) {
        currentUser = JSON.parse(saved);
        const userCourses = localStorage.getItem(`edulearn_courses_${currentUser.email}`);
        if (userCourses) {
            courses = JSON.parse(userCourses);
        }
        showDashboard();
    }
}

function saveUserData() {
    localStorage.setItem('edulearn_current_user', JSON.stringify(currentUser));
    localStorage.setItem(`edulearn_courses_${currentUser.email}`, JSON.stringify(courses));
}

function showAuthModal(mode) {
    authMode = mode;
    const modal = document.getElementById('authModal');
    const title = document.getElementById('modalTitle');
    
    title.textContent = mode === 'login' ? 'Welcome Back' : 'Create Account';
    modal.classList.add('active');
}

function closeAuthModal() {
    document.getElementById('authModal').classList.remove('active');
    document.getElementById('authForm').reset();
}

function switchAuthMode() {
    authMode = authMode === 'login' ? 'signup' : 'login';
    showAuthModal(authMode);
}

document.getElementById('authForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    
    currentUser = { name, email };
    
    const userCourses = localStorage.getItem(`edulearn_courses_${email}`);
    if (userCourses) {
        courses = JSON.parse(userCourses);
    } else {
        courses = JSON.parse(JSON.stringify(COURSES_DATA));
    }
    
    saveUserData();
    closeAuthModal();
    showDashboard();
});

function showDashboard() {
    document.getElementById('welcomeSection').style.display = 'none';
    document.getElementById('dashboard').classList.add('active');
    
    const userSection = document.getElementById('userSection');
    userSection.innerHTML = `
        <span style="font-weight: 600;">${currentUser.name}</span>
        <button class="btn btn-secondary" onclick="logout()">Logout</button>
    `;
    
    updateStats();
    renderCourses();
}

function logout() {
    currentUser = null;
    localStorage.removeItem('edulearn_current_user');
    document.getElementById('welcomeSection').style.display = 'block';
    document.getElementById('dashboard').classList.remove('active');
    
    const userSection = document.getElementById('userSection');
    userSection.innerHTML = `
        <button class="btn btn-primary" onclick="showAuthModal('login')">Login</button>
        <button class="btn btn-secondary" onclick="showAuthModal('signup')">Sign Up</button>
    `;
}

function updateStats() {
    const enrolled = courses.filter(c => c.enrolled).length;
    const completed = courses.filter(c => c.completed).length;
    
    document.getElementById('totalCourses').textContent = courses.length;
    document.getElementById('enrolledCount').textContent = enrolled;
    document.getElementById('completedCount').textContent = completed;
}

function filterCourses(filter) {
    currentFilter = filter;
    
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    renderCourses();
}

function renderCourses() {
    const grid = document.getElementById('coursesGrid');
    
    let filteredCourses = courses;
    
    if (currentFilter === 'enrolled') {
        filteredCourses = courses.filter(c => c.enrolled);
    } else if (currentFilter !== 'all') {
        filteredCourses = courses.filter(c => c.difficulty === currentFilter);
    }
    
    grid.innerHTML = filteredCourses.map(course => `
        <div class="course-card ${course.completed ? 'completed' : ''}" onclick="showCourseDetail(${course.id})">
            <div class="course-image" style="background-image: url('${course.image}')">
                <span class="difficulty-badge ${course.difficulty}">${course.difficulty}</span>
            </div>
            <div class="course-info">
                <h3>${course.title}</h3>
                <p>${course.description}</p>
                ${course.enrolled ? `
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${course.progress}%"></div>
                    </div>
                    <div style="font-size: 13px; color: #888;">${course.progress}% Complete</div>
                ` : ''}
                <div class="course-meta">
                    <span>👨‍🏫 ${course.instructor}</span>
                    <span>⏱️ ${course.duration}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function showCourseDetail(courseId) {
    selectedCourse = courses.find(c => c.id === courseId);
    
    document.getElementById('detailTitle').textContent = selectedCourse.title;
    document.getElementById('detailMeta').textContent = `${selectedCourse.instructor} • ${selectedCourse.duration} • ${selectedCourse.difficulty}`;
    document.getElementById('detailDescription').textContent = selectedCourse.description;
    
    const lessonsList = document.getElementById('detailLessons');
    lessonsList.innerHTML = selectedCourse.lessons.map((lesson, index) => `
        <li class="lesson-item ${lesson.completed ? 'completed' : ''}">
            <div class="lesson-number">${index + 1}</div>
            <div class="lesson-info">
                <h4>${lesson.title}</h4>
                <span>${lesson.duration}</span>
            </div>
        </li>
    `).join('');
    
    const enrollBtn = document.getElementById('enrollBtn');
    const completeBtn = document.getElementById('completeBtn');
    
    if (selectedCourse.enrolled) {
        enrollBtn.style.display = 'none';
        completeBtn.style.display = 'inline-flex';
        completeBtn.textContent = selectedCourse.completed ? 'Completed ✓' : 'Mark Complete';
    } else {
        enrollBtn.style.display = 'inline-flex';
        completeBtn.style.display = 'none';
    }
    
    document.getElementById('detailModal').classList.add('active');
}

function closeDetailModal() {
    document.getElementById('detailModal').classList.remove('active');
}

function enrollCourse() {
    if (selectedCourse) {
        selectedCourse.enrolled = true;
        saveUserData();
        updateStats();
        renderCourses();
        closeDetailModal();
    }
}

function completeCourse() {
    if (selectedCourse && selectedCourse.enrolled) {
        selectedCourse.completed = !selectedCourse.completed;
        selectedCourse.progress = selectedCourse.completed ? 100 : 0;
        selectedCourse.lessons.forEach(lesson => {
            lesson.completed = selectedCourse.completed;
        });
        saveUserData();
        updateStats();
        renderCourses();
        showCourseDetail(selectedCourse.id);
    }
}