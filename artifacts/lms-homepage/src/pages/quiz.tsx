import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import { CheckCircle, XCircle, Trophy, RotateCcw, ArrowLeft, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import { useAuth } from "@/context/AuthContext";

interface Question { q: string; options: string[]; correct: number; }

const QUIZZES: Record<string, { label: string; color: string; questions: Question[] }> = {
  cybersecurity: {
    label: "Cybersecurity & Ethical Hacking",
    color: "from-red-500 to-orange-500",
    questions: [
      { q: "What does SQL injection allow an attacker to do?", options: ["Encrypt database files", "Execute arbitrary SQL commands on the database", "Speed up database queries", "Back up database content"], correct: 1 },
      { q: "Which protocol is used for secure web browsing?", options: ["HTTP", "FTP", "HTTPS", "SMTP"], correct: 2 },
      { q: "What is a 'zero-day vulnerability'?", options: ["A bug discovered on midnight", "A flaw unknown to the vendor with no patch yet", "A vulnerability that takes zero time to exploit", "A virus that activates on day zero"], correct: 1 },
      { q: "What does a firewall primarily do?", options: ["Encrypts all network traffic", "Monitors and controls incoming and outgoing network traffic", "Stores backup copies of data", "Manages user credentials"], correct: 1 },
      { q: "Which attack floods a server with traffic to make it unavailable?", options: ["Phishing", "Man-in-the-middle", "DDoS (Distributed Denial of Service)", "Brute force"], correct: 2 },
    ],
  },
  it: {
    label: "Information Technology Fundamentals",
    color: "from-blue-500 to-cyan-500",
    questions: [
      { q: "What does RAM stand for?", options: ["Read Access Memory", "Random Access Memory", "Runtime Application Module", "Remote Access Management"], correct: 1 },
      { q: "Which of these is an operating system?", options: ["Microsoft Word", "Google Chrome", "Ubuntu Linux", "Adobe Photoshop"], correct: 2 },
      { q: "What is the function of a DNS server?", options: ["Store website files", "Translate domain names to IP addresses", "Manage email routing", "Encrypt network traffic"], correct: 1 },
      { q: "What is the purpose of an IP address?", options: ["Store user passwords", "Identify devices on a network", "Speed up internet connection", "Block malicious websites"], correct: 1 },
      { q: "Which storage type is faster?", options: ["HDD (Hard Disk Drive)", "DVD-ROM", "SSD (Solid State Drive)", "USB flash drive"], correct: 2 },
    ],
  },
  data: {
    label: "Data Analytics & Python",
    color: "from-emerald-500 to-teal-500",
    questions: [
      { q: "Which Python library is most commonly used for data analysis?", options: ["NumPy only", "Pandas", "Django", "Flask"], correct: 1 },
      { q: "What does SQL stand for?", options: ["Structured Query Language", "Simple Question Language", "Server Query Logic", "Software Query Library"], correct: 0 },
      { q: "What type of chart is best for showing data trends over time?", options: ["Pie chart", "Bar chart", "Line chart", "Scatter plot"], correct: 2 },
      { q: "What is a 'null value' in a dataset?", options: ["A value equal to zero", "A missing or undefined value", "A very large number", "A string data type"], correct: 1 },
      { q: "What does ETL stand for in data engineering?", options: ["Edit, Transfer, Load", "Extract, Transform, Load", "Export, Test, Launch", "Execute, Translate, Log"], correct: 1 },
    ],
  },
  webdev: {
    label: "Full-Stack Web Development",
    color: "from-purple-500 to-violet-500",
    questions: [
      { q: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Markup Logic", "Home Tool Markup Language"], correct: 0 },
      { q: "Which of these is a JavaScript framework for building UIs?", options: ["Django", "Laravel", "React", "Ruby on Rails"], correct: 2 },
      { q: "What does CSS stand for?", options: ["Computer Style Syntax", "Cascading Style Sheets", "Creative Styling System", "Central Style Syntax"], correct: 1 },
      { q: "What HTTP method is used to CREATE a new resource?", options: ["GET", "DELETE", "PUT", "POST"], correct: 3 },
      { q: "What is a REST API?", options: ["A database management tool", "An architectural style for networked hypermedia applications", "A type of web browser", "A server-side programming language"], correct: 1 },
    ],
  },
  ai: {
    label: "Machine Learning & AI",
    color: "from-violet-500 to-indigo-500",
    questions: [
      { q: "What is 'supervised learning' in ML?", options: ["A model learns from labeled training data", "A model learns without any data", "A human supervises every prediction", "A model monitors hardware performance"], correct: 0 },
      { q: "What does 'overfitting' mean?", options: ["Model is too simple for the data", "Model performs well on training data but poorly on new data", "Model trains too slowly", "Model uses too much GPU memory"], correct: 1 },
      { q: "Which algorithm is commonly used for classification?", options: ["K-Means Clustering", "Linear Regression", "Random Forest", "PCA"], correct: 2 },
      { q: "What is a neural network inspired by?", options: ["Computer circuits", "The human brain's structure", "Social networks", "Data trees"], correct: 1 },
      { q: "What does 'training' a model mean?", options: ["Deleting incorrect data", "Adjusting model parameters using data to minimize error", "Testing the model on live data", "Installing the model on a server"], correct: 1 },
    ],
  },
};

type QuizKey = keyof typeof QUIZZES;

export default function Quiz() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const [selected, setSelected] = useState<QuizKey | null>(null);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [chosen, setChosen] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  const quiz = selected ? QUIZZES[selected] : null;
  const question = quiz ? quiz.questions[current] : null;
  const score = answers.filter((a, i) => quiz && a === quiz.questions[i].correct).length;
  const grade = quiz ? (score / quiz.questions.length >= 0.9 ? "A+" : score / quiz.questions.length >= 0.8 ? "A" : score / quiz.questions.length >= 0.7 ? "B" : score / quiz.questions.length >= 0.6 ? "C" : "D") : "D";

  const saveResult = (key: QuizKey, sc: number) => {
    const results = JSON.parse(localStorage.getItem("lf_quiz_results") || "[]");
    results.unshift({ quiz: QUIZZES[key].label, quizKey: key, score: sc, total: QUIZZES[key].questions.length, date: new Date().toLocaleDateString(), grade: sc / QUIZZES[key].questions.length >= 0.9 ? "A+" : sc / QUIZZES[key].questions.length >= 0.8 ? "A" : sc / QUIZZES[key].questions.length >= 0.7 ? "B" : sc / QUIZZES[key].questions.length >= 0.6 ? "C" : "D" });
    localStorage.setItem("lf_quiz_results", JSON.stringify(results.slice(0, 20)));
  };

  const handleAnswer = (idx: number) => {
    if (revealed) return;
    setChosen(idx);
    setRevealed(true);
  };

  const handleNext = () => {
    if (chosen === null) return;
    const newAnswers = [...answers, chosen];
    if (current + 1 >= (quiz?.questions.length ?? 0)) {
      setAnswers(newAnswers);
      const sc = newAnswers.filter((a, i) => quiz && a === quiz.questions[i].correct).length;
      if (selected) saveResult(selected, sc);
      setShowResult(true);
    } else {
      setAnswers(newAnswers);
      setCurrent(current + 1);
      setChosen(null);
      setRevealed(false);
    }
  };

  const restart = () => { setSelected(null); setCurrent(0); setAnswers([]); setShowResult(false); setChosen(null); setRevealed(false); };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <div className="container mx-auto px-4 md:px-6 py-12 max-w-2xl">
          <AnimatePresence mode="wait">
            {/* Topic selection */}
            {!selected && (
              <motion.div key="select" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                <div className="text-center mb-10">
                  <h1 className="text-4xl font-bold mb-3">Knowledge Quiz</h1>
                  <p className="text-muted-foreground text-lg">Choose a topic to test your skills. 5 questions per quiz.</p>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {(Object.keys(QUIZZES) as QuizKey[]).map((key, i) => (
                    <motion.button key={key} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                      onClick={() => setSelected(key)}
                      className="bg-card border border-border rounded-2xl p-6 text-left hover:shadow-md hover:-translate-y-0.5 transition-all group"
                      data-testid={`btn-quiz-${key}`}>
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${QUIZZES[key].color} flex items-center justify-center text-white text-xl font-bold mb-4 shadow-sm`}>
                        {QUIZZES[key].label[0]}
                      </div>
                      <h3 className="font-bold text-base group-hover:text-primary transition-colors leading-snug">{QUIZZES[key].label}</h3>
                      <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground"><Clock size={11} />5 questions · ~5 min</div>
                    </motion.button>
                  ))}
                </div>
                {!user && (
                  <p className="text-center text-sm text-muted-foreground mt-8">
                    <button onClick={() => setLocation("/login")} className="text-primary font-semibold hover:underline">Log in</button> to save your quiz results to your Student Portal.
                  </p>
                )}
              </motion.div>
            )}

            {/* Quiz questions */}
            {selected && !showResult && question && (
              <motion.div key={`q-${current}`} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                <div className="flex items-center justify-between mb-8">
                  <button onClick={restart} className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground text-sm font-medium transition-colors">
                    <ArrowLeft size={16} />Back to topics
                  </button>
                  <span className="text-sm font-medium text-muted-foreground">{current + 1} / {quiz!.questions.length}</span>
                </div>

                <div className="mb-3">
                  <div className="h-2 rounded-full bg-muted overflow-hidden mb-6">
                    <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${((current) / quiz!.questions.length) * 100}%` }} />
                  </div>
                  <div className={`inline-flex px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${quiz!.color} mb-4`}>{quiz!.label}</div>
                  <h2 className="text-2xl font-bold leading-snug mb-7">{question.q}</h2>
                </div>

                <div className="space-y-3 mb-7">
                  {question.options.map((opt, idx) => {
                    let cls = "border-border bg-card hover:border-primary/50 hover:bg-accent/40";
                    if (revealed) {
                      if (idx === question.correct) cls = "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30";
                      else if (idx === chosen && chosen !== question.correct) cls = "border-red-500 bg-red-50 dark:bg-red-900/30";
                    } else if (chosen === idx) {
                      cls = "border-primary bg-accent";
                    }
                    return (
                      <button key={idx} onClick={() => handleAnswer(idx)}
                        className={`w-full text-left px-5 py-4 rounded-xl border-2 transition-all font-medium flex items-center justify-between gap-3 ${cls}`}
                        data-testid={`option-${idx}`}>
                        <span>{opt}</span>
                        {revealed && idx === question.correct && <CheckCircle size={18} className="text-emerald-500 shrink-0" />}
                        {revealed && idx === chosen && chosen !== question.correct && <XCircle size={18} className="text-red-500 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                <Button onClick={handleNext} disabled={chosen === null} className="w-full h-12 rounded-xl font-bold" data-testid="btn-next">
                  {current + 1 === quiz!.questions.length ? "See Results" : "Next Question"}
                </Button>
              </motion.div>
            )}

            {/* Results */}
            {showResult && quiz && (
              <motion.div key="result" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
                <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${quiz.color} flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                  <Trophy size={40} className="text-white" />
                </div>
                <h2 className="text-4xl font-bold mb-2">Quiz Complete!</h2>
                <p className="text-muted-foreground mb-8 text-lg">{quiz.label}</p>

                <div className="grid grid-cols-3 gap-4 mb-8">
                  {[{ l: "Score", v: `${score}/${quiz.questions.length}` }, { l: "Percentage", v: `${Math.round((score / quiz.questions.length) * 100)}%` }, { l: "Grade", v: grade }].map((s, i) => (
                    <div key={i} className="bg-card border border-border rounded-2xl p-4 shadow-sm">
                      <div className="text-3xl font-bold gradient-text mb-1">{s.v}</div>
                      <div className="text-sm text-muted-foreground">{s.l}</div>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 mb-8 text-left">
                  {quiz.questions.map((q, i) => {
                    const correct = answers[i] === q.correct;
                    return (
                      <div key={i} className={`p-4 rounded-xl border ${correct ? "border-emerald-200 bg-emerald-50 dark:bg-emerald-900/20" : "border-red-200 bg-red-50 dark:bg-red-900/20"}`}>
                        <div className="flex items-start gap-2">
                          {correct ? <CheckCircle size={16} className="text-emerald-500 mt-0.5 shrink-0" /> : <XCircle size={16} className="text-red-500 mt-0.5 shrink-0" />}
                          <div>
                            <p className="text-sm font-medium leading-snug">{q.q}</p>
                            {!correct && <p className="text-xs text-emerald-600 mt-1">Correct: {q.options[q.correct]}</p>}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button onClick={restart} variant="outline" className="rounded-full px-8 font-semibold" data-testid="btn-retake">
                    <RotateCcw size={15} className="mr-2" />Try Another Quiz
                  </Button>
                  {user && (
                    <Button onClick={() => setLocation("/student-portal")} className="rounded-full px-8 font-semibold" data-testid="btn-view-portal">
                      View in Student Portal
                    </Button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
