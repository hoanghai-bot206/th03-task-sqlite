
import React, { useEffect, useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  ActivityIndicator
} from "react-native";

import {
  initDatabase,
  loadTasks,
  insertTask,
  updateTask,
  deleteTask,
  toggleTask
} from "./src/db/tasksDb";

import TaskRow from "./src/components/TaskRow";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [keyword, setKeyword] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  // Tải dữ liệu khi mở ứng dụng
  useEffect(() => {
    const startApp = async () => {
      try {
        await initDatabase();
        await refreshTasks();
      } catch (error) {
        Alert.alert("Lỗi", "Không thể khởi tạo SQLite.");
      } finally {
        setLoading(false);
      }
    };

    startApp();
  }, []);

  // Đọc dữ liệu từ SQLite
  const refreshTasks = async (search = keyword) => {
    try {
      const data = await loadTasks(search);
      setTasks(data);
    } catch (error) {
      Alert.alert("Lỗi", "Không thể tải danh sách công việc.");
    }
  };

  // Thêm hoặc cập nhật
  const handleSave = async () => {
    const value = title.trim();

    if (!value) {
      Alert.alert("Thông báo", "Vui lòng nhập tên công việc!");
      return;
    }

    if (value.length > 150) {
      Alert.alert("Thông báo", "Tên công việc tối đa 150 ký tự!");
      return;
    }

    try {
      if (editingId !== null) {
        await updateTask(editingId, value);
        Alert.alert("Thành công", "Đã cập nhật công việc!");
      } else {
        await insertTask(value);
        Alert.alert("Thành công", "Đã thêm công việc!");
      }

      setTitle("");
      setEditingId(null);
      await refreshTasks();
    } catch (error) {
      Alert.alert("Lỗi", "Không thể lưu dữ liệu SQLite.");
    }
  };

  // Chọn công việc để sửa
  const handleEdit = (item) => {
    setTitle(item.title);
    setEditingId(item.id);
  };

  // Xóa công việc
  const handleDelete = (item) => {
    Alert.alert(
      "Xác nhận xóa",
      `Bạn có muốn xóa "${item.title}" không?`,
      [
        {
          text: "Hủy",
          style: "cancel"
        },
        {
          text: "Xóa",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteTask(item.id);
              await refreshTasks();
            } catch (error) {
              Alert.alert("Lỗi", "Không thể xóa công việc.");
            }
          }
        }
      ]
    );
  };

  // Hoàn thành công việc
  const handleToggle = async (item) => {
    try {
      await toggleTask(item.id, item.completed === 0);
      await refreshTasks();
    } catch (error) {
      Alert.alert("Lỗi", "Không thể cập nhật trạng thái.");
    }
  };

  // Hủy chỉnh sửa
  const cancelEdit = () => {
    setTitle("");
    setEditingId(null);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#F58220" />
        <Text>Đang khởi tạo cơ sở dữ liệu...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>TASK MANAGER</Text>
      <Text style={styles.subtitle}>
        Ứng dụng quản lý công việc bằng SQLite
      </Text>

      {/* Nhập công việc */}
      <View style={styles.inputCard}>
        <TextInput
          style={styles.input}
          placeholder="Nhập tên công việc..."
          value={title}
          onChangeText={setTitle}
          maxLength={150}
        />

        <TouchableOpacity
          style={styles.addButton}
          onPress={handleSave}
        >
          <Text style={styles.addText}>
            {editingId !== null ? "Lưu sửa" : "+ Thêm"}
          </Text>
        </TouchableOpacity>

        {editingId !== null && (
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={cancelEdit}
          >
            <Text style={styles.cancelText}>Hủy</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Tìm kiếm */}
      <TextInput
        style={styles.search}
        placeholder="Tìm kiếm công việc..."
        value={keyword}
        onChangeText={(value) => {
          setKeyword(value);
          refreshTasks(value);
        }}
      />

      {/* Thống kê */}
      <View style={styles.stats}>
        <Text style={styles.statText}>
          Tổng: {tasks.length} công việc
        </Text>
        <Text style={styles.statText}>
          Hoàn thành: {tasks.filter(t => t.completed === 1).length}
        </Text>
      </View>

      {/* Danh sách */}
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TaskRow
            item={item}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onToggle={handleToggle}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Chưa có công việc nào.
          </Text>
        }
        contentContainerStyle={{ paddingBottom: 30 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F5F9",
    padding: 18,
    paddingTop: 55
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  heading: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#14243A"
  },
  subtitle: {
    color: "#777",
    marginBottom: 20
  },
  inputCard: {
    backgroundColor: "#FFFFFF",
    padding: 12,
    borderRadius: 12,
    marginBottom: 15
  },
  input: {
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 8,
    padding: 12,
    marginBottom: 10
  },
  addButton: {
    backgroundColor: "#F58220",
    padding: 13,
    borderRadius: 8,
    alignItems: "center"
  },
  addText: {
    color: "#FFFFFF",
    fontWeight: "bold"
  },
  cancelButton: {
    padding: 10,
    alignItems: "center"
  },
  cancelText: {
    color: "#DC2626"
  },
  search: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 13,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#DDD"
  },
  stats: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12
  },
  statText: {
    color: "#14243A",
    fontWeight: "600"
  },
  empty: {
    textAlign: "center",
    marginTop: 35,
    color: "#888"
  }
});
