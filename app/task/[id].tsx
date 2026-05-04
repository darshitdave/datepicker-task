import TaskDetail from '@/components/TaskDetail';
import { TASKS } from "@/constants/tasks";
import { useLocalSearchParams } from 'expo-router';
import { Text } from 'react-native';

const TaskDetailScreen = () => {
    const { id } = useLocalSearchParams();
    const task = TASKS.find(t => t.id === id) //find match task

    if (!task) return <Text> Task not found </Text>;

    return <TaskDetail task={task} />;
};

export default TaskDetailScreen;