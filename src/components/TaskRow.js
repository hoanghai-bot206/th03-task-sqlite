
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from "react-native";

const TaskRow = ({ item, onEdit, onDelete, onToggle }) => {
  return (
    <View style={styles.card}>
      <TouchableOpacity
        style={styles.check}
        onPress={() => onToggle(item)}
      >
        <Text style={styles.checkText}>
          {item.completed ? "☑" : "☐"}
        </Text>
      </TouchableOpacity>

      <View style={styles.content}>
        <Text
          style={[
            styles.title,
            item.completed && styles.completed
          ]}
        >
          {item.title}
        </Text>

        <Text style={styles.date}>
          {new Date(item.created_at).toLocaleString("vi-VN")}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.editButton}
        onPress={() => onEdit(item)}
      >
        <Text style={styles.buttonText}>Sửa</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => onDelete(item)}
      >
        <Text style={styles.buttonText}>Xóa</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 14,
    marginBottom: 10,
    borderRadius: 12,
    elevation: 2
  },
  check: {
    marginRight: 12
  },
  checkText: {
    fontSize: 25,
    color: "#2563EB"
  },
  content: {
    flex: 1
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
    color: "#14243A"
  },
  completed: {
    textDecorationLine: "line-through",
    color: "#999999"
  },
  date: {
    fontSize: 11,
    color: "#888888",
    marginTop: 5
  },
  editButton: {
    backgroundColor: "#2563EB",
    padding: 8,
    borderRadius: 7,
    marginRight: 5
  },
  deleteButton: {
    backgroundColor: "#DC2626",
    padding: 8,
    borderRadius: 7
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "bold"
  }
});

export default TaskRow;
