export const PERSONAL_INFO = {
    name: "Pijus Chandro Roy",
    title: "ML DEVELOPER",
    location: "Dhaka",
    email: "pijusr795@gmail.com",
    phone: "01822977547",
    linkedin: "https://www.linkedin.com/in/pijus-chandro-roy-770b9338b",
    github: "https://github.com/pijushroy35"
};

export const PROFILE = "Detail-oriented Data Science enthusiast with a bachelor's degree in a related field and strong foundation in statistics, machine learning, and data analysis. Skilled in Python, SQL, data preprocessing, and building predictive models to derive meaningful insights.";

export const EDUCATION = {
    university: "Daffodil International University",
    location: "Dhaka, Bangladesh",
    degree: "Bachelor of Engineering in Software Engineering",
    duration: "2022 – 2026",
    highlights: [
        "Among the top 5% of the batch",
        "Relevant coursework in Data Science, ML, etc."
    ]
};

export const SKILLS = {
    technical: ["SQL", "Python", "Statistics", "ETL", "Data Visualization", "AI Automation", "Machine Learning", "NLP"],
    tools: ["GCP", "AWS", "VS Code", "Tableau", "Power BI", "Excel", "GA4"]
};

export const PROJECTS = [{
        id: 1,
        title: "Sales Forecasting System",
        subtitle: "Time Series Analysis",
        duration: "Feb 2024 – Apr 2024",
        description: [
            "Developed a time-series forecasting model to predict future sales trends using historical data.",
            "Implemented ARIMA, SARIMA, and Prophet for trend/seasonality detection and model comparison.",
            "Achieved strong forecasting performance, enabling better business planning and inventory management."
        ],
        tags: ["Time Series", "ARIMA", "SARIMA", "Prophet", "Python"]
    },
    {
        id: 2,
        title: "Customer Churn Prediction",
        subtitle: "Classification Model",
        duration: "Aug 2025 – Nov 2025",
        description: [
            "Analyzed telecom customer data to identify churn behavior and built a predictive classification model.",
            "Applied EDA, feature selection, logistic regression, random forest, and handled data imbalance using SMOTE.",
            "Improved churn prediction accuracy by 18%, helping identify high-risk customers early."
        ],
        tags: ["Classification", "Random Forest", "SMOTE", "Python", "Machine Learning"]
    },
    {
        id: 3,
        title: "Face Detection System",
        subtitle: "OpenCV + Haar Cascade",
        duration: "Feb 2025 – Apr 2025",
        description: [
            "Developed a real-time face detection system using Haar Cascade Classifiers and OpenCV for video stream processing.",
            "Preprocessed frames, applied grayscale conversion, and optimized detection using scale factor and mi Neighbors tuning.",
            "Achieved 95% detection accuracy in real-time, suitable for attendance and surveillance applications."
        ],
        tags: ["Computer Vision", "OpenCV", "Haar Cascade", "Python", "Real-time Processing"]
    }
];

export const ACHIEVEMENTS = [{
        id: 1,
        title: "GitHub Community Leader",
        description: "Built a 2,500+ member Image Processing community on GitHub for collaborative learning."
    },
    {
        id: 2,
        title: "Face Recognition System",
        description: "Implemented a Face Recognition Attendance System with 95% accuracy for classroom management."
    },
    {
        id: 3,
        title: "AWS Certified",
        description: "Earned AWS certificates demonstrating cloud computing expertise."
    },
    {
        id: 4,
        title: "Goedu Certified",
        description: "Completed Goedu certification programs in relevant technologies."
    }
];

export const NAVIGATION = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" }
];