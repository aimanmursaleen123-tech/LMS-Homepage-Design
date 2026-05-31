import { useParams, useLocation } from "wouter";
  import { motion } from "framer-motion";
  import { ArrowLeft, Download, BookOpen, Clock, Users, Star, ChevronRight } from "lucide-react";
  import { Button } from "@/components/ui/button";
  import Navbar from "@/components/Navbar";
  import { useAuth } from "@/context/AuthContext";
  import { ALL_COURSES } from "./courses";

  interface Lesson { title: string; body: string; code?: string }
  interface Module { title: string; lessons: Lesson[] }
  interface CourseContent { modules: Module[] }

  export const COURSE_CONTENT: Record<string, CourseContent> = {
  "1": {
    "modules": [
      {
        "title": "Introduction to HTML",
        "lessons": [
          {
            "title": "What is HTML?",
            "body": "HTML (HyperText Markup Language) is the building block of every website. Every page you visit — Google, YouTube, Facebook — is built with HTML. HTML uses tags to tell the browser what to display and how.",
            "code": "<!DOCTYPE html>\n  <html lang=\"en\">\n    <head>\n      <meta charset=\"UTF-8\">\n      <title>My First Web Page</title>\n    </head>\n    <body>\n      <h1>Hello, World!</h1>\n      <p>This is my first webpage.</p>\n      <a href=\"https://google.com\">Visit Google</a>\n    </body>\n  </html>"
          },
          {
            "title": "Important HTML Tags",
            "body": "These are the most-used tags. Learn these first and you can build any webpage:",
            "code": "<h1> to <h6>     Headings (h1 = biggest)\n  <p>              Paragraph text\n  <a href=\"...\">   Clickable link\n  <img src=\"...\">  Image\n  <ul> + <li>      Bullet list\n  <ol> + <li>      Numbered list\n  <div>            Container / section\n  <form>           Form\n  <input>          Text box, checkbox, etc.\n  <button>         Clickable button\n  <table>          Data table\n  <span>           Inline text wrapper"
          },
          {
            "title": "HTML Forms",
            "body": "Forms collect user input — login, registration, contact, search. Every website needs forms.",
            "code": "<form action=\"/submit\" method=\"POST\">\n    <label>Full Name:</label>\n    <input type=\"text\" name=\"name\" placeholder=\"Ali Khan\" required>\n\n    <label>Email:</label>\n    <input type=\"email\" name=\"email\" placeholder=\"ali@example.com\">\n\n    <label>Password:</label>\n    <input type=\"password\" name=\"password\">\n\n    <label>Course:</label>\n    <select name=\"course\">\n      <option value=\"html\">HTML & CSS</option>\n      <option value=\"java\">Java</option>\n      <option value=\"freelancing\">Freelancing</option>\n    </select>\n\n    <label>Message:</label>\n    <textarea name=\"message\" rows=\"4\"></textarea>\n\n    <button type=\"submit\">Submit</button>\n  </form>"
          }
        ]
      },
      {
        "title": "CSS — Make It Beautiful",
        "lessons": [
          {
            "title": "What is CSS?",
            "body": "CSS (Cascading Style Sheets) adds colors, fonts, spacing, and layout to your HTML. Without CSS websites look like plain text documents. CSS can be written inline, internal, or in a separate .css file (best practice).",
            "code": "/* Selectors */\n  h1         { color: #6c47ff; font-size: 40px; }\n  p          { color: #475569; font-size: 16px; line-height: 1.7; }\n  .card      { background: white; border-radius: 12px; padding: 20px; }\n  #header    { background: #6c47ff; color: white; padding: 16px; }\n\n  /* Colors */\n  color: red;                   /* name */\n  color: #6c47ff;               /* hex */\n  color: rgb(108, 71, 255);     /* rgb */\n  color: rgba(0, 0, 0, 0.5);   /* with opacity */\n\n  /* Google Fonts */\n  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap');\n  body { font-family: 'Inter', sans-serif; }"
          },
          {
            "title": "Box Model, Flexbox & Grid",
            "body": "Box Model: every element has content, padding (inside space), border, and margin (outside space). Flexbox arranges items in rows or columns. CSS Grid creates 2D layouts.",
            "code": "/* BOX MODEL */\n  .box {\n    width: 300px;\n    padding: 20px;           /* space inside */\n    margin: 16px auto;       /* space outside, auto = center */\n    border: 2px solid #6c47ff;\n    border-radius: 12px;\n    background: white;\n    box-shadow: 0 4px 20px rgba(0,0,0,0.1);\n  }\n\n  /* FLEXBOX */\n  .navbar {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    gap: 20px;\n    padding: 16px 32px;\n  }\n\n  /* CSS GRID */\n  .courses-grid {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 24px;\n  }\n\n  /* RESPONSIVE */\n  @media (max-width: 768px) {\n    .courses-grid { grid-template-columns: 1fr; }\n  }"
          }
        ]
      },
      {
        "title": "Build Your Portfolio Website",
        "lessons": [
          {
            "title": "Personal Portfolio Project",
            "body": "Your portfolio is the most important project. Build it with: Navbar, Hero section (big welcome), About Me, Skills, Projects, Contact Form, and Footer.",
            "code": "<!-- NAVBAR -->\n  <nav class=\"navbar\">\n    <div class=\"logo\">Ali Khan</div>\n    <ul class=\"nav-links\">\n      <li><a href=\"#about\">About</a></li>\n      <li><a href=\"#skills\">Skills</a></li>\n      <li><a href=\"#projects\">Projects</a></li>\n      <li><a href=\"#contact\">Contact</a></li>\n    </ul>\n    <button class=\"btn-hire\">Hire Me</button>\n  </nav>\n\n  <!-- HERO -->\n  <section class=\"hero\">\n    <h1>Hi, I'm <span>Ali Khan</span></h1>\n    <p>Web Developer | Designer | Freelancer</p>\n    <a href=\"#contact\" class=\"btn\">Get In Touch</a>\n  </section>\n\n  <!-- SKILLS -->\n  <section id=\"skills\" class=\"section\">\n    <h2>My Skills</h2>\n    <div class=\"skills-grid\">\n      <div class=\"skill\">HTML5</div>\n      <div class=\"skill\">CSS3</div>\n      <div class=\"skill\">JavaScript</div>\n      <div class=\"skill\">WordPress</div>\n    </div>\n  </section>"
          }
        ]
      }
    ]
  },
  "2": {
    "modules": [
      {
        "title": "Java Fundamentals",
        "lessons": [
          {
            "title": "Introduction to Java",
            "body": "Java is one of the most popular programming languages since 1995, created by James Gosling at Sun Microsystems. Key features: Object-Oriented, Platform Independent (JVM), Strongly Typed, Secure, Multithreaded. Used in: Android apps, banking systems, web backends, enterprise software.",
            "code": "// Your first Java program\n  public class HelloWorld {\n      public static void main(String[] args) {\n          System.out.println(\"Hello, World!\");\n          System.out.println(\"Welcome to Java!\");\n\n          // Arithmetic\n          int a = 10, b = 3;\n          System.out.println(\"Sum:       \" + (a + b));  // 13\n          System.out.println(\"Subtract:  \" + (a - b));  //  7\n          System.out.println(\"Multiply:  \" + (a * b));  // 30\n          System.out.println(\"Divide:    \" + (a / b));  //  3\n          System.out.println(\"Remainder: \" + (a % b));  //  1\n      }\n  }"
          },
          {
            "title": "Variables, Data Types & Operators",
            "body": "Java has 8 primitive types. Variables must be declared with type. Naming convention: camelCase. Operators: arithmetic (+,-,*,/,%), comparison (==,!=,<,>), logical (&&,||,!), assignment (=,+=,-=,*=,/=).",
            "code": "// PRIMITIVE DATA TYPES\n  int    age        = 22;            // whole numbers\n  long   population = 8000000000L;   // large numbers\n  double price      = 299.99;        // decimals\n  float  temp       = 36.6f;         // smaller decimals\n  boolean isStudent = true;          // true / false\n  char   grade      = 'A';           // single character\n\n  // STRINGS (reference type)\n  String name = \"Ali Khan\";\n  String city = \"Lahore\";\n  System.out.println(name + \" lives in \" + city);\n  System.out.println(\"Name length: \" + name.length());\n  System.out.println(\"Uppercase:   \" + name.toUpperCase());\n\n  // TYPE CONVERSION\n  int x     = 10;\n  double y  = x;        // auto widening: int -> double\n  int z     = (int)9.9; // manual cast: z = 9 (truncated)\n\n  // OPERATORS\n  System.out.println(10 > 3);         // true\n  System.out.println(5 == 5);         // true\n  System.out.println(true && false);  // false\n  System.out.println(true || false);  // true\n  System.out.println(!true);          // false"
          },
          {
            "title": "Control Flow — Conditions & Loops",
            "body": "If/else makes decisions. Switch handles multiple cases cleanly. For loop runs fixed times. While loop runs until condition is false. For-each loops through arrays/collections.",
            "code": "// IF / ELSE IF / ELSE\n  int marks = 87;\n  if      (marks >= 90) System.out.println(\"A+ Excellent!\");\n  else if (marks >= 80) System.out.println(\"A  Very Good!\");\n  else if (marks >= 70) System.out.println(\"B  Good\");\n  else if (marks >= 60) System.out.println(\"C  Average\");\n  else                  System.out.println(\"F  Failed\");\n\n  // SWITCH\n  String day = \"Monday\";\n  switch (day) {\n      case \"Saturday\":\n      case \"Sunday\":  System.out.println(\"Weekend!\"); break;\n      case \"Monday\":  System.out.println(\"Start of week\"); break;\n      default:        System.out.println(\"Weekday\");\n  }\n\n  // FOR LOOP\n  for (int i = 1; i <= 5; i++) {\n      System.out.println(i + \" x 5 = \" + (i * 5));\n  }\n\n  // WHILE LOOP\n  int count = 1;\n  while (count <= 3) {\n      System.out.println(\"Hello #\" + count);\n      count++;\n  }\n\n  // FOR-EACH\n  String[] fruits = {\"Mango\", \"Apple\", \"Orange\"};\n  for (String fruit : fruits) {\n      System.out.println(\"I like \" + fruit);\n  }"
          }
        ]
      },
      {
        "title": "Object-Oriented Programming (OOP)",
        "lessons": [
          {
            "title": "Classes, Objects & Constructors",
            "body": "A Class is a blueprint. An Object is a real thing made from that blueprint. Constructor initializes the object when created. Fields are the data. Methods are the behaviors.",
            "code": "public class BankAccount {\n      // Fields (data)\n      private String owner;\n      private double balance;\n\n      // Constructor\n      public BankAccount(String owner, double initialBalance) {\n          this.owner   = owner;\n          this.balance = initialBalance;\n      }\n\n      // Methods (behaviors)\n      public void deposit(double amount) {\n          if (amount > 0) {\n              balance += amount;\n              System.out.println(\"Deposited: Rs.\" + amount);\n          }\n      }\n\n      public void withdraw(double amount) {\n          if (amount <= balance) {\n              balance -= amount;\n              System.out.println(\"Withdrawn: Rs.\" + amount);\n          } else {\n              System.out.println(\"Insufficient balance!\");\n          }\n      }\n\n      public void printStatement() {\n          System.out.println(\"Owner:   \" + owner);\n          System.out.println(\"Balance: Rs.\" + balance);\n      }\n  }\n\n  // USE IT:\n  BankAccount acc = new BankAccount(\"Ali\", 5000.0);\n  acc.deposit(2000);\n  acc.withdraw(1000);\n  acc.printStatement();"
          },
          {
            "title": "The 4 Pillars of OOP",
            "body": "1. Encapsulation: hide data using private fields with getters/setters. 2. Inheritance: child class extends parent and reuses its code. 3. Polymorphism: same method name, different behavior per class. 4. Abstraction: hide complexity, show only what's needed.",
            "code": "// 1. ENCAPSULATION\n  class Student {\n      private int age;\n      public int getAge()         { return age; }\n      public void setAge(int a)   { if (a > 0) age = a; }\n  }\n\n  // 2. INHERITANCE\n  class Animal {\n      String name;\n      void eat() { System.out.println(name + \" is eating\"); }\n  }\n  class Dog extends Animal {\n      void bark() { System.out.println(name + \" says Woof!\"); }\n  }\n  class Cat extends Animal {\n      void meow() { System.out.println(name + \" says Meow!\"); }\n  }\n  Dog dog = new Dog(); dog.name = \"Tommy\";\n  dog.eat(); dog.bark();\n\n  // 3. POLYMORPHISM\n  class Shape     { double area() { return 0; } }\n  class Circle    extends Shape {\n      double r; Circle(double r) { this.r = r; }\n      double area() { return Math.PI * r * r; }\n  }\n  class Rectangle extends Shape {\n      double w, h; Rectangle(double w, double h){this.w=w;this.h=h;}\n      double area() { return w * h; }\n  }\n  Shape[] shapes = { new Circle(5), new Rectangle(4, 6) };\n  for (Shape s : shapes) System.out.println(\"Area: \" + s.area());\n\n  // 4. ABSTRACTION\n  abstract class Vehicle {\n      abstract void start();\n      void stop() { System.out.println(\"Vehicle stopped\"); }\n  }"
          }
        ]
      },
      {
        "title": "Data Structures & Projects",
        "lessons": [
          {
            "title": "Arrays, ArrayList & HashMap",
            "body": "Arrays hold fixed collections. ArrayList grows dynamically. HashMap stores key-value pairs like a dictionary. These are used in almost every Java program.",
            "code": "import java.util.*;\n\n  // ARRAY (fixed size)\n  String[] names = {\"Ali\", \"Sara\", \"Omar\", \"Zara\"};\n  Arrays.sort(names);\n  System.out.println(Arrays.toString(names));\n\n  // ARRAYLIST (dynamic)\n  ArrayList<String> courses = new ArrayList<>();\n  courses.add(\"Java\");\n  courses.add(\"Python\");\n  courses.add(\"React\");\n  courses.remove(\"Python\");\n  System.out.println(\"Courses: \" + courses);\n  System.out.println(\"Total:   \" + courses.size());\n\n  for (String c : courses)\n      System.out.println(\"- \" + c);\n\n  // HASHMAP (key -> value)\n  HashMap<String, Integer> grades = new HashMap<>();\n  grades.put(\"Ali\",  95);\n  grades.put(\"Sara\", 88);\n  grades.put(\"Omar\", 76);\n\n  System.out.println(\"Ali's grade: \" + grades.get(\"Ali\"));\n\n  for (String student : grades.keySet())\n      System.out.println(student + \": \" + grades.get(student));"
          },
          {
            "title": "Mini Project — Student Grade System",
            "body": "Build a complete Student Grade Management System using all OOP concepts — classes, objects, ArrayList, and methods.",
            "code": "import java.util.*;\n\n  class Student {\n      String name;\n      ArrayList<Integer> marks = new ArrayList<>();\n\n      Student(String name) { this.name = name; }\n\n      void addMark(int mark) { marks.add(mark); }\n\n      double getAverage() {\n          int sum = 0;\n          for (int m : marks) sum += m;\n          return (double) sum / marks.size();\n      }\n\n      String getGrade() {\n          double avg = getAverage();\n          if (avg >= 90) return \"A+\";\n          if (avg >= 80) return \"A\";\n          if (avg >= 70) return \"B\";\n          if (avg >= 60) return \"C\";\n          return \"F\";\n      }\n\n      void printReport() {\n          System.out.println(\"Student: \" + name);\n          System.out.printf(\"Average: %.1f%n\", getAverage());\n          System.out.println(\"Grade:   \" + getGrade());\n          System.out.println(\"-------------------\");\n      }\n  }\n\n  public class GradeSystem {\n      public static void main(String[] args) {\n          ArrayList<Student> students = new ArrayList<>();\n\n          Student s1 = new Student(\"Ali Khan\");\n          s1.addMark(88); s1.addMark(92); s1.addMark(79);\n\n          Student s2 = new Student(\"Sara Ahmed\");\n          s2.addMark(95); s2.addMark(97); s2.addMark(93);\n\n          students.add(s1); students.add(s2);\n\n          System.out.println(\"====== GRADE REPORT ======\");\n          for (Student s : students) s.printReport();\n      }\n  }"
          }
        ]
      }
    ]
  },
  "3": {
    "modules": [
      {
        "title": "Freelancing Foundations",
        "lessons": [
          {
            "title": "What is Freelancing & How Much Can You Earn?",
            "body": "Freelancing means offering your skills to clients worldwide as an independent contractor. Pakistan and India are among the top 5 freelancing countries in the world. Beginners earn $200-$500/month. Experienced earn $1000-$5000/month. Experts earn $5000+/month.",
            "code": "EARNINGS BY SKILL (monthly averages):\n\n  Web Development     $800  - $5,000/month\n  Graphic Design      $500  - $3,000/month\n  Video Editing       $400  - $2,500/month\n  Content Writing     $300  - $2,000/month\n  Digital Marketing   $600  - $4,000/month\n  Data Entry          $200  - $800/month\n  Voiceover           $300  - $2,000/month\n  SEO Expert          $500  - $3,500/month\n\n  TOP PLATFORMS:\n  Fiverr        fiverr.com       (best for beginners)\n  Upwork        upwork.com       (higher paying)\n  Freelancer    freelancer.com\n  PeoplePerHour peopleperhour.com\n  Toptal        toptal.com       (expert level only)"
          },
          {
            "title": "Choose Your Freelancing Niche",
            "body": "Niche selection is the MOST important decision. A specialized freelancer earns 3-5x more than a generalist. Start with one niche, master it, then expand after 6-12 months.",
            "code": "HIGH DEMAND NICHES:\n\n  1. WEB DEVELOPMENT\n     Skills:  HTML/CSS, WordPress, React, PHP\n     Tools:   VS Code, Chrome DevTools\n     Start:   WordPress is easiest to monetize fast\n\n  2. GRAPHIC DESIGN\n     Skills:  Canva (free!), Photoshop, Illustrator\n     Types:   Logo, poster, social media, UI mockups\n     Start:   Logo design — huge demand on Fiverr\n\n  3. VIDEO EDITING\n     Skills:  CapCut (free!), Premiere Pro, DaVinci\n     Types:   YouTube, Instagram Reels, TikTok, ads\n     Start:   Short-form video editing is booming\n\n  4. CONTENT WRITING\n     Skills:  English writing, SEO knowledge\n     Types:   Blogs, product descriptions, ad copy\n     Start:   Write 3 sample articles for portfolio\n\n  5. DATA ENTRY\n     Skills:  Excel, Google Sheets, fast typing\n     Types:   Copy-paste, form filling, research\n     Start:   Easiest to begin with no experience\n\n  HOW TO PICK YOUR NICHE:\n    Can do on your current device?\n    You already know the basics?\n    1000+ jobs available on Fiverr?"
          }
        ]
      },
      {
        "title": "Profile & Winning Proposals",
        "lessons": [
          {
            "title": "Creating a Winning Profile",
            "body": "Your profile is your online shop. Clients decide in 5 seconds. Profile photo, headline, bio, and portfolio all matter equally.",
            "code": "PHOTO RULES:\n    Clear face, direct eye contact, smiling\n    Plain background (white/gray/blurred)\n    Good lighting — natural or ring light\n    NO: sunglasses, group photos, blurry images\n\n  HEADLINE FORMULA:\n    [Skill] + [Specialization] + [Credibility]\n\n  GOOD EXAMPLES:\n    \"Expert WordPress Developer | 200+ Sites Built\"\n    \"Professional Logo Designer | Fast Delivery\"\n    \"YouTube Video Editor | Reels & Shorts Specialist\"\n\n  BAD EXAMPLES:\n    \"I do web design\"\n    \"Graphic Designer\"\n    \"Available for work\"\n\n  FIVERR GIG TITLES:\n    \"I will design a modern logo for your business\"\n    \"I will create a responsive WordPress website\"\n    \"I will edit your YouTube video professionally\"\n\n  BIO STRUCTURE (Upwork):\n    Line 1: Client's problem you solve\n    Line 2: Your specialization\n    Line 3: Numbers (projects, years, clients)\n    Line 4: CTA — \"Message me to start!\""
          },
          {
            "title": "Winning Proposal Formula",
            "body": "90% of beginners write bad proposals and never get hired. A short, personalized, client-focused proposal always wins. Read the job description 3 times before writing. Keep it under 150 words.",
            "code": "WINNING PROPOSAL TEMPLATE:\n  -----------------------------------------------\n  Hi [Name if mentioned],\n\n  I see you need [specific thing from job post].\n  I have [relevant experience].\n\n  What I will deliver:\n    - [Deliverable 1]\n    - [Deliverable 2]\n    - [Deliverable 3]\n\n  Timeline: [X days] | Revisions: Unlimited\n\n  See my similar work: [link / portfolio]\n\n  Question: [1 smart question about their project]\n  -----------------------------------------------\n\n  REAL EXAMPLE:\n  \"Hi! I see you need a WordPress e-commerce store.\n  I have built 25+ WooCommerce shops for small businesses.\n\n  I will deliver:\n    - Responsive design (mobile + desktop)\n    - Product pages with payment gateway\n    - 1 month free support after launch\n\n  Timeline: 5 days\n\n  Do you have your logo and brand colors ready?\"\n  -----------------------------------------------\n  RULES:\n    Mention THEIR specific requirements\n    Never start with \"Dear Sir/Madam\"\n    No copy-paste templates — clients can tell!"
          }
        ]
      },
      {
        "title": "Pricing, Payments & Growing to 1000/month",
        "lessons": [
          {
            "title": "Pricing Strategy",
            "body": "Start low to get reviews, then raise prices as your reputation grows. Never compete on price alone — compete on quality, speed, and communication.",
            "code": "STAGE 1 — GETTING STARTED (0-10 reviews)\n    Goal:     Build social proof\n    Price:    Rs.1500 - Rs.8000 per project\n    Time:     1-3 months\n    Strategy: Over-deliver, always ask for reviews\n\n  STAGE 2 — GROWING (10-50 reviews)\n    Goal:     Build repeat clients\n    Price:    Rs.8000 - Rs.40,000 per project\n    Time:     3-8 months\n    Strategy: Offer packages, upsell extras\n\n  STAGE 3 — EXPERT (50+ reviews)\n    Goal:     Monthly retainer clients\n    Price:    Rs.40,000 - Rs.500,000+ per project\n    Time:     8-18 months\n\n  GIG PACKAGE STRUCTURE:\n    BASIC    Rs.2,000   Simple, 2 days, 1 revision\n    STANDARD Rs.7,000   Standard, 5 days, 3 revisions\n    PREMIUM  Rs.20,000  Full service, unlimited revisions\n\n  UPSELLS (extras):\n    +Rs.2000: Extra fast delivery (24 hours)\n    +Rs.1500: Source files included\n    +Rs.3000: Social media graphics kit"
          },
          {
            "title": "Getting Paid — Pakistan & India",
            "body": "Setup payment before your first job. Payoneer is best for Pakistan/India. Withdraw weekly to your local bank. Save 20% of every payment.",
            "code": "PAYMENT METHODS:\n\n  1. PAYONEER (Recommended #1 for Pakistan)\n     Website:  payoneer.com\n     Sign up:  FREE\n     Receives: USD, EUR, GBP etc.\n     Withdraw: To local bank in PKR\n     Best for: Fiverr, Upwork, Freelancer\n     Fee:      ~2% on withdrawal\n\n  2. PAYPAL\n     Good for: Most Western clients\n     Works in: India (full), Pakistan (partial)\n\n  3. WISE (TransferWise)\n     Great exchange rates, low fees\n     Good for large amounts\n\n  4. DIRECT BANK (Wire Transfer)\n     For amounts above USD 500\n\n  PAKISTAN TAX TIP:\n    Freelancers earning from abroad are\n    mostly tax-exempt if registered with PSEB\n    (Pakistan Software Export Board)\n    Register free at: pseb.org.pk\n\n  MONEY MANAGEMENT:\n    Living expenses:  60%\n    Savings:          20%\n    Business/tools:   10%\n    Learning:          5%\n    Emergency:         5%"
          }
        ]
      }
    ]
  },
  "4": {
    "modules": [
      {
        "title": "Full-Stack Overview & JavaScript",
        "lessons": [
          {
            "title": "What is Full-Stack Development?",
            "body": "A Full-Stack Developer builds BOTH frontend (what users see) and backend (server, database, APIs). They are among the highest-paid developers. Frontend: HTML/CSS/React. Backend: Node.js/Express. Database: PostgreSQL/MongoDB.",
            "code": "FULL-STACK TECHNOLOGY ROADMAP:\n\n  FRONTEND (User Interface)\n    HTML5            Structure\n    CSS3 + Tailwind  Styling\n    JavaScript ES6+  Interactivity\n    React.js         UI Components\n    Next.js          Full React Framework\n\n  BACKEND (Server & Logic)\n    Node.js          JavaScript on server\n    Express.js       Web framework\n    REST APIs        Data communication\n    JWT              Authentication\n\n  DATABASE\n    PostgreSQL       Relational (SQL)\n    MongoDB          Non-relational (NoSQL)\n    Redis            Caching / sessions\n\n  TOOLS & DEPLOYMENT\n    Git + GitHub     Version control\n    Vercel / Render  Free hosting\n    Docker           Containerization\n    AWS / GCP        Cloud platforms"
          },
          {
            "title": "Modern JavaScript (ES6+)",
            "body": "JavaScript runs in browsers AND on servers (Node.js). Learn ES6+ features: arrow functions, destructuring, async/await, modules, array methods.",
            "code": "// Arrow functions\n  const greet  = (name) => \"Hello, \" + name;\n  const square = n => n * n;\n\n  // Destructuring\n  const user = { name: \"Ali\", age: 25, city: \"Lahore\" };\n  const { name, age, city = \"Unknown\" } = user;\n\n  const numbers = [1, 2, 3, 4, 5];\n  const [first, second, ...rest] = numbers;\n\n  // Spread operator\n  const arr1 = [1, 2, 3];\n  const arr2 = [4, 5, 6];\n  const combined = [...arr1, ...arr2]; // [1,2,3,4,5,6]\n\n  // Array methods\n  const scores = [45, 82, 91, 67, 88];\n  const passing = scores.filter(s => s >= 60);\n  const doubled = scores.map(s => s * 2);\n  const total   = scores.reduce((sum, s) => sum + s, 0);\n  console.log(\"Passing:\", passing);\n  console.log(\"Total:\",   total);\n\n  // Async/Await (API calls)\n  const getUser = async (id) => {\n    const res  = await fetch(\"/api/users/\" + id);\n    const data = await res.json();\n    return data;\n  };"
          }
        ]
      },
      {
        "title": "React.js Frontend",
        "lessons": [
          {
            "title": "React Components & Hooks",
            "body": "React breaks UI into small reusable components. Props pass data from parent to child. useState manages changing data. useEffect runs code when component loads.",
            "code": "// COMPONENT WITH PROPS\n  function CourseCard({ title, instructor, category }) {\n    return (\n      <div className=\"card\">\n        <span className=\"badge\">{category}</span>\n        <h3>{title}</h3>\n        <p>by {instructor}</p>\n        <button>Start Learning</button>\n      </div>\n    );\n  }\n\n  // USE THE COMPONENT\n  function CoursesPage() {\n    return (\n      <div className=\"grid\">\n        <CourseCard\n          title=\"HTML and CSS\"\n          instructor=\"Ahmad Raza\"\n          category=\"Programming\"\n        />\n        <CourseCard\n          title=\"Java Basics\"\n          instructor=\"Priya Sharma\"\n          category=\"Programming\"\n        />\n      </div>\n    );\n  }\n\n  // useState HOOK\n  import { useState, useEffect } from \"react\";\n\n  function Counter() {\n    const [count, setCount] = useState(0);\n    return (\n      <div>\n        <p>Count: {count}</p>\n        <button onClick={() => setCount(count + 1)}>+</button>\n        <button onClick={() => setCount(count - 1)}>-</button>\n      </div>\n    );\n  }\n\n  // useEffect — fetch data on load\n  function UserProfile({ userId }) {\n    const [user, setUser] = useState(null);\n    useEffect(() => {\n      fetch(\"/api/users/\" + userId)\n        .then(r => r.json())\n        .then(data => setUser(data));\n    }, [userId]);\n\n    if (!user) return <p>Loading...</p>;\n    return <h2>Welcome, {user.name}!</h2>;\n  }"
          }
        ]
      },
      {
        "title": "Node.js Backend & REST APIs",
        "lessons": [
          {
            "title": "Building REST APIs with Express.js",
            "body": "A REST API lets the frontend communicate with the backend. HTTP Methods: GET (read), POST (create), PUT (update), DELETE (remove). Express.js makes building APIs in Node.js simple.",
            "code": "const express = require(\"express\");\n  const app = express();\n  app.use(express.json());\n\n  let courses = [\n    { id: 1, title: \"HTML & CSS\",  instructor: \"Ahmad\" },\n    { id: 2, title: \"Java\",        instructor: \"Priya\" },\n    { id: 3, title: \"Freelancing\", instructor: \"Omar\"  },\n  ];\n\n  // GET all courses\n  app.get(\"/api/courses\", (req, res) => {\n    res.json({ success: true, data: courses });\n  });\n\n  // GET single course\n  app.get(\"/api/courses/:id\", (req, res) => {\n    const course = courses.find(c => c.id == req.params.id);\n    if (!course) return res.status(404).json({ error: \"Not found\" });\n    res.json(course);\n  });\n\n  // POST create\n  app.post(\"/api/courses\", (req, res) => {\n    const newCourse = { id: Date.now(), ...req.body };\n    courses.push(newCourse);\n    res.status(201).json(newCourse);\n  });\n\n  // PUT update\n  app.put(\"/api/courses/:id\", (req, res) => {\n    const idx = courses.findIndex(c => c.id == req.params.id);\n    if (idx === -1) return res.status(404).json({ error: \"Not found\" });\n    courses[idx] = { ...courses[idx], ...req.body };\n    res.json(courses[idx]);\n  });\n\n  // DELETE\n  app.delete(\"/api/courses/:id\", (req, res) => {\n    courses = courses.filter(c => c.id != req.params.id);\n    res.json({ message: \"Deleted successfully\" });\n  });\n\n  app.listen(3000, () => console.log(\"Server running on port 3000\"));"
          }
        ]
      }
    ]
  },
  "5": {
    "modules": [
      {
        "title": "Python & Data Analytics",
        "lessons": [
          {
            "title": "Python for Data Analysis",
            "body": "Python is the #1 language for data science. Key libraries: Pandas (data manipulation), NumPy (numbers), Matplotlib (charts), Scikit-learn (ML). Install: pip install pandas numpy matplotlib seaborn",
            "code": "import pandas as pd\n  import numpy as np\n\n  # Load CSV data\n  df = pd.read_csv(\"students.csv\")\n  print(df.head())         # first 5 rows\n  print(df.shape)          # (rows, columns)\n  print(df.describe())     # statistics\n\n  # Filter rows\n  top_students = df[df[\"marks\"] > 80]\n\n  # Add calculated column\n  df[\"grade\"] = df[\"marks\"].apply(\n      lambda m: \"A\" if m >= 80 else \"B\" if m >= 70 else \"C\"\n  )\n\n  # Group by city, get average marks\n  city_avg = df.groupby(\"city\")[\"marks\"].mean()\n  print(city_avg)\n\n  # Sort and export\n  df.sort_values(\"marks\", ascending=False, inplace=True)\n  df.to_csv(\"results.csv\", index=False)\n  print(\"Saved!\")"
          },
          {
            "title": "SQL for Data Analysis",
            "body": "SQL queries databases. Every data analyst must know SQL. Key commands: SELECT, WHERE, GROUP BY, JOIN, ORDER BY.",
            "code": "-- Basic SELECT\n  SELECT name, marks, city\n  FROM students\n  WHERE marks > 75\n  ORDER BY marks DESC;\n\n  -- Aggregations\n  SELECT\n      city,\n      COUNT(*)    AS total,\n      AVG(marks)  AS avg_marks,\n      MAX(marks)  AS highest,\n      MIN(marks)  AS lowest\n  FROM students\n  GROUP BY city\n  HAVING AVG(marks) > 70\n  ORDER BY avg_marks DESC;\n\n  -- JOIN two tables\n  SELECT\n      s.name,\n      s.marks,\n      c.title   AS course,\n      c.instructor\n  FROM students s\n  INNER JOIN enrollments e ON s.id = e.student_id\n  INNER JOIN courses     c ON e.course_id = c.id\n  WHERE s.marks >= 85;\n\n  -- Find above-average students\n  SELECT name, marks\n  FROM students\n  WHERE marks > (SELECT AVG(marks) FROM students);"
          }
        ]
      }
    ]
  },
  "6": {
    "modules": [
      {
        "title": "Ethical Hacking Fundamentals",
        "lessons": [
          {
            "title": "What is Ethical Hacking?",
            "body": "Ethical hacking (penetration testing) is the authorized practice of finding security vulnerabilities. Companies hire ethical hackers to test their defenses. Certifications: CEH, OSCP, CompTIA Security+. Salary: Rs.80,000-400,000/month.",
            "code": "TYPES OF HACKERS:\n    White Hat   Ethical hackers (legal, authorized)\n    Black Hat   Malicious hackers (illegal)\n    Grey Hat    Mix of both\n\n  PHASES OF PENETRATION TESTING:\n    1. Reconnaissance    Gather info about target\n    2. Scanning          Find open ports & services\n    3. Gaining Access    Exploit vulnerabilities\n    4. Maintaining Access Keep access to the system\n    5. Reporting         Document all findings\n\n  LEGAL PRACTICE PLATFORMS (FREE):\n    TryHackMe     tryhackme.com     (beginner-friendly)\n    HackTheBox    hackthebox.com    (intermediate)\n    VulnHub       vulnhub.com       (offline VMs)\n    PortSwigger   portswigger.net   (web security labs)\n\n  IMPORTANT: NEVER hack without written permission.\n  Unauthorized access is a criminal offense everywhere."
          },
          {
            "title": "Linux & Networking for Hackers",
            "body": "Ethical hackers use Kali Linux. You must know basic Linux commands and networking: IP addresses, ports, protocols (TCP/UDP), DNS, HTTP/HTTPS.",
            "code": "# LINUX ESSENTIAL COMMANDS\n  pwd               show current directory\n  ls -la            list all files with details\n  cd /path          change directory\n  cat file.txt      read file contents\n  grep \"text\" file  search in file\n  chmod 755 file    change permissions\n\n  # NETWORKING COMMANDS\n  ifconfig          show network interfaces\n  ping google.com   test connectivity\n  nmap -sV target   scan open ports & versions\n  whois domain.com  domain registration info\n  nslookup domain   DNS lookup\n\n  # KALI LINUX TOOLS\n  Nmap              Network port scanner\n  Metasploit        Exploitation framework\n  Burp Suite        Web app security testing\n  Wireshark         Network packet capture\n  Aircrack-ng       WiFi security testing\n  Nikto             Web server vulnerability scanner\n  SQLmap            SQL injection testing tool"
          }
        ]
      }
    ]
  },
  "7": {
    "modules": [
      {
        "title": "Digital Marketing & SEO",
        "lessons": [
          {
            "title": "Digital Marketing Overview",
            "body": "Digital marketing promotes products/services online. Main channels: SEO (Google ranking), Social Media, Email Marketing, Google Ads (PPC), Content Marketing, Affiliate Marketing. Every business needs it — huge demand for experts.",
            "code": "DIGITAL MARKETING CHANNELS:\n\n  SEO (Search Engine Optimization)\n    Goal:    Rank on Google page 1 for free\n    Cost:    Free (time investment)\n    Results: Takes 3-6 months to see\n\n  SOCIAL MEDIA MARKETING\n    Platforms: Facebook, Instagram, TikTok, LinkedIn\n    Goal:      Build audience, engagement, sales\n    Cost:      Free organic + paid ads option\n\n  GOOGLE ADS (PPC - Pay Per Click)\n    Goal:    Instant targeted traffic\n    Cost:    Pay per click (Rs.50-500/click)\n\n  META ADS (Facebook/Instagram)\n    Goal:    Reach specific audience\n    Budget:  Start with Rs.500/day\n    Best for: E-commerce, local business\n\n  EMAIL MARKETING\n    ROI:     Rs.42 return for every Rs.1 spent\n    Tools:   Mailchimp (free), ConvertKit\n\n  CONTENT MARKETING\n    Types:   Blogs, YouTube, Podcasts\n    Goal:    Long-term brand authority"
          },
          {
            "title": "SEO Complete Guide",
            "body": "SEO has 3 pillars: On-Page (content, keywords, meta tags), Off-Page (backlinks from other sites), Technical (speed, mobile, structure). Google ranks pages based on 200+ factors.",
            "code": "ON-PAGE SEO CHECKLIST:\n\n  KEYWORD RESEARCH:\n    Tools:    Google Keyword Planner (free), Ubersuggest\n    Find:     Search volume, competition level, intent\n    Target:   1 primary keyword per page\n\n  TITLE TAG:\n    <title>Primary Keyword | Brand Name</title>\n    Max 60 characters\n    Include keyword near the start\n\n  META DESCRIPTION:\n    <meta name=\"description\" content=\"...\">\n    Max 160 characters\n    Include keyword + call to action\n\n  HEADING STRUCTURE:\n    H1  Main title (1 per page) — include keyword\n    H2  Section headings\n    H3  Sub-sections\n\n  CONTENT RULES:\n    Min 1000 words for blog posts\n    Use keyword naturally (3-5 times)\n    Add images with descriptive alt text\n    Add internal links to related pages\n    Add external links to authoritative sites\n\n  PAGE SPEED (Core Web Vitals):\n    LCP under 2.5 seconds (loading speed)\n    FID under 100ms (response time)\n    CLS under 0.1  (visual stability)\n    Test at: pagespeed.web.dev (free)"
          }
        ]
      }
    ]
  },
  "8": {
    "modules": [
      {
        "title": "Machine Learning & AI",
        "lessons": [
          {
            "title": "Introduction to Machine Learning",
            "body": "Machine Learning is a subset of AI where computers learn from data without explicit programming. Types: Supervised (labeled data), Unsupervised (find patterns), Reinforcement (reward-based). Used in: Netflix recommendations, fraud detection, self-driving cars.",
            "code": "ML LEARNING ROADMAP:\n\n  1. MATHEMATICS FOUNDATION\n     Linear Algebra    vectors, matrices, dot product\n     Statistics        mean, variance, normal distribution\n     Calculus          derivatives, gradient descent\n     Probability       Bayes theorem, probability rules\n\n  2. PYTHON LIBRARIES TO LEARN\n     NumPy             numerical computing\n     Pandas            data manipulation\n     Matplotlib/Seaborn data visualization\n     Scikit-learn      classical ML algorithms\n     TensorFlow/PyTorch deep learning (neural networks)\n\n  3. ML ALGORITHMS\n     SUPERVISED LEARNING (labeled data):\n       Linear Regression   predict numbers\n       Logistic Regression predict categories\n       Decision Trees      rule-based decisions\n       Random Forest       ensemble of trees\n       SVM                 support vector machines\n       Neural Networks     deep learning\n\n     UNSUPERVISED LEARNING:\n       K-Means Clustering  group similar items\n       PCA                 reduce dimensions\n       DBSCAN              density-based clusters"
          },
          {
            "title": "Build Your First ML Model",
            "body": "Build a real ML model in Python that predicts student marks based on study hours. This uses Linear Regression — the most common ML algorithm for beginners.",
            "code": "import pandas as pd\n  import numpy as np\n  from sklearn.model_selection import train_test_split\n  from sklearn.linear_model import LinearRegression\n  from sklearn.metrics import mean_squared_error, r2_score\n\n  # 1. CREATE SAMPLE DATA\n  data = {\n      \"study_hours\": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],\n      \"marks\":       [35,45,50,60,65,70,80,85,92, 95]\n  }\n  df = pd.DataFrame(data)\n\n  # 2. PREPARE\n  X = df[[\"study_hours\"]]\n  y = df[\"marks\"]\n\n  # 3. SPLIT (80% train, 20% test)\n  X_train, X_test, y_train, y_test = train_test_split(\n      X, y, test_size=0.2, random_state=42\n  )\n\n  # 4. TRAIN\n  model = LinearRegression()\n  model.fit(X_train, y_train)\n\n  # 5. EVALUATE\n  y_pred = model.predict(X_test)\n  print(\"R-squared Score:\", round(r2_score(y_test, y_pred), 3))\n  print(\"Mean Squared Error:\", round(mean_squared_error(y_test, y_pred), 2))\n\n  # 6. PREDICT\n  new_student = pd.DataFrame({\"study_hours\": [7]})\n  predicted   = model.predict(new_student)\n  print(\"7 hours study -> Predicted marks:\", round(predicted[0], 1))"
          }
        ]
      }
    ]
  },
  "9": {
    "modules": [
      {
        "title": "UI/UX Design",
        "lessons": [
          {
            "title": "UI vs UX and Design Principles",
            "body": "UI (User Interface) is how things LOOK — colors, typography, buttons. UX (User Experience) is how things WORK — is it easy to use? Great products need both. Tool to learn: Figma (free, industry standard at Google, Microsoft, Airbnb).",
            "code": "UI DESIGN CHECKLIST:\n\n  COLORS (60-30-10 Rule):\n    60%  Primary neutral (background, white/gray)\n    30%  Secondary brand color (sections, cards)\n    10%  Accent color (buttons, highlights, links)\n\n    red   = error, danger\n    green = success, confirm\n    yellow= warning\n    blue  = information, links\n\n  TYPOGRAPHY:\n    Heading:  Bold, 32-64px, tight line-height\n    Body:     Regular, 16-18px, line-height 1.6\n    Caption:  Small, 12-14px, muted color\n    Max line: 65-75 characters per line\n\n  SPACING (use 8px grid):\n    4px   tiny gaps between inline elements\n    8px   small padding inside components\n    16px  standard component padding\n    24px  spacing between components\n    32px  section padding\n    48-64px section gaps\n\n  BUTTONS:\n    Min tap target: 44x44px (mobile requirement)\n    Padding:        12px 24px (typical)\n    Border radius:  4px modern / 8px friendly / 999px pill\n    State:          default, hover, active, disabled"
          },
          {
            "title": "Figma — Learn the Industry Tool",
            "body": "Figma is free and runs in any browser. It is the standard design tool at top tech companies. Learn it and you can get freelance UI design work within weeks.",
            "code": "FIGMA KEYBOARD SHORTCUTS:\n    F      New frame (artboard / screen)\n    R      Rectangle\n    T      Text tool\n    V      Select / Move tool\n    K      Scale tool\n    Ctrl+G Group selected items\n    Ctrl+D Duplicate\n    Ctrl+Z Undo\n    Ctrl+Shift+H Flip horizontal\n\n  FIGMA DESIGN WORKFLOW:\n    1. Research    Look at competitor apps/sites\n    2. Wireframe   Low-fidelity sketch (gray boxes)\n    3. Hi-Fi       Full color & typography design\n    4. Prototype   Add click interactions\n    5. Handoff     Share CSS specs with developer\n\n  FREE DESIGN RESOURCES:\n    Figma Community  figma.com/community\n    Icons            feathericons.com (free)\n    Fonts            fonts.google.com\n    Photos           unsplash.com / pexels.com\n    Color palettes   coolors.co\n    Inspiration      dribbble.com / behance.net"
          }
        ]
      }
    ]
  },
  "10": {
    "modules": [
      {
        "title": "Database Management & PostgreSQL",
        "lessons": [
          {
            "title": "Database Fundamentals",
            "body": "A database stores and organizes data. Relational databases use tables — like Excel but far more powerful and fast. PostgreSQL is free and used by Instagram, Reddit, Spotify, and thousands of companies.",
            "code": "DATABASE KEY CONCEPTS:\n\n  TABLE   like a spreadsheet\n    Row    = one record (one person, one order)\n    Column = one attribute (name, age, email)\n\n  KEYS:\n    Primary Key (PK)   unique ID for each row\n    Foreign Key (FK)   links this table to another\n\n  RELATIONSHIPS:\n    One-to-One    one person has one profile\n    One-to-Many   one user has many orders\n    Many-to-Many  students take many courses, courses have many students\n\n  EXAMPLE SCHEMA:\n  students         courses          enrollments\n  ----------       ----------       ---------------\n  id (PK)          id (PK)          id (PK)\n  name             title            student_id (FK)\n  email            instructor       course_id  (FK)\n  city             category         enrolled_date\n  joined_date      duration_hours   progress_pct"
          },
          {
            "title": "PostgreSQL — Complete SQL Guide",
            "body": "PostgreSQL (Postgres) supports advanced features: JSON, full-text search, window functions, arrays, and more. It is the most powerful free database in the world.",
            "code": "-- CREATE TABLE\n  CREATE TABLE students (\n      id         SERIAL PRIMARY KEY,\n      name       VARCHAR(100) NOT NULL,\n      email      VARCHAR(150) UNIQUE NOT NULL,\n      city       VARCHAR(50),\n      marks      DECIMAL(5,2),\n      joined_at  TIMESTAMP DEFAULT NOW()\n  );\n\n  -- INSERT\n  INSERT INTO students (name, email, city, marks) VALUES\n      ('Ali Khan',    'ali@test.com',   'Lahore',    88.5),\n      ('Sara Ahmed',  'sara@test.com',  'Karachi',   92.0),\n      ('Omar Hassan', 'omar@test.com',  'Islamabad', 76.0);\n\n  -- SELECT\n  SELECT * FROM students;\n  SELECT name, marks FROM students WHERE marks > 80;\n  SELECT * FROM students ORDER BY marks DESC LIMIT 5;\n\n  -- UPDATE\n  UPDATE students SET city = 'Rawalpindi' WHERE name = 'Ali Khan';\n\n  -- DELETE\n  DELETE FROM students WHERE marks < 50;\n\n  -- ADVANCED: Window Functions\n  SELECT\n      name, marks,\n      RANK()   OVER (ORDER BY marks DESC) AS rank,\n      AVG(marks) OVER ()                  AS class_average\n  FROM students;"
          }
        ]
      }
    ]
  },
  "11": {
    "modules": [
      {
        "title": "React Native Mobile Development",
        "lessons": [
          {
            "title": "Introduction to React Native",
            "body": "React Native lets you build iOS AND Android apps using JavaScript. One codebase, two platforms. Used by: Facebook, Instagram, Airbnb, Tesla. Expo makes development easy — no Xcode or Android Studio needed to start.",
            "code": "// SETUP WITH EXPO\n  npx create-expo-app MyApp\n  cd MyApp\n  npx expo start\n\n  // BASIC APP (App.js)\n  import React from \"react\";\n  import { View, Text, StyleSheet, TouchableOpacity } from \"react-native\";\n\n  export default function App() {\n    return (\n      <View style={styles.container}>\n        <Text style={styles.title}>LearnFlow App</Text>\n        <Text style={styles.subtitle}>Learn anything, anywhere</Text>\n        <TouchableOpacity style={styles.button}>\n          <Text style={styles.btnText}>Get Started</Text>\n        </TouchableOpacity>\n      </View>\n    );\n  }\n\n  const styles = StyleSheet.create({\n    container: {\n      flex: 1,\n      justifyContent: \"center\",\n      alignItems: \"center\",\n      backgroundColor: \"#f0f4ff\",\n    },\n    title:    { fontSize: 32, fontWeight: \"800\", color: \"#6c47ff\" },\n    subtitle: { fontSize: 16, color: \"#64748b\", marginTop: 8 },\n    button:   {\n      backgroundColor: \"#6c47ff\",\n      paddingHorizontal: 32,\n      paddingVertical: 14,\n      borderRadius: 12,\n      marginTop: 24,\n    },\n    btnText: { color: \"white\", fontSize: 16, fontWeight: \"700\" },\n  });"
          },
          {
            "title": "Navigation & FlatList",
            "body": "React Navigation moves between screens. FlatList renders large lists efficiently without crashing. AsyncStorage saves data locally on the phone — like localStorage for web.",
            "code": "// INSTALL\n  // npx expo install @react-navigation/native\n  // npx expo install @react-navigation/stack\n\n  import { NavigationContainer } from \"@react-navigation/native\";\n  import { createStackNavigator } from \"@react-navigation/stack\";\n  import { FlatList, View, Text, TouchableOpacity } from \"react-native\";\n\n  const Stack = createStackNavigator();\n\n  function AppNavigator() {\n    return (\n      <NavigationContainer>\n        <Stack.Navigator>\n          <Stack.Screen name=\"Home\"   component={HomeScreen} />\n          <Stack.Screen name=\"Course\" component={CourseScreen} />\n        </Stack.Navigator>\n      </NavigationContainer>\n    );\n  }\n\n  // FLATLIST — efficient list rendering\n  const courseData = [\n    { id: \"1\", title: \"HTML & CSS\",  category: \"Programming\" },\n    { id: \"2\", title: \"Java\",        category: \"Programming\" },\n    { id: \"3\", title: \"Freelancing\", category: \"Business\"   },\n  ];\n\n  function CourseList({ navigation }) {\n    return (\n      <FlatList\n        data={courseData}\n        keyExtractor={item => item.id}\n        renderItem={({ item }) => (\n          <TouchableOpacity\n            onPress={() => navigation.navigate(\"Course\", { id: item.id })}\n          >\n            <View style={{ padding: 16, borderBottomWidth: 1 }}>\n              <Text style={{ fontSize: 16, fontWeight: \"700\" }}>\n                {item.title}\n              </Text>\n              <Text style={{ color: \"#64748b\" }}>{item.category}</Text>\n            </View>\n          </TouchableOpacity>\n        )}\n      />\n    );\n  }"
          }
        ]
      }
    ]
  },
  "12": {
    "modules": [
      {
        "title": "Cloud Computing with AWS",
        "lessons": [
          {
            "title": "What is Cloud Computing?",
            "body": "Cloud computing means using servers, storage, and services over the internet instead of your own hardware. AWS (Amazon Web Services) has 33% market share. AWS certification salary: Rs.150,000-500,000/month.",
            "code": "AWS CORE SERVICES:\n\n  COMPUTE:\n    EC2         Virtual servers (Linux or Windows)\n    Lambda      Run code without managing servers\n    ECS/EKS     Docker containers / Kubernetes\n\n  STORAGE:\n    S3          Object storage (files, images, backups)\n    EBS         Block storage attached to EC2\n    Glacier     Long-term cheap archive\n\n  DATABASE:\n    RDS         Managed PostgreSQL, MySQL, Oracle\n    DynamoDB    NoSQL key-value database\n    ElastiCache Redis/Memcached for caching\n\n  NETWORKING:\n    VPC         Your private network in AWS\n    Route 53    DNS management + domain registrar\n    CloudFront  CDN — deliver content globally fast\n    ELB         Load balancer for high traffic\n\n  SECURITY:\n    IAM         Users, groups, roles, permissions\n    KMS         Encryption key management\n    WAF         Block malicious web traffic\n    Shield      DDoS protection\n\n  FREE TIER:\n    EC2 t2.micro — 750 hours/month FREE\n    S3            — 5GB FREE\n    Lambda        — 1M requests/month FREE"
          },
          {
            "title": "Deploy a Website on AWS",
            "body": "Deploy a complete web app on AWS using S3 for static files and EC2 for the backend server. This is the standard production setup used by thousands of companies.",
            "code": "# DEPLOY STATIC SITE ON S3\n  # (React, HTML/CSS, any frontend)\n\n  # Install AWS CLI\n  pip install awscli\n  aws configure   # enter Access Key + Secret Key\n\n  # Build your React app\n  npm run build\n\n  # Create S3 bucket\n  aws s3 mb s3://my-learnflow-website\n\n  # Upload all files\n  aws s3 sync ./dist s3://my-learnflow-website --acl public-read\n\n  # Enable website hosting\n  aws s3 website s3://my-learnflow-website     --index-document index.html     --error-document index.html\n\n  # ─────────────────────────────────────────────\n  # LAUNCH EC2 BACKEND SERVER\n  # ─────────────────────────────────────────────\n\n  # AMI:           Amazon Linux 2\n  # Instance type: t2.micro (FREE tier)\n  # Security Group: Allow ports 22, 80, 443, 3000\n\n  # SSH into your server\n  ssh -i my-key.pem ec2-user@your-public-ip\n\n  # Install Node.js on the server\n  curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash\n  sudo yum install -y nodejs\n\n  # Deploy your app\n  git clone https://github.com/yourname/yourapp.git\n  cd yourapp\n  npm install\n  node server.js &\n\n  # Your app is now live at:\n  # http://your-public-ip:3000"
          }
        ]
      }
    ]
  },
  "13": {
    "modules": [
      {
        "title": "Network Security & Defense",
        "lessons": [
          {
            "title": "Network Security Fundamentals",
            "body": "Network security protects computer networks from unauthorized access, attacks, and data breaches. Topics: Firewalls, IDS/IPS, VPNs, Encryption. Career: Network Security Engineer earns Rs.80,000-400,000/month in Pakistan.",
            "code": "NETWORK SECURITY LAYERS:\n\n  1. PERIMETER SECURITY\n     Firewall       Filter incoming/outgoing traffic by rules\n     IDS            Intrusion Detection System — alerts on attacks\n     IPS            Intrusion Prevention System — blocks attacks\n     DMZ            Isolated zone for public-facing servers\n\n  2. NETWORK MONITORING TOOLS\n     Wireshark      Capture and analyze network packets\n     Nmap           Scan for open ports and services\n     Nagios/Zabbix  Monitor servers and infrastructure\n     SIEM           Aggregate and analyze security events\n\n  3. ENCRYPTION PROTOCOLS\n     TLS 1.3        Secure web traffic (HTTPS)\n     VPN IPsec      Encrypted private tunnels\n     SSH            Secure remote server access\n     PGP            Email encryption\n\n  4. COMMON ATTACKS TO KNOW\n     DDoS           Flood server with fake traffic\n     MITM           Intercept communications\n     SQL Injection  Manipulate database queries\n     XSS            Inject scripts into web pages\n     Phishing       Trick users via fake emails/sites\n     Ransomware     Encrypt files and demand payment\n\n  5. DEFENSE TOOLS (FREE)\n     pfSense        Open-source firewall\n     Snort          Free IDS/IPS\n     OpenVPN        VPN solution\n     ClamAV         Antivirus for Linux"
          }
        ]
      }
    ]
  },
  "14": {
    "modules": [
      {
        "title": "Information Technology Fundamentals",
        "lessons": [
          {
            "title": "Hardware, Software & Networking Basics",
            "body": "IT covers hardware, software, networks, and data management. IT professionals maintain systems, solve problems, and support organizations. Entry-level IT salary: Rs.40,000-100,000/month. Growth: Help Desk → Sysadmin → Network Engineer → IT Manager.",
            "code": "1. HARDWARE COMPONENTS:\n     CPU (Processor)  Brain — executes all instructions\n     RAM              Short-term memory — stores running programs\n     HDD/SSD          Long-term storage — saves all data\n     GPU              Graphics processor — display + AI tasks\n     Motherboard      Connects all components\n     PSU              Powers everything\n     NIC              Network Interface Card\n\n  2. SOFTWARE TYPES:\n     OS:          Windows, Linux, macOS\n     Applications: Office, Browsers, IDEs, Games\n     Virtualization: VMware, VirtualBox, Hyper-V\n\n  3. NETWORKING BASICS:\n     IP Address   Device identifier on a network\n     IPv4:        192.168.1.1  (4 numbers separated by dots)\n     IPv6:        2001:0db8::8a2e:0370:7334 (newer, longer)\n\n     Subnet Mask  Defines the network size\n     Gateway      Router IP — your door to the internet\n     DNS          Translates google.com to 142.250.80.46\n     DHCP         Auto-assigns IP addresses to devices\n\n  4. PROTOCOLS:\n     HTTP/HTTPS   Web browsing\n     FTP/SFTP     File transfer\n     SMTP/POP3    Email sending and receiving\n     SSH          Secure remote access to servers\n     RDP          Remote Desktop Protocol (Windows)\n     SNMP         Network device monitoring"
          },
          {
            "title": "Operating Systems & Troubleshooting",
            "body": "IT professionals use Windows, Linux, and macOS daily. Troubleshooting follows a systematic approach: identify, research, plan, implement, verify, document.",
            "code": "WINDOWS KEY COMMANDS:\n    winver               Windows version\n    systeminfo           Detailed system information\n    ipconfig /all        Network adapter details\n    ping google.com      Test internet connectivity\n    netstat -an          Show active connections\n    nslookup google.com  DNS lookup\n    chkdsk C: /f         Check disk for errors\n    sfc /scannow         Scan and repair system files\n    tasklist             List running processes\n    taskkill /PID 1234   Kill a process by ID\n\n  LINUX KEY COMMANDS:\n    top / htop           System monitor (CPU, RAM)\n    df -h                Disk usage per partition\n    free -m              RAM and swap usage\n    ps aux               List all running processes\n    systemctl status nginx   Service status\n    tail -f /var/log/syslog  Watch live logs\n    netstat -tulpn       Open ports and services\n    uname -a             Kernel and OS version\n\n  TROUBLESHOOTING METHODOLOGY:\n    1. Identify   What exactly is the problem?\n    2. Gather     Collect error messages and logs\n    3. Research   Google the exact error message\n    4. Plan       Choose the most likely fix\n    5. Test       Apply ONE fix at a time\n    6. Verify     Confirm the problem is solved\n    7. Document   Write down what fixed it"
          }
        ]
      }
    ]
  }
};

  const durations: Record<string, string> = { "1":"20h","2":"35h","3":"18h","4":"55h","5":"40h","6":"32h","7":"20h","8":"45h","9":"28h","10":"22h","11":"38h","12":"35h","13":"30h","14":"24h" };
  const students: Record<string, string>  = { "1":"31k","2":"27k","3":"14k","4":"25k","5":"19k","6":"18k","7":"11k","8":"9k","9":"16k","10":"8k","11":"12k","12":"10k","13":"7k","14":"22k" };

  export default function CourseReader() {
    const params = useParams<{ id: string }>();
    const [, setLocation] = useLocation();
    const { user } = useAuth();
    const id = params.id ?? "1";
    const course = ALL_COURSES.find((c) => c.id === id);
    const content: CourseContent = COURSE_CONTENT[id] ?? {
      modules: [{ title: "Coming Soon", lessons: [{ title: "Content Loading", body: "Full course content will be available shortly!", code: "// Check back soon..." }] }]
    };

    if (!user) { setLocation("/login"); return null; }
    if (!course) { setLocation("/courses"); return null; }

    const handleDownload = () => {
      const moduleText = content.modules.map((m, mi) => {
        const lessonText = m.lessons.map((l) =>
          [
            "  LESSON: " + l.title,
            "  " + "-".repeat(48),
            "  " + l.body,
            l.code ? "\n  Code Example:\n" + l.code.split("\n").map((line: string) => "  " + line).join("\n") : ""
          ].filter(Boolean).join("\n")
        ).join("\n\n");
        return "MODULE " + (mi + 1) + ": " + m.title.toUpperCase() + "\n" + "=".repeat(55) + "\n" + lessonText;
      }).join("\n\n");

      const text = [
        "╔══════════════════════════════════════════════════════╗",
        "║              LEARNFLOW ACADEMY                       ║",
        "║         Professional Course Material                 ║",
        "╚══════════════════════════════════════════════════════╝",
        "",
        "COURSE    : " + course.title,
        "INSTRUCTOR: " + course.instructor,
        "CATEGORY  : " + course.category,
        "DURATION  : " + durations[id],
        "PRICE     : 100% FREE",
        "",
        "=".repeat(56),
        "",
        moduleText,
        "",
        "=".repeat(56),
        "WEBSITE: LearnFlow Academy — Learn · Grow · Succeed",
        "=".repeat(56),
      ].join("\n");

      const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
      const url  = URL.createObjectURL(blob);
      const a    = document.createElement("a");
      a.href     = url;
      a.download = "LearnFlow_" + course.title.replace(/[^a-z0-9]/gi, "_") + ".txt";
      a.click();
      URL.revokeObjectURL(url);
    };

    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-20">
          <div className="bg-gradient-to-br from-primary via-primary/90 to-blue-600 text-primary-foreground py-12 px-4">
            <div className="container mx-auto max-w-4xl">
              <button onClick={() => setLocation("/courses")} className="flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground text-sm mb-6 transition-colors">
                <ArrowLeft size={16} /> Back to Courses
              </button>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex-1">
                  <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-semibold mb-3">{course.category}</span>
                  <h1 className="text-2xl md:text-3xl font-bold mb-3 leading-snug">{course.title}</h1>
                  <p className="text-primary-foreground/80 text-sm mb-4">Instructor: {course.instructor}</p>
                  <div className="flex flex-wrap gap-3 text-sm text-primary-foreground/90">
                    <span className="flex items-center gap-1.5"><Star size={13} className="fill-amber-300 text-amber-300" /> 4.9</span>
                    <span className="flex items-center gap-1.5"><Users size={13} /> {students[id]} learners</span>
                    <span className="flex items-center gap-1.5"><Clock size={13} /> {durations[id]}</span>
                    <span className="bg-green-500 px-2.5 py-0.5 rounded-full font-bold text-white text-xs">100% FREE</span>
                  </div>
                </div>
                <Button onClick={handleDownload} variant="secondary" className="flex items-center gap-2 shrink-0">
                  <Download size={16} /> Download PDF
                </Button>
              </div>
            </div>
          </div>

          <div className="container mx-auto max-w-4xl px-4 py-10">
            <div className="flex gap-8">
              <div className="hidden md:block w-56 shrink-0">
                <div className="sticky top-24 bg-card border border-border rounded-2xl p-4">
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">Modules</p>
                  {content.modules.map((m, mi) => (
                    <a key={mi} href={"#module-" + mi} className="flex items-center gap-2 text-sm py-2 px-3 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
                      <span className="w-5 h-5 bg-primary/10 text-primary rounded-full flex items-center justify-center text-xs font-bold shrink-0">{mi + 1}</span>
                      <span className="line-clamp-1">{m.title}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex-1 min-w-0">
                {content.modules.map((mod, mi) => (
                  <motion.div key={mi} id={"module-" + mi} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: mi * 0.08 }}
                    className="mb-8 bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
                    <div className="bg-primary/5 border-b border-border px-6 py-4 flex items-center gap-3">
                      <span className="w-7 h-7 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold shrink-0">{mi + 1}</span>
                      <h2 className="font-bold text-base">{mod.title}</h2>
                    </div>
                    <div className="p-6 space-y-6">
                      {mod.lessons.map((lesson, li) => (
                        <div key={li} className="border-b border-border last:border-none pb-6 last:pb-0">
                          <div className="flex items-center gap-2 mb-3">
                            <ChevronRight size={14} className="text-primary" />
                            <h3 className="font-semibold text-base">{lesson.title}</h3>
                          </div>
                          <p className="text-muted-foreground text-sm leading-relaxed mb-3">{lesson.body}</p>
                          {lesson.code && (
                            <pre className="bg-slate-950 text-cyan-300 text-xs p-4 rounded-xl overflow-x-auto leading-relaxed font-mono whitespace-pre-wrap border border-slate-800">
                              {lesson.code}
                            </pre>
                          )}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}

                <div className="bg-gradient-to-r from-primary to-blue-600 text-primary-foreground rounded-2xl p-6 text-center">
                  <BookOpen size={32} className="mx-auto mb-3 opacity-80" />
                  <h3 className="font-bold text-lg mb-1">Course Completed!</h3>
                  <p className="text-sm opacity-80 mb-4">Visit your Student Portal to download your certificate.</p>
                  <Button variant="secondary" onClick={() => setLocation("/student-portal")}>View Student Portal</Button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }
  