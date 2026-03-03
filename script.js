// 运动伤害维基网站 - 主JavaScript文件

// 多语言翻译
const translations = {
    zh: {
        // Header & Navigation
        logoText: '运动伤害维基',
        guest: '访客',
        login: '登录',
        logout: '退出',
        home: '首页',
        injuries: '伤害类型',
        symptomChecker: '症状检查',
        community: '社区',
        contact: '联系我们',
        
        // Hero
        heroTitle: '欢迎来到运动伤害维基',
        heroSubtitle: '您的运动伤害综合指南：了解伤害类型、治疗方案和预防方法',
        searchPlaceholder: '搜索伤害类型、症状...',
        search: '搜索',
        viewCatalog: '查看伤害目录',
        
        // Featured Content
        featuredContent: '特色内容',
        injuryTypes: '伤害类型',
        injuryTypesDesc: '了解常见的运动伤害类型、症状及其原因。',
        symptomCheckDesc: '根据症状识别可能的伤害类型，并获得适当的治疗建议。',
        learnMore: '了解更多',
        
        // Injuries Page
        injuriesPageTitle: '伤害类型',
        injuriesPageDesc: '了解常见的运动伤害类型、症状及其原因',
        filterAll: '全部',
        filterMuscle: '肌肉伤害',
        filterJoint: '关节伤害',
        filterBone: '骨骼伤害',
        filterTendon: '肌腱伤害',
        sortByName: '按名称排序 (A-Z)',
        sortByNameDesc: '按名称排序 (Z-A)',
        sortBySeverity: '按严重程度排序',
        sortByRecovery: '按恢复时间排序',
        
        // Injury Card
        symptoms: '症状',
        causes: '常见原因',
        severity: '严重程度',
        recovery: '恢复时间',
        description: '描述',
        prevention: '预防方法',
        recommendations: '建议',
        references: '参考资料',
        
        // Symptom Checker
        checkerTitle: '症状检查器',
        checkerDesc: '根据症状识别可能的伤害类型，并获得适当的治疗建议',
        selectBodyPart: '选择部位',
        selectBodyPartQ: '哪个部位感到不适？',
        selectSymptoms: '选择症状',
        selectSymptomsQ: '选择您的症状',
        possibleInjuries: '可能的伤害类型',
        step1: '选择部位',
        step2: '选择症状',
        step3: '查看结果',
        previousStep: '上一步',
        nextStep: '下一步',
        reselectSymptoms: '重新选择症状',
        restart: '重新开始',
        selectSymptomWarning: '请至少选择一个症状',
        noMatchingInjuries: '未找到匹配的伤害类型',
        noMatchingDesc: '根据您选择的症状，未能在数据库中匹配到相应的伤害类型。',
        suggestions: '建议:',
        restObserve: '休息观察24-48小时',
        consultDoctor: '如果症状加重，请及时就医',
        useRice: '尝试使用RICE原则进行初步处理',
        matchScore: '匹配度',
        matchedSymptoms: '匹配的症状',
        recommendations: '建议',
        stopActivity: '立即停止运动，避免进一步伤害',
        viewDetails: '查看详细信息',
        
        // Body Parts
        knee: '膝盖',
        ankle: '脚踝',
        shoulder: '肩膀',
        elbow: '手肘',
        wrist: '手腕',
        back: '背部',
        thigh: '大腿',
        calf: '小腿',
        
        // Categories
        muscle: '肌肉伤害',
        joint: '关节伤害',
        bone: '骨骼伤害',
        tendon: '肌腱伤害',
        
        // Severity
        low: '轻度',
        medium: '中度',
        high: '重度',
        
        // Community Page
        communityTitle: '社区',
        communityDesc: '与其他运动爱好者交流经验，分享康复故事',
        communityForum: '社区论坛',
        hotDiscussions: '热门讨论',
        kneeRecovery: '膝关节康复经验分享',
        ankleSprain: '如何预防篮球运动中的脚踝扭伤？',
        swimmerShoulder: '游泳肩的治疗和恢复',
        marathonInjury: '马拉松训练中的常见伤害预防',
        runner: '跑步爱好者',
        coachTip: '篮球教练',
        swimmer: '游泳运动员',
        marathoner: '马拉松跑者',
        author: '作者',
        replies: '回复',
        lastActivity: '最后活动',
        twoHoursAgo: '2小时前',
        oneDayAgo: '1天前',
        twoDaysAgo: '2天前',
        threeDaysAgo: '3天前',
        
        // Contact Page
        contactTitle: '联系我们',
        contactDesc: '有问题或建议？请随时联系我们',
        name: '姓名',
        email: '电子邮件',
        subject: '主题',
        message: '消息',
        send: '发送消息',
        otherContact: '其他联系方式',
        phone: '+86 400-123-4567',
        address: '北京市朝阳区运动健康中心',
        
        // Footer
        footerDesc: '您的运动伤害综合指南，提供全面的伤害信息、治疗方案和预防方法。',
        quickLinks: '快速链接',
        resources: '资源',
        subscribe: '订阅我们的通讯',
        subscribeDesc: '获取最新的运动伤害预防和治疗资讯。',
        emailPlaceholder: '您的电子邮箱',
        subscribeBtn: '订阅',
        copyright: '保留所有权利.',
        privacy: '隐私政策',
        
        // Modal / Auth
        userLogin: '用户登录',
        username: '用户名',
        password: '密码',
        noAccount: '还没有账号？',
        register: '立即注册',
        signUp: '注册',
        hasAccount: '已有账号？',
        signIn: '立即登录',
        confirmPassword: '确认密码',
        
        // Messages
        fillAllFields: '请填写所有必填字段',
        passwordMismatch: '两次输入的密码不一致',
        invalidEmail: '请输入有效的电子邮件地址',
        searchKeyword: '请输入搜索关键词',
        resultsFound: '找到',
        result: '个结果:',
        noResults: '未找到相关结果。请尝试其他关键词。',
        thankYou: '感谢',
        feedback: '的反馈！\n我们已收到您的消息，会在24小时内回复。',
        thankYouEmail: '感谢订阅！\n我们已向',
        confirmEmail: '发送确认邮件。',
        welcomeBack: '欢迎回来，',
        registrationSuccess: '注册成功！请登录。',
        logoutConfirm: '确定要退出登录吗？',
        logoutSuccess: '您已成功退出登录',
        languageChanged: '语言已切换为',
        privacyPolicy: '隐私政策',
        privacyContent: '我们非常重视您的隐私。我们只会收集必要的个人信息来提供更好的服务。\n\n我们承诺：\n1. 不会出售您的个人信息\n2. 采取合理的安全措施保护您的数据\n3. 仅在必要时与第三方共享数据\n\n如有任何问题，请联系 support@sportsinjurywiki.com'
    },
    en: {
        // Header & Navigation
        logoText: 'Sports Injury Wiki',
        guest: 'Guest',
        login: 'Login',
        logout: 'Logout',
        home: 'Home',
        injuries: 'Injury Types',
        symptomChecker: 'Symptom Checker',
        community: 'Community',
        contact: 'Contact Us',
        
        // Hero
        heroTitle: 'Welcome to Sports Injury Wiki',
        heroSubtitle: 'Your comprehensive guide to sports injuries: learn about injury types, treatment options, and prevention methods',
        searchPlaceholder: 'Search injury types, treatment methods, first aid...',
        search: 'Search',
        viewCatalog: 'View Injury Catalog',
        // Featured Content
        featuredContent: 'Featured Content',
        injuryTypes: 'Injury Types',
        injuryTypesDesc: 'Learn about common sports injuries, symptoms, and their causes.',
        symptomCheckDesc: 'Identify possible injury types based on your symptoms and receive appropriate treatment recommendations.',
        learnMore: 'Learn More',
        
        // Injuries Page
        injuriesPageTitle: 'Injury Types',
        injuriesPageDesc: 'Learn about common sports injuries, symptoms, and their causes',
        filterAll: 'All',
        filterMuscle: 'Muscle Injuries',
        filterJoint: 'Joint Injuries',
        filterBone: 'Bone Injuries',
        filterTendon: 'Tendon Injuries',
        sortByName: 'Sort by Name (A-Z)',
        sortByNameDesc: 'Sort by Name (Z-A)',
        sortBySeverity: 'Sort by Severity',
        sortByRecovery: 'Sort by Recovery Time',
        
        // Injury Card
        symptoms: 'Symptoms',
        causes: 'Common Causes',
        severity: 'Severity',
        recovery: 'Recovery Time',
        description: 'Description',
        prevention: 'Prevention',
        recommendations: 'Recommendations',
        references: 'References',
        
        // Symptom Checker
        checkerTitle: 'Symptom Checker',
        checkerDesc: 'Identify possible injury types based on symptoms and receive appropriate treatment recommendations',
        selectBodyPart: 'Select Body Part',
        selectBodyPartQ: 'Which body part is uncomfortable?',
        selectSymptoms: 'Select Symptoms',
        selectSymptomsQ: 'Select your symptoms',
        possibleInjuries: 'Possible Injury Types',
        step1: 'Select Body Part',
        step2: 'Select Symptoms',
        step3: 'View Results',
        previousStep: 'Previous',
        nextStep: 'Next',
        reselectSymptoms: 'Reselect Symptoms',
        restart: 'Restart',
        selectSymptomWarning: 'Please select at least one symptom',
        noMatchingInjuries: 'No matching injury types found',
        noMatchingDesc: 'Based on your selected symptoms, we could not find corresponding injury types in the database.',
        suggestions: 'Suggestions:',
        restObserve: 'Rest and observe for 24-48 hours',
        consultDoctor: 'If symptoms worsen, consult a healthcare professional',
        useRice: 'Try using RICE principle for initial treatment',
        matchScore: 'Match Score',
        matchedSymptoms: 'Matched Symptoms',
        recommendations: 'Recommendations',
        stopActivity: 'Stop activity immediately to prevent further injury',
        viewDetails: 'View Detailed Information',
        
        // Body Parts
        knee: 'Knee',
        ankle: 'Ankle',
        shoulder: 'Shoulder',
        elbow: 'Elbow',
        wrist: 'Wrist',
        back: 'Back',
        thigh: 'Thigh',
        calf: 'Calf',
        
        // Categories
        muscle: 'Muscle Injuries',
        joint: 'Joint Injuries',
        bone: 'Bone Injuries',
        tendon: 'Tendon Injuries',
        
        // Severity
        low: 'Minor',
        medium: 'Moderate',
        high: 'Severe',
        
        // Community Page
        communityTitle: 'Community',
        communityDesc: 'Exchange experiences with other sports enthusiasts and share recovery stories',
        communityForum: 'Community Forum',
        hotDiscussions: 'Hot Discussions',
        kneeRecovery: 'Knee Recovery Experience Sharing',
        ankleSprain: 'How to Prevent Ankle Sprains in Basketball?',
        swimmerShoulder: 'Swimmer\'s Shoulder Treatment and Recovery',
        marathonInjury: 'Common Injury Prevention in Marathon Training',
        runner: 'Running Enthusiast',
        coachTip: 'Basketball Coach',
        swimmer: 'Swimmer',
        marathoner: 'Marathon Runner',
        author: 'Author',
        replies: 'Replies',
        lastActivity: 'Last Activity',
        twoHoursAgo: '2 hours ago',
        oneDayAgo: '1 day ago',
        twoDaysAgo: '2 days ago',
        threeDaysAgo: '3 days ago',
        
        // Contact Page
        contactTitle: 'Contact Us',
        contactDesc: 'Have questions or suggestions? Feel free to contact us',
        name: 'Name',
        email: 'Email',
        subject: 'Subject',
        message: 'Message',
        send: 'Send Message',
        otherContact: 'Other Contact Methods',
        phone: '+1 (555) 123-4567',
        address: 'Sports Health Center, Chaoyang District, Beijing',
        
        // Footer
        footerDesc: 'Your comprehensive guide to sports injuries, providing comprehensive injury information, treatment options, and prevention methods.',
        quickLinks: 'Quick Links',
        resources: 'Resources',
        subscribe: 'Subscribe to Our Newsletter',
        subscribeDesc: 'Get the latest information about sports injury prevention and treatment.',
        emailPlaceholder: 'Your email address',
        subscribeBtn: 'Subscribe',
        copyright: 'All rights reserved.',
        privacy: 'Privacy Policy',
        
        // Modal / Auth
        userLogin: 'User Login',
        username: 'Username',
        password: 'Password',
        noAccount: 'Don\'t have an account?',
        register: 'Sign Up Now',
        signUp: 'Sign Up',
        hasAccount: 'Already have an account?',
        signIn: 'Sign In Now',
        confirmPassword: 'Confirm Password',
        
        // Messages
        fillAllFields: 'Please fill in all required fields',
        passwordMismatch: 'Passwords do not match',
        invalidEmail: 'Please enter a valid email address',
        searchKeyword: 'Please enter a search keyword',
        resultsFound: 'Found',
        result: 'result(s):',
        noResults: 'No results found. Please try other keywords.',
        thankYou: 'Thank you',
        feedback: 'for your feedback!\nWe have received your message and will reply within 24 hours.',
        thankYouEmail: 'Thank you for subscribing!\nWe have sent a confirmation email to',
        confirmEmail: '.',
        welcomeBack: 'Welcome back, ',
        registrationSuccess: 'Registration successful! Please log in.',
        logoutConfirm: 'Are you sure you want to log out?',
        logoutSuccess: 'You have successfully logged out',
        languageChanged: 'Language switched to',
        privacyPolicy: 'Privacy Policy',
        privacyContent: 'We value your privacy. We only collect necessary personal information to provide better services.\n\nWe commit to:\n1. Not selling your personal information\n2. Taking reasonable security measures to protect your data\n3. Sharing data with third parties only when necessary\n\nFor any questions, please contact support@sportsinjurywiki.com'
    }
};

// 应用状态
const AppState = {
    currentUser: null,
    currentPage: 'home',
    searchResults: [],
    selectedBodyPart: null,
    selectedSymptoms: [],
    injuriesData: [],
    currentInjuryFilter: 'all',
    currentLanguage: 'zh',
    // 导航历史相关
    pageHistory: ['home'],  // 记录访问过的页面
    historyIndex: 0  // 当前在历史中的位置
};

// 翻译帮助函数
function t(key) {
    return translations[AppState.currentLanguage][key] || translations['zh'][key] || key;
}

// 伤害数据（包含中英文）
const injuriesDatabase = [
    {
        id: 1,
        name: {zh: "膝关节扭伤", en: "Knee Ligament Sprain"},
        category: "joint",
        bodyPart: "knee",
        symptoms: {zh: ["疼痛", "肿胀", "活动受限", "关节不稳"], en: ["Pain", "Swelling", "Limited mobility", "Joint instability"]},
        levelDetail: {
            zh: {
                light: "轻度：关节轻微疼痛，活动时加重，肿胀不明显。",
                medium: "中度：疼痛明显，关节肿胀，活动受限。",
                severe: "重度：剧烈疼痛，关节大幅肿胀，无法活动，完全失去稳定性。"
            },
            en: {
                light: "Mild: Mild joint pain, worse with activity, minimal swelling.",
                medium: "Moderate: Obvious pain, joint swelling, limited movement.",
                severe: "Severe: Severe pain, significant swelling, inability to move, complete loss of stability."
            }
        },
        firstAid: {zh: ["休息", "冰敷", "加压", "抬高"], en: ["Rest", "Ice", "Compression", "Elevation"]},
        recoveryTime: {zh: "2-6周", en: "2-6 weeks"},
        severity: "medium",
        description: {zh: "膝关节周围韧带过度拉伸或撕裂造成的伤害", en: "Ligament damage around the knee joint caused by overstretching or tearing"},
        prevention: {
            zh: [
                "强化腿部肌肉：进行股四头肌和腘绳肌训练，增强膝关节稳定性。",
                "注意着地技术：跳跃或奔跑时保持正确的着地姿势。",
                "穿戴合适护具：运动时戴上膝盖护具，提供额外支撑。"
            ],
            en: [
                "Strengthen leg muscles: Perform quadriceps and hamstring training to enhance knee stability.",
                "Proper landing technique: Maintain correct landing form when jumping or running.",
                "Wear protective gear: Use knee braces during sports for additional support."
            ]
        },
        references: {
            zh: [
                {title: "Mayo Clinic. 膝关节扭伤 - 诊断与治疗", url: "https://www.mayoclinic.org/diseases-conditions/sprains-strains/symptoms-causes/syc-20373999"}
            ],
            en: [
                {title: "Mayo Clinic. Knee Sprain - Diagnosis and Treatment", url: "https://www.mayoclinic.org/diseases-conditions/sprains-strains/symptoms-causes/syc-20373999"}
            ]
        }
    },
    {
        id: 2,
        name: {zh: "肌肉拉伤", en: "Muscle Strain"},
        category: "muscle",
        bodyPart: "thigh",
        symptoms: {zh: ["剧烈疼痛", "肌肉痉挛", "无力感", "局部肿胀"], en: ["Severe pain", "Muscle spasms", "Weakness", "Local swelling"]},
        levelDetail: {
            zh: {
                light: "轻度：局部疼痛、按压痛，肌肉紧张或抽筋，活动时加重 → 少数肌纤维撕裂。",
                medium: "中度：疼痛明显，有肿胀或淤青，肌肉收缩无力 → 较多肌纤维部分断裂。",
                severe: "重度：受伤瞬间有撕裂感或听到断裂声，剧痛，无法活动，断裂处可摸到凹陷 → 肌肉完全断裂。"
            },
            en: {
                light: "Mild: Local pain and tenderness, muscle tightness or cramping, pain with activity → minor muscle fiber tears.",
                medium: "Moderate: Obvious pain with swelling or bruising, weak muscle contractions → partial muscle fiber rupture.",
                severe: "Severe: Sudden tearing sensation with audible snap, severe pain, inability to move, depression at tear site → complete muscle rupture."
            }
        },
        firstAid: {zh: ["停止运动", "冰敷3-5次/天，每次15-20分钟", "用弹性绷带包扎", "将患肢抬高"], en: ["Stop activity", "Ice 3-5 times per day, 15-20 min each", "Compression bandage", "Elevate limb"]},
        recoveryTime: {zh: "1-4周", en: "1-4 weeks"},
        severity: "low",
        description: {zh: "肌肉纤维过度拉伸导致的微小撕裂，常见于大腿后侧和小腿", en: "Muscle fiber tears from overstretching, common in hamstring and calf"},
        prevention: {
            zh: [
                "充分热身：运动前做好动态拉伸，提高肌肉温度。",
                "量力而行：避免突然加大运动强度或负荷，疲劳时注意休息。",
                "加强力量：针对性强化易伤肌肉（如大腿后群），提高肌肉弹性。"
            ],
            en: [
                "Proper warm-up: Do dynamic stretching before exercise to raise muscle temperature.",
                "Gradual progression: Avoid sudden increases in intensity or load; rest when fatigued.",
                "Strength training: Target vulnerable muscle groups and improve muscle elasticity."
            ]
        },
        references: {
            zh: [
                {title: "中国医药信息查询平台. 肌肉拉伤", url: "https://s.dayi.org.cn/mip/s/disease/1156819.html"},
                {title: "丁香医生. 肌肉拉伤", url: "https://m.dxy.com/disease/10512/detail"}
            ],
            en: [
                {title: "Chinese Medical Information Query Platform. Muscle Strain", url: "https://s.dayi.org.cn/mip/s/disease/1156819.html"},
                {title: "DXY. Muscle Strain", url: "https://m.dxy.com/disease/10512/detail"}
            ]
        }
    },
    {
        id: 3,
        name: {zh: "踝关节扭伤", en: "Ankle Sprain"},
        category: "joint",
        bodyPart: "ankle",
        symptoms: {zh: ["剧烈疼痛", "肿胀", "淤血", "无法承重"], en: ["Severe pain", "Swelling", "Bruising", "Unable to bear weight"]},
        levelDetail: {
            zh: {
                light: "轻度（1度）：能走路，有点肿，轻微疼 → 韧带轻微拉伤。",
                medium: "中度（2度）：走路痛，肿得大，有淤青 → 韧带部分撕裂。",
                severe: "重度（3度）：站不住，疼得厉害，脚踝感觉'散了' → 韧带完全断裂或骨折。"
            },
            en: {
                light: "Mild: Can walk with slight swelling and minor pain → minor ligament strain.",
                medium: "Moderate: Walking is painful, significant swelling and bruising → partial ligament tear.",
                severe: "Severe: Unable to stand, intense pain, ankle feels unstable → complete ligament rupture or fracture."
            }
        },
        firstAid: {zh: [
            "保护：停止运动，别让脚再受力，严重的找拐杖或护具。",
            "适当活动：在不痛的前提下，稍微活动脚趾或轻微负重（防僵硬）。",
            "冰敷：立刻冰敷，每天3-5次，每次15-20分钟（毛巾包着，防止冻伤）。",
            "加压：用绷带从脚趾往上缠，松紧适度，帮助消肿。",
            "抬高：躺着时把脚垫高，高于心脏，睡觉也垫着。"
        ], en: [
            "Protection: Stop activity and prevent weight-bearing; use crutches if severe.",
            "Gentle activity: Do light toe movement or minor weight-bearing if painless (prevent stiffness).",
            "Ice: Apply ice immediately, 3-5 times daily, 15-20 minutes each (wrap with towel to prevent frostbite).",
            "Compression: Wrap with bandage from toes upward, maintain appropriate tightness to reduce swelling.",
            "Elevation: Keep foot elevated above heart level when lying down and during sleep."
        ]},
        recoveryTime: {zh: "3-8周", en: "3-8 weeks"},
        severity: "medium",
        description: {zh: "踝关节韧带损伤，常见于篮球、跑步等运动", en: "Ankle ligament injury common in basketball, running, and other sports"},
        prevention: {
            zh: [
                "练力量：用弹力带勾脚、翻脚，强化脚踝周围肌肉。",
                "练平衡：没事单腿站着刷牙，闭眼试试，练脚踝的'反应速度'。",
                "选对鞋：打球穿高帮，跑步穿专业鞋，有旧伤戴个护踝。"
            ],
            en: [
                "Strengthen: Use resistance bands for foot flexion/inversion exercises to strengthen ankle muscles.",
                "Balance training: Practice single-leg standing with eyes closed to improve ankle responsiveness.",
                "Proper footwear: Wear high-top shoes for basketball, professional running shoes, and ankle supports for previous injuries."
            ]
        },
        references: {
            zh: [
                {title: "Mayo Clinic. 踝关节扭伤 - 诊断与治疗", url: "https://www.mayoclinic.org/zh-hans/diseases-conditions/sprained-ankle/diagnosis-treatment/drc-20353231"},
                {title: "Mayo Clinic. 踝关节扭伤 - 症状与病因", url: "https://www.mayoclinic.org/zh-hans/diseases-conditions/sprained-ankle/symptoms-causes/syc-20353225"},
                {title: "徐州市康复医院. 康复治疗课堂（十九）：科学恢复，重获稳健步伐", url: "http://www.xzskfyy.com/view_8190.html"}
            ],
            en: [
                {title: "Mayo Clinic. Ankle Sprain - Diagnosis and Treatment", url: "https://www.mayoclinic.org/diseases-conditions/sprained-ankle/diagnosis-treatment/drc-20353231"},
                {title: "Mayo Clinic. Ankle Sprain - Symptoms and Causes", url: "https://www.mayoclinic.org/diseases-conditions/sprained-ankle/symptoms-causes/syc-20353225"},
                {title: "Xuzhou Rehabilitation Hospital. Rehabilitation Course: Scientific Recovery and Stable Steps", url: "http://www.xzskfyy.com/view_8190.html"}
            ]
        }
    },
    {
        id: 4,
        name: {zh: "网球肘", en: "Tennis Elbow"},
        category: "tendon",
        bodyPart: "elbow",
        symptoms: {zh: ["肘部外侧疼痛", "握力减弱", "前臂酸痛"], en: ["Outer elbow pain", "Reduced grip strength", "Forearm soreness"]},
        levelDetail: {
            zh: {
                light: "轻度（1度）：肘关节外侧轻微疼痛，劳累后加重，休息可缓解。",
                medium: "中度（2度）：疼痛持续，握拳、伸腕、提重物时（如拧毛巾、端杯子）疼痛明显，握力减弱。",
                severe: "重度（3度）：静息痛，甚至影响睡眠，前臂放射性疼痛，活动严重受限。"
            },
            en: {
                light: "Mild (Grade 1): Mild outer elbow pain, worsens with fatigue, relieved by rest.",
                medium: "Moderate (Grade 2): Persistent pain, obvious pain with gripping, wrist extension or lifting objects (such as wringing towels, holding cups), reduced grip strength.",
                severe: "Severe (Grade 3): Pain at rest, even affecting sleep, radiating forearm pain, severely limited activity."
            }
        },
        firstAid: {zh: [
            "休息/制动：立即停止引起疼痛的活动（如打球、提重物）。",
            "冰敷：疼痛最明显处冰敷15-20分钟，每日多次。",
            "使用护具：可佩戴网球肘带（加压带），限制肌肉过度收缩。"
        ], en: [
            "Rest/Immobilization: Stop activities causing pain immediately (such as playing tennis, lifting heavy objects).",
            "Ice: Apply ice to the most painful area for 15-20 minutes, multiple times daily.",
            "Protective equipment: Wear a tennis elbow strap (compression band) to limit excessive muscle contraction."
        ]},
        recoveryTime: {zh: "6-12周", en: "6-12 weeks"},
        severity: "medium",
        description: {zh: "前臂伸肌肌腱发炎，常见于网球、高尔夫等需要重复伸腕的活动", en: "Inflammation of forearm extensor tendons, common in tennis, golf, and other activities requiring repetitive wrist extension"},
        prevention: {
            zh: [
                "避免反复用力：减少长时间重复的伸腕、前臂旋转动作（如打网球、刷漆、拧东西）。",
                "强化前臂肌肉：进行前臂伸肌的拉伸和力量训练（如捏网球、弹力带练习）。",
                "纠正技术动作：运动时保持正确姿势，避免手腕过度发力。",
                "工作间歇休息：长时间工作后注意放松手臂。"
            ],
            en: [
                "Avoid repetitive force: Reduce long-term repetitive wrist extension and forearm rotation movements (such as playing tennis, painting, wringing).",
                "Strengthen forearm muscles: Perform stretching and strength training of forearm extensors (such as ball squeezing, resistance band exercises).",
                "Correct technique: Maintain proper posture during activities, avoid excessive wrist force.",
                "Work interval rest: Relax arms after prolonged work."
            ]
        },
        references: {
            zh: [
                {title: "腾讯医典. 肱骨外上髁炎（网球肘）", url: "https://h5.baike.qq.com/mobile/search_overview_detail.html?id=tx00067000fmrhat"},
                {title: "Mayo Clinic. 网球肘 - 诊断与治疗", url: "https://www.mayoclinic.org/diseases-conditions/tennis-elbow/symptoms-causes/syc-20351987"}
            ],
            en: [
                {title: "Tencent Medical Encyclopedia. Lateral epicondylitis (Tennis Elbow)", url: "https://h5.baike.qq.com/mobile/search_overview_detail.html?id=tx00067000fmrhat"},
                {title: "Mayo Clinic. Tennis Elbow - Diagnosis and Treatment", url: "https://www.mayoclinic.org/diseases-conditions/tennis-elbow/symptoms-causes/syc-20351987"}
            ]
        }
    },
    {
        id: 5,
        name: {zh: "跟腱炎", en: "Achilles Tendinitis"},
        category: "tendon",
        bodyPart: "ankle",
        symptoms: {zh: ["脚跟上方疼痛", "早晨僵硬", "活动时疼痛", "肿胀"], en: ["Pain above heel", "Morning stiffness", "Pain with activity", "Swelling"]},
        levelDetail: {
            zh: {
                acute: "急性期：运动或行走时跟腱处疼痛、肿胀，按压痛明显。",
                chronic: "慢性期：晨起或休息后跟腱僵硬、疼痛，活动后稍缓解但长时间运动加重，跟腱增厚或有硬结。"
            },
            en: {
                acute: "Acute: Pain and swelling of Achilles tendon during activity, tenderness on palpation.",
                chronic: "Chronic: Morning stiffness and pain, slight relief with activity but worsens with prolonged exercise, tendon thickening or nodules."
            }
        },
        firstAid: {zh: [
            "休息：减少跑跳等加重跟腱负担的活动。",
            "冰敷：急性疼痛肿胀期冰敷跟腱处，每次15分钟。",
            "选择合适的鞋：避免鞋帮过软或过硬，必要时使用足跟垫。"
        ], en: [
            "Rest: Reduce running and jumping to ease Achilles tension.",
            "Ice: Apply ice during acute pain and swelling, 15 minutes per session.",
            "Proper footwear: Avoid too-soft or too-hard shoes; use heel pads if needed."
        ]},
        recoveryTime: {zh: "4-12周", en: "4-12 weeks"},
        severity: "medium",
        description: {zh: "跟腱发炎，常见于跑步、跳跃类运动", en: "Achilles tendon inflammation, common in running and jumping sports"},
        prevention: {
            zh: [
                "循序渐进：避免突然增加运动强度或距离。",
                "离心训练：进行规范的跟腱离心训练（如台阶踮脚下放），是预防和康复的关键。",
                "充分热身：运动前充分拉伸小腿三头肌。",
                "控制体重：减轻体重可减少跟腱负荷。"
            ],
            en: [
                "Gradual progression: Avoid sudden increases in exercise intensity or distance.",
                "Eccentric training: Regular Achilles eccentric exercises (heel lowering on steps) are key for prevention and recovery.",
                "Proper warm-up: Thoroughly stretch calf muscles before exercise.",
                "Weight management: Reducing body weight decreases Achilles load."
            ]
        },
        references: {
            zh: [
                {title: "Mayo Clinic. 跟腱炎 - 诊断与治疗", url: "https://www.mayoclinic.org/diseases-conditions/achilles-tendinitis/symptoms-causes/syc-20369020"}
            ],
            en: [
                {title: "Mayo Clinic. Achilles Tendinitis - Diagnosis and Treatment", url: "https://www.mayoclinic.org/diseases-conditions/achilles-tendinitis/diagnosis-treatment/drc-20369019"}
            ]
        }
    },
    {
        id: 6,
        name: {zh: "肩袖损伤", en: "Rotator Cuff Injury"},
        category: "tendon",
        bodyPart: "shoulder",
        symptoms: {zh: ["肩部疼痛", "夜间痛", "活动范围受限", "力量减弱"], en: ["Shoulder pain", "Nighttime pain", "Reduced range of motion", "Weakness"]},
        levelDetail: {
            zh: {
                light: "轻度：肩关节外侧疼痛，特别是上举或外展时（过顶位活动），可能有夜间痛。",
                medium: "中度：疼痛持续，夜间痛影响睡眠，上举无力，活动受限（主动活动受限但被动活动尚可）。",
                severe: "重度：肌腱完全撕裂，肩部无力感明显，无法完成上举动作，可见肌肉萎缩。"
            },
            en: {
                light: "Mild: Outer shoulder pain, especially with overhead motion, possible nighttime pain.",
                medium: "Moderate: Persistent pain affecting sleep, weakness with overhead motion, limited active range but passive motion preserved.",
                severe: "Severe: Complete tendon rupture, marked weakness, inability to lift arm, visible muscle atrophy."
            }
        },
        firstAid: {zh: [
            "急性期制动：停止所有引发疼痛的动作，严重时用三角巾悬吊患肢。",
            "冰敷：肩关节前外侧冰敷，每次15-20分钟，每日数次，减轻炎症。",
            "及时就医：持续疼痛或活动受限需就医检查（如MRI），明确损伤程度。"
        ], en: [
            "Immobilization: Stop all pain-causing movements; use sling for severe cases.",
            "Ice: Apply to anterior shoulder, 15-20 minutes multiple times daily to reduce inflammation.",
            "Seek medical care: Persistent pain or limited motion requires imaging (MRI) to assess severity."
        ]},
        recoveryTime: {zh: "6-16周", en: "6-16 weeks"},
        severity: "high",
        description: {zh: "肩部旋转肌群肌腱损伤", en: "Damage to the rotator cuff tendons in the shoulder"},
        prevention: {
            zh: [
                "强化肩袖肌群：进行肩袖稳定性训练（如弹力带内外旋）。",
                "避免过度过顶：避免长期重复过顶动作（如打羽毛球、游泳），注意肌肉平衡。",
                "保持正确姿势：避免长时间耸肩或圆肩，注意肩部保暖。"
            ],
            en: [
                "Strengthen rotator cuff: Perform stability training with resistance bands.",
                "Limit overhead activity: Avoid repetitive overhead motions; maintain muscle balance.",
                "Correct posture: Avoid prolonged shoulder shrugging or rounding; keep shoulder warm."
            ]
        },
        references: {
            zh: [
                {title: "中国医药信息查询平台. 肩袖损伤", url: "https://s.dayi.org.cn/mip/s/disease/1157750.html"}
            ],
            en: [
                {title: "Chinese Medical Information Query Platform. Rotator Cuff Injury", url: "https://s.dayi.org.cn/mip/s/disease/1157750.html"}
            ]
        }
    },
    {
        id: 7,
        name: {zh: "前交叉韧带损伤", en: "Anterior Cruciate Ligament (ACL) Injury"},
        category: "joint",
        bodyPart: "knee",
        symptoms: {
            zh: ["剧烈疼痛", "膝盖肿胀", "关节不稳", "无法承重", "听到'砰'声", "活动受限"],
            en: ["Severe pain", "Knee swelling", "Joint instability", "Unable to bear weight", "Popping sound", "Limited mobility"]
        },
        levelDetail: {
            zh: {
                light: "轻度：韧带轻微拉伤，关节轻微疼痛，尚能行走。",
                medium: "中度：部分撕裂，受伤时常听到'砰'声，关节肿胀、疼痛，活动受限。",
                severe: "重度：完全断裂，剧痛，关节迅速肿胀（血肿），感觉膝盖'错位'或'不稳'，无法承重。"
            },
            en: {
                light: "Mild: Ligament slightly stretched, mild pain, able to walk.",
                medium: "Moderate: Partial tear, popping sound, joint swelling and pain, limited movement.",
                severe: "Severe: Complete rupture, severe pain, rapid swelling, feeling of instability, inability to bear weight."
            }
        },
        firstAid: {zh: [
            "立即制动：停止一切活动，避免膝关节负重和屈伸。",
            "冰敷：立刻冰敷膝关节周围，每次15-20分钟，减轻出血肿胀。",
            "加压包扎/固定：用弹性绷带加压包扎，或使用膝关节支具固定。",
            "抬高：抬高患肢高于心脏。",
            "及时送医：怀疑韧带断裂需由专业医生处理，可能需要手术重建。"
        ], en: [
            "Immobilize immediately: Stop all activity, avoid weight-bearing and joint bending.",
            "Ice: Apply ice around knee immediately, 15-20 minutes to reduce bleeding and swelling.",
            "Compression/Bracing: Apply compression bandage or knee brace.",
            "Elevation: Elevate leg above heart level.",
            "Seek emergency care: Suspected ACL rupture requires professional assessment and possible surgery."
        ]},
        recoveryTime: {zh: "8-16周（保守治疗）或手术后4-6个月", en: "8-16 weeks (conservative) or 4-6 months post-surgery"},
        severity: "high",
        description: {zh: "膝关节前交叉韧带部分或完全撕裂，常见于球类运动", en: "Partial or complete tear of the ACL, common in ball sports"},
        prevention: {
            zh: [
                "强化下肢力量：加强股四头肌、腘绳肌训练，稳定膝关节。",
                "神经肌肉训练：学习正确的落地、急停、转身动作，提高平衡能力。",
                "穿戴合适装备：运动时穿戴合适的鞋和护具。"
            ],
            en: [
                "Strengthen legs: Build quadriceps and hamstring strength for knee stability.",
                "Neuromuscular training: Learn proper landing, stopping, and turning mechanics.",
                "Protective gear: Wear appropriate shoes and protective equipment during sports."
            ]
        },
        references: {
            zh: [
                {title: "臺北榮民總醫院臺東分院. 前十字韌帶斷裂護理", url: "https://org.vghtpe.gov.tw/vhtt/freePage/-1/35"}
            ],
            en: [
                {title: "Taipei Veterans General Hospital Taitung Branch. ACL Rupture Care", url: "https://org.vghtpe.gov.tw/vhtt/freePage/-1/35"}
            ]
        }
    }
];

// 症状数据库（中英文）
const symptomsDatabase = {
    knee: {
        zh: ["疼痛", "肿胀", "活动受限", "关节不稳", "咔嗒声", "无法承重"],
        en: ["Pain", "Swelling", "Limited mobility", "Joint instability", "Clicking sound", "Unable to bear weight"]
    },
    ankle: {
        zh: ["疼痛", "肿胀", "淤血", "无法承重", "活动受限", "不稳定感"],
        en: ["Pain", "Swelling", "Bruising", "Unable to bear weight", "Limited mobility", "Instability"]
    },
    shoulder: {
        zh: ["疼痛", "活动范围受限", "力量减弱", "夜间痛", "咔嗒声"],
        en: ["Pain", "Limited range of motion", "Weakness", "Nighttime pain", "Clicking sound"]
    },
    elbow: {
        zh: ["疼痛", "握力减弱", "前臂酸痛", "活动时疼痛", "局部压痛"],
        en: ["Pain", "Reduced grip strength", "Forearm soreness", "Pain with activity", "Tenderness"]
    },
    wrist: {
        zh: ["疼痛", "肿胀", "活动受限", "握力减弱", "麻木感"],
        en: ["Pain", "Swelling", "Limited mobility", "Reduced grip strength", "Numbness"]
    },
    back: {
        zh: ["疼痛", "僵硬", "活动受限", "放射性疼痛", "肌肉痉挛"],
        en: ["Pain", "Stiffness", "Limited mobility", "Radiating pain", "Muscle spasms"]
    },
    thigh: {
        zh: ["疼痛", "肿胀", "淤血", "肌肉痉挛", "无力感"],
        en: ["Pain", "Swelling", "Bruising", "Muscle spasms", "Weakness"]
    },
    calf: {
        zh: ["疼痛", "肿胀", "肌肉痉挛", "无法踮脚", "局部硬结"],
        en: ["Pain", "Swelling", "Muscle spasms", "Unable to stand on toes", "Local hardness"]
    }
};

// DOM加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

// 更新页面所有文本
function updatePageTexts() {
    // Header & Navigation
    document.querySelector('.logo span').textContent = t('logoText');
    document.getElementById('username-display').textContent = AppState.currentUser ? AppState.currentUser.username : t('guest');
    document.getElementById('login-btn').textContent = t('login');
    document.getElementById('logout-btn').textContent = t('logout');
    
    // Update nav links
    document.querySelectorAll('nav .nav-link').forEach(link => {
        const page = link.getAttribute('data-page');
        if (page) {
            switch(page) {
                case 'home': link.textContent = (link.querySelector('i') ? '  ' : '') + t('home'); break;
                case 'injuries': link.textContent = (link.querySelector('i') ? '  ' : '') + t('injuries'); break;
                case 'symptom-checker': link.textContent = (link.querySelector('i') ? '  ' : '') + t('symptomChecker'); break;
                case 'community': link.textContent = (link.querySelector('i') ? '  ' : '') + t('community'); break;
                case 'contact': link.textContent = (link.querySelector('i') ? '  ' : '') + t('contact'); break;
            }
        }
    });
    
    // Home page
    document.querySelector('.hero h1').textContent = t('heroTitle');
    document.querySelector('.hero p').textContent = t('heroSubtitle');
    document.getElementById('search-input').placeholder = t('searchPlaceholder');
    const searchBtn = document.getElementById('search-btn');
    searchBtn.innerHTML = '<i class="fas fa-search"></i> ' + t('search');
    document.getElementById('view-catalog-btn').innerHTML = '<i class="fas fa-book-medical"></i> ' + t('viewCatalog');

    // Featured Content
    document.querySelector('.section-title').textContent = t('featuredContent');
    
    // Injuries page
    document.querySelector('#injuries-page .page-header h1').innerHTML = '<i class="fas fa-band-aid"></i> ' + t('injuries');
    document.querySelector('#injuries-page .page-header p').textContent = t('injuriesPageDesc');
    
    // Filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    const filterLabels = ['filterAll', 'filterMuscle', 'filterJoint', 'filterBone', 'filterTendon'];
    filterBtns.forEach((btn, index) => {
        if (filterLabels[index]) {
            btn.textContent = t(filterLabels[index]);
        }
    });
    
    // Sort select
    const sortSelect = document.getElementById('sort-select');
    sortSelect.innerHTML = `
        <option value="name-asc">${t('sortByName')}</option>
        <option value="name-desc">${t('sortByNameDesc')}</option>
        <option value="severity">${t('sortBySeverity')}</option>
        <option value="recovery">${t('sortByRecovery')}</option>
    `;

    // Symptom Checker
    document.querySelector('#symptom-checker-page .page-header h1').innerHTML = '<i class="fas fa-stethoscope"></i> ' + t('symptomChecker');
    document.querySelector('#symptom-checker-page .page-header p').textContent = t('checkerDesc');
    
    // Progress steps
    const steps = document.querySelectorAll('.progress-step');
    steps[0].textContent = t('step1');
    steps[1].textContent = t('step2');
    steps[2].textContent = t('step3');
    
    // Step headers
    document.querySelector('#step-1 h3').textContent = t('selectBodyPartQ');
    document.querySelector('#step-2 h3').textContent = t('selectSymptomsQ');
    document.querySelector('#step-3 h3').textContent = t('possibleInjuries');
    
    // Buttons
    document.getElementById('back-to-step1').innerHTML = '<i class="fas fa-arrow-left"></i> ' + t('previousStep');
    document.getElementById('proceed-to-step3').innerHTML = t('nextStep') + ' <i class="fas fa-arrow-right"></i>';
    document.getElementById('back-to-step2').innerHTML = '<i class="fas fa-arrow-left"></i> ' + t('reselectSymptoms');
    document.getElementById('restart-checker').innerHTML = '<i class="fas fa-redo"></i> ' + t('restart');
    
    // Community
    document.querySelector('#community-page .page-header h1').innerHTML = '<i class="fas fa-users"></i> ' + t('community');
    document.querySelector('#community-page .page-header p').textContent = t('communityDesc');
    document.querySelector('#community-page .forum-preview h3').textContent = t('hotDiscussions');
    
    // Contact
    document.querySelector('#contact-page .page-header h1').innerHTML = '<i class="fas fa-address-book"></i> ' + t('contact');
    document.querySelector('#contact-page .page-header p').textContent = t('contactDesc');
    
    // Contact form
    document.querySelector('label[for="contact-name"]').textContent = t('name');
    document.querySelector('label[for="contact-email"]').textContent = t('email');
    document.querySelector('label[for="contact-subject"]').textContent = t('subject');
    document.querySelector('label[for="contact-message"]').textContent = t('message');
    document.querySelector('button[type="submit"]').innerHTML = t('send');
    
    // Contact info
    document.querySelector('.contact-info h3').textContent = t('otherContact');
    
    // Footer
    document.querySelector('.footer-section p').textContent = t('footerDesc');
    const footerSectionH3s = document.querySelectorAll('.footer-section h3');
    footerSectionH3s[0].textContent = t('logoText');
    footerSectionH3s[1].textContent = t('quickLinks');
    footerSectionH3s[2].textContent = t('resources');
    footerSectionH3s[3].textContent = t('subscribe');
    
    // Footer navigation links with proper translation key mapping
    const translationKeyMap = {
        'home': 'home',
        'injuries': 'injuries',
        'symptom-checker': 'symptomChecker',
        'community': 'communityForum',
        'contact': 'contact'
    };
    
    const footerNavLinks = document.querySelectorAll('.footer-section .nav-link');
    footerNavLinks.forEach(link => {
        const page = link.getAttribute('data-page');
        const translationKey = translationKeyMap[page] || page;
        if (translationKey) {
            link.textContent = t(translationKey);
        }
    });
    
    // Privacy link
    const privacyLink = document.getElementById('privacy-link');
    if (privacyLink) {
        privacyLink.textContent = t('privacy');
    }
    
    document.querySelector('.footer-section:nth-child(4) p').textContent = t('subscribeDesc');
    document.getElementById('newsletter-email').placeholder = t('emailPlaceholder');
    document.getElementById('subscribe-btn').textContent = t('subscribeBtn');
    
    // Copyright
    const copyrightText = document.querySelector('.copyright p');
    copyrightText.innerHTML = `&copy; <span id="current-year">${new Date().getFullYear()}</span> ${t('logoText')}. ${t('copyright')}`;
    
    // Modal
    document.querySelector('#login-modal h2').innerHTML = '<i class="fas fa-user-circle"></i> ' + t('userLogin');
    
    // Login form labels
    document.querySelector('label[for="login-username"]').textContent = t('username');
    document.querySelector('label[for="login-password"]').textContent = t('password');
    
    const loginFormSubmit = document.querySelector('#login-form button[type="submit"]');
    if (loginFormSubmit) loginFormSubmit.textContent = t('login');
    
    const loginSwitch = document.querySelector('#login-form .form-switch');
    if (loginSwitch) {
        loginSwitch.innerHTML = `${t('noAccount')} <a href="#" id="switch-to-register">${t('register')}</a>`;
        document.getElementById('switch-to-register').addEventListener('click', switchToRegister);
    }
    
    // Register form labels
    document.querySelector('label[for="register-username"]').textContent = t('username');
    document.querySelector('label[for="register-email"]').textContent = t('email');
    document.querySelector('label[for="register-password"]').textContent = t('password');
    document.querySelector('label[for="register-confirm"]').textContent = t('confirmPassword');
    
    const registerFormSubmit = document.querySelector('#register-form button[type="submit"]');
    if (registerFormSubmit) registerFormSubmit.textContent = t('signUp');
    
    const registerSwitch = document.querySelector('#register-form .form-switch');
    if (registerSwitch) {
        registerSwitch.innerHTML = `${t('hasAccount')} <a href="#" id="switch-to-login">${t('signIn')}</a>`;
        document.getElementById('switch-to-login').addEventListener('click', switchToLogin);
    }
}

// 初始化应用
function initApp() {
    // 检查本地存储的语言偏好，默认为中文
    const savedLang = localStorage.getItem('sportsInjuryLang');
    if (savedLang === 'en') {
        AppState.currentLanguage = 'en';
        document.getElementById('language-select').value = 'en';
    } else {
        // 默认为中文
        AppState.currentLanguage = 'zh';
        document.getElementById('language-select').value = 'zh';
        localStorage.setItem('sportsInjuryLang', 'zh');
    }
    
    // 设置当前年份
    document.getElementById('current-year').textContent = new Date().getFullYear();
    
    // 初始化数据
    AppState.injuriesData = injuriesDatabase;
    
    // 更新页面文本
    updatePageTexts();
    
    // 绑定事件
    bindEvents();
    
    // 加载首页特色内容
    loadFeaturedContent();
    
    // 检查本地存储的用户信息
    checkLocalStorage();
    
    // 初始化伤害页面
    initInjuriesPage();
    
    // 初始化症状检查器
    initSymptomChecker();
    
    // 初始化导航按钮状态
    updateNavigationButtons();
}

// 绑定所有事件
function bindEvents() {
    // 导航链接
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', handleNavigation);
    });
    
    // 前进/后退按钮
    const backBtn = document.getElementById('back-btn');
    const forwardBtn = document.getElementById('forward-btn');
    
    if (backBtn) {
        backBtn.addEventListener('click', goBack);
    }
    
    if (forwardBtn) {
        forwardBtn.addEventListener('click', goForward);
    }
    
    // 搜索功能
    document.getElementById('search-btn').addEventListener('click', performSearch);
    document.getElementById('search-input').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') performSearch();
    });
    
    // CTA按钮
    document.getElementById('view-catalog-btn').addEventListener('click', () => {
        navigateToPage('injuries');
    });

    // 用户相关
    document.getElementById('login-btn').addEventListener('click', showLoginModal);
    document.getElementById('logout-btn').addEventListener('click', logoutUser);
    document.getElementById('language-select').addEventListener('change', changeLanguage);
    
    // 伤害页面过滤
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', filterInjuries);
    });
    
    document.getElementById('sort-select').addEventListener('change', sortInjuries);
    
    // 症状检查器
    document.getElementById('proceed-to-step3').addEventListener('click', proceedToStep3);
    document.getElementById('back-to-step1').addEventListener('click', backToStep1);
    document.getElementById('back-to-step2').addEventListener('click', backToStep2);
    document.getElementById('restart-checker').addEventListener('click', restartSymptomChecker);
    
    // 联系表单
    document.getElementById('contact-form').addEventListener('submit', handleContactSubmit);
    
    // 订阅功能
    document.getElementById('subscribe-btn').addEventListener('click', handleSubscription);
    
    // 模态框
    document.querySelector('.close-modal').addEventListener('click', closeModal);
    document.getElementById('switch-to-register').addEventListener('click', switchToRegister);
    document.getElementById('switch-to-login').addEventListener('click', switchToLogin);
    document.getElementById('login-form').addEventListener('submit', handleLogin);
    document.getElementById('register-form').addEventListener('submit', handleRegister);
    
    // 点击模态框外部关闭
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('login-modal');
        if (event.target === modal) {
            closeModal();
        }
    });
    
    // 隐私政策链接
    document.getElementById('privacy-link').addEventListener('click', showPrivacyPolicy);
}

// 检查本地存储
function checkLocalStorage() {
    const savedUser = localStorage.getItem('sportsInjuryUser');
    if (savedUser) {
        AppState.currentUser = JSON.parse(savedUser);
        updateUserUI();
    }
}

// 更新用户界面
function updateUserUI() {
    const usernameDisplay = document.getElementById('username-display');
    const loginBtn = document.getElementById('login-btn');
    const logoutBtn = document.getElementById('logout-btn');
    
    if (AppState.currentUser) {
        usernameDisplay.textContent = AppState.currentUser.username;
        loginBtn.style.display = 'none';
        logoutBtn.style.display = 'block';
    } else {
        usernameDisplay.textContent = '访客';
        loginBtn.style.display = 'block';
        logoutBtn.style.display = 'none';
    }
}

// 导航处理
function handleNavigation(e) {
    e.preventDefault();
    const page = this.getAttribute('data-page');
    navigateToPage(page);
}

// 导航到指定页面
function navigateToPage(page, isHistoryNavigation = false) {
    // 如果不是通过后退/前进导航，则更新历史
    if (!isHistoryNavigation && page !== AppState.currentPage) {
        // 如果当前位置不在历史末尾，删除之后的历史项
        if (AppState.historyIndex < AppState.pageHistory.length - 1) {
            AppState.pageHistory = AppState.pageHistory.slice(0, AppState.historyIndex + 1);
        }
        
        // 添加新页面到历史
        AppState.pageHistory.push(page);
        AppState.historyIndex++;
    }
    
    // 更新导航激活状态
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === page) {
            link.classList.add('active');
        }
    });
    
    // 隐藏所有页面
    document.querySelectorAll('.page').forEach(pageEl => {
        pageEl.classList.remove('active');
    });
    
    // 显示目标页面
    const targetPage = document.getElementById(`${page}-page`);
    if (targetPage) {
        targetPage.classList.add('active');
        AppState.currentPage = page;
        
        // 更新前进/后退按钮状态
        updateNavigationButtons();
        
        // 页面特定的初始化
        switch(page) {
            case 'injuries':
                loadInjuriesList();
                break;
            case 'symptom-checker':
                resetSymptomChecker();
                break;
            case 'community':
                loadCommunityContent();
                break;
            case 'search-results':
                // 搜索结果页面由 loadSearchResults 处理
                break;
        }
    }
}

// 更新前进/后退按钮的启用状态
function updateNavigationButtons() {
    const backBtn = document.getElementById('back-btn');
    const forwardBtn = document.getElementById('forward-btn');
    
    if (backBtn) {
        backBtn.disabled = AppState.historyIndex <= 0;
    }
    
    if (forwardBtn) {
        forwardBtn.disabled = AppState.historyIndex >= AppState.pageHistory.length - 1;
    }
}

// 后退函数
function goBack() {
    if (AppState.historyIndex > 0) {
        AppState.historyIndex--;
        const previousPage = AppState.pageHistory[AppState.historyIndex];
        // 使用历史导航标志来避免修改历史
        navigateToPage(previousPage, true);
    }
}

// 前进函数
function goForward() {
    if (AppState.historyIndex < AppState.pageHistory.length - 1) {
        AppState.historyIndex++;
        const nextPage = AppState.pageHistory[AppState.historyIndex];
        // 使用历史导航标志来避免修改历史
        navigateToPage(nextPage, true);
    }
}

// 加载首页特色内容
function loadFeaturedContent() {
    const featuresGrid = document.querySelector('.features-grid');
    
    const features = [
        {
            icon: 'fas fa-band-aid',
            title: 'injuryTypes',
            description: 'injuryTypesDesc',
            link: 'injuries'
        },
        {
            icon: 'fas fa-stethoscope',
            title: 'symptomChecker',
            description: 'symptomCheckDesc',
            link: 'symptom-checker'
        },
        {
            icon: 'fas fa-users',
            title: 'communityForum',
            description: 'communityDesc',
            link: 'community'
        },
        {
            icon: 'fas fa-address-book',
            title: 'contact',
            description: 'contactDesc',
            link: 'contact'
        }
    ];
    
    featuresGrid.innerHTML = features.map(feature => `
        <div class="feature-card">
            <div class="feature-icon">
                <i class="${feature.icon}"></i>
            </div>
            <h3>${t(feature.title)}</h3>
            <p>${t(feature.description)}</p>
            <a href="#" class="feature-link nav-link" data-page="${feature.link}">
                ${t('learnMore')} <i class="fas fa-arrow-right"></i>
            </a>
        </div>
    `).join('');
    
    // 重新绑定导航事件
    document.querySelectorAll('.feature-card .nav-link').forEach(link => {
        link.addEventListener('click', handleNavigation);
    });
}

// 搜索功能
function performSearch() {
    const searchInput = document.getElementById('search-input');
    const searchTerm = searchInput.value.trim();
    
    if (!searchTerm) {
        alert(t('searchKeyword'));
        return;
    }
    
    // 搜索伤害数据
    const results = injuriesDatabase.filter(injury => {
        const name = typeof injury.name === 'string' ? injury.name : injury.name[AppState.currentLanguage];
        const symptoms = Array.isArray(injury.symptoms) ? injury.symptoms : injury.symptoms[AppState.currentLanguage];
        const description = typeof injury.description === 'string' ? injury.description : injury.description[AppState.currentLanguage];
        
        return name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            symptoms.some(symptom => symptom.toLowerCase().includes(searchTerm.toLowerCase())) ||
            description.toLowerCase().includes(searchTerm.toLowerCase());
    });
    
    AppState.searchResults = results;
    
    // 导航到搜索结果页面
    navigateToPage('search-results');
    
    // 清除搜索输入
    searchInput.value = '';
    
    // 加载搜索结果
    loadSearchResults(searchTerm);
}

// 加载搜索结果页面
function loadSearchResults(searchTerm) {
    const resultsContent = document.getElementById('search-results-content');
    const queryDisplay = document.getElementById('search-query');
    
    queryDisplay.textContent = `"${searchTerm}"`;
    
    if (AppState.searchResults.length === 0) {
        resultsContent.innerHTML = `
            <div class="search-no-results">
                <i class="fas fa-search"></i>
                <h3>${t('noMatchingInjuries')}</h3>
                <p>${t('noMatchingDesc')}</p>
                <p>${t('suggestions')}：</p>
                <ul style="text-align: left; display: inline-block;">
                    <li>${t('restObserve')}</li>
                    <li>${t('consultDoctor')}</li>
                    <li>${t('useRice')}</li>
                </ul>
            </div>
        `;
        return;
    }
    
    resultsContent.innerHTML = AppState.searchResults.map(injury => {
        const injuryName = typeof injury.name === 'string' ? injury.name : injury.name[AppState.currentLanguage];
        const injuryDesc = typeof injury.description === 'string' ? injury.description : injury.description[AppState.currentLanguage];
        const injurySymptoms = Array.isArray(injury.symptoms) ? injury.symptoms : injury.symptoms[AppState.currentLanguage];
        const injuryFirstAid = Array.isArray(injury.firstAid) ? injury.firstAid : injury.firstAid[AppState.currentLanguage];
        const injuryRecoveryTime = typeof injury.recoveryTime === 'string' ? injury.recoveryTime : injury.recoveryTime[AppState.currentLanguage];
        const injuryPrevention = injury.prevention ? (Array.isArray(injury.prevention) ? injury.prevention : injury.prevention[AppState.currentLanguage]) : [];
        const injuryLevelDetail = injury.levelDetail ? injury.levelDetail[AppState.currentLanguage] : null;
        
        // Build levelDetail section
        let levelDetailHTML = '';
        if (injuryLevelDetail && typeof injuryLevelDetail === 'object') {
            levelDetailHTML = '<div class="search-result-section"><h3>根据严重程度-症状划分</h3>';
            for (const [key, value] of Object.entries(injuryLevelDetail)) {
                levelDetailHTML += `<p>${value}</p>`;
            }
            levelDetailHTML += '</div>';
        }
        
        return `
            <div class="search-result-card">
                <div class="search-result-header">
                    <h2>${injuryName}</h2>
                </div>
                <div class="search-result-body">
                    ${levelDetailHTML}
                    
                    <div class="search-result-section">
                        <h3>${t('symptoms')}</h3>
                        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px;">
                            ${injurySymptoms.map(symptom => `<span class="symptom-tag">${symptom}</span>`).join('')}
                        </div>
                    </div>
                    
                    <div class="search-result-section">
                        <h3>急救建议</h3>
                        <ol class="detail-list" style="counter-reset: list-counter;">
                            ${injuryFirstAid.map((step, index) => `<li style="list-style: decimal; padding-left: 20px;">${step}</li>`).join('')}
                        </ol>
                    </div>
                    
                    ${injuryPrevention.length > 0 ? `
                    <div class="search-result-section">
                        <h3>${t('prevention') || '预防方法'}</h3>
                        <ul class="detail-list">
                            ${injuryPrevention.map(prevention => `<li>${prevention}</li>`).join('')}
                        </ul>
                    </div>
                    ` : ''}
                    
                    ${injury.references ? `
                    <div class="search-result-section" style="border-left: 4px solid #0ea5e9;">
                        <h3>${t('references') || '参考资料'}</h3>
                        <ul class="detail-list">
                            ${((Array.isArray(injury.references) ? injury.references : injury.references[AppState.currentLanguage]) || []).map(ref => {
                                if (typeof ref === 'object' && ref.url) {
                                    return `<li><a href="${ref.url}" target="_blank" style="color: #0ea5e9; text-decoration: none;">${ref.title}</a></li>`;
                                } else {
                                    return `<li>${ref}</li>`;
                                }
                            }).join('')}
                        </ul>
                    </div>
                    ` : ''}
                </div>
            </div>
        `;
    }).join('');
}

// 显示伤害详情
function showInjuryDetails(injuryId) {
    const injury = injuriesDatabase.find(i => i.id === injuryId);
    if (!injury) return;
    
    const injuryName = typeof injury.name === 'string' ? injury.name : injury.name[AppState.currentLanguage];
    const injuryDesc = typeof injury.description === 'string' ? injury.description : injury.description[AppState.currentLanguage];
    const injurySymptoms = Array.isArray(injury.symptoms) ? injury.symptoms : injury.symptoms[AppState.currentLanguage];
    const injuryFirstAid = Array.isArray(injury.firstAid) ? injury.firstAid : injury.firstAid[AppState.currentLanguage];
    const injuryRecoveryTime = typeof injury.recoveryTime === 'string' ? injury.recoveryTime : injury.recoveryTime[AppState.currentLanguage];
    
    const modalContent = `
        <div class="injury-details-modal">
            <h2>${injuryName}</h2>
            <div class="injury-meta">
                <span class="category-tag">${getCategoryName(injury.category)}</span>
                <span class="severity ${injury.severity}">${t('severity')}: ${getSeverityName(injury.severity)}</span>
                <span class="recovery-time">${t('recovery')}: ${injuryRecoveryTime}</span>
            </div>
            <p>${injuryDesc}</p>
            <div class="detail-section">
                <h4>${t('symptoms')}</h4>
                <div class="symptom-tags">
                    ${injurySymptoms.map(s => `<span class="symptom-tag">${s}</span>`).join('')}
                </div>
            </div>
            <div class="detail-section">
                <h4>${t('recommendations')}</h4>
                <ol class="first-aid-steps">
                    ${injuryFirstAid.map((step, index) => `<li>${step}</li>`).join('')}
                </ol>
            </div>
            <button class="btn-primary" onclick="navigateToPage('injuries')">${t('viewCatalog')}</button>
        </div>
    `;
    
    // 创建临时模态框
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal" onclick="this.parentElement.parentElement.remove()">&times;</span>
            ${modalContent}
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // 绑定关闭事件
    modal.querySelector('.close-modal').addEventListener('click', () => {
        modal.remove();
    });
    
    // 点击外部关闭
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            this.remove();
        }
    });
}

// 初始化伤害页面
function initInjuriesPage() {
    loadInjuriesList();
}

// 加载伤害列表
function loadInjuriesList() {
    const injuryList = document.querySelector('.injury-list');
    
    // 应用当前过滤
    let filteredInjuries = AppState.injuriesData;
    if (AppState.currentInjuryFilter !== 'all') {
        filteredInjuries = filteredInjuries.filter(injury => 
            injury.category === AppState.currentInjuryFilter
        );
    }
    
    injuryList.innerHTML = filteredInjuries.map(injury => {
        const injuryName = typeof injury.name === 'string' ? injury.name : injury.name[AppState.currentLanguage];
        const injuryDesc = typeof injury.description === 'string' ? injury.description : injury.description[AppState.currentLanguage];
        const injurySymptoms = Array.isArray(injury.symptoms) ? injury.symptoms : injury.symptoms[AppState.currentLanguage];
        
        return `
            <div class="injury-card" data-injury-id="${injury.id}">
                <div class="injury-header">
                    <h3>${injuryName}</h3>
                    <span class="injury-category">${getCategoryName(injury.category)}</span>
                </div>
                <div class="injury-body">
                    <p>${injuryDesc}</p>
                    <div class="injury-symptoms">
                        <h4>${t('symptoms')}</h4>
                        ${injurySymptoms.map(symptom => 
                            `<span class="symptom-tag">${symptom}</span>`
                        ).join('')}
                    </div>
                </div>
                <div class="injury-footer">
                    <span class="severity ${injury.severity}">
                        ${t('severity')}: ${getSeverityName(injury.severity)}
                    </span>
                    <span class="recovery">
                        ${t('recovery')}: ${typeof injury.recoveryTime === 'string' ? injury.recoveryTime : injury.recoveryTime[AppState.currentLanguage]}
                    </span>
                </div>
            </div>
        `;
    }).join('');
    
    // 绑定点击事件
    document.querySelectorAll('.injury-card').forEach(card => {
        card.addEventListener('click', function() {
            const injuryId = parseInt(this.getAttribute('data-injury-id'));
            showInjuryDetails(injuryId);
        });
    });
}

// 过滤伤害
function filterInjuries() {
    // 更新按钮状态
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    this.classList.add('active');
    
    // 更新过滤条件
    AppState.currentInjuryFilter = this.getAttribute('data-filter');
    
    // 重新加载列表
    loadInjuriesList();
}

// 排序伤害
function sortInjuries() {
    const sortBy = this.value;
    let sortedInjuries = [...AppState.injuriesData];
    
    switch(sortBy) {
        case 'name-asc':
            sortedInjuries.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'name-desc':
            sortedInjuries.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case 'severity':
            const severityOrder = { low: 1, medium: 2, high: 3 };
            sortedInjuries.sort((a, b) => severityOrder[b.severity] - severityOrder[a.severity]);
            break;
        case 'recovery':
            sortedInjuries.sort((a, b) => {
                const aTime = parseInt(a.recoveryTime);
                const bTime = parseInt(b.recoveryTime);
                return bTime - aTime;
            });
            break;
    }
    
    AppState.injuriesData = sortedInjuries;
    loadInjuriesList();
}


// 初始化症状检查器
function initSymptomChecker() {
    loadBodyParts();
    loadSymptoms();
}

// 加载身体部位
function loadBodyParts() {
    const bodyPartsContainer = document.querySelector('.body-parts');
    
    const bodyParts = [
        { id: 'knee', nameKey: 'knee', icon: 'fas fa-running' },
        { id: 'ankle', nameKey: 'ankle', icon: 'fas fa-shoe-prints' },
        { id: 'shoulder', nameKey: 'shoulder', icon: 'fas fa-user' },
        { id: 'elbow', nameKey: 'elbow', icon: 'fas fa-hand-paper' },
        { id: 'wrist', nameKey: 'wrist', icon: 'fas fa-hand-rock' },
        { id: 'back', nameKey: 'back', icon: 'fas fa-user-md' },
        { id: 'thigh', nameKey: 'thigh', icon: 'fas fa-walking' },
        { id: 'calf', nameKey: 'calf', icon: 'fas fa-shoe-prints' }
    ];
    
    bodyPartsContainer.innerHTML = bodyParts.map(part => `
        <div class="body-part" data-part="${part.id}">
            <i class="${part.icon}"></i>
            <div>${t(part.nameKey)}</div>
        </div>
    `).join('');
    
    // 绑定点击事件
    document.querySelectorAll('.body-part').forEach(part => {
        part.addEventListener('click', function() {
            // 移除其他选择
            document.querySelectorAll('.body-part').forEach(p => {
                p.classList.remove('selected');
            });
            
            // 选中当前
            this.classList.add('selected');
            AppState.selectedBodyPart = this.getAttribute('data-part');
            
            // 更新症状列表
            loadSymptoms();
            
            // 自动进入下一步
            setTimeout(() => {
                document.querySelector('.checker-step.active').classList.remove('active');
                document.getElementById('step-2').classList.add('active');
                updateProgress(2);
            }, 500);
        });
    });
}

// 加载症状列表
function loadSymptoms() {
    const symptomsContainer = document.querySelector('.symptoms-list');
    
    if (!AppState.selectedBodyPart) {
        symptomsContainer.innerHTML = `<p>${t('selectBodyPart')}</p>`;
        return;
    }
    
    const symptomsData = symptomsDatabase[AppState.selectedBodyPart];
    const symptoms = Array.isArray(symptomsData) ? symptomsData : symptomsData[AppState.currentLanguage];
    
    symptomsContainer.innerHTML = symptoms.map(symptom => `
        <label class="symptom-option">
            <input type="checkbox" value="${symptom}">
            <span>${symptom}</span>
        </label>
    `).join('');
    
    // 绑定复选框事件
    document.querySelectorAll('.symptom-option input').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const symptom = this.value;
            
            if (this.checked) {
                if (!AppState.selectedSymptoms.includes(symptom)) {
                    AppState.selectedSymptoms.push(symptom);
                }
                this.parentElement.classList.add('selected');
            } else {
                AppState.selectedSymptoms = AppState.selectedSymptoms.filter(s => s !== symptom);
                this.parentElement.classList.remove('selected');
            }
        });
    });
}

// 更新进度指示器
function updateProgress(step) {
    document.querySelectorAll('.progress-step').forEach(progressStep => {
        progressStep.classList.remove('active');
        if (parseInt(progressStep.getAttribute('data-step')) <= step) {
            progressStep.classList.add('active');
        }
    });
}

// 症状检查器步骤导航
function proceedToStep3() {
    if (AppState.selectedSymptoms.length === 0) {
        alert(t('selectSymptomWarning'));
        return;
    }
    
    document.querySelector('.checker-step.active').classList.remove('active');
    document.getElementById('step-3').classList.add('active');
    updateProgress(3);
    
    // 分析可能的伤害
    analyzeSymptoms();
}

function backToStep1() {
    document.querySelector('.checker-step.active').classList.remove('active');
    document.getElementById('step-1').classList.add('active');
    updateProgress(1);
}

function backToStep2() {
    document.querySelector('.checker-step.active').classList.remove('active');
    document.getElementById('step-2').classList.add('active');
    updateProgress(2);
}

function restartSymptomChecker() {
    resetSymptomChecker();
}

function resetSymptomChecker() {
    // 重置状态
    AppState.selectedBodyPart = null;
    AppState.selectedSymptoms = [];
    
    // 重置UI
    document.querySelectorAll('.body-part').forEach(part => {
        part.classList.remove('selected');
    });
    
    document.querySelectorAll('.symptom-option input').forEach(checkbox => {
        checkbox.checked = false;
        checkbox.parentElement.classList.remove('selected');
    });
    
    // 回到第一步
    document.querySelectorAll('.checker-step').forEach(step => {
        step.classList.remove('active');
    });
    document.getElementById('step-1').classList.add('active');
    updateProgress(1);
}

// 分析症状
function analyzeSymptoms() {
    const resultsContainer = document.querySelector('.results-container');
    
    // 根据选择的部位和症状匹配伤害
    const matchedInjuries = injuriesDatabase.filter(injury => {
        // 匹配部位
        if (AppState.selectedBodyPart && injury.bodyPart !== AppState.selectedBodyPart) {
            return false;
        }
        
        // 匹配症状（至少匹配一个症状）
        const injurySymptoms = Array.isArray(injury.symptoms) ? injury.symptoms : injury.symptoms[AppState.currentLanguage];
        return AppState.selectedSymptoms.some(symptom => 
            injurySymptoms.includes(symptom)
        );
    });
    
    if (matchedInjuries.length === 0) {
        resultsContainer.innerHTML = `
            <div class="result-card">
                <h4>${t('noMatchingInjuries')}</h4>
                <p>${t('noMatchingDesc')}</p>
                <p>${t('suggestions')}</p>
                <ul>
                    <li>${t('restObserve')}</li>
                    <li>${t('consultDoctor')}</li>
                    <li>${t('useRice')}</li>
                </ul>
            </div>
        `;
        return;
    }
    
    // 计算匹配度
    const injuriesWithScore = matchedInjuries.map(injury => {
        const injurySymptoms = Array.isArray(injury.symptoms) ? injury.symptoms : injury.symptoms[AppState.currentLanguage];
        const matchedSymptoms = injurySymptoms.filter(symptom => 
            AppState.selectedSymptoms.includes(symptom)
        );
        const score = (matchedSymptoms.length / injurySymptoms.length) * 100;
        return { ...injury, score };
    });
    
    // 按匹配度排序
    injuriesWithScore.sort((a, b) => b.score - a.score);
    
    resultsContainer.innerHTML = `
        <h4>${t('possibleInjuries')}：</h4>
        ${injuriesWithScore.map(injury => {
            const injuryName = typeof injury.name === 'string' ? injury.name : injury.name[AppState.currentLanguage];
            const injuryDesc = typeof injury.description === 'string' ? injury.description : injury.description[AppState.currentLanguage];
            const injurySymptoms = Array.isArray(injury.symptoms) ? injury.symptoms : injury.symptoms[AppState.currentLanguage];
            const injuryFirstAid = Array.isArray(injury.firstAid) ? injury.firstAid : injury.firstAid[AppState.currentLanguage];
            const matchedSymptoms = injurySymptoms.filter(s => AppState.selectedSymptoms.includes(s));
            
            return `
                <div class="result-card">
                    <h4>${injuryName} <span class="match-score">${t('matchScore')}: ${Math.round(injury.score)}%</span></h4>
                    <p>${injuryDesc}</p>
                    <div class="matched-symptoms">
                        <strong>${t('matchedSymptoms')}:</strong> ${matchedSymptoms.join(', ')}
                    </div>
                    <div class="recommendations">
                        <strong>${t('recommendations')}:</strong>
                        <ol>
                            <li>${t('stopActivity')}</li>
                            <li>${injuryFirstAid[0]}</li>
                            <li>${t('consultDoctor')}</li>
                        </ol>
                    </div>
                    <button class="btn-secondary" onclick="showInjuryDetails(${injury.id})">
                        ${t('viewDetails')}
                    </button>
                </div>
            `;
        }).join('')}
    `;
}

// 加载社区内容
function loadCommunityContent() {
    const forumContainer = document.querySelector('.forum-threads');
    
    const threads = [
        {
            titleKey: 'kneeRecovery',
            authorKey: 'runner',
            replies: 24,
            lastActivity: t('twoHoursAgo')
        },
        {
            titleKey: 'ankleSprain',
            authorKey: 'coachTip',
            replies: 18,
            lastActivity: t('oneDayAgo')
        },
        {
            titleKey: 'swimmerShoulder',
            authorKey: 'swimmer',
            replies: 15,
            lastActivity: t('twoDaysAgo')
        },
        {
            titleKey: 'marathonInjury',
            authorKey: 'marathoner',
            replies: 32,
            lastActivity: t('threeDaysAgo')
        }
    ];
    
    forumContainer.innerHTML = threads.map(thread => `
        <div class="forum-thread">
            <div class="thread-title">${t(thread.titleKey)}</div>
            <div class="thread-meta">
                <span>${t('author')}: ${t(thread.authorKey)}</span>
                <span>${t('replies')}: ${thread.replies}</span>
                <span>${t('lastActivity')}: ${thread.lastActivity}</span>
            </div>
        </div>
    `).join('');
}

// 处理联系表单提交
function handleContactSubmit(e) {
    e.preventDefault();
    
    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const subject = document.getElementById('contact-subject').value;
    const message = document.getElementById('contact-message').value;
    
    // 简单验证
    if (!name || !email || !subject || !message) {
        alert(t('fillAllFields'));
        return;
    }
    
    // 模拟提交
    alert(`${t('thankYou')} ${name} ${t('feedback')}`);
    
    // 重置表单
    document.getElementById('contact-form').reset();
}

// 处理订阅
function handleSubscription() {
    const email = document.getElementById('newsletter-email').value;
    
    if (!email || !email.includes('@')) {
        alert(t('invalidEmail'));
        return;
    }
    
    alert(`${t('thankYouEmail')} ${email} ${t('confirmEmail')}`);
    document.getElementById('newsletter-email').value = '';
}

// 用户登录/注册相关
function showLoginModal() {
    document.getElementById('login-modal').classList.add('active');
}

function closeModal() {
    document.getElementById('login-modal').classList.remove('active');
    // 重置表单
    document.getElementById('login-form').reset();
    document.getElementById('register-form').reset();
    document.getElementById('login-form').style.display = 'block';
    document.getElementById('register-form').style.display = 'none';
}

function switchToRegister(e) {
    e.preventDefault();
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('register-form').style.display = 'block';
}

function switchToLogin(e) {
    e.preventDefault();
    document.getElementById('register-form').style.display = 'none';
    document.getElementById('login-form').style.display = 'block';
}

function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;
    
    if (!username || !password) {
        alert(t('fillAllFields'));
        return;
    }
    
    // 模拟登录成功
    AppState.currentUser = {
        username: username,
        email: username + '@example.com',
        joinDate: new Date().toISOString()
    };
    
    // 保存到本地存储
    localStorage.setItem('sportsInjuryUser', JSON.stringify(AppState.currentUser));
    
    // 更新UI
    updateUserUI();
    
    // 关闭模态框
    closeModal();
    
    alert(`${t('welcomeBack')}${username}!`);
}

function handleRegister(e) {
    e.preventDefault();
    
    const username = document.getElementById('register-username').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-confirm').value;
    
    if (!username || !email || !password || !confirmPassword) {
        alert(t('fillAllFields'));
        return;
    }
    
    if (password !== confirmPassword) {
        alert(t('passwordMismatch'));
        return;
    }
    
    // 模拟注册成功
    AppState.currentUser = {
        username: username,
        email: email,
        joinDate: new Date().toISOString()
    };
    
    // 保存到本地存储
    localStorage.setItem('sportsInjuryUser', JSON.stringify(AppState.currentUser));
    
    // 更新UI
    updateUserUI();
    
    // 切换到登录表单
    switchToLogin(e);
    
    alert(t('registrationSuccess'));
}

function logoutUser() {
    if (confirm(t('logoutConfirm'))) {
        AppState.currentUser = null;
        localStorage.removeItem('sportsInjuryUser');
        updateUserUI();
        alert(t('logoutSuccess'));
    }
}

// 语言切换
function changeLanguage() {
    const selectedLang = this.value;
    AppState.currentLanguage = selectedLang;
    
    // 保存语言偏好到本地存储
    localStorage.setItem('sportsInjuryLang', selectedLang);
    
    // 更新所有静态文本
    updatePageTexts();
    
    // 更新首页特色内容卡片
    loadFeaturedContent();
    
    // 重新加载当前页面内容
    navigateToPage(AppState.currentPage);
}

// 显示隐私政策
function showPrivacyPolicy(e) {
    e.preventDefault();
    alert(`${t('privacyPolicy')}\n\n${t('privacyContent')}`);
}

// 工具函数
function getCategoryName(category) {
    const categories = {
        'muscle': 'muscle',
        'joint': 'joint',
        'bone': 'bone',
        'tendon': 'tendon'
    };
    return t(categories[category] || category);
}

function getSeverityName(severity) {
    const severities = {
        'low': 'low',
        'medium': 'medium',
        'high': 'high'
    };
    return t(severities[severity] || severity);
}

// 暴露全局函数供内联事件使用
window.navigateToPage = navigateToPage;
window.showInjuryDetails = showInjuryDetails;