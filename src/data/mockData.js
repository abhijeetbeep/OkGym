// ============================================
// OkGym — Comprehensive Mock Data
// ============================================

export const mockUser = {
  id: 'usr_001',
  name: 'Arjun Mehta',
  email: 'arjun@example.com',
  phone: '+91 98765 43210',
  avatar: null,
  role: 'member',
  joinDate: '2025-11-15',
  membershipPlan: 'Elite Pro',
  membershipExpiry: '2026-11-15',
  age: 28,
  height: 178,
  weight: 76,
  goalWeight: 72,
  bmi: 24.0,
  bodyFat: 18,
  streak: 14,
  totalWorkouts: 187,
  caloriesBurned: 42500,
};

export const mockTrainer = {
  id: 'trn_001',
  name: 'Vikram Singh',
  email: 'vikram@okgym.com',
  phone: '+91 99887 76654',
  avatar: null,
  role: 'trainer',
  specialization: 'Strength & Conditioning',
  experience: '8 years',
  rating: 4.9,
  totalClients: 24,
  certifications: ['NSCA-CPT', 'ACE Certified', 'CrossFit L2'],
  bio: 'Certified strength coach with 8 years of experience helping athletes and fitness enthusiasts reach peak performance.',
  activeClients: 18,
  monthlyEarnings: 85000,
  totalSessions: 1240,
};

export const mockAdmin = {
  id: 'adm_001',
  name: 'Ravi Kapoor',
  email: 'ravi@okgym.com',
  role: 'admin',
  gymName: 'OkGym Fitness Studio',
  gymBranch: 'Koramangala, Bangalore',
};

export const membershipPlans = [
  {
    id: 'plan_001',
    name: 'Starter',
    price: 1499,
    duration: '1 Month',
    features: ['Gym Access', 'Locker Room', 'Basic Equipment'],
    color: '#3B82F6',
    popular: false,
  },
  {
    id: 'plan_002',
    name: 'Elite Pro',
    price: 3499,
    duration: '3 Months',
    features: ['Full Gym Access', 'Group Classes', 'Personal Locker', 'Steam & Sauna', 'Diet Plan'],
    color: '#8B5CF6',
    popular: true,
  },
  {
    id: 'plan_003',
    name: 'Ultimate',
    price: 8999,
    duration: '12 Months',
    features: ['Everything in Elite Pro', 'Personal Trainer', 'Nutrition Coach', 'Body Composition', 'Priority Booking', 'Guest Passes'],
    color: '#D9FF3F',
    textColor: '#141414',
    popular: false,
  },
];

export const workoutCategories = [
  { id: 'chest', name: 'Chest', icon: '💪', count: 12, color: '#EF4444' },
  { id: 'back', name: 'Back', icon: '🔙', count: 10, color: '#3B82F6' },
  { id: 'legs', name: 'Legs', icon: '🦵', count: 14, color: '#22C55E' },
  { id: 'shoulders', name: 'Shoulders', icon: '🏋️', count: 8, color: '#F59E0B' },
  { id: 'arms', name: 'Arms', icon: '💪', count: 11, color: '#8B5CF6' },
  { id: 'core', name: 'Core', icon: '🎯', count: 9, color: '#EC4899' },
  { id: 'cardio', name: 'Cardio', icon: '🏃', count: 7, color: '#06B6D4' },
  { id: 'stretch', name: 'Stretching', icon: '🧘', count: 6, color: '#14B8A6' },
];

export const exercises = [
  {
    id: 'ex_001',
    name: 'Barbell Bench Press',
    category: 'chest',
    sets: 4,
    reps: '8-12',
    restTime: 90,
    difficulty: 'Intermediate',
    muscleGroups: ['Chest', 'Triceps', 'Shoulders'],
    instructions: 'Lie flat on the bench, grip the bar slightly wider than shoulder width. Lower to chest, press up explosively.',
    tips: ['Keep feet flat on the floor', 'Arch your back slightly', 'Control the descent'],
  },
  {
    id: 'ex_002',
    name: 'Incline Dumbbell Press',
    category: 'chest',
    sets: 3,
    reps: '10-12',
    restTime: 75,
    difficulty: 'Intermediate',
    muscleGroups: ['Upper Chest', 'Shoulders'],
    instructions: 'Set bench to 30-45 degree incline. Press dumbbells up and together at the top.',
    tips: ['Dont flare elbows too wide', 'Squeeze at the top'],
  },
  {
    id: 'ex_003',
    name: 'Deadlift',
    category: 'back',
    sets: 4,
    reps: '5-6',
    restTime: 120,
    difficulty: 'Advanced',
    muscleGroups: ['Lower Back', 'Glutes', 'Hamstrings'],
    instructions: 'Stand with feet hip-width apart. Hinge at hips, grip the bar, drive through heels to stand.',
    tips: ['Keep back flat', 'Engage your core', 'Push the floor away'],
  },
  {
    id: 'ex_004',
    name: 'Barbell Squat',
    category: 'legs',
    sets: 4,
    reps: '8-10',
    restTime: 120,
    difficulty: 'Intermediate',
    muscleGroups: ['Quadriceps', 'Glutes', 'Hamstrings'],
    instructions: 'Position bar on upper back. Squat down until thighs are parallel, drive up through heels.',
    tips: ['Keep knees over toes', 'Chest up', 'Full depth'],
  },
  {
    id: 'ex_005',
    name: 'Overhead Press',
    category: 'shoulders',
    sets: 4,
    reps: '8-10',
    restTime: 90,
    difficulty: 'Intermediate',
    muscleGroups: ['Shoulders', 'Triceps'],
    instructions: 'Press the barbell from shoulder level overhead in a controlled motion.',
    tips: ['Brace your core', 'Full lockout at top', 'Keep path straight'],
  },
  {
    id: 'ex_006',
    name: 'Pull-Ups',
    category: 'back',
    sets: 4,
    reps: '6-10',
    restTime: 90,
    difficulty: 'Intermediate',
    muscleGroups: ['Lats', 'Biceps', 'Core'],
    instructions: 'Hang from the bar with overhand grip. Pull yourself up until chin is above the bar.',
    tips: ['Full range of motion', 'Controlled descent', 'Squeeze lats'],
  },
  {
    id: 'ex_007',
    name: 'Bicep Curls',
    category: 'arms',
    sets: 3,
    reps: '12-15',
    restTime: 60,
    difficulty: 'Beginner',
    muscleGroups: ['Biceps'],
    instructions: 'Stand with dumbbells at sides. Curl up while keeping elbows stationary.',
    tips: ['No swinging', 'Squeeze at the top', 'Slow negatives'],
  },
  {
    id: 'ex_008',
    name: 'Plank Hold',
    category: 'core',
    sets: 3,
    reps: '45-60 sec',
    restTime: 45,
    difficulty: 'Beginner',
    muscleGroups: ['Core', 'Shoulders'],
    instructions: 'Hold a push-up position on your forearms. Keep body in a straight line.',
    tips: ['Engage core', 'Dont let hips sag', 'Breathe steadily'],
  },
];

export const todayWorkout = {
  name: 'Push Day — Chest & Shoulders',
  duration: '55 min',
  calories: 420,
  exercises: exercises.filter(e => ['chest', 'shoulders'].includes(e.category)),
  completedExercises: 2,
  totalExercises: 5,
};

export const dietPlan = {
  dailyCalories: 2400,
  consumed: 1650,
  protein: { target: 150, consumed: 98, unit: 'g' },
  carbs: { target: 280, consumed: 195, unit: 'g' },
  fats: { target: 70, consumed: 42, unit: 'g' },
  meals: [
    {
      id: 'meal_001',
      name: 'Breakfast',
      time: '7:30 AM',
      calories: 520,
      items: ['4 Egg Whites Omelette', 'Oats with Banana', 'Black Coffee'],
      completed: true,
    },
    {
      id: 'meal_002',
      name: 'Mid-Morning Snack',
      time: '10:00 AM',
      calories: 280,
      items: ['Greek Yogurt', 'Mixed Nuts (30g)', 'Apple'],
      completed: true,
    },
    {
      id: 'meal_003',
      name: 'Lunch',
      time: '1:00 PM',
      calories: 650,
      items: ['Grilled Chicken Breast (200g)', 'Brown Rice (150g)', 'Mixed Vegetables'],
      completed: true,
    },
    {
      id: 'meal_004',
      name: 'Pre-Workout',
      time: '4:30 PM',
      calories: 200,
      items: ['Whey Protein Shake', 'Banana'],
      completed: false,
    },
    {
      id: 'meal_005',
      name: 'Dinner',
      time: '8:00 PM',
      calories: 550,
      items: ['Salmon Fillet (180g)', 'Sweet Potato', 'Broccoli'],
      completed: false,
    },
    {
      id: 'meal_006',
      name: 'Before Bed',
      time: '10:00 PM',
      calories: 200,
      items: ['Casein Protein', 'Peanut Butter (1 tbsp)'],
      completed: false,
    },
  ],
};

export const attendanceHistory = [
  { date: '2026-07-01', checkedIn: true, time: '6:30 AM', duration: '1h 15m' },
  { date: '2026-07-02', checkedIn: true, time: '7:00 AM', duration: '1h 00m' },
  { date: '2026-07-03', checkedIn: false },
  { date: '2026-07-04', checkedIn: true, time: '6:45 AM', duration: '1h 20m' },
  { date: '2026-07-05', checkedIn: true, time: '5:30 AM', duration: '1h 30m' },
  { date: '2026-07-06', checkedIn: false },
  { date: '2026-07-07', checkedIn: true, time: '7:15 AM', duration: '55m' },
  { date: '2026-07-08', checkedIn: true, time: '6:00 AM', duration: '1h 10m' },
  { date: '2026-07-09', checkedIn: true, time: '6:30 AM', duration: '1h 05m' },
  { date: '2026-07-10', checkedIn: true, time: '7:00 AM', duration: '1h 00m' },
  { date: '2026-07-11', checkedIn: false },
  { date: '2026-07-12', checkedIn: true, time: '6:15 AM', duration: '1h 25m' },
  { date: '2026-07-13', checkedIn: false },
  { date: '2026-07-14', checkedIn: true, time: '6:30 AM', duration: '1h 15m' },
  { date: '2026-07-15', checkedIn: true, time: '5:45 AM', duration: '1h 30m' },
  { date: '2026-07-16', checkedIn: true, time: '6:00 AM', duration: '1h 20m' },
  { date: '2026-07-17', checkedIn: true, time: '6:30 AM', duration: '1h 10m' },
  { date: '2026-07-18', checkedIn: true, time: '7:00 AM', duration: '55m' },
  { date: '2026-07-19', checkedIn: true, time: '6:15 AM', duration: '1h 15m' },
];

export const progressData = [
  { month: 'Jan', weight: 82, bodyFat: 22, muscle: 38 },
  { month: 'Feb', weight: 80, bodyFat: 21, muscle: 38.5 },
  { month: 'Mar', weight: 79, bodyFat: 20, muscle: 39 },
  { month: 'Apr', weight: 78, bodyFat: 19.5, muscle: 39.5 },
  { month: 'May', weight: 77, bodyFat: 19, muscle: 40 },
  { month: 'Jun', weight: 76.5, bodyFat: 18.5, muscle: 40.5 },
  { month: 'Jul', weight: 76, bodyFat: 18, muscle: 41 },
];

export const trainers = [
  {
    id: 'trn_001',
    name: 'Vikram Singh',
    specialization: 'Strength & Conditioning',
    rating: 4.9,
    reviews: 142,
    price: 3500,
    pricePer: 'session',
    experience: '8 years',
    available: true,
    nextSlot: 'Today, 5:00 PM',
    clients: 24,
  },
  {
    id: 'trn_002',
    name: 'Priya Sharma',
    specialization: 'Yoga & Flexibility',
    rating: 4.8,
    reviews: 98,
    price: 2500,
    pricePer: 'session',
    experience: '6 years',
    available: true,
    nextSlot: 'Today, 6:30 PM',
    clients: 18,
  },
  {
    id: 'trn_003',
    name: 'Amit Kumar',
    specialization: 'Weight Loss & HIIT',
    rating: 4.7,
    reviews: 115,
    price: 3000,
    pricePer: 'session',
    experience: '5 years',
    available: false,
    nextSlot: 'Tomorrow, 8:00 AM',
    clients: 20,
  },
  {
    id: 'trn_004',
    name: 'Neha Patel',
    specialization: 'CrossFit',
    rating: 4.9,
    reviews: 87,
    price: 4000,
    pricePer: 'session',
    experience: '7 years',
    available: true,
    nextSlot: 'Today, 7:00 PM',
    clients: 15,
  },
];

export const notifications = [
  { id: 'n1', type: 'workout', title: 'Workout Reminder', message: 'Push Day starts in 30 minutes. Get ready!', time: '30 min ago', read: false },
  { id: 'n2', type: 'payment', title: 'Payment Received', message: 'Your Elite Pro membership payment of ₹3,499 was successful.', time: '2 hours ago', read: false },
  { id: 'n3', type: 'achievement', title: 'New Achievement! 🏆', message: 'You hit a 14-day streak! Keep it going!', time: '1 day ago', read: true },
  { id: 'n4', type: 'announcement', title: 'New Equipment Added', message: 'We have added new Olympic barbells and bumper plates in Zone B.', time: '2 days ago', read: true },
  { id: 'n5', type: 'trainer', title: 'Session Confirmed', message: 'Your session with Vikram Singh is confirmed for tomorrow at 5:00 PM.', time: '3 days ago', read: true },
];

export const paymentHistory = [
  { id: 'pay_001', date: '2026-07-01', amount: 3499, plan: 'Elite Pro', status: 'Paid', method: 'UPI', invoice: 'INV-2026-071' },
  { id: 'pay_002', date: '2026-04-01', amount: 3499, plan: 'Elite Pro', status: 'Paid', method: 'Card', invoice: 'INV-2026-041' },
  { id: 'pay_003', date: '2026-01-01', amount: 3499, plan: 'Elite Pro', status: 'Paid', method: 'UPI', invoice: 'INV-2026-011' },
  { id: 'pay_004', date: '2025-11-15', amount: 1499, plan: 'Starter', status: 'Paid', method: 'Card', invoice: 'INV-2025-111' },
];

// ---- Trainer Mock Data ----
export const trainerClients = [
  { id: 'cl_001', name: 'Arjun Mehta', plan: 'Elite Pro', progress: 72, goal: 'Muscle Gain', lastSession: '2 days ago', nextSession: 'Today, 5:00 PM', attendance: 85 },
  { id: 'cl_002', name: 'Sneha Reddy', plan: 'Ultimate', progress: 45, goal: 'Weight Loss', lastSession: 'Yesterday', nextSession: 'Tomorrow, 8:00 AM', attendance: 92 },
  { id: 'cl_003', name: 'Karan Patel', plan: 'Elite Pro', progress: 88, goal: 'Strength', lastSession: 'Today', nextSession: 'Wed, 6:00 PM', attendance: 78 },
  { id: 'cl_004', name: 'Meera Joshi', plan: 'Starter', progress: 30, goal: 'General Fitness', lastSession: '3 days ago', nextSession: 'Today, 7:00 PM', attendance: 65 },
  { id: 'cl_005', name: 'Rohan Das', plan: 'Ultimate', progress: 60, goal: 'Body Recomp', lastSession: 'Yesterday', nextSession: 'Thu, 5:30 PM', attendance: 88 },
  { id: 'cl_006', name: 'Anita Iyer', plan: 'Elite Pro', progress: 55, goal: 'Toning', lastSession: '4 days ago', nextSession: 'Fri, 9:00 AM', attendance: 70 },
];

export const trainerSchedule = [
  { id: 'sch_001', client: 'Arjun Mehta', time: '5:00 PM', duration: '60 min', type: 'Strength Training', status: 'upcoming' },
  { id: 'sch_002', client: 'Meera Joshi', time: '7:00 PM', duration: '45 min', type: 'Cardio & Core', status: 'upcoming' },
  { id: 'sch_003', client: 'Group Class', time: '8:00 PM', duration: '60 min', type: 'HIIT Circuit', status: 'upcoming' },
];

export const trainerEarnings = {
  thisMonth: 85000,
  lastMonth: 78000,
  pending: 12000,
  totalClients: 18,
  sessionsThisMonth: 48,
  monthlyData: [
    { month: 'Jan', earnings: 65000 },
    { month: 'Feb', earnings: 72000 },
    { month: 'Mar', earnings: 68000 },
    { month: 'Apr', earnings: 75000 },
    { month: 'May', earnings: 80000 },
    { month: 'Jun', earnings: 78000 },
    { month: 'Jul', earnings: 85000 },
  ],
};

// ---- Admin Mock Data ----
export const adminStats = {
  totalMembers: 1247,
  activeMembers: 1089,
  newMembersThisMonth: 87,
  memberGrowth: 12.5,
  totalTrainers: 18,
  totalRevenue: 4250000,
  monthlyRevenue: 685000,
  revenueGrowth: 15.2,
  avgAttendance: 78,
  equipmentCount: 156,
  activeBranches: 3,
  pendingPayments: 23,
};

export const revenueData = [
  { month: 'Jan', revenue: 520000, expenses: 180000, members: 980 },
  { month: 'Feb', revenue: 545000, expenses: 185000, members: 1020 },
  { month: 'Mar', revenue: 580000, expenses: 190000, members: 1060 },
  { month: 'Apr', revenue: 610000, expenses: 195000, members: 1100 },
  { month: 'May', revenue: 640000, expenses: 200000, members: 1150 },
  { month: 'Jun', revenue: 665000, expenses: 205000, members: 1200 },
  { month: 'Jul', revenue: 685000, expenses: 210000, members: 1247 },
];

export const attendanceData = [
  { day: 'Mon', morning: 85, afternoon: 45, evening: 120 },
  { day: 'Tue', morning: 78, afternoon: 42, evening: 115 },
  { day: 'Wed', morning: 92, afternoon: 50, evening: 130 },
  { day: 'Thu', morning: 80, afternoon: 38, evening: 110 },
  { day: 'Fri', morning: 75, afternoon: 40, evening: 105 },
  { day: 'Sat', morning: 110, afternoon: 65, evening: 90 },
  { day: 'Sun', morning: 60, afternoon: 30, evening: 45 },
];

export const membersList = [
  { id: 'm001', name: 'Arjun Mehta', plan: 'Elite Pro', status: 'Active', joinDate: '2025-11-15', expiry: '2026-11-15', phone: '+91 98765 43210', attendance: 85 },
  { id: 'm002', name: 'Sneha Reddy', plan: 'Ultimate', status: 'Active', joinDate: '2025-09-01', expiry: '2026-09-01', phone: '+91 87654 32109', attendance: 92 },
  { id: 'm003', name: 'Karan Patel', plan: 'Elite Pro', status: 'Active', joinDate: '2026-01-10', expiry: '2026-04-10', phone: '+91 76543 21098', attendance: 78 },
  { id: 'm004', name: 'Meera Joshi', plan: 'Starter', status: 'Expiring', joinDate: '2026-06-01', expiry: '2026-07-01', phone: '+91 65432 10987', attendance: 65 },
  { id: 'm005', name: 'Rohan Das', plan: 'Ultimate', status: 'Active', joinDate: '2026-02-15', expiry: '2027-02-15', phone: '+91 54321 09876', attendance: 88 },
  { id: 'm006', name: 'Anita Iyer', plan: 'Elite Pro', status: 'Frozen', joinDate: '2025-08-20', expiry: '2026-08-20', phone: '+91 43210 98765', attendance: 70 },
  { id: 'm007', name: 'Deepak Verma', plan: 'Starter', status: 'Expired', joinDate: '2026-03-01', expiry: '2026-04-01', phone: '+91 32109 87654', attendance: 45 },
  { id: 'm008', name: 'Pooja Nair', plan: 'Elite Pro', status: 'Active', joinDate: '2026-04-15', expiry: '2026-07-15', phone: '+91 21098 76543', attendance: 90 },
];

export const equipment = [
  { id: 'eq_001', name: 'Olympic Barbell', category: 'Free Weights', quantity: 8, condition: 'Excellent', lastMaintenance: '2026-06-15', nextMaintenance: '2026-09-15', warranty: '2028-01-01' },
  { id: 'eq_002', name: 'Adjustable Dumbbell Set', category: 'Free Weights', quantity: 20, condition: 'Good', lastMaintenance: '2026-05-01', nextMaintenance: '2026-08-01', warranty: '2027-06-01' },
  { id: 'eq_003', name: 'Commercial Treadmill', category: 'Cardio', quantity: 12, condition: 'Excellent', lastMaintenance: '2026-07-01', nextMaintenance: '2026-10-01', warranty: '2029-03-01' },
  { id: 'eq_004', name: 'Cable Crossover Machine', category: 'Machines', quantity: 3, condition: 'Good', lastMaintenance: '2026-04-15', nextMaintenance: '2026-07-15', warranty: '2028-04-01' },
  { id: 'eq_005', name: 'Leg Press Machine', category: 'Machines', quantity: 4, condition: 'Fair', lastMaintenance: '2026-06-01', nextMaintenance: '2026-07-30', warranty: '2027-12-01' },
  { id: 'eq_006', name: 'Rowing Machine', category: 'Cardio', quantity: 6, condition: 'Excellent', lastMaintenance: '2026-07-10', nextMaintenance: '2026-10-10', warranty: '2029-01-01' },
  { id: 'eq_007', name: 'Squat Rack', category: 'Free Weights', quantity: 6, condition: 'Good', lastMaintenance: '2026-05-20', nextMaintenance: '2026-08-20', warranty: '2028-05-01' },
  { id: 'eq_008', name: 'Spin Bike', category: 'Cardio', quantity: 15, condition: 'Excellent', lastMaintenance: '2026-06-25', nextMaintenance: '2026-09-25', warranty: '2029-06-01' },
];

export const announcements = [
  { id: 'ann_001', title: 'New Equipment in Zone B', message: 'We have added 4 new Olympic platforms and competition-grade bumper plates.', date: '2026-07-18', audience: 'All Members', status: 'Sent', reads: 856 },
  { id: 'ann_002', title: 'Independence Day Offer', message: 'Get 25% off on all annual memberships. Valid till Aug 15.', date: '2026-07-15', audience: 'Prospects', status: 'Scheduled', reads: 0 },
  { id: 'ann_003', title: 'Maintenance Notice', message: 'The steam room will be under maintenance on July 20-21.', date: '2026-07-14', audience: 'All Members', status: 'Sent', reads: 1102 },
];

export const branches = [
  { id: 'br_001', name: 'Koramangala', city: 'Bangalore', members: 520, trainers: 8, revenue: 285000, status: 'Active' },
  { id: 'br_002', name: 'Indiranagar', city: 'Bangalore', members: 410, trainers: 6, revenue: 225000, status: 'Active' },
  { id: 'br_003', name: 'HSR Layout', city: 'Bangalore', members: 317, trainers: 4, revenue: 175000, status: 'Active' },
];

// ============================================
// Classes & Group Sessions
// ============================================
export const classCategories = [
  { id: 'yoga', name: 'Yoga', icon: '🧘', color: '#14B8A6' },
  { id: 'hiit', name: 'HIIT', icon: '🔥', color: '#EF4444' },
  { id: 'zumba', name: 'Zumba', icon: '💃', color: '#EC4899' },
  { id: 'spin', name: 'Spin', icon: '🚴', color: '#F59E0B' },
  { id: 'boxing', name: 'Boxing', icon: '🥊', color: '#8B5CF6' },
  { id: 'pilates', name: 'Pilates', icon: '🤸', color: '#3B82F6' },
  { id: 'crossfit', name: 'CrossFit', icon: '🏋️', color: '#22C55E' },
  { id: 'dance', name: 'Dance', icon: '🕺', color: '#D946EF' },
];

export const gymClasses = [
  { id: 'cls_001', name: 'Power Yoga Flow', category: 'yoga', instructor: 'Priya Sharma', instructorId: 'trn_002', duration: 60, capacity: 20, enrolled: 16, difficulty: 'Intermediate', time: '6:30 AM', days: ['Mon', 'Wed', 'Fri'], branch: 'Koramangala', rating: 4.8, reviews: 45, price: 0, description: 'A dynamic yoga session combining strength poses with fluid transitions to build flexibility and core stability.', equipment: ['Yoga Mat', 'Blocks'], calories: 320 },
  { id: 'cls_002', name: 'HIIT Inferno', category: 'hiit', instructor: 'Amit Kumar', instructorId: 'trn_003', duration: 45, capacity: 25, enrolled: 24, difficulty: 'Advanced', time: '7:00 AM', days: ['Tue', 'Thu', 'Sat'], branch: 'Koramangala', rating: 4.9, reviews: 78, price: 0, description: 'High-intensity interval training that pushes your limits. Burn maximum calories in minimum time.', equipment: ['Kettlebell', 'Battle Ropes'], calories: 550 },
  { id: 'cls_003', name: 'Zumba Party', category: 'zumba', instructor: 'Neha Patel', instructorId: 'trn_004', duration: 50, capacity: 30, enrolled: 22, difficulty: 'Beginner', time: '6:00 PM', days: ['Mon', 'Wed', 'Fri'], branch: 'Koramangala', rating: 4.7, reviews: 62, price: 0, description: 'Dance your way to fitness with Latin-inspired moves. No dance experience needed!', equipment: [], calories: 400 },
  { id: 'cls_004', name: 'Spin Surge', category: 'spin', instructor: 'Vikram Singh', instructorId: 'trn_001', duration: 45, capacity: 15, enrolled: 14, difficulty: 'Intermediate', time: '5:30 AM', days: ['Mon', 'Tue', 'Thu', 'Fri'], branch: 'Koramangala', rating: 4.9, reviews: 89, price: 0, description: 'Indoor cycling with intervals — climb hills, sprint flats, and feel the burn.', equipment: ['Spin Bike'], calories: 600 },
  { id: 'cls_005', name: 'Boxing Basics', category: 'boxing', instructor: 'Amit Kumar', instructorId: 'trn_003', duration: 60, capacity: 16, enrolled: 10, difficulty: 'Beginner', time: '8:00 AM', days: ['Sat', 'Sun'], branch: 'Indiranagar', rating: 4.6, reviews: 34, price: 200, description: 'Learn boxing fundamentals — footwork, jabs, crosses, and combinations for a full-body workout.', equipment: ['Boxing Gloves', 'Hand Wraps'], calories: 480 },
  { id: 'cls_006', name: 'Pilates Core', category: 'pilates', instructor: 'Priya Sharma', instructorId: 'trn_002', duration: 50, capacity: 18, enrolled: 12, difficulty: 'Beginner', time: '10:00 AM', days: ['Tue', 'Thu'], branch: 'HSR Layout', rating: 4.8, reviews: 41, price: 0, description: 'Strengthen your core and improve posture with controlled Pilates movements.', equipment: ['Mat', 'Resistance Band'], calories: 280 },
  { id: 'cls_007', name: 'CrossFit WOD', category: 'crossfit', instructor: 'Neha Patel', instructorId: 'trn_004', duration: 60, capacity: 12, enrolled: 12, difficulty: 'Advanced', time: '6:00 AM', days: ['Mon', 'Wed', 'Fri'], branch: 'Koramangala', rating: 4.9, reviews: 56, price: 300, description: 'Workout of the Day — constantly varied functional movements at high intensity.', equipment: ['Barbell', 'Pull-up Bar', 'Box'], calories: 700 },
  { id: 'cls_008', name: 'Bollywood Dance Fitness', category: 'dance', instructor: 'Sneha Verma', instructorId: 'trn_005', duration: 55, capacity: 25, enrolled: 18, difficulty: 'Beginner', time: '7:00 PM', days: ['Tue', 'Thu', 'Sat'], branch: 'Indiranagar', rating: 4.7, reviews: 53, price: 0, description: 'Cardio dance fitness set to Bollywood bangers. Sweat, smile, and repeat.', equipment: [], calories: 380 },
];

export const myBookings = [
  { id: 'bk_001', classId: 'cls_001', className: 'Power Yoga Flow', instructor: 'Priya Sharma', date: '2026-07-20', time: '6:30 AM', status: 'Confirmed', branch: 'Koramangala' },
  { id: 'bk_002', classId: 'cls_004', className: 'Spin Surge', instructor: 'Vikram Singh', date: '2026-07-21', time: '5:30 AM', status: 'Confirmed', branch: 'Koramangala' },
  { id: 'bk_003', classId: 'cls_002', className: 'HIIT Inferno', instructor: 'Amit Kumar', date: '2026-07-22', time: '7:00 AM', status: 'Waitlisted', branch: 'Koramangala' },
  { id: 'bk_004', classId: 'cls_003', className: 'Zumba Party', instructor: 'Neha Patel', date: '2026-07-18', time: '6:00 PM', status: 'Completed', branch: 'Koramangala' },
  { id: 'bk_005', classId: 'cls_007', className: 'CrossFit WOD', instructor: 'Neha Patel', date: '2026-07-17', time: '6:00 AM', status: 'Completed', branch: 'Koramangala' },
];

// ============================================
// Gamification
// ============================================
export const achievements = [
  { id: 'ach_001', name: 'First Steps', description: 'Complete your first workout', icon: '👣', earned: true, earnedDate: '2025-11-16', xp: 50, category: 'workout' },
  { id: 'ach_002', name: 'Streak Starter', description: '7-day check-in streak', icon: '🔥', earned: true, earnedDate: '2025-11-23', xp: 100, category: 'consistency' },
  { id: 'ach_003', name: 'Centurion', description: 'Complete 100 workouts', icon: '💯', earned: true, earnedDate: '2026-04-10', xp: 500, category: 'workout' },
  { id: 'ach_004', name: 'Iron Will', description: '30-day consecutive streak', icon: '🏆', earned: false, progress: 14, target: 30, xp: 300, category: 'consistency' },
  { id: 'ach_005', name: 'Social Butterfly', description: 'Refer 5 friends', icon: '🦋', earned: false, progress: 2, target: 5, xp: 250, category: 'social' },
  { id: 'ach_006', name: 'Class Explorer', description: 'Try 5 different class types', icon: '🧭', earned: true, earnedDate: '2026-06-20', xp: 200, category: 'class' },
  { id: 'ach_007', name: 'Heavy Lifter', description: 'Bench press your body weight', icon: '🏋️', earned: false, progress: 68, target: 76, xp: 400, category: 'strength' },
  { id: 'ach_008', name: 'Early Bird', description: 'Check in before 6 AM 20 times', icon: '🌅', earned: true, earnedDate: '2026-03-15', xp: 200, category: 'consistency' },
  { id: 'ach_009', name: 'Calorie Crusher', description: 'Burn 50,000 calories total', icon: '💥', earned: false, progress: 42500, target: 50000, xp: 500, category: 'workout' },
  { id: 'ach_010', name: 'Diet Disciple', description: 'Log meals for 30 days straight', icon: '🥗', earned: false, progress: 12, target: 30, xp: 300, category: 'nutrition' },
];

export const memberXP = { current: 2150, level: 'Silver', nextLevel: 'Gold', nextLevelXP: 3000 };

export const leaderboard = [
  { rank: 1, name: 'Karan Patel', xp: 4820, level: 'Gold', streak: 45, branch: 'Koramangala' },
  { rank: 2, name: 'Sneha Reddy', xp: 4510, level: 'Gold', streak: 38, branch: 'Koramangala' },
  { rank: 3, name: 'Rohan Das', xp: 3980, level: 'Gold', streak: 32, branch: 'Indiranagar' },
  { rank: 4, name: 'Anita Iyer', xp: 3200, level: 'Silver', streak: 28, branch: 'HSR Layout' },
  { rank: 5, name: 'Arjun Mehta', xp: 2150, level: 'Silver', streak: 14, branch: 'Koramangala' },
  { rank: 6, name: 'Meera Joshi', xp: 1980, level: 'Silver', streak: 22, branch: 'Koramangala' },
  { rank: 7, name: 'Deepak Verma', xp: 1520, level: 'Bronze', streak: 8, branch: 'Indiranagar' },
  { rank: 8, name: 'Pooja Nair', xp: 1340, level: 'Bronze', streak: 15, branch: 'HSR Layout' },
];

export const challenges = [
  { id: 'ch_001', name: '30-Day Plank Challenge', description: 'Hold a plank every day for 30 days, increasing duration each week.', participants: 156, startDate: '2026-07-01', endDate: '2026-07-31', progress: 19, total: 30, reward: '500 XP + Badge', category: 'strength', joined: true },
  { id: 'ch_002', name: '10K Steps Daily', description: 'Walk 10,000 steps every day for the entire month.', participants: 234, startDate: '2026-07-01', endDate: '2026-07-31', progress: 15, total: 31, reward: '300 XP', category: 'cardio', joined: true },
  { id: 'ch_003', name: '90-Day Transformation', description: 'Commit to 90 days of training, diet tracking, and weekly progress photos.', participants: 78, startDate: '2026-06-01', endDate: '2026-08-31', progress: 49, total: 90, reward: '₹5,000 Credit + Trophy', category: 'transformation', joined: false },
  { id: 'ch_004', name: 'Protein Challenge', description: 'Hit your daily protein target for 21 consecutive days.', participants: 189, startDate: '2026-07-10', endDate: '2026-07-31', progress: 8, total: 21, reward: '200 XP + Badge', category: 'nutrition', joined: false },
];

// ============================================
// Wallet & Referrals
// ============================================
export const walletData = {
  balance: 1250,
  totalEarned: 4500,
  totalSpent: 3250,
  transactions: [
    { id: 'wt_001', type: 'credit', amount: 500, description: 'Referral bonus — Deepak Verma joined', date: '2026-07-15', source: 'referral' },
    { id: 'wt_002', type: 'debit', amount: 200, description: 'Boxing Basics class fee', date: '2026-07-14', source: 'class' },
    { id: 'wt_003', type: 'credit', amount: 250, description: 'Cashback on annual plan renewal', date: '2026-07-01', source: 'cashback' },
    { id: 'wt_004', type: 'debit', amount: 300, description: 'CrossFit WOD class fee', date: '2026-06-28', source: 'class' },
    { id: 'wt_005', type: 'credit', amount: 500, description: 'Referral bonus — Meera Joshi joined', date: '2026-06-20', source: 'referral' },
    { id: 'wt_006', type: 'credit', amount: 200, description: 'Review reward', date: '2026-06-15', source: 'reward' },
  ],
};

export const referralData = {
  code: 'ARJUN2026',
  totalReferred: 4,
  successfulJoins: 2,
  pendingInvites: 2,
  totalEarned: 1000,
  referrals: [
    { id: 'ref_001', name: 'Deepak Verma', status: 'Joined', date: '2026-07-15', reward: 500 },
    { id: 'ref_002', name: 'Meera Joshi', status: 'Joined', date: '2026-06-20', reward: 500 },
    { id: 'ref_003', name: 'Rahul Gupta', status: 'Invited', date: '2026-07-10', reward: 0 },
    { id: 'ref_004', name: 'Simran Kaur', status: 'Invited', date: '2026-07-18', reward: 0 },
  ],
};

// ============================================
// Store / Marketplace
// ============================================
export const storeCategories = ['All', 'Protein', 'Pre-Workout', 'Vitamins', 'Accessories', 'Apparel'];

export const storeProducts = [
  { id: 'prod_001', name: 'Whey Protein Isolate', brand: 'MuscleBlaze', category: 'Protein', price: 2499, mrp: 3199, rating: 4.7, reviews: 1245, image: null, description: 'Premium whey protein isolate with 28g protein per serving. Zero sugar, fast absorbing.', sizes: ['1 kg', '2 kg', '5 kg'], flavors: ['Chocolate', 'Vanilla', 'Strawberry'], inStock: true, bestseller: true },
  { id: 'prod_002', name: 'Creatine Monohydrate', brand: 'Optimum Nutrition', category: 'Pre-Workout', price: 1199, mrp: 1499, rating: 4.8, reviews: 876, image: null, description: 'Micronized creatine for strength, power, and muscle volume. 200 mesh for better absorption.', sizes: ['250g', '500g'], flavors: ['Unflavored'], inStock: true, bestseller: true },
  { id: 'prod_003', name: 'BCAA Energy Drink', brand: 'GymNation', category: 'Pre-Workout', price: 899, mrp: 1199, rating: 4.5, reviews: 342, image: null, description: 'Intra-workout BCAA with electrolytes and caffeine for sustained energy and recovery.', sizes: ['300g'], flavors: ['Blue Raspberry', 'Mango', 'Watermelon'], inStock: true, bestseller: false },
  { id: 'prod_004', name: 'Multivitamin Daily', brand: 'HealthVit', category: 'Vitamins', price: 599, mrp: 799, rating: 4.4, reviews: 567, image: null, description: 'Complete daily multivitamin with 23 essential vitamins and minerals.', sizes: ['60 tabs', '120 tabs'], flavors: [], inStock: true, bestseller: false },
  { id: 'prod_005', name: 'Gym Gloves Pro', brand: 'OkGym', category: 'Accessories', price: 699, mrp: 999, rating: 4.6, reviews: 231, image: null, description: 'Premium leather gym gloves with wrist support. Anti-slip grip.', sizes: ['S', 'M', 'L', 'XL'], flavors: [], inStock: true, bestseller: false },
  { id: 'prod_006', name: 'Performance T-Shirt', brand: 'OkGym', category: 'Apparel', price: 999, mrp: 1499, rating: 4.8, reviews: 156, image: null, description: 'Moisture-wicking, anti-odor performance tee. 4-way stretch fabric.', sizes: ['S', 'M', 'L', 'XL', 'XXL'], flavors: [], inStock: true, bestseller: true },
  { id: 'prod_007', name: 'Resistance Band Set', brand: 'OkGym', category: 'Accessories', price: 799, mrp: 1199, rating: 4.5, reviews: 189, image: null, description: '5-level resistance band set for warm-ups, rehab, and home workouts.', sizes: [], flavors: [], inStock: true, bestseller: false },
  { id: 'prod_008', name: 'Shaker Bottle Pro', brand: 'OkGym', category: 'Accessories', price: 399, mrp: 599, rating: 4.6, reviews: 445, image: null, description: '700ml leak-proof shaker with wire whisk ball and supplement compartment.', sizes: ['500ml', '700ml'], flavors: [], inStock: true, bestseller: true },
];

export const cartItems = [
  { productId: 'prod_001', name: 'Whey Protein Isolate', price: 2499, quantity: 1, size: '2 kg', flavor: 'Chocolate' },
  { productId: 'prod_008', name: 'Shaker Bottle Pro', price: 399, quantity: 2, size: '700ml', flavor: null },
];

// ============================================
// Food Database (for logging)
// ============================================
export const foodDatabase = [
  { id: 'fd_001', name: 'Chicken Breast (Grilled)', calories: 165, protein: 31, carbs: 0, fats: 3.6, serving: '100g', category: 'Protein' },
  { id: 'fd_002', name: 'Brown Rice', calories: 112, protein: 2.3, carbs: 24, fats: 0.8, serving: '100g', category: 'Carbs' },
  { id: 'fd_003', name: 'Egg (Whole, Boiled)', calories: 78, protein: 6.3, carbs: 0.6, fats: 5.3, serving: '1 egg', category: 'Protein' },
  { id: 'fd_004', name: 'Egg White', calories: 17, protein: 3.6, carbs: 0.2, fats: 0, serving: '1 white', category: 'Protein' },
  { id: 'fd_005', name: 'Paneer', calories: 265, protein: 18, carbs: 1.2, fats: 21, serving: '100g', category: 'Protein' },
  { id: 'fd_006', name: 'Oats', calories: 389, protein: 16.9, carbs: 66, fats: 6.9, serving: '100g', category: 'Carbs' },
  { id: 'fd_007', name: 'Banana', calories: 89, protein: 1.1, carbs: 23, fats: 0.3, serving: '1 medium', category: 'Fruit' },
  { id: 'fd_008', name: 'Greek Yogurt', calories: 59, protein: 10, carbs: 3.6, fats: 0.4, serving: '100g', category: 'Dairy' },
  { id: 'fd_009', name: 'Almonds', calories: 579, protein: 21, carbs: 22, fats: 49, serving: '100g', category: 'Nuts' },
  { id: 'fd_010', name: 'Whey Protein Shake', calories: 120, protein: 24, carbs: 3, fats: 1.5, serving: '1 scoop', category: 'Supplement' },
  { id: 'fd_011', name: 'Roti (Whole Wheat)', calories: 120, protein: 3.5, carbs: 20, fats: 3.7, serving: '1 roti', category: 'Carbs' },
  { id: 'fd_012', name: 'Dal (Masoor)', calories: 116, protein: 9, carbs: 20, fats: 0.4, serving: '1 cup', category: 'Protein' },
  { id: 'fd_013', name: 'Sweet Potato', calories: 86, protein: 1.6, carbs: 20, fats: 0.1, serving: '100g', category: 'Carbs' },
  { id: 'fd_014', name: 'Salmon Fillet', calories: 208, protein: 20, carbs: 0, fats: 13, serving: '100g', category: 'Protein' },
  { id: 'fd_015', name: 'Broccoli', calories: 34, protein: 2.8, carbs: 7, fats: 0.4, serving: '100g', category: 'Vegetable' },
  { id: 'fd_016', name: 'Peanut Butter', calories: 588, protein: 25, carbs: 20, fats: 50, serving: '100g', category: 'Nuts' },
];

// ============================================
// Chat Messages
// ============================================
export const chatMessages = [
  { id: 'msg_001', sender: 'trainer', senderName: 'Vikram Singh', text: 'Great session today! Your bench form has improved a lot.', time: '5:45 PM', date: '2026-07-19', read: true },
  { id: 'msg_002', sender: 'member', senderName: 'Arjun Mehta', text: 'Thanks coach! Should I increase the weight next session?', time: '5:48 PM', date: '2026-07-19', read: true },
  { id: 'msg_003', sender: 'trainer', senderName: 'Vikram Singh', text: 'Yes, let\'s add 2.5kg on each side. Also, try to get 8 hours of sleep before heavy days.', time: '5:50 PM', date: '2026-07-19', read: true },
  { id: 'msg_004', sender: 'trainer', senderName: 'Vikram Singh', text: 'I\'ve updated your workout plan. Check the new exercises for tomorrow.', time: '6:15 PM', date: '2026-07-19', read: false },
  { id: 'msg_005', sender: 'trainer', senderName: 'Vikram Singh', text: 'Don\'t forget to have your pre-workout meal at least 1 hour before.', time: '6:16 PM', date: '2026-07-19', read: false },
];

// ============================================
// Guest Passes
// ============================================
export const guestPasses = [
  { id: 'gp_001', type: 'Single Day', price: 499, validDays: 1, features: ['Full Gym Access', 'Locker Room', 'Shower'] },
  { id: 'gp_002', type: '3-Day Pass', price: 999, validDays: 3, features: ['Full Gym Access', 'Locker Room', 'Shower', '1 Group Class'] },
  { id: 'gp_003', type: 'Weekly Pass', price: 1999, validDays: 7, features: ['Full Gym Access', 'Locker Room', 'Shower', 'All Group Classes', 'Steam & Sauna'] },
];

export const myGuestPasses = [
  { id: 'mgp_001', passType: '3-Day Pass', guestName: 'Rahul Gupta', guestPhone: '+91 98765 00001', purchaseDate: '2026-07-18', expiryDate: '2026-07-21', status: 'Active', usedDays: 1 },
];

// ============================================
// Admin — Lead Management
// ============================================
export const leads = [
  { id: 'ld_001', name: 'Aditya Sharma', phone: '+91 99001 11001', email: 'aditya@email.com', source: 'Walk-in', stage: 'Hot', assignedTo: 'Sales Team', interest: 'Elite Pro', lastContact: '2026-07-19', notes: 'Very interested. Wants to start next week.', followUpDate: '2026-07-20', created: '2026-07-17' },
  { id: 'ld_002', name: 'Divya Menon', phone: '+91 99001 11002', email: 'divya@email.com', source: 'Website', stage: 'Warm', assignedTo: 'Priya', interest: 'Starter', lastContact: '2026-07-18', notes: 'Enquired about yoga classes. Budget conscious.', followUpDate: '2026-07-22', created: '2026-07-15' },
  { id: 'ld_003', name: 'Suresh Menon', phone: '+91 99001 11003', email: 'suresh@email.com', source: 'Referral', stage: 'Hot', assignedTo: 'Sales Team', interest: 'Ultimate', lastContact: '2026-07-19', notes: 'Referred by Karan Patel. Corporate employee.', followUpDate: '2026-07-20', created: '2026-07-18' },
  { id: 'ld_004', name: 'Kavita Rao', phone: '+91 99001 11004', email: 'kavita@email.com', source: 'Instagram', stage: 'Cold', assignedTo: 'Sales Team', interest: 'Starter', lastContact: '2026-07-14', notes: 'Liked our Instagram post. DM\'d for pricing.', followUpDate: '2026-07-25', created: '2026-07-10' },
  { id: 'ld_005', name: 'Nikhil Jain', phone: '+91 99001 11005', email: 'nikhil@email.com', source: 'Google', stage: 'Warm', assignedTo: 'Amit', interest: 'Elite Pro', lastContact: '2026-07-17', notes: 'Found us on Google Maps. Visited once for trial.', followUpDate: '2026-07-21', created: '2026-07-12' },
  { id: 'ld_006', name: 'Tanya Bhatia', phone: '+91 99001 11006', email: 'tanya@email.com', source: 'Walk-in', stage: 'Converted', assignedTo: 'Sales Team', interest: 'Elite Pro', lastContact: '2026-07-16', notes: 'Signed up for Elite Pro 3-month plan.', followUpDate: null, created: '2026-07-08' },
  { id: 'ld_007', name: 'Vikrant Desai', phone: '+91 99001 11007', email: 'vikrant@email.com', source: 'Facebook', stage: 'Lost', assignedTo: 'Sales Team', interest: 'Starter', lastContact: '2026-07-05', notes: 'Chose competitor gym. Price was the issue.', followUpDate: null, created: '2026-06-28' },
];

// ============================================
// Admin — Staff
// ============================================
export const staff = [
  { id: 'stf_001', name: 'Rajesh Kumar', role: 'Front Desk', branch: 'Koramangala', phone: '+91 98001 10001', shift: 'Morning (6 AM - 2 PM)', salary: 25000, joinDate: '2025-06-15', status: 'Active', attendance: 95 },
  { id: 'stf_002', name: 'Sunita Devi', role: 'Front Desk', branch: 'Koramangala', phone: '+91 98001 10002', shift: 'Evening (2 PM - 10 PM)', salary: 25000, joinDate: '2025-08-01', status: 'Active', attendance: 92 },
  { id: 'stf_003', name: 'Mohan Lal', role: 'Housekeeping', branch: 'Koramangala', phone: '+91 98001 10003', shift: 'Morning (5 AM - 1 PM)', salary: 18000, joinDate: '2025-03-10', status: 'Active', attendance: 88 },
  { id: 'stf_004', name: 'Asha Kumari', role: 'Housekeeping', branch: 'Indiranagar', phone: '+91 98001 10004', shift: 'Evening (1 PM - 9 PM)', salary: 18000, joinDate: '2025-09-20', status: 'Active', attendance: 90 },
  { id: 'stf_005', name: 'Arvind Gupta', role: 'Branch Manager', branch: 'Indiranagar', phone: '+91 98001 10005', shift: 'Full Day', salary: 55000, joinDate: '2025-01-15', status: 'Active', attendance: 97 },
  { id: 'stf_006', name: 'Deepa Nair', role: 'Sales Executive', branch: 'Koramangala', phone: '+91 98001 10006', shift: 'Full Day', salary: 30000, joinDate: '2026-01-10', status: 'Active', attendance: 91 },
  { id: 'stf_007', name: 'Santosh Patil', role: 'Maintenance', branch: 'HSR Layout', phone: '+91 98001 10007', shift: 'Morning (7 AM - 3 PM)', salary: 22000, joinDate: '2025-11-01', status: 'On Leave', attendance: 85 },
];

// ============================================
// Admin — Invoices & Expenses
// ============================================
export const invoices = [
  { id: 'inv_001', invoiceNo: 'INV-2026-0719', memberId: 'm001', memberName: 'Arjun Mehta', amount: 3499, tax: 629.82, total: 4128.82, date: '2026-07-01', dueDate: '2026-07-01', status: 'Paid', plan: 'Elite Pro', paymentMethod: 'UPI' },
  { id: 'inv_002', invoiceNo: 'INV-2026-0720', memberId: 'm002', memberName: 'Sneha Reddy', amount: 8999, tax: 1619.82, total: 10618.82, date: '2026-07-05', dueDate: '2026-07-05', status: 'Paid', plan: 'Ultimate', paymentMethod: 'Card' },
  { id: 'inv_003', invoiceNo: 'INV-2026-0721', memberId: 'm004', memberName: 'Meera Joshi', amount: 1499, tax: 269.82, total: 1768.82, date: '2026-07-10', dueDate: '2026-07-10', status: 'Overdue', plan: 'Starter', paymentMethod: 'Pending' },
  { id: 'inv_004', invoiceNo: 'INV-2026-0722', memberId: 'm005', memberName: 'Rohan Das', amount: 3500, tax: 630, total: 4130, date: '2026-07-12', dueDate: '2026-07-12', status: 'Paid', plan: 'PT Package (10)', paymentMethod: 'UPI' },
  { id: 'inv_005', invoiceNo: 'INV-2026-0723', memberId: 'm008', memberName: 'Pooja Nair', amount: 3499, tax: 629.82, total: 4128.82, date: '2026-07-15', dueDate: '2026-07-15', status: 'Paid', plan: 'Elite Pro', paymentMethod: 'Net Banking' },
];

export const expenses = [
  { id: 'exp_001', category: 'Rent', description: 'Monthly rent — Koramangala branch', amount: 180000, date: '2026-07-01', vendor: 'Property Owner', recurring: true, status: 'Paid', approvedBy: 'Ravi Kapoor' },
  { id: 'exp_002', category: 'Salary', description: 'Staff salary — July 2026', amount: 420000, date: '2026-07-01', vendor: 'Payroll', recurring: true, status: 'Paid', approvedBy: 'Ravi Kapoor' },
  { id: 'exp_003', category: 'Utilities', description: 'Electricity bill — Koramangala', amount: 45000, date: '2026-07-05', vendor: 'BESCOM', recurring: true, status: 'Paid', approvedBy: 'Arvind Gupta' },
  { id: 'exp_004', category: 'Maintenance', description: 'Treadmill belt replacement (3 units)', amount: 18000, date: '2026-07-08', vendor: 'FitFix Services', recurring: false, status: 'Paid', approvedBy: 'Ravi Kapoor' },
  { id: 'exp_005', category: 'Marketing', description: 'Instagram ads — July campaign', amount: 25000, date: '2026-07-01', vendor: 'Meta Ads', recurring: true, status: 'Paid', approvedBy: 'Ravi Kapoor' },
  { id: 'exp_006', category: 'Supplies', description: 'Towels and toiletries restock', amount: 8500, date: '2026-07-12', vendor: 'CleanCo', recurring: false, status: 'Pending', approvedBy: null },
  { id: 'exp_007', category: 'Insurance', description: 'Quarterly insurance premium', amount: 35000, date: '2026-07-15', vendor: 'ICICI Lombard', recurring: true, status: 'Paid', approvedBy: 'Ravi Kapoor' },
];

// ============================================
// Admin — Lockers
// ============================================
export const lockers = [
  { id: 'lk_001', number: 'A-001', zone: 'Zone A', size: 'Standard', status: 'Occupied', member: 'Arjun Mehta', memberId: 'm001', monthlyRent: 500, assignedDate: '2026-01-01', expiryDate: '2026-12-31' },
  { id: 'lk_002', number: 'A-002', zone: 'Zone A', size: 'Standard', status: 'Occupied', member: 'Sneha Reddy', memberId: 'm002', monthlyRent: 500, assignedDate: '2026-03-01', expiryDate: '2027-03-01' },
  { id: 'lk_003', number: 'A-003', zone: 'Zone A', size: 'Standard', status: 'Available', member: null, memberId: null, monthlyRent: 500, assignedDate: null, expiryDate: null },
  { id: 'lk_004', number: 'B-001', zone: 'Zone B', size: 'Large', status: 'Occupied', member: 'Rohan Das', memberId: 'm005', monthlyRent: 800, assignedDate: '2026-02-15', expiryDate: '2027-02-15' },
  { id: 'lk_005', number: 'B-002', zone: 'Zone B', size: 'Large', status: 'Available', member: null, memberId: null, monthlyRent: 800, assignedDate: null, expiryDate: null },
  { id: 'lk_006', number: 'B-003', zone: 'Zone B', size: 'Large', status: 'Maintenance', member: null, memberId: null, monthlyRent: 800, assignedDate: null, expiryDate: null },
  { id: 'lk_007', number: 'C-001', zone: 'Zone C', size: 'Premium', status: 'Occupied', member: 'Karan Patel', memberId: 'm003', monthlyRent: 1200, assignedDate: '2026-01-10', expiryDate: '2027-01-10' },
  { id: 'lk_008', number: 'C-002', zone: 'Zone C', size: 'Premium', status: 'Available', member: null, memberId: null, monthlyRent: 1200, assignedDate: null, expiryDate: null },
];

// ============================================
// Admin — Inventory
// ============================================
export const inventory = [
  { id: 'itm_001', name: 'Gym Towels', category: 'Linen', stock: 120, minStock: 50, unit: 'pcs', lastRestocked: '2026-07-10', costPerUnit: 150, vendor: 'CleanCo' },
  { id: 'itm_002', name: 'Hand Sanitizer', category: 'Hygiene', stock: 25, minStock: 10, unit: 'bottles', lastRestocked: '2026-07-05', costPerUnit: 120, vendor: 'HygieneMax' },
  { id: 'itm_003', name: 'Paper Cups', category: 'Supplies', stock: 500, minStock: 200, unit: 'pcs', lastRestocked: '2026-07-01', costPerUnit: 2, vendor: 'PackMart' },
  { id: 'itm_004', name: 'Whey Protein (Retail)', category: 'Supplements', stock: 8, minStock: 5, unit: 'units', lastRestocked: '2026-06-28', costPerUnit: 1800, vendor: 'MuscleBlaze' },
  { id: 'itm_005', name: 'Water Bottles (500ml)', category: 'Beverages', stock: 48, minStock: 24, unit: 'bottles', lastRestocked: '2026-07-08', costPerUnit: 15, vendor: 'AquaPure' },
  { id: 'itm_006', name: 'Toilet Paper', category: 'Hygiene', stock: 3, minStock: 12, unit: 'rolls', lastRestocked: '2026-06-20', costPerUnit: 35, vendor: 'CleanCo' },
  { id: 'itm_007', name: 'Resistance Bands', category: 'Equipment', stock: 15, minStock: 10, unit: 'pcs', lastRestocked: '2026-07-12', costPerUnit: 250, vendor: 'FitGear' },
];

// ============================================
// Admin — Incidents
// ============================================
export const incidents = [
  { id: 'inc_001', type: 'Injury', severity: 'Medium', title: 'Member slipped near pool area', reportedBy: 'Rajesh Kumar', date: '2026-07-18', time: '10:30 AM', location: 'Pool Area', memberInvolved: 'Pooja Nair', description: 'Member slipped on wet floor near pool. Minor bruise on knee. First aid applied.', status: 'Resolved', resolution: 'Placed additional wet floor signs. Mopped area immediately.' },
  { id: 'inc_002', type: 'Equipment', severity: 'Low', title: 'Treadmill #7 belt slipping', reportedBy: 'Mohan Lal', date: '2026-07-17', time: '2:00 PM', location: 'Cardio Zone', memberInvolved: null, description: 'Treadmill belt has started slipping at speeds above 10 km/h.', status: 'In Progress', resolution: 'Vendor contacted. Repair scheduled for July 20.' },
  { id: 'inc_003', type: 'Complaint', severity: 'Low', title: 'AC not working in Studio 2', reportedBy: 'Sunita Devi', date: '2026-07-16', time: '6:00 PM', location: 'Studio 2', memberInvolved: null, description: 'Multiple members complained about AC not cooling in Studio 2 during evening Zumba class.', status: 'Resolved', resolution: 'AC technician serviced the unit. Gas refilled.' },
];

// ============================================
// Admin — Audit Log
// ============================================
export const auditLog = [
  { id: 'aud_001', action: 'Member Created', user: 'Deepa Nair', role: 'Sales', target: 'Tanya Bhatia', details: 'New member registered with Elite Pro plan', timestamp: '2026-07-19 09:15:00' },
  { id: 'aud_002', action: 'Payment Recorded', user: 'Rajesh Kumar', role: 'Front Desk', target: 'Invoice INV-2026-0722', details: 'Cash payment of ₹4,130 recorded', timestamp: '2026-07-19 10:30:00' },
  { id: 'aud_003', action: 'Plan Frozen', user: 'Ravi Kapoor', role: 'Admin', target: 'Anita Iyer', details: 'Membership frozen for 30 days (medical reason)', timestamp: '2026-07-18 14:22:00' },
  { id: 'aud_004', action: 'Trainer Schedule Updated', user: 'Ravi Kapoor', role: 'Admin', target: 'Vikram Singh', details: 'Added Saturday 8 AM slot for Spin Surge class', timestamp: '2026-07-18 11:00:00' },
  { id: 'aud_005', action: 'Expense Approved', user: 'Ravi Kapoor', role: 'Admin', target: 'EXP-007', details: 'Approved insurance premium payment of ₹35,000', timestamp: '2026-07-17 16:45:00' },
  { id: 'aud_006', action: 'Refund Processed', user: 'Ravi Kapoor', role: 'Admin', target: 'Deepak Verma', details: 'Refund of ₹1,499 processed to original UPI', timestamp: '2026-07-17 12:00:00' },
  { id: 'aud_007', action: 'Role Updated', user: 'Ravi Kapoor', role: 'Admin', target: 'Arvind Gupta', details: 'Promoted to Branch Manager — Indiranagar', timestamp: '2026-07-16 09:30:00' },
  { id: 'aud_008', action: 'Equipment Added', user: 'Arvind Gupta', role: 'Manager', target: 'Rowing Machine (x2)', details: '2 rowing machines added to Indiranagar branch', timestamp: '2026-07-15 15:00:00' },
];

// ============================================
// Admin — Campaigns
// ============================================
export const campaigns = [
  { id: 'cmp_001', name: 'Independence Day Sale', type: 'Push + SMS', status: 'Scheduled', audience: 'All Members + Leads', audienceSize: 1850, sentDate: null, scheduledDate: '2026-08-10', openRate: null, clickRate: null, conversions: null, budget: 5000, description: '25% off on annual memberships for Independence Day week.' },
  { id: 'cmp_002', name: 'Win-Back Inactive Members', type: 'Email + WhatsApp', status: 'Active', audience: 'Inactive > 30 days', audienceSize: 158, sentDate: '2026-07-15', scheduledDate: null, openRate: 34, clickRate: 12, conversions: 8, budget: 2000, description: 'Personal outreach to members who haven\'t visited in 30+ days with special comeback offer.' },
  { id: 'cmp_003', name: 'Referral Boost July', type: 'Push', status: 'Completed', audience: 'Active Members', audienceSize: 1089, sentDate: '2026-07-01', scheduledDate: null, openRate: 48, clickRate: 18, conversions: 23, budget: 0, description: 'Double referral bonus for the month of July.' },
  { id: 'cmp_004', name: 'New Class Launch — Boxing', type: 'Email + Push', status: 'Draft', audience: 'Male Members 18-35', audienceSize: 420, sentDate: null, scheduledDate: null, openRate: null, clickRate: null, conversions: null, budget: 1000, description: 'Announce new Boxing Basics class with free trial for first 50 bookings.' },
];

// ============================================
// Admin — Promotions
// ============================================
export const promotions = [
  { id: 'promo_001', code: 'OKGYM25', type: 'Percentage', value: 25, maxDiscount: 2500, minPurchase: 3000, validFrom: '2026-08-10', validTo: '2026-08-17', usageLimit: 100, usedCount: 0, status: 'Scheduled', applicablePlans: ['All'] },
  { id: 'promo_002', code: 'COMEBACK500', type: 'Fixed', value: 500, maxDiscount: 500, minPurchase: 1499, validFrom: '2026-07-15', validTo: '2026-07-31', usageLimit: 50, usedCount: 12, status: 'Active', applicablePlans: ['Starter', 'Elite Pro'] },
  { id: 'promo_003', code: 'REFER2X', type: 'Percentage', value: 10, maxDiscount: 1000, minPurchase: 1499, validFrom: '2026-07-01', validTo: '2026-07-31', usageLimit: 200, usedCount: 45, status: 'Active', applicablePlans: ['All'] },
  { id: 'promo_004', code: 'ANNUAL20', type: 'Percentage', value: 20, maxDiscount: 5000, minPurchase: 8999, validFrom: '2026-06-01', validTo: '2026-06-30', usageLimit: 50, usedCount: 50, status: 'Expired', applicablePlans: ['Ultimate'] },
];

// ============================================
// Admin — Documents & Compliance
// ============================================
export const complianceDocs = [
  { id: 'doc_001', name: 'Trade License', type: 'License', branch: 'Koramangala', issueDate: '2025-04-01', expiryDate: '2026-03-31', status: 'Expired', file: 'trade_license_kor.pdf' },
  { id: 'doc_002', name: 'Fire Safety Certificate', type: 'Certificate', branch: 'Koramangala', issueDate: '2026-01-15', expiryDate: '2027-01-15', status: 'Valid', file: 'fire_safety_kor.pdf' },
  { id: 'doc_003', name: 'Public Liability Insurance', type: 'Insurance', branch: 'All', issueDate: '2026-04-01', expiryDate: '2027-03-31', status: 'Valid', file: 'liability_insurance.pdf' },
  { id: 'doc_004', name: 'FSSAI License', type: 'License', branch: 'Koramangala', issueDate: '2025-08-01', expiryDate: '2026-07-31', status: 'Expiring Soon', file: 'fssai_kor.pdf' },
  { id: 'doc_005', name: 'Health Club Registration', type: 'Registration', branch: 'Indiranagar', issueDate: '2026-02-01', expiryDate: '2027-01-31', status: 'Valid', file: 'health_club_ind.pdf' },
];

// ============================================
// Body Measurements History
// ============================================
export const bodyMeasurements = [
  { date: '2025-11-15', chest: 96, waist: 86, hips: 98, bicepL: 32, bicepR: 33, thighL: 56, thighR: 57, calfL: 37, calfR: 37 },
  { date: '2026-01-15', chest: 98, waist: 84, hips: 97, bicepL: 33, bicepR: 34, thighL: 57, thighR: 58, calfL: 37.5, calfR: 37.5 },
  { date: '2026-03-15', chest: 100, waist: 82, hips: 96, bicepL: 34, bicepR: 35, thighL: 58, thighR: 59, calfL: 38, calfR: 38 },
  { date: '2026-05-15', chest: 101, waist: 81, hips: 96, bicepL: 35, bicepR: 36, thighL: 59, thighR: 60, calfL: 38, calfR: 38 },
  { date: '2026-07-15', chest: 102, waist: 80, hips: 95, bicepL: 36, bicepR: 37, thighL: 60, thighR: 61, calfL: 38.5, calfR: 38.5 },
];

// ============================================
// Water Tracking
// ============================================
export const waterLog = {
  target: 3000, // ml
  consumed: 1800,
  entries: [
    { time: '7:00 AM', amount: 300 },
    { time: '9:30 AM', amount: 250 },
    { time: '11:00 AM', amount: 500 },
    { time: '1:30 PM', amount: 300 },
    { time: '4:00 PM', amount: 250 },
    { time: '6:30 PM', amount: 200 },
  ],
};

// ============================================
// Admin — Capacity & Real-Time
// ============================================
export const liveCapacity = {
  koramangala: { current: 87, max: 150, percentage: 58 },
  indiranagar: { current: 45, max: 100, percentage: 45 },
  hsrLayout: { current: 62, max: 80, percentage: 78 },
};

export const hourlyCapacity = [
  { hour: '5 AM', count: 12 }, { hour: '6 AM', count: 45 }, { hour: '7 AM', count: 78 },
  { hour: '8 AM', count: 65 }, { hour: '9 AM', count: 42 }, { hour: '10 AM', count: 35 },
  { hour: '11 AM', count: 28 }, { hour: '12 PM', count: 22 }, { hour: '1 PM', count: 18 },
  { hour: '2 PM', count: 25 }, { hour: '3 PM', count: 32 }, { hour: '4 PM', count: 48 },
  { hour: '5 PM', count: 85 }, { hour: '6 PM', count: 120 }, { hour: '7 PM', count: 135 },
  { hour: '8 PM', count: 110 }, { hour: '9 PM', count: 65 }, { hour: '10 PM', count: 20 },
];
