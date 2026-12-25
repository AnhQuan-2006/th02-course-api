
import React from "react";
import { View, Text, StyleSheet } from "react-native";

const CourseCard = ({ course }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.id}>Học liệu #{course.id}</Text>

      <Text style={styles.title}>
        {course.title}
      </Text>

      <Text style={styles.body}>
        {course.body}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 7,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  id: {
    color: "#2563EB",
    fontSize: 13,
    fontWeight: "bold",
    marginBottom: 8,
  },

  title: {
    color: "#1F2937",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },

  body: {
    color: "#6B7280",
    fontSize: 14,
    lineHeight: 21,
  },
});

export default CourseCard;
