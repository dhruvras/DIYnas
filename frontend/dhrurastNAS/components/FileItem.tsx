import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FileItem as FileItemType } from '../app/api';

interface FileItemProps {
  item: FileItemType;
  type: 'photo' | 'video' | 'docs';
}

export const FileItem: React.FC<FileItemProps> = ({ item, type }) => {
  const handlePress = () => {
    Linking.openURL(item.url).catch((err) => console.error("Couldn't load page", err));
  };

  const getIcon = () => {
    switch (type) {
      case 'photo': return 'image';
      case 'video': return 'videocam';
      case 'docs': return 'document-text';
      default: return 'document';
    }
  };

  return (
    <TouchableOpacity style={styles.container} onPress={handlePress}>
      {type === 'photo' ? (
        <Image source={{ uri: item.url }} style={styles.image} />
      ) : (
        <View style={styles.iconContainer}>
          <Ionicons name={getIcon()} size={40} color="#2f95dc" />
        </View>
      )}
      <View style={styles.infoContainer}>
        <Text style={styles.name} numberOfLines={2}>
          {item.name}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    marginVertical: 8,
    marginHorizontal: 16,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: '#e1e4e8',
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: '#f0f4f8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoContainer: {
    flex: 1,
    marginLeft: 16,
    justifyContent: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
});
