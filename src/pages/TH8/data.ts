export interface Workout {
  id: string; date: string; type: string; duration: number; calories: number; notes: string; status: 'Hoàn thành' | 'Bỏ lỡ';
}
export interface HealthMetric {
  id: string; date: string; weight: number; height: number; bmi: number; restingHeartRate: number; sleepHours: number;
}
export interface Goal {
  id: string; name: string; type: string; targetValue: number; currentValue: number; deadline: string; status: 'Đang thực hiện' | 'Đã đạt' | 'Đã hủy';
}
export interface Exercise {
  id: string; name: string; muscleGroup: string; difficulty: 'Dễ' | 'Trung bình' | 'Khó'; description: string; caloriesPerHour: number;
}

export const initialWorkouts: Workout[] = [
  { id: '1', date: '2023-10-01', type: 'Cardio', duration: 30, calories: 300, notes: 'Chạy bộ nhẹ nhàng', status: 'Hoàn thành' },
  { id: '2', date: '2023-10-02', type: 'Strength', duration: 45, calories: 400, notes: 'Đẩy ngực', status: 'Hoàn thành' },
  { id: '3', date: '2023-10-04', type: 'Yoga', duration: 60, calories: 200, notes: 'Giãn cơ', status: 'Bỏ lỡ' },
];

export const initialMetrics: HealthMetric[] = [
  { id: '1', date: '2023-10-01', weight: 70, height: 175, bmi: 22.86, restingHeartRate: 65, sleepHours: 8 },
  { id: '2', date: '2023-10-05', weight: 69.5, height: 175, bmi: 22.69, restingHeartRate: 64, sleepHours: 7.5 },
];

export const initialGoals: Goal[] = [
  { id: '1', name: 'Giảm mỡ bụng', type: 'Giảm cân', targetValue: 65, currentValue: 69.5, deadline: '2023-12-31', status: 'Đang thực hiện' },
  { id: '2', name: 'Chạy 5km dưới 30p', type: 'Cải thiện sức bền', targetValue: 30, currentValue: 35, deadline: '2023-11-15', status: 'Đang thực hiện' },
];

export const initialExercises: Exercise[] = [
  { id: '1', name: 'Push Up', muscleGroup: 'Chest', difficulty: 'Trung bình', description: 'Chống đẩy tiêu chuẩn giúp phát triển cơ ngực và tay sau.', caloriesPerHour: 400 },
  { id: '2', name: 'Squat', muscleGroup: 'Legs', difficulty: 'Dễ', description: 'Bài tập phần thân dưới giúp phát triển cơ đùi và mông.', caloriesPerHour: 500 },
];