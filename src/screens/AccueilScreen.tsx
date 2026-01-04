import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

type Formation = {
  id: string;
  titre: string;
  description: string;
};

const formations: Formation[] = [
  { id: '1', titre: 'Concours Santé', description: 'Médecine, Infirmier, Sage-femme' },
  { id: '2', titre: 'Concours Agronomie', description: 'Agriculture, Environnement' },
  { id: '3', titre: 'Concours Droit', description: 'Droit public et privé' },
];

export default function AccueilScreen() {
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          paddingTop: insets.top,
          paddingBottom: Platform.OS === 'android' ? insets.bottom + 40 : insets.bottom + 20,
        },
      ]}
    >
      <View style={styles.header}>
        <Text style={styles.company}>GROUPE LA RÉFÉRENCE</Text>
        <Text style={styles.subtitle}>
          Plateforme professionnelle de formation aux concours
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Formations disponibles</Text>

      <FlatList
        data={formations}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: Platform.OS === 'android' ? insets.bottom + 60 : insets.bottom + 20 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} activeOpacity={0.8}>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{item.titre}</Text>
              <Text style={styles.cardDescription}>{item.description}</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f8',
    paddingHorizontal: 20,
  },
  header: {
    marginBottom: 30,
  },
  company: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#0a2a66',
  },
  subtitle: {
    fontSize: 14,
    color: '#555',
    marginTop: 6,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    color: '#333',
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 18,
    borderRadius: 12,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardContent: {
    flex: 1,
    paddingRight: 10,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#0a2a66',
  },
  cardDescription: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
  },
  arrow: {
    fontSize: 28,
    color: '#0a2a66',
    fontWeight: 'bold',
  },
});
