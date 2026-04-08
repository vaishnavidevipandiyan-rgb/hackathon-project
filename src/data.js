const PLATFORM_DATA = {
  "employees": [
    {
      "employee_id": "EMP001",
      "name": "Alice Johnson",
      "current_role": "Junior Data Scientist",
      "skills": {
        "Python": 4,
        "SQL": 3,
        "Statistics": 3,
        "Machine Learning": 2
      },
      "performance_rating": 4.5,
      "experience_years": 2,
      "career_goals": ["Senior Data Scientist", "Machine Learning Engineer"],
      "completed_trainings": ["Data Science Bootcamp", "Advanced SQL"]
    },
    {
      "employee_id": "EMP002",
      "name": "Bob Smith",
      "current_role": "Backend Developer",
      "skills": {
        "Java": 4,
        "Spring Boot": 4,
        "SQL": 4,
        "Docker": 2
      },
      "performance_rating": 4.2,
      "experience_years": 3,
      "career_goals": ["Cloud Architect"],
      "completed_trainings": ["Java Masterclass"]
    }
  ],
  "roles": {
    "Senior Data Scientist": {
      "required_skills": {
        "Python": 5,
        "SQL": 4,
        "Statistics": 5,
        "Machine Learning": 4,
        "Cloud Computing": 3
      },
      "importance": {
        "Python": 1.0,
        "SQL": 0.8,
        "Statistics": 0.9,
        "Machine Learning": 1.0,
        "Cloud Computing": 0.7
      }
    },
    "Machine Learning Engineer": {
      "required_skills": {
        "Python": 5,
        "Machine Learning": 5,
        "Deep Learning": 4,
        "MLOps": 3
      },
      "importance": {
        "Python": 1.0,
        "Machine Learning": 1.0,
        "Deep Learning": 0.9,
        "MLOps": 0.8
      }
    },
    "Cloud Architect": {
      "required_skills": {
        "Cloud Computing": 5,
        "Docker": 4,
        "Kubernetes": 4,
        "Security": 4
      },
      "importance": {
        "Cloud Computing": 1.0,
        "Docker": 0.9,
        "Kubernetes": 0.9,
        "Security": 0.8
      }
    }
  },
  "courses": [
    {
      "id": "CRS001",
      "title": "Advanced Machine Learning with Python",
      "provider": "Coursera",
      "skills_covered": ["Machine Learning", "Python"],
      "level": "Intermediate",
      "relevance": 0.9
    },
    {
      "id": "CRS002",
      "title": "Deep Learning Specialization",
      "provider": "DeepLearning.AI",
      "skills_covered": ["Deep Learning", "Machine Learning"],
      "level": "Advanced",
      "relevance": 0.95
    },
    {
      "id": "CRS003",
      "title": "AWS Certified Solutions Architect",
      "provider": "Amazon Web Services",
      "skills_covered": ["Cloud Computing"],
      "level": "Intermediate",
      "relevance": 1.0
    },
    {
      "id": "CRS004",
      "title": "Kubernetes in Practice",
      "provider": "Udemy",
      "skills_covered": ["Kubernetes", "Docker"],
      "level": "Intermediate",
      "relevance": 0.85
    },
    {
      "id": "CRS005",
      "title": "MLOps with SageMaker",
      "provider": "ACloudGuru",
      "skills_covered": ["MLOps", "Cloud Computing"],
      "level": "Intermediate",
      "relevance": 0.9
    },
    {
      "id": "CRS006",
      "title": "Statistics for Data Science",
      "provider": "edX",
      "skills_covered": ["Statistics"],
      "level": "Beginner",
      "relevance": 0.8
    }
  ],
  "trends": {
    "trending_skills": [
      {
        "skill": "Generative AI",
        "growth": 0.8,
        "priority_boost": 0.5
      },
      {
        "skill": "Cloud Computing",
        "growth": 0.4,
        "priority_boost": 0.3
      },
      {
        "skill": "MLOps",
        "growth": 0.6,
        "priority_boost": 0.4
      },
      {
        "skill": "Kubernetes",
        "growth": 0.3,
        "priority_boost": 0.2
      }
    ]
  }
};
