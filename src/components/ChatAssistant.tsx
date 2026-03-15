import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, Send, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { ScrollArea } from './ui/scroll-area';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface ChatAssistantProps {
  persona?: string;
  context?: string;
}

export const ChatAssistant: React.FC<ChatAssistantProps> = ({
  persona = "Md Shahbaz Imam",
  context = "Aspiring Software Developer specializing in Generative AI and backend (Spring Boot, Java, OpenAI GPT)."
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: `Hi! I'm ${persona}'s AI assistant. Ask me anything about my skills, projects, or experience in Generative AI and software development!`,
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Knowledge base for AI responses
  const knowledgeBase: Record<string, string> = {
    skills: "I specialize in Java, Spring Boot, Python, OpenAI GPT, LangChain, MySQL, React.js, Prompt Engineering, and Hugging Face. I'm proficient in building full-stack applications with a focus on Generative AI integration.",
    projects: "I've built several impressive projects including an AI Resume Generator using OpenAI GPT-4, a Smart Library Management System, and a Sales & Inventory System with real-time tracking. All projects showcase my ability to integrate AI and backend technologies.",
    education: "I'm currently a Software Development Trainee focusing on Generative AI applications. I've completed certifications in Generative AI & LLM Fundamentals, Java Spring Boot Development, Full Stack Web Development, and Machine Learning with Python.",
    experience: "I'm an aspiring software developer with hands-on experience in building AI-powered applications. I've worked extensively with OpenAI APIs, LangChain for LLM orchestration, and modern web frameworks like React and Spring Boot.",
    contact: "You can reach me at mdshahbazimam14@gmail.com or call me at +91-9534353440. I'm also active on LinkedIn (linkedin.com/in/md-shahbaz-imam-242520332) and GitHub (github.com/shahbaz09-hub).",
    ai: "I'm passionate about Generative AI and its applications. I work with GPT models, prompt engineering, LangChain for building AI applications, and I'm constantly exploring new AI technologies like Hugging Face transformers.",
    backend: "My backend expertise includes Java with Spring Boot, building REST APIs, working with MySQL databases, and implementing microservices architecture. I focus on creating scalable and efficient server-side applications.",
    default: "I'm Md Shahbaz Imam, a Generative AI Developer and Software Development Trainee. I specialize in building intelligent applications using AI, with strong backend development skills in Java and Spring Boot. Feel free to ask about my skills, projects, or how I can help with your next AI project!"
  };

  const generateResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('skill') || lowerMessage.includes('technology') || lowerMessage.includes('tech stack')) {
      return knowledgeBase.skills;
    } else if (lowerMessage.includes('project') || lowerMessage.includes('work') || lowerMessage.includes('built')) {
      return knowledgeBase.projects;
    } else if (lowerMessage.includes('education') || lowerMessage.includes('certification') || lowerMessage.includes('learning')) {
      return knowledgeBase.education;
    } else if (lowerMessage.includes('experience') || lowerMessage.includes('background')) {
      return knowledgeBase.experience;
    } else if (lowerMessage.includes('contact') || lowerMessage.includes('email') || lowerMessage.includes('reach') || lowerMessage.includes('phone')) {
      return knowledgeBase.contact;
    } else if (lowerMessage.includes('ai') || lowerMessage.includes('gpt') || lowerMessage.includes('langchain') || lowerMessage.includes('generative')) {
      return knowledgeBase.ai;
    } else if (lowerMessage.includes('backend') || lowerMessage.includes('spring') || lowerMessage.includes('java') || lowerMessage.includes('api')) {
      return knowledgeBase.backend;
    } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return `Hello! I'm ${persona}'s AI assistant. I can tell you about my skills in Generative AI, backend development, projects, and experience. What would you like to know?`;
    } else if (lowerMessage.includes('help') || lowerMessage.includes('what can you')) {
      return "I can help you learn about Md Shahbaz Imam's skills, projects, education, experience, and how to get in touch. Just ask me anything!";
    } else {
      return knowledgeBase.default;
    }
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const response = generateResponse(inputValue);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="fixed bottom-6 right-6 z-50"
          >
            <motion.button
              onClick={() => setIsOpen(true)}
              className="relative p-4 rounded-full bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-2xl border-2 border-white/20 backdrop-blur-sm"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              animate={{
                boxShadow: [
                  '0 0 20px rgba(82, 171, 152, 0.5)',
                  '0 0 40px rgba(107, 196, 176, 0.8)',
                  '0 0 20px rgba(82, 171, 152, 0.5)',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <MessageCircle className="h-6 w-6" />
              <motion.div
                className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 400 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 400 }}
            transition={{ type: "spring", damping: 25 }}
            className="fixed bottom-6 right-6 z-50 w-96 h-[600px] max-h-[80vh]"
          >
            <Card className="h-full bg-gradient-to-br from-slate-900/95 to-slate-950/95 backdrop-blur-xl border-2 border-teal-500/30 shadow-2xl flex flex-col overflow-hidden">
              {/* Header */}
              <div className="p-4 bg-gradient-to-r from-teal-600 to-cyan-600 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <motion.div
                    className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  >
                    <Sparkles className="h-5 w-5 text-white" />
                  </motion.div>
                  <div>
                    <h3 className="text-white">AI Assistant</h3>
                    <p className="text-xs text-white/80">Ask me anything!</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:bg-white/20"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              {/* Messages */}
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {messages.map((message, index) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] p-3 rounded-2xl ${
                          message.role === 'user'
                            ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white'
                            : 'bg-white/10 text-gray-100 border border-white/10'
                        }`}
                      >
                        <p className="text-sm leading-relaxed">{message.content}</p>
                        <p className="text-xs opacity-60 mt-1">
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </motion.div>
                  ))}

                  {/* Typing Indicator */}
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex justify-start"
                    >
                      <div className="bg-white/10 p-3 rounded-2xl border border-white/10">
                        <div className="flex gap-1">
                          {[0, 1, 2].map((i) => (
                            <motion.div
                              key={i}
                              className="w-2 h-2 bg-teal-400 rounded-full"
                              animate={{ y: [0, -5, 0] }}
                              transition={{
                                duration: 0.6,
                                repeat: Infinity,
                                delay: i * 0.1
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>

              {/* Input */}
              <div className="p-4 border-t border-white/10 bg-black/30">
                <div className="flex gap-2">
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Ask me anything..."
                    className="flex-1 bg-white/5 border-white/10 text-white placeholder:text-gray-400"
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputValue.trim()}
                    className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
