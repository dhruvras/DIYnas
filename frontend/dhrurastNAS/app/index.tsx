import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Alert, SafeAreaView } from "react-native";
import React, { useState } from "react";
import * as DocumentPicker from "expo-document-picker";
import { Ionicons } from "@expo/vector-icons";
import { uploadFile } from "./api";

type CategoryType = "uploadPhoto" | "uploadVideo" | "uploadDocs";

export default function Index() {
  const [selectedFiles, setSelectedFiles] = useState<any[]>([]);
  const [category, setCategory] = useState<CategoryType>("uploadPhoto");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({ current: 0, total: 0 });

  const pickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "*/*",
        multiple: true,
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets?.length) {
        setSelectedFiles(result.assets);
      }
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Could not pick document");
    }
  };

  const handleUpload = async () => {
    if (selectedFiles.length === 0) {
      Alert.alert("No File", "Please select files first");
      return;
    }

    setIsUploading(true);
    setUploadProgress({ current: 0, total: selectedFiles.length });
    let successCount = 0;
    let failCount = 0;

    for (let i = 0; i < selectedFiles.length; i++) {
      try {
        setUploadProgress((prev) => ({ ...prev, current: i + 1 }));
        await uploadFile(selectedFiles[i], category);
        successCount++;
      } catch (error) {
        failCount++;
      }
    }

    setIsUploading(false);
    setUploadProgress({ current: 0, total: 0 });

    if (failCount === 0) {
      Alert.alert("Success", `Successfully uploaded ${successCount} file(s)!`);
      setSelectedFiles([]);
    } else {
      Alert.alert(
        "Upload Complete",
        `Successfully uploaded: ${successCount}\nFailed: ${failCount}`
      );
      setSelectedFiles([]);
    }
  };

  const renderCategoryButton = (cat: CategoryType, title: string, icon: keyof typeof Ionicons.glyphMap) => {
    const isSelected = category === cat;
    return (
      <TouchableOpacity
        style={[styles.categoryButton, isSelected && styles.categoryButtonSelected]}
        onPress={() => setCategory(cat)}
      >
        <Ionicons name={icon} size={24} color={isSelected ? "#fff" : "#2f95dc"} />
        <Text style={[styles.categoryText, isSelected && styles.categoryTextSelected]}>{title}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Upload to NAS</Text>
        <Text style={styles.subtitle}>Select a file and category to upload</Text>
      </View>

      <View style={styles.categoryContainer}>
        {renderCategoryButton("uploadPhoto", "Photo", "image")}
        {renderCategoryButton("uploadVideo", "Video", "videocam")}
        {renderCategoryButton("uploadDocs", "Document", "document-text")}
      </View>

      <View style={styles.fileSelectorContainer}>
        <TouchableOpacity style={styles.pickButton} onPress={pickDocument}>
          <Ionicons name="folder-open" size={40} color="#2f95dc" />
          <Text style={styles.pickButtonText}>
            {selectedFiles.length > 0 
              ? `${selectedFiles.length} file(s) selected` 
              : "Tap to pick files"}
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={[styles.uploadButton, (selectedFiles.length === 0 || isUploading) && styles.uploadButtonDisabled]}
        onPress={handleUpload}
        disabled={selectedFiles.length === 0 || isUploading}
      >
        {isUploading ? (
          <>
            <ActivityIndicator color="#fff" style={{ marginRight: 8 }} />
            <Text style={styles.uploadButtonText}>
              Uploading {uploadProgress.current}/{uploadProgress.total}...
            </Text>
          </>
        ) : (
          <>
            <Ionicons name="cloud-upload" size={24} color="#fff" style={{ marginRight: 8 }} />
            <Text style={styles.uploadButtonText}>Upload Files</Text>
          </>
        )}
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fa",
    padding: 20,
  },
  header: {
    marginVertical: 24,
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1a1a1a",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
  },
  categoryContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 32,
  },
  categoryButton: {
    flex: 1,
    alignItems: "center",
    padding: 12,
    backgroundColor: "#fff",
    borderRadius: 12,
    marginHorizontal: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  categoryButtonSelected: {
    backgroundColor: "#2f95dc",
  },
  categoryText: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: "600",
    color: "#2f95dc",
  },
  categoryTextSelected: {
    color: "#fff",
  },
  fileSelectorContainer: {
    marginBottom: 32,
  },
  pickButton: {
    borderWidth: 2,
    borderColor: "#2f95dc",
    borderStyle: "dashed",
    borderRadius: 16,
    padding: 40,
    alignItems: "center",
    backgroundColor: "#eef5fc",
  },
  pickButtonText: {
    marginTop: 16,
    fontSize: 16,
    color: "#2f95dc",
    fontWeight: "500",
    textAlign: "center",
  },
  uploadButton: {
    flexDirection: "row",
    backgroundColor: "#2f95dc",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  uploadButtonDisabled: {
    backgroundColor: "#a0c4e4",
  },
  uploadButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});