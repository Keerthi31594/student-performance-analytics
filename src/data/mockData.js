export const mockData = {
  stats: {
    totalStudents: 156,
    activeAssignments: 24,
    averageScore: 78.5,
    completionRate: 92,
    newStudents: 12,
    dueThisWeek: 8,
    scoreChange: 5.2,
    completionChange: 3.1
  },

  recentAssignments: [
    {
      id: 1,
      title: 'Data Structures - Binary Trees',
      course: 'Data Structures',
      dueDate: '2024-03-25',
      submissions: 45,
      totalStudents: 60,
      status: 'in-progress',
      averageGrade: 85
    },
    {
      id: 2,
      title: 'Algorithm Analysis - Sorting',
      course: 'Algorithms',
      dueDate: '2024-03-23',
      submissions: 78,
      totalStudents: 80,
      status: 'urgent',
      averageGrade: 78
    },
    {
      id: 3,
      title: 'Database Design - SQL Queries',
      course: 'Databases',
      dueDate: '2024-03-28',
      submissions: 23,
      totalStudents: 75,
      status: 'pending',
      averageGrade: 92
    },
    {
      id: 4,
      title: 'Web Development - React Components',
      course: 'Web Dev',
      dueDate: '2024-03-30',
      submissions: 56,
      totalStudents: 65,
      status: 'in-progress',
      averageGrade: 88
    }
  ],

  topPerformers: [
    {
      id: 1,
      name: 'Sarah Johnson',
      course: 'Computer Science',
      score: 98.5,
      grade: 'A+',
      avatar: 'https://i.pravatar.cc/150?img=1',
      trend: 'up'
    },
    {
      id: 2,
      name: 'Michael Chen',
      course: 'Data Science',
      score: 97.2,
      grade: 'A',
      avatar: 'https://i.pravatar.cc/150?img=2',
      trend: 'up'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      course: 'Software Engineering',
      score: 96.8,
      grade: 'A',
      avatar: 'https://i.pravatar.cc/150?img=3',
      trend: 'stable'
    },
    {
      id: 4,
      name: 'David Kim',
      course: 'Computer Science',
      score: 95.4,
      grade: 'A',
      avatar: 'https://i.pravatar.cc/150?img=4',
      trend: 'up'
    },
    {
      id: 5,
      name: 'Lisa Thompson',
      course: 'Data Science',
      score: 94.7,
      grade: 'A-',
      avatar: 'https://i.pravatar.cc/150?img=5',
      trend: 'down'
    }
  ],

  performanceData: {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
    classAverage: [75, 82, 78, 85, 88, 92],
    topPerformers: [88, 92, 89, 94, 96, 98],
    bottomPerformers: [62, 68, 65, 70, 72, 75]
  },

  subjectDistribution: {
    labels: ['Computer Science', 'Data Science', 'Software Engineering', 'Information Technology'],
    data: [45, 30, 25, 20],
    colors: ['#6366f1', '#10b981', '#f59e0b', '#ef4444']
  },

  allAssignments: [
    {
      id: 1,
      title: 'Binary Trees Implementation',
      subject: 'Data Structures',
      dueDate: '2024-03-25',
      submissions: 45,
      totalStudents: 60,
      averageGrade: 85,
      status: 'active'
    },
    {
      id: 2,
      title: 'Sorting Algorithms Comparison',
      subject: 'Algorithms',
      dueDate: '2024-03-23',
      submissions: 78,
      totalStudents: 80,
      averageGrade: 78,
      status: 'active'
    },
    {
      id: 3,
      title: 'SQL Complex Queries',
      subject: 'Databases',
      dueDate: '2024-03-28',
      submissions: 23,
      totalStudents: 75,
      averageGrade: 92,
      status: 'pending'
    },
    {
      id: 4,
      title: 'React Hooks Project',
      subject: 'Web Development',
      dueDate: '2024-03-30',
      submissions: 56,
      totalStudents: 65,
      averageGrade: 88,
      status: 'active'
    },
    {
      id: 5,
      title: 'Neural Networks Basics',
      subject: 'Machine Learning',
      dueDate: '2024-04-02',
      submissions: 34,
      totalStudents: 50,
      averageGrade: 91,
      status: 'pending'
    }
  ],

  students: [
    {
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah.j@university.edu',
      course: 'Computer Science',
      year: 3,
      averageScore: 98.5,
      assignmentsCompleted: 24,
      totalAssignments: 25,
      avatar: 'https://i.pravatar.cc/150?img=1'
    },
    {
      id: 2,
      name: 'Michael Chen',
      email: 'michael.c@university.edu',
      course: 'Data Science',
      year: 2,
      averageScore: 97.2,
      assignmentsCompleted: 22,
      totalAssignments: 25,
      avatar: 'https://i.pravatar.cc/150?img=2'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      email: 'emily.r@university.edu',
      course: 'Software Engineering',
      year: 4,
      averageScore: 96.8,
      assignmentsCompleted: 25,
      totalAssignments: 25,
      avatar: 'https://i.pravatar.cc/150?img=3'
    },
    {
      id: 4,
      name: 'David Kim',
      email: 'david.k@university.edu',
      course: 'Computer Science',
      year: 3,
      averageScore: 95.4,
      assignmentsCompleted: 23,
      totalAssignments: 25,
      avatar: 'https://i.pravatar.cc/150?img=4'
    },
    {
      id: 5,
      name: 'Lisa Thompson',
      email: 'lisa.t@university.edu',
      course: 'Data Science',
      year: 2,
      averageScore: 94.7,
      assignmentsCompleted: 21,
      totalAssignments: 25,
      avatar: 'https://i.pravatar.cc/150?img=5'
    }
  ]
};