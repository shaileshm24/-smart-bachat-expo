import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import Svg, { Defs, LinearGradient, RadialGradient, Stop, Rect, Circle } from "react-native-svg";
import {
  Sparkles,
  Send,
  TrendingUp,
  PiggyBank,
  Target,
  Bot,
} from "lucide-react-native";
import { useTheme } from "../contexts/ThemeContext";
import { GlassmorphicCard, PremiumNudgeCard } from "./ui/premium";

interface Message {
  id: number;
  text: string;
  sender: "user" | "ai";
  timestamp: string;
}

export function Coach() {
  const { colors, isDark } = useTheme();

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm your AI Financial Coach. How can I assist you today?",
      sender: "ai",
      timestamp: "10:00 AM",
    },
  ]);

  const [inputMessage, setInputMessage] = useState("");

  const quickSuggestions = [
    { icon: <TrendingUp size={16} color={colors.primary} />, text: "Save more" },
    { icon: <PiggyBank size={16} color={colors.primary} />, text: "Analyze spending" },
    { icon: <Target size={16} color={colors.warning} />, text: "Goal tips" },
  ];

  const aiResponses: { [key: string]: string } = {
    "how can i save more":
      "Based on your spending patterns, here are 3 ways to save more:\n\n1. 🍔 Food & Dining: You spent ₹8,420 this month. Try cooking at home.\n2. 🛒 Shopping: Wait 24 hours before purchases.\n3. 🚗 Transport: Use metro instead of Uber.\n\nPotential savings: ₹4,700/month! 🎯",

    "analyze my spending":
      "Here's your spending analysis:\n\n📊 Top Categories:\n• Shopping: ₹12,350\n• Food & Dining: ₹8,420\n• Utilities: ₹5,600\n\nYou're 15% below last month!",

    "goal suggestions":
      "Recommended Goals:\n\n1. Emergency Fund: ₹1,00,000 (₹5,000/month)\n2. Vacation Fund: ₹50,000 (₹3,500/month)\n3. Gadget: ₹40,000 (₹2,500/month)",
  };

  const handleSendMessage = (text?: string) => {
    const messageText = text || inputMessage.trim();
    if (!messageText) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: messageText,
      sender: "user",
      timestamp: new Date().toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");

    // AI reply
    setTimeout(() => {
      const normalized = messageText.toLowerCase();
      let reply =
        "I can help you save better, analyze spending, or set goals.";

      if (normalized.includes("save")) reply = aiResponses["how can i save more"];
      else if (normalized.includes("spend") || normalized.includes("analyze"))
        reply = aiResponses["analyze my spending"];
      else if (normalized.includes("goal"))
        reply = aiResponses["goal suggestions"];

      const aiMessage: Message = {
        id: messages.length + 2,
        text: reply,
        sender: "ai",
        timestamp: new Date().toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
        }),
      };

      setMessages((prev) => [...prev, aiMessage]);
    }, 900);
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Premium Header with Gradient */}
      <View style={styles.header}>
        <Svg style={StyleSheet.absoluteFill}>
          <Defs>
            <LinearGradient id="coachHeaderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor={isDark ? '#1e3a5f' : '#2e7d32'} />
              <Stop offset="100%" stopColor={isDark ? '#0d47a1' : '#1b5e20'} />
            </LinearGradient>
            <RadialGradient id="coachGlow" cx="80%" cy="50%" r="40%">
              <Stop offset="0%" stopColor="#fbbf24" stopOpacity={0.3} />
              <Stop offset="100%" stopColor="#fbbf24" stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height="100%" fill="url(#coachHeaderGrad)" />
          <Circle cx="80%" cy="50%" r="40" fill="url(#coachGlow)" />
        </Svg>

        <View style={styles.headerContent}>
          <View style={styles.headerIcon}>
            <Sparkles size={22} color="#fbbf24" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>AI Financial Coach</Text>
            <View style={styles.onlineRow}>
              <View style={styles.onlineDot} />
              <Text style={styles.onlineText}>Ready to help</Text>
            </View>
          </View>
          <View style={styles.headerBadge}>
            <Bot size={14} color="#fff" />
            <Text style={styles.headerBadgeText}>Premium</Text>
          </View>
        </View>
      </View>

      {/* Quick Suggestions - Premium Pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.suggestionsScroll}
        contentContainerStyle={{ paddingHorizontal: 16 }}
      >
        {quickSuggestions.map((s, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.suggestionPill, {
              backgroundColor: isDark ? 'rgba(34,197,94,0.15)' : 'rgba(46,125,50,0.08)',
              borderColor: isDark ? 'rgba(34,197,94,0.3)' : 'rgba(46,125,50,0.2)',
            }]}
            onPress={() => handleSendMessage(s.text)}
          >
            {s.icon}
            <Text style={[styles.suggestionText, { color: colors.primary }]}>{s.text}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Messages - Premium Bubbles */}
      <ScrollView
        style={styles.messagesArea}
        contentContainerStyle={{ paddingBottom: 16, paddingHorizontal: 16 }}
        showsVerticalScrollIndicator={false}
      >
        {messages.map((msg) => (
          <View
            key={msg.id}
            style={[
              styles.messageWrapper,
              msg.sender === "user" ? styles.userMessageRow : styles.aiMessageRow,
            ]}
          >
            {msg.sender === "ai" && (
              <View style={styles.aiAvatar}>
                <Sparkles size={14} color="#fbbf24" />
              </View>
            )}
            <View
              style={[
                styles.messageBubble,
                msg.sender === "user"
                  ? styles.userBubble
                  : [styles.aiBubble, { backgroundColor: isDark ? '#1e293b' : '#ffffff' }],
              ]}
            >
              {msg.sender === "ai" && (
                <View style={styles.aiHeader}>
                  <Sparkles size={12} color="#fbbf24" />
                  <Text style={[styles.aiLabel, { color: colors.textMuted }]}>AI Coach</Text>
                </View>
              )}
              <Text style={[styles.messageText, { color: msg.sender === "user" ? "#fff" : colors.text }]}>
                {msg.text}
              </Text>
              <Text style={[styles.timestamp, { color: msg.sender === "user" ? "rgba(255,255,255,0.6)" : colors.textMuted }]}>
                {msg.timestamp}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Premium Tip */}
      <View style={{ paddingHorizontal: 16, marginBottom: 8 }}>
        <PremiumNudgeCard
          title="Quick Tip"
          message="Automate your savings! Transfers on payday help reach goals faster."
          isDark={isDark}
        />
      </View>

      {/* Premium Input Area */}
      <View style={styles.inputContainer}>
        <GlassmorphicCard isDark={isDark} variant="elevated" style={styles.inputCard}>
          <View style={styles.inputRow}>
            <TextInput
              value={inputMessage}
              onChangeText={setInputMessage}
              placeholder="Ask me anything..."
              placeholderTextColor={colors.textMuted}
              style={[styles.input, { color: colors.text }]}
              onSubmitEditing={() => handleSendMessage()}
            />
            <TouchableOpacity
              style={styles.sendButton}
              onPress={() => handleSendMessage()}
            >
              <Svg width={48} height={48}>
                <Defs>
                  <LinearGradient id="sendGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <Stop offset="0%" stopColor={isDark ? '#4ade80' : '#2e7d32'} />
                    <Stop offset="100%" stopColor={isDark ? '#22c55e' : '#1b5e20'} />
                  </LinearGradient>
                </Defs>
                <Circle cx="24" cy="24" r="24" fill="url(#sendGrad)" />
              </Svg>
              <View style={styles.sendIconOverlay}>
                <Send size={18} color="#fff" />
              </View>
            </TouchableOpacity>
          </View>
        </GlassmorphicCard>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  /* Header */
  header: {
    overflow: 'hidden' as const,
    paddingTop: 16,
    paddingBottom: 20,
    paddingHorizontal: 16,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  headerContent: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    zIndex: 1,
  },
  headerIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginRight: 12,
  },
  title: { fontSize: 20, fontWeight: '700' as const, color: '#fff' },
  onlineRow: { flexDirection: 'row' as const, alignItems: 'center' as const, marginTop: 4 },
  onlineDot: { width: 8, height: 8, borderRadius: 4, marginRight: 6, backgroundColor: '#4ade80' },
  onlineText: { fontSize: 12, color: 'rgba(255,255,255,0.8)' },
  headerBadge: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    backgroundColor: 'rgba(251,191,36,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    gap: 4,
  },
  headerBadgeText: { color: '#fbbf24', fontSize: 11, fontWeight: '600' as const },

  /* Suggestions */
  suggestionsScroll: { paddingVertical: 14 },
  suggestionPill: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
  },
  suggestionText: { marginLeft: 8, fontSize: 13, fontWeight: '600' as const },

  /* Messages */
  messagesArea: { flex: 1 },
  messageWrapper: { marginVertical: 8, flexDirection: 'row' as const, alignItems: 'flex-end' as const },
  userMessageRow: { justifyContent: 'flex-end' as const },
  aiMessageRow: { justifyContent: 'flex-start' as const },
  aiAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(251,191,36,0.15)',
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginRight: 8,
  },
  messageBubble: {
    maxWidth: '78%' as const,
    padding: 14,
    borderRadius: 20,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  userBubble: {
    borderBottomRightRadius: 6,
    backgroundColor: '#2e7d32',
  },
  aiBubble: {
    borderBottomLeftRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.06)',
  },
  aiHeader: { flexDirection: 'row' as const, alignItems: 'center' as const, marginBottom: 8 },
  aiLabel: { marginLeft: 6, fontSize: 11, fontWeight: '600' as const },
  messageText: { fontSize: 15, lineHeight: 22 },
  timestamp: { marginTop: 8, fontSize: 10, fontWeight: '500' as const },

  /* Input */
  inputContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  inputCard: {
    paddingVertical: 6,
    paddingHorizontal: 6,
  },
  inputRow: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
  },
  input: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
  },
  sendButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  sendIconOverlay: {
    position: 'absolute' as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
});
