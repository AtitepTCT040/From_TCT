import { Link } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Dropdown } from 'react-native-element-dropdown';
import { RadioButton } from 'react-native-paper';
import { SafeAreaView } from "react-native-safe-area-context";

export default function Form() {
  const depts = [
    { label: 'Civil Engineering', value: 'CE' },
    { label: 'Computer Education', value: 'CED' },
    { label: 'Electrical Engineering', value: 'EE' },
    { label: 'Mechanical Engineering', value: 'ME' },
    { label: 'Teaching Training', value: 'TT' },
  ];

  const [data, setData] = useState({
    name: "",
    gender: '',
    dept: '',
    comment: '',
    isAgree: false,
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView 
        style={styles.scrollContainer} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <Link href="/" asChild>
            <TouchableOpacity activeOpacity={0.7} style={styles.iconNavButton}>
              <Text style={styles.iconNavText}>➔</Text>
            </TouchableOpacity>
          </Link>
          <Text style={styles.appName}>Information Form</Text>
          <View style={{ width: 44 }} />
        </View>

        <View style={styles.displayCard}>
          <View style={styles.displayRow}>
            <Text style={styles.displayLabelText}>Name</Text>
            <Text style={styles.displayValueText}>{data.name || '-'}</Text>
          </View>
          <View style={styles.displayRow}>
            <Text style={styles.displayLabelText}>Gender</Text>
            <Text style={styles.displayValueText}>{data.gender || '-'}</Text>
          </View>
          <View style={styles.displayRow}>
            <Text style={styles.displayLabelText}>Department</Text>
            <Text style={styles.displayValueText}>{data.dept || '-'}</Text>
          </View>
          <View style={styles.displayRow}>
            <Text style={styles.displayLabelText}>Comment</Text>
            <Text style={styles.displayValueText} numberOfLines={1}>{data.comment || '-'}</Text>
          </View>
          <View style={styles.displayRow}>
            <Text style={styles.displayLabelText}>Agree Terms</Text>
            <Text style={styles.displayValueText}>{data.isAgree ? 'Yes' : 'No'}</Text>
          </View>
        </View>

        <View style={styles.inputSection}>
          <Text style={styles.label}>Name</Text>
          <TextInput 
            style={styles.input}
            value={data.name}
            onChangeText={(text) => setData({...data, name: text})}
            placeholder='Enter your name' 
            placeholderTextColor="#9CA3AF"
          />
        </View>

        <View style={styles.inputSection}>
          <Text style={styles.label}>Gender</Text>
          <RadioButton.Group  
            value={data.gender}
            onValueChange={value => setData({...data, gender: value})}
          >
            <View style={styles.radioRow}>
              <TouchableOpacity 
                activeOpacity={0.8}
                style={[styles.radioCard, data.gender === 'Male' && styles.radioCardSelected]}
                onPress={() => setData({...data, gender: 'Male'})}
              >
                <RadioButton value="Male" color="#4F46E5" uncheckedColor="#9CA3AF" />
                <Text style={[styles.radioText, data.gender === 'Male' && styles.radioTextSelected]}>Male</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                activeOpacity={0.8}
                style={[styles.radioCard, data.gender === 'Female' && styles.radioCardSelected]}
                onPress={() => setData({...data, gender: 'Female'})}
              >
                <RadioButton value="Female" color="#4F46E5" uncheckedColor="#9CA3AF" />
                <Text style={[styles.radioText, data.gender === 'Female' && styles.radioTextSelected]}>Female</Text>
              </TouchableOpacity>
            </View>
          </RadioButton.Group>
        </View>

        <View style={styles.inputSection}>
          <Text style={styles.label}>Department</Text>
          <Dropdown 
            style={styles.dropdown}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            data={depts}
            maxHeight={300}
            labelField="label"
            valueField="value"
            placeholder="Select department"
            onChange={item => setData({...data, dept: item.value})}
            value={data.dept}
          />
        </View>

        <View style={styles.inputSection}>
          <Text style={styles.label}>Comment</Text>
          <TextInput 
            style={[styles.input, styles.commentInput]}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
            value={data.comment}
            onChangeText={(text) => setData({...data, comment: text})}
            placeholder='Enter your comment' 
            placeholderTextColor="#9CA3AF"
          />
        </View>

        <View style={styles.switchContainer}>
          <Text style={styles.switchLabel}>Do you agree with terms?</Text>
          <Switch 
            trackColor={{ true: '#4F46E5', false: '#E5E7EB' }}
            thumbColor='#FFFFFF'
            value={data.isAgree}
            onValueChange={(value) => setData({...data, isAgree: value})} 
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 140,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 16,
  },
  appName: {
    color: "#1F2937",
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: -0.3,
  },
  iconNavButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    transform: [{ rotate: "180deg" }],
  },
  iconNavText: {
    color: "#1F2937",
    fontSize: 16,
    fontWeight: "bold",
  },
  displayCard: {
    backgroundColor: "#FFFFFF",
    width: "100%",
    padding: 20,
    borderRadius: 24,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 10,
    elevation: 1,
  },
  displayRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  displayLabelText: {
    color: "#9CA3AF",
    fontSize: 13,
    fontWeight: "500",
  },
  displayValueText: {
    color: "#1F2937",
    fontSize: 14,
    fontWeight: "600",
    maxWidth: "60%",
  },
  inputSection: {
    width: "100%",
    marginBottom: 20,
  },
  label: {
    color: "#4B5563",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    height: 54,
    paddingHorizontal: 16,
    color: "#111827",
    fontSize: 15,
    fontWeight: "500",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  commentInput: {
    height: 90,
    paddingTop: 14,
  },
  radioRow: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
  },
  radioCard: {
    flex: 1,
    flexDirection: 'row', 
    alignItems: 'center',
    backgroundColor: "#FFFFFF",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  radioCardSelected: {
    borderColor: "#4F46E5",
    backgroundColor: "#EEF2FF",
  },
  radioText: {
    color: "#4B5563",
    fontSize: 15,
    fontWeight: "500",
    marginLeft: 6,
  },
  radioTextSelected: {
    color: "#4F46E5",
    fontWeight: "600",
  },
  dropdown: {
    height: 54,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  placeholderStyle: {
    fontSize: 15,
    color: '#9CA3AF',
  },
  selectedTextStyle: {
    fontSize: 15,
    color: '#111827',
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 20,
  },
  switchLabel: {
    color: "#374151",
    fontSize: 15,
    fontWeight: "500",
  },
});