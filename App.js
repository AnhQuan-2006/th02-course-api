
import React, { useState, useEffect } from "react";

import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from "react-native";

import { fetchCourses } from "./src/api/coursesApi";
import CourseCard from "./src/components/CourseCard";

export default function App() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // Tải dữ liệu từ REST API
  const loadCourses = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await fetchCourses();
      setCourses(data);
    } catch (err) {
      console.error("Lỗi tải học liệu:", err);
      setError(err.message || "Không thể kết nối đến máy chủ.");
    } finally {
      setLoading(false);
    }
  };

  // Tự động tải dữ liệu khi mở ứng dụng
  useEffect(() => {
    loadCourses();
  }, []);

  // Tìm kiếm học liệu
  const filteredCourses = courses.filter((course) => {
    const keyword = search.trim().toLowerCase();

    return (
      course.title.toLowerCase().includes(keyword) ||
      course.body.toLowerCase().includes(keyword)
    );
  });

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#2563EB"
        barStyle="light-content"
      />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          DANH SÁCH HỌC LIỆU
        </Text>

        <Text style={styles.headerSubtitle}>
          Dữ liệu được lấy từ REST API
        </Text>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Tìm kiếm học liệu..."
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <View style={styles.actionContainer}>
        <Text style={styles.resultText}>
          {loading
            ? "Đang tải dữ liệu..."
            : `Tìm thấy ${filteredCourses.length} học liệu`}
        </Text>

        <TouchableOpacity
          style={[
            styles.reloadButton,
            loading && styles.disabledButton,
          ]}
          onPress={loadCourses}
          disabled={loading}
        >
          <Text style={styles.reloadText}>
            {loading ? "Đang tải..." : "Tải lại"}
          </Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator
            size="large"
            color="#2563EB"
          />
          <Text style={styles.message}>
            Đang tải học liệu...
          </Text>
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Text style={styles.errorTitle}>
            Không tải được dữ liệu
          </Text>

          <Text style={styles.errorMessage}>
            {error}
          </Text>

          <TouchableOpacity
            style={styles.retryButton}
            onPress={loadCourses}
          >
            <Text style={styles.retryText}>
              Thử lại
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={filteredCourses}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <CourseCard course={item} />
          )}
          ListEmptyComponent={
            <View style={styles.center}>
              <Text style={styles.message}>
                Không có kết quả phù hợp.
              </Text>
            </View>
          }
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },

  header: {
    backgroundColor: "#2563EB",
    paddingTop: 45,
    paddingBottom: 22,
    paddingHorizontal: 20,
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "bold",
  },

  headerSubtitle: {
    color: "#DBEAFE",
    fontSize: 13,
    marginTop: 6,
  },

  searchContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },

  searchInput: {
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    borderWidth: 1,
    borderColor: "#D1D5DB",
  },

  actionContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },

  resultText: {
    color: "#374151",
    fontSize: 13,
  },

  reloadButton: {
    backgroundColor: "#2563EB",
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 7,
  },

  disabledButton: {
    opacity: 0.5,
  },

  reloadText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },

  message: {
    color: "#6B7280",
    fontSize: 15,
    marginTop: 12,
    textAlign: "center",
  },

  errorTitle: {
    color: "#DC2626",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },

  errorMessage: {
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 22,
  },

  retryButton: {
    backgroundColor: "#2563EB",
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 18,
  },

  retryText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  listContent: {
    paddingBottom: 20,
  },
});
