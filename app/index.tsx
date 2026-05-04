import DateSelector from "@/components/DateSelector";
import FilterTabs from "@/components/FilterTabs";
import Header from "@/components/Header";
import TaskCard from "@/components/TaskCard";
import Colors from "@/constants/Colors";
import { FilterOptions, TASKS } from "@/constants/tasks";
import { StatusBar } from "expo-status-bar";
import React, { useMemo, useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const index = () => {

  //safe area by using hook
  const insets = useSafeAreaInsets()
  const [activeFilter, setActiveFilter] = useState<FilterOptions>("All");

  const filteredTasks = useMemo(() => {
    if(activeFilter === "All") return TASKS;
    return TASKS.filter(task => task.status === activeFilter)
  },[activeFilter])

  return (
    <View style={[ styles.container, { paddingTop:insets.top }]}>
      <StatusBar style='light' />
      <FlatList 
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <TaskCard task={item} />}
        ListHeaderComponent={
          <>
            {/* Header */}
              <Header />
            {/* DateSelector */}
              <DateSelector/>
            {/* FilterTabs */}
              <FilterTabs selected={activeFilter} onSelect={setActiveFilter} />
          </>
        }
        contentContainerStyle = {styles.list}
        showsVerticalScrollIndicator={true}
      />
    </View>
  )
}

export default index;

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:Colors.background,
  },
  list:{
    paddingBottom:24
  }
})