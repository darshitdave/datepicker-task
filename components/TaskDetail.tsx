import Header from '@/components/Header';
import Colors from "@/constants/Colors";
import { Task } from "@/constants/tasks";
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from "react-native-safe-area-context";
import DateSelector from './DateSelector';

const STATUS_COLOR = {
  "Completed": Colors.statusDone,
  "In Progress": Colors.statusInProgress,
  "To-do": Colors.statusTodo,
};

const TaskDetail = ({ task }: { task: Task }) => {
    const insets = useSafeAreaInsets()

    return (
        <View style={[ styles.container, { paddingTop:insets.top }]}>
            <Header
                title={task.category}
                showBack={true}
                onBackPress={() => router.canGoBack() ? router.back() : router.replace('/')}
            />
            <DateSelector/>
            <View style={styles.card}>
                <View style={styles.content}>
                    <Text style={styles.category}>{task.category}</Text>
                    <Text style={styles.title}>{task.title}</Text>
                    <View style={styles.footer}>
                        <View style={styles.timeRow}>
                        <Ionicons name="time-outline" size={14} color={Colors.primary} />
                        <Text style={styles.time}>{task.time}</Text>
                        </View>

                        <Text style={[styles.status, { color: STATUS_COLOR[task.status] }]}>
                        {task.status}
                        </Text>
                    </View>
                </View>

                <View
                    style={[
                    styles.iconBadge,
                    { backgroundColor: task.icon.backgroundColor },
                    ]}
                >
                    <Ionicons name={task.icon.name as any} size={18} color={"#ffffff"} />
                </View>
            </View>
        </View>
    )
}

export default TaskDetail

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20,  color: '#F59E0B', backgroundColor: 'black'},
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 18,
    padding: 18,
    marginHorizontal: 20,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.border,
  },
  content: {
    flex: 1,
  },
  category: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 6,
  },
  title: {
    fontSize: 17,
    fontWeight: "600",
    color: Colors.textPrimary,
    marginBottom: 14,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  timeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  time: {
    fontSize: 12,
    color: Colors.primary,
    fontWeight: "500",
  },
  status: {
    fontSize: 12,
    fontWeight: "600",
  },
  iconBadge: {
    width: 42,
    height: 42,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 14,
  },
});