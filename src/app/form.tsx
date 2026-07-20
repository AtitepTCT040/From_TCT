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
        <View style={styles.header}>
          <Text style={styles.appName}>CED Member Form</Text>
          <Text style={styles.appSub}>Academic Registry Profile</Text>
        </View>

        <View style={styles.bentoDisplay}>
          <View style={styles.displayRow}>
            <Text style={styles.displayLabelText}>Name</Text>
            <Text style={styles.displayValueText}>{data.name || '—'}</Text>
          </View>
          <View style={styles.displayRow}>
            <Text style={styles.displayLabelText}>Gender</Text>
            <Text style={styles.displayValueText}>{data.gender || '—'}</Text>
          </View>
          <View style={styles.displayRow}>
            <Text style={styles.displayLabelText}>Department</Text>
            <Text style={styles.displayValueText}>{data.dept || '—'}</Text>
          </View>
          <View style={styles.displayRow}>
            <Text style={styles.displayLabelText}>Comment</Text>
            <Text style={styles.displayValueText} numberOfLines={1}>{data.comment || '—'}</Text>
          </View>
          <View style={styles.displayRow}>
            <Text style={styles.displayLabelText}>Verification</Text>
            <Text style={styles.displayValueText}>{data.isAgree ? 'Verified' : 'Pending'}</Text>
          </View>
        </View>

        <View style={styles.inputSection}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput 
            style={styles.input}
            value={data.name}
            onChangeText={(text) => setData({...data, name: text})}
            placeholder='Enter your name' 
            placeholderTextColor="#94A3B8"
          />
        </View>

        <View style={styles.inputSection}>
          <Text style={styles.label}>Identity Gender</Text>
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
                <RadioButton value="Male" color="#4F46E5" uncheckedColor="#94A3B8" />
                <Text style={[styles.radioText, data.gender === 'Male' && styles.radioTextSelected]}>Male</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                activeOpacity={0.8}
                style={[styles.radioCard, data.gender === 'Female' && styles.radioCardSelected]}
                onPress={() => setData({...data, gender: 'Female'})}
              >
                <RadioButton value="Female" color="#4F46E5" uncheckedColor="#94A3B8" />
                <Text style={[styles.radioText, data.gender === 'Female' && styles.radioTextSelected]}>Female</Text>
              </TouchableOpacity>
            </View>
          </RadioButton.Group>
        </View>

        <View style={styles.inputSection}>
          <Text style={styles.label}>Faculty Department</Text>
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
          <Text style={styles.label}>Additional Comment</Text>
          <TextInput 
            style={[styles.input, styles.commentInput]}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
            value={data.comment}
            onChangeText={(text) => setData({...data, comment: text})}
            placeholder='Write your statements' 
            placeholderTextColor="#94A3B8"
          />
        </View>

        <View style={styles.switchContainer}>
          <Text style={styles.switchLabel}>Confirm data authenticity</Text>
          <Switch 
            trackColor={{ true: '#4F46E5', false: '#E2E8F0' }}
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
    backgroundColor: "#F8FAFC",
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 140,
  },
  header: {
    alignItems: "center",
    marginBottom: 24,
  },
  appName: {
    color: "#0F172A",
    fontSize: 20,
    fontWeight: "800",
    letterSpacing: -0.6,
  },
  appSub: {
    color: "#64748B",
    fontSize: 14,
    fontWeight: "500",
    marginTop: 2,
  },
  bentoDisplay: {
    backgroundColor: "#FFFFFF",
    width: "100%",
    padding: 24,
    borderRadius: 32,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: "#F1F5F9",
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.03,
    shadowRadius: 24,
    elevation: 2,
  },
  displayRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  displayLabelText: {
    color: "#94A3B8",
    fontSize: 13,
    fontWeight: "600",
  },
  displayValueText: {
    color: "#0F172A",
    fontSize: 14,
    fontWeight: "700",
    maxWidth: "60%",
  },
  inputSection: {
    width: "100%",
    marginBottom: 20,
  },
  label: {
    color: "#475569",
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 8,
    letterSpacing: -0.2,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    height: 56,
    paddingHorizontal: 16,
    color: "#0F172A",
    fontSize: 15,
    fontWeight: "600",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  commentInput: {
    height: 96,
    paddingTop: 16,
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
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  radioCardSelected: {
    borderColor: "#4F46E5",
    backgroundColor: "#EEF2FF",
  },
  radioText: {
    color: "#475569",
    fontSize: 15,
    fontWeight: "600",
    marginLeft: 6,
  },
  radioTextSelected: {
    color: "#4F46E5",
    fontWeight: "700",
  },
  dropdown: {
    height: 56,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  placeholderStyle: {
    fontSize: 15,
    color: '#94A3B8',
    fontWeight: "500",
  },
  selectedTextStyle: {
    fontSize: 15,
    color: '#0F172A',
    fontWeight: "600",
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 1,
  },
  switchLabel: {
    color: "#334155",
    fontSize: 15,
    fontWeight: "600",
  },
});