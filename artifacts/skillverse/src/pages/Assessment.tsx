import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Github, CheckCircle2, XCircle, ChevronRight, Trophy, Upload, Link2 } from "lucide-react";

type Question = { q: string; options: string[]; correct: number };

const QB: Record<string, Question[]> = {
  "Web Development": [
    { q: "Which HTML tag defines the largest heading?", options: ["<h6>", "<h1>", "<head>", "<header>"], correct: 1 },
    { q: "What does CSS stand for?", options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"], correct: 1 },
    { q: "Which property changes text color in CSS?", options: ["text-color", "font-color", "color", "foreground"], correct: 2 },
    { q: "What does DOM stand for?", options: ["Document Object Model", "Data Object Method", "Design Object Model", "Document Order Map"], correct: 0 },
    { q: "Which JS method selects an element by ID?", options: ["getElement()", "getElementById()", "querySelector('#')", "Both B and C"], correct: 3 },
    { q: "What is the correct syntax to declare a JS constant?", options: ["var x=5", "let x=5", "const x=5", "constant x=5"], correct: 2 },
    { q: "Which HTTP method submits form data in the request body?", options: ["GET", "DELETE", "POST", "HEAD"], correct: 2 },
    { q: "What does `async/await` handle in JavaScript?", options: ["Loops", "Asynchronous operations", "CSS animations", "DOM manipulation"], correct: 1 },
    { q: "Which CSS display value creates a flexible container?", options: ["block", "flex", "inline", "grid"], correct: 1 },
    { q: "What is a RESTful API?", options: ["A database", "A UI framework", "An architectural style for web services", "A testing tool"], correct: 2 },
    { q: "Which tag embeds an image in HTML?", options: ["<picture>", "<image>", "<img>", "<src>"], correct: 2 },
    { q: "What does `localStorage` do?", options: ["Stores on server", "Stores in browser with no expiry", "Session-only data", "Encrypts data"], correct: 1 },
    { q: "What is the purpose of `package.json`?", options: ["Style the project", "List project dependencies and scripts", "Configure the DB", "Deploy the app"], correct: 1 },
    { q: "What is the CSS box model?", options: ["A 3D tool", "Content + Padding + Border + Margin", "A responsive grid", "A CSS animation"], correct: 1 },
    { q: "Which method adds an item to the end of an array?", options: ["push()", "append()", "add()", "insert()"], correct: 0 },
    { q: "What is CORS?", options: ["A JS loop", "Cross-Origin Resource Sharing", "CSS Order Rule Set", "A database tool"], correct: 1 },
    { q: "What does CDN stand for?", options: ["Content Delivery Network", "Central Data Node", "Code Distribution Network", "Cloud Database Name"], correct: 0 },
    { q: "Which React hook manages component state?", options: ["useEffect", "useContext", "useState", "useRef"], correct: 2 },
    { q: "What is the purpose of `.gitignore`?", options: ["Track all files", "Ignore specified files from Git", "Delete old branches", "Deploy to GitHub"], correct: 1 },
    { q: "Which CSS unit is relative to the viewport width?", options: ["px", "em", "vw", "rem"], correct: 2 },
    { q: "What does `npm` stand for?", options: ["Node Package Manager", "New Project Module", "Node Process Module", "None"], correct: 0 },
    { q: "What is responsive design?", options: ["Fast loading", "Design adapting to different screen sizes", "Animated designs", "Server-side rendering"], correct: 1 },
    { q: "Which pseudo-class applies styles on hover?", options: [":focus", ":active", ":hover", ":visited"], correct: 2 },
    { q: "What is the purpose of a CDN?", options: ["Write code faster", "Manage databases", "Deliver content faster via edge servers", "Debug JS errors"], correct: 2 },
    { q: "What does API stand for?", options: ["Application Programming Interface", "App Protocol Integration", "Automated Process Input", "Application Process Interface"], correct: 0 },
  ],
  "Generative AI": [
    { q: "What is a Large Language Model (LLM)?", options: ["A translation tool", "An AI trained on vast text data to generate language", "A database", "A search engine"], correct: 1 },
    { q: "What does 'prompt engineering' mean?", options: ["Building software prompts", "Crafting inputs to get better AI outputs", "Designing AI hardware", "Training ML models"], correct: 1 },
    { q: "Which company created ChatGPT?", options: ["Google", "Meta", "OpenAI", "Microsoft"], correct: 2 },
    { q: "What is a 'token' in LLMs?", options: ["A security key", "A unit of text processed by the model", "A payment method", "A database record"], correct: 1 },
    { q: "What is RAG in AI?", options: ["Rapid AI Generation", "Retrieval-Augmented Generation", "Recursive Algorithm Graph", "Random Attention Graph"], correct: 1 },
    { q: "What does 'temperature' control in AI models?", options: ["Processing speed", "Randomness/creativity of outputs", "Memory allocation", "Training speed"], correct: 1 },
    { q: "What is fine-tuning in AI?", options: ["Adjusting hardware", "Training a pre-trained model on specific data", "Cleaning datasets", "Compressing models"], correct: 1 },
    { q: "Which architecture powers most modern LLMs?", options: ["CNN", "RNN", "Transformer", "GAN"], correct: 2 },
    { q: "What is a hallucination in AI?", options: ["Model crash", "Confident but incorrect AI output", "Training data error", "Slow response"], correct: 1 },
    { q: "What does GPT stand for?", options: ["General Purpose Text", "Generative Pre-trained Transformer", "Graph Processing Tool", "Global Prediction Tool"], correct: 1 },
    { q: "What is a vector database used for?", options: ["Storing images", "Storing embeddings for semantic search", "Running LLMs", "Data visualization"], correct: 1 },
    { q: "What is zero-shot prompting?", options: ["Giving no context", "Asking AI to do a task without examples", "Training with no data", "Bypassing safety filters"], correct: 1 },
    { q: "What is few-shot prompting?", options: ["Limiting model size", "Providing a few examples in the prompt", "Fast training", "Short outputs"], correct: 1 },
    { q: "Which model generates images from text?", options: ["BERT", "GPT-4", "DALL-E / Stable Diffusion", "LLaMA"], correct: 2 },
    { q: "What is an embedding in AI?", options: ["Embedding videos", "A numerical vector representation of text/data", "HTML iframe", "Model compression"], correct: 1 },
    { q: "What is the 'context window' of an LLM?", options: ["Screen size", "Max text the model processes at once", "Training dataset size", "Response length"], correct: 1 },
    { q: "What is LangChain used for?", options: ["Blockchain development", "Building LLM-powered applications", "Data visualization", "SQL queries"], correct: 1 },
    { q: "What is a system prompt?", options: ["OS startup command", "Instructions that set AI behavior at the start", "Error message", "Database query"], correct: 1 },
    { q: "What does 'multimodal AI' mean?", options: ["Multiple AI models", "AI processing different input types (text, image, audio)", "AI in multiple languages", "Distributed AI"], correct: 1 },
    { q: "What is RLHF?", options: ["Rapid Learning from Human Feedback", "Reinforcement Learning from Human Feedback", "Robot Learning from Human Features", "Recursive LLM Hybrid Framework"], correct: 1 },
    { q: "What is 'chain of thought' prompting?", options: ["Linking multiple APIs", "Prompting AI to reason step-by-step", "Sequential model training", "Multi-agent system"], correct: 1 },
    { q: "What is the main advantage of open-source LLMs?", options: ["Faster speed", "Free, customizable, can be run locally", "Better accuracy", "Smaller size"], correct: 1 },
    { q: "What is AutoGPT?", options: ["Automatic code testing", "An autonomous AI agent that completes tasks independently", "A model compression tool", "A prompt library"], correct: 1 },
    { q: "What does 'parameter count' indicate in AI models?", options: ["Dataset size", "Model complexity and capacity", "Response time", "Number of users"], correct: 1 },
    { q: "What is AI grounding?", options: ["Connecting to the internet", "Anchoring AI responses in factual verified data", "Training on images", "Reducing hallucinations via RAG"], correct: 3 },
  ],
  "Python Programming": [
    { q: "Which keyword defines a function in Python?", options: ["function", "def", "func", "define"], correct: 1 },
    { q: "What is the output of `print(type(3.14))`?", options: ["<class 'int'>", "<class 'float'>", "<class 'double'>", "<class 'number'>"], correct: 1 },
    { q: "How do you create a list in Python?", options: ["list = ()", "list = {}", "list = []", "list = <>"], correct: 2 },
    { q: "What does `len()` function do?", options: ["Deletes items", "Returns length of a sequence", "Loops through items", "Converts to string"], correct: 1 },
    { q: "Which keyword is used for exception handling?", options: ["catch", "handle", "except", "error"], correct: 2 },
    { q: "What is a Python dictionary?", options: ["A list of items", "An ordered sequence", "A key-value pair data structure", "A file reader"], correct: 2 },
    { q: "What does `append()` do to a list?", options: ["Removes last item", "Adds to the beginning", "Adds to the end", "Sorts the list"], correct: 2 },
    { q: "What is PIP in Python?", options: ["A loop type", "Package installer for Python", "A Python IDE", "An error type"], correct: 1 },
    { q: "Which library is used for data analysis?", options: ["requests", "flask", "pandas", "tkinter"], correct: 2 },
    { q: "What is a lambda function?", options: ["A class method", "An anonymous one-line function", "A loop", "A file operation"], correct: 1 },
    { q: "What does `//` operator do in Python?", options: ["Regular division", "Floor division", "Power", "Modulus"], correct: 1 },
    { q: "What is the output of `bool(0)`?", options: ["True", "False", "0", "Error"], correct: 1 },
    { q: "Which statement exits a loop early?", options: ["exit", "stop", "break", "return"], correct: 2 },
    { q: "What does `import numpy as np` do?", options: ["Deletes NumPy", "Imports NumPy and aliases it 'np'", "Updates NumPy", "Creates NumPy"], correct: 1 },
    { q: "What is a tuple in Python?", options: ["A mutable ordered list", "An immutable ordered sequence", "A key-value store", "A loop type"], correct: 1 },
    { q: "Which method converts a string to lowercase?", options: ["toLower()", "lower()", "downcase()", "small()"], correct: 1 },
    { q: "What does `range(1, 5)` produce?", options: ["1,2,3,4,5", "1,2,3,4", "0,1,2,3,4", "2,3,4,5"], correct: 1 },
    { q: "What is a virtual environment in Python?", options: ["A GUI tool", "An isolated Python installation for projects", "A web server", "A database"], correct: 1 },
    { q: "What does `__init__` do in a class?", options: ["Destroys objects", "Initializes class attributes (constructor)", "Imports modules", "Handles errors"], correct: 1 },
    { q: "Which library is used for HTTP requests?", options: ["json", "os", "requests", "sys"], correct: 2 },
    { q: "What is list comprehension?", options: ["A documentation method", "A concise way to create lists in one line", "A sorting algorithm", "A class feature"], correct: 1 },
    { q: "What does `strip()` do to a string?", options: ["Splits the string", "Removes whitespace from both ends", "Converts to uppercase", "Reverses the string"], correct: 1 },
    { q: "What is a generator in Python?", options: ["A function that creates classes", "A function that yields values one at a time", "A module installer", "A database connector"], correct: 1 },
    { q: "Which keyword creates an empty placeholder in Python?", options: ["None", "empty", "pass", "skip"], correct: 2 },
    { q: "What does `json.dumps()` do?", options: ["Reads a JSON file", "Converts Python object to JSON string", "Deletes JSON data", "Imports JSON"], correct: 1 },
  ],
  "Java Development": [
    { q: "What does JVM stand for?", options: ["Java Virtual Machine", "Java Variable Module", "JavaScript VM", "Java Version Manager"], correct: 0 },
    { q: "Which keyword creates an object in Java?", options: ["create", "object", "new", "make"], correct: 2 },
    { q: "What is the main method signature in Java?", options: ["void main()", "public main(String[])", "public static void main(String[] args)", "static void start()"], correct: 2 },
    { q: "What does OOP stand for?", options: ["Object Oriented Programming", "Open Output Protocol", "Object Output Processing", "Ordered Object Pattern"], correct: 0 },
    { q: "Which data type stores whole numbers in Java?", options: ["float", "double", "int", "char"], correct: 2 },
    { q: "What is encapsulation in Java?", options: ["Inheriting methods", "Hiding internal data using access modifiers", "Running threads", "Handling exceptions"], correct: 1 },
    { q: "Which keyword prevents a class from being subclassed?", options: ["static", "private", "final", "abstract"], correct: 2 },
    { q: "What is polymorphism?", options: ["Multiple inheritance", "One method/class taking multiple forms", "Memory management", "Exception handling"], correct: 1 },
    { q: "What does `extends` do in Java?", options: ["Implements an interface", "Inherits from a parent class", "Creates a new class", "Imports a package"], correct: 1 },
    { q: "What is the purpose of `interface` in Java?", options: ["Creates objects", "Defines a contract of methods to implement", "Handles errors", "Manages memory"], correct: 1 },
    { q: "What is a constructor?", options: ["A static method", "A special method called when an object is created", "A variable type", "A loop type"], correct: 1 },
    { q: "Which collection maintains insertion order and allows duplicates?", options: ["Set", "Map", "List", "Queue"], correct: 2 },
    { q: "What does `try-catch` do?", options: ["Loops through code", "Handles runtime exceptions", "Imports classes", "Creates threads"], correct: 1 },
    { q: "What is the `this` keyword?", options: ["Refers to parent class", "Refers to current object instance", "Creates a new object", "Static reference"], correct: 1 },
    { q: "What does Spring Boot do?", options: ["Animates UI", "Simplifies building Java web applications", "Manages databases only", "Deploys to cloud"], correct: 1 },
    { q: "What is an abstract class?", options: ["A fully implemented class", "A class that cannot be instantiated, may have abstract methods", "A private class", "A static class"], correct: 1 },
    { q: "Difference between `==` and `.equals()` in Java?", options: ["No difference", "== compares references, .equals() compares values", "== compares values, .equals() compares references", "Both compare values"], correct: 1 },
    { q: "What is a HashMap?", options: ["An ordered list", "A key-value pair collection", "A queue", "A thread"], correct: 1 },
    { q: "What does `static` mean in Java?", options: ["Cannot change", "Belongs to the class, not instance", "Thread-safe", "Final value"], correct: 1 },
    { q: "What is autoboxing?", options: ["Auto-deploying apps", "Automatic conversion between primitives and wrapper classes", "Compressing code", "Creating loops"], correct: 1 },
    { q: "What is JPA?", options: ["Java Platform API", "Java Persistence API for database ORM", "JSON Parser API", "Java Processing Agent"], correct: 1 },
    { q: "Which design pattern ensures one instance of a class?", options: ["Factory", "Observer", "Singleton", "Decorator"], correct: 2 },
    { q: "What is a thread in Java?", options: ["A data structure", "A sequential path of execution in a program", "A database connection", "A network call"], correct: 1 },
    { q: "What does `@Override` annotation do?", options: ["Creates a new method", "Indicates a method overrides a parent method", "Makes a method static", "Hides a method"], correct: 1 },
    { q: "What is Maven?", options: ["A Java IDE", "A build automation and dependency management tool", "A testing framework", "A web server"], correct: 1 },
  ],
  "DevOps": [
    { q: "What does CI/CD stand for?", options: ["Cloud Integration/Cloud Delivery", "Continuous Integration/Continuous Deployment", "Code Integration/Code Deployment", "Container Integration/Container Delivery"], correct: 1 },
    { q: "What is Docker used for?", options: ["Version control", "Containerizing applications", "Database management", "UI design"], correct: 1 },
    { q: "What is Kubernetes?", options: ["A programming language", "A container orchestration system", "A CI/CD tool", "A monitoring tool"], correct: 1 },
    { q: "What does IaC stand for?", options: ["Internet as a Cloud", "Infrastructure as Code", "Integrated Architecture Configuration", "Instance and Container"], correct: 1 },
    { q: "Which tool is commonly used for CI/CD pipelines?", options: ["Docker", "Kubernetes", "Jenkins", "Terraform"], correct: 2 },
    { q: "What is a Dockerfile?", options: ["A Jenkins config", "A text file with instructions to build a Docker image", "A YAML pipeline file", "A Kubernetes manifest"], correct: 1 },
    { q: "What is Terraform used for?", options: ["Container management", "Infrastructure provisioning using code", "Application monitoring", "Log management"], correct: 1 },
    { q: "What is the purpose of load balancing?", options: ["Encrypts traffic", "Distributes network traffic across multiple servers", "Monitors logs", "Manages databases"], correct: 1 },
    { q: "What does SRE stand for?", options: ["Software Release Engineering", "Site Reliability Engineering", "System Resource Evaluation", "Server Runtime Environment"], correct: 1 },
    { q: "What is Ansible used for?", options: ["Container orchestration", "Configuration management and automation", "Code review", "UI testing"], correct: 1 },
    { q: "What is a Kubernetes Pod?", options: ["A container image", "The smallest deployable unit in Kubernetes", "A cluster node", "A namespace"], correct: 1 },
    { q: "What does YAML stand for?", options: ["Yet Another Markup Language", "YAML Ain't Markup Language", "Your App Manifest Language", "Yes And More Language"], correct: 1 },
    { q: "What is Prometheus used for?", options: ["Build automation", "Monitoring and alerting", "Container orchestration", "Log streaming"], correct: 1 },
    { q: "What is a microservices architecture?", options: ["One large application", "Application broken into small independent services", "A Docker feature", "Cloud storage pattern"], correct: 1 },
    { q: "What does `git pull` do?", options: ["Uploads code", "Downloads and merges remote changes", "Creates a branch", "Stages files"], correct: 1 },
    { q: "What is a reverse proxy?", options: ["A forward request method", "A server receiving requests on behalf of backends", "A DNS tool", "A firewall"], correct: 1 },
    { q: "What is blue-green deployment?", options: ["Deployment by color codes", "Running two identical environments to reduce downtime", "A Docker strategy", "CI/CD tool"], correct: 1 },
    { q: "What does AWS EC2 provide?", options: ["Database service", "Scalable virtual computing instances", "DNS management", "Container registry"], correct: 1 },
    { q: "What is a Helm chart?", options: ["A performance graph", "A package manager for Kubernetes applications", "A CI/CD pipeline", "A Docker file"], correct: 1 },
    { q: "What is the purpose of a VPC?", options: ["Virtual PC", "Isolated virtual network in the cloud", "Volume Provisioning Container", "Video Processing Cloud"], correct: 1 },
    { q: "What does `kubectl` do?", options: ["Manages Docker", "CLI tool to interact with Kubernetes clusters", "Manages cloud storage", "Monitors servers"], correct: 1 },
    { q: "What is an artifact in CI/CD?", options: ["A bug", "Output files generated by the build process", "A test report", "A container image"], correct: 1 },
    { q: "What is Grafana used for?", options: ["Database storage", "Visualizing metrics and monitoring data", "Container registry", "API gateway"], correct: 1 },
    { q: "What is a rolling deployment?", options: ["Deploying all at once", "Gradually replacing old instances with new ones", "Canary testing", "Blue-green deployment"], correct: 1 },
    { q: "What does SSL/TLS provide?", options: ["Fast network speed", "Encrypted and secure communication", "Load balancing", "DNS resolution"], correct: 1 },
  ],
  "Application Support": [
    { q: "What does ITIL stand for?", options: ["IT Integration Layer", "Information Technology Infrastructure Library", "Integrated Technical Interface Level", "IT Instance Load"], correct: 1 },
    { q: "What is an SLA?", options: ["Software License Agreement", "Service Level Agreement", "System Load Analysis", "Software Layer Architecture"], correct: 1 },
    { q: "What is the first step in incident management?", options: ["Resolution", "Escalation", "Identification and logging", "Root cause analysis"], correct: 2 },
    { q: "What does MTTR stand for?", options: ["Mean Time To Resolve", "Maximum Time To Recover", "Mean Transfer Time Rate", "Minimum Transaction Time Record"], correct: 0 },
    { q: "What is a CMDB?", options: ["A code repository", "A database storing info about IT components and relationships", "A monitoring tool", "A ticketing system"], correct: 1 },
    { q: "What is root cause analysis?", options: ["Fixing the immediate error", "Investigating the underlying reason for an issue", "Restarting a service", "Escalating a ticket"], correct: 1 },
    { q: "What is change management in ITIL?", options: ["Hiring process", "Controlling IT changes to minimize risk", "Software updates only", "User training"], correct: 1 },
    { q: "What does escalation mean in support?", options: ["Closing tickets", "Passing an issue to a higher support tier", "Downgrading priority", "Notifying the client"], correct: 1 },
    { q: "What is a Knowledge Base Article (KBA)?", options: ["An error log", "A documented solution for known issues", "A project plan", "A training module"], correct: 1 },
    { q: "What is the purpose of a runbook?", options: ["Code review guide", "Step-by-step operational procedures for support tasks", "Testing guide", "Deployment checklist"], correct: 1 },
    { q: "Which Linux command shows running processes?", options: ["ls -l", "ps aux", "cat proc", "top -n"], correct: 1 },
    { q: "What does `grep` do in Linux?", options: ["Renames files", "Searches for patterns in text", "Displays disk usage", "Monitors network"], correct: 1 },
    { q: "What is a log file?", options: ["A database backup", "A file recording events, errors, and activity", "A configuration file", "A deployment script"], correct: 1 },
    { q: "What does P1 incident priority mean?", options: ["Low priority", "Medium priority", "Critical — major business impact", "Cosmetic issue"], correct: 2 },
    { q: "What is a service desk?", options: ["A hardware store", "Single point of contact between IT and users", "A database server", "A network switch"], correct: 1 },
    { q: "What is problem management?", options: ["Handling user complaints", "Identifying and removing the root cause of recurring incidents", "Managing SLAs", "Writing tickets"], correct: 1 },
    { q: "What does CPU usage 100% indicate?", options: ["Fast processing", "System overload or runaway process", "Optimal performance", "Network congestion"], correct: 1 },
    { q: "What is a patch in software support?", options: ["A UI design element", "A software update fixing a bug or vulnerability", "A configuration change", "A deployment process"], correct: 1 },
    { q: "What does `tail -f logfile` do?", options: ["Deletes the log", "Monitors a log file in real-time", "Copies the log", "Archives the log"], correct: 1 },
    { q: "What is triage in incident management?", options: ["Closing tickets", "Categorizing and prioritizing incoming incidents", "Billing clients", "Creating runbooks"], correct: 1 },
    { q: "What is an API health check?", options: ["API documentation", "A test to verify an API is running and responding correctly", "API billing", "API security scan"], correct: 1 },
    { q: "What does rollback mean?", options: ["Deploying a new version", "Reverting to a previous stable version after a failed change", "Archiving code", "Testing new features"], correct: 1 },
    { q: "What is capacity planning?", options: ["HR planning", "Ensuring IT infrastructure can handle current and future demand", "Budget allocation", "Project scheduling"], correct: 1 },
    { q: "What is a maintenance window?", options: ["A UI component", "A scheduled period for system upgrades with planned downtime", "A monitoring dashboard", "A support ticket"], correct: 1 },
    { q: "What is the purpose of monitoring tools like Nagios/Grafana?", options: ["Write code", "Track system performance and alert on anomalies", "Deploy applications", "Manage users"], correct: 1 },
  ],
  "AI Image Generation": [
    { q: "What model architecture underlies most AI image generators?", options: ["CNN only", "RNN", "Diffusion Models / GANs", "Decision Trees"], correct: 2 },
    { q: "What is a GAN?", options: ["Global Area Network", "Generative Adversarial Network", "Graph Analysis Node", "Generic AI Notation"], correct: 1 },
    { q: "What does 'Stable Diffusion' refer to?", options: ["A physics process", "An open-source AI image generation model", "A video tool", "A 3D renderer"], correct: 1 },
    { q: "What is a 'prompt' in image generation?", options: ["A programming function", "Text description guiding the AI to create an image", "A camera setting", "A file format"], correct: 1 },
    { q: "What is a 'negative prompt'?", options: ["Offensive content", "Describing what you do NOT want in the image", "Low-quality prompt", "Short prompt"], correct: 1 },
    { q: "What does CFG scale control?", options: ["Image resolution", "How closely the image follows the prompt", "Generation speed", "Color depth"], correct: 1 },
    { q: "What is ControlNet used for?", options: ["Network monitoring", "Controlling image composition using reference images", "Training datasets", "Video editing"], correct: 1 },
    { q: "What is LoRA in AI image generation?", options: ["A network protocol", "A technique to fine-tune models with minimal resources", "An image format", "A rendering engine"], correct: 1 },
    { q: "What does DALL-E do?", options: ["Edits videos", "Generates images from text descriptions", "Classifies images", "Translates text"], correct: 1 },
    { q: "What is 'img2img' in Stable Diffusion?", options: ["Converting formats", "Generating new image based on existing image + prompt", "Upscaling images", "Removing backgrounds"], correct: 1 },
    { q: "What is 'sampling steps' in image generation?", options: ["Number of images generated", "Number of denoising iterations during creation", "Resolution steps", "Color sampling"], correct: 1 },
    { q: "What is Midjourney?", options: ["A video editing tool", "An AI image generation tool accessed via Discord", "A 3D modeling software", "A stock photo site"], correct: 1 },
    { q: "What is 'upscaling' in AI image generation?", options: ["Making prompts longer", "Increasing image resolution using AI", "Adding more prompts", "Saving in HD format"], correct: 1 },
    { q: "What is an 'embedding' in Stable Diffusion?", options: ["Inserting images in docs", "A trained concept stored as a small file to customize outputs", "Image metadata", "A GPU setting"], correct: 1 },
    { q: "What is ComfyUI?", options: ["A mobile app UI", "A node-based GUI for Stable Diffusion workflows", "An image editor", "A cloud service"], correct: 1 },
    { q: "What is inpainting?", options: ["Painting on canvas", "Regenerating only a selected area of an existing image", "Adding watermarks", "Colorizing photos"], correct: 1 },
    { q: "What does 'seed' control in image generation?", options: ["Color palette", "Random starting point — same seed = same image", "Prompt weight", "Style transfer"], correct: 1 },
    { q: "What is SDXL?", options: ["A video format", "An upgraded Stable Diffusion model for higher quality", "A graphics card", "A training dataset"], correct: 1 },
    { q: "What is a checkpoint model?", options: ["A game save point", "A saved state of a trained AI model", "A hardware benchmark", "A cloud backup"], correct: 1 },
    { q: "What is 'style transfer'?", options: ["Changing fonts", "Applying artistic style of one image to another", "Converting file formats", "Resizing images"], correct: 1 },
    { q: "What is the purpose of VAE in image generation?", options: ["Video encoding", "Improves image quality, colors, and details", "Reduces file size", "Handles animation"], correct: 1 },
    { q: "What is RunwayML?", options: ["A fitness app", "An AI creative tool for image/video generation and editing", "A coding platform", "A 3D software"], correct: 1 },
    { q: "What is 'aspect ratio' in image generation?", options: ["Image color depth", "Width-to-height proportion of the image", "Pixel density", "Generation speed"], correct: 1 },
    { q: "What does 'denoising strength' control in img2img?", options: ["Noise removal speed", "How much the output differs from the input image", "Image sharpness", "Color saturation"], correct: 1 },
    { q: "What is Adobe Firefly?", options: ["A video editor", "Adobe's AI-powered image generation tool", "A photo organizer", "A 3D modeling tool"], correct: 1 },
  ],
  "Digital Marketing & SEO": [
    { q: "What does SEO stand for?", options: ["Search Engine Operation", "Search Engine Optimisation", "Site Engagement Optimisation", "Social Engine Outreach"], correct: 1 },
    { q: "What is a keyword in SEO?", options: ["A password", "A word/phrase users type into search engines", "A meta tag", "A backlink"], correct: 1 },
    { q: "What is a backlink?", options: ["A broken link", "A link from another website pointing to yours", "An internal site link", "A social media link"], correct: 1 },
    { q: "What does CTR stand for?", options: ["Content Transfer Rate", "Click-Through Rate", "Customer Targeting Ratio", "Conversion Tracking Record"], correct: 1 },
    { q: "What is Google Analytics used for?", options: ["Creating websites", "Tracking and analysing website traffic", "Running Google Ads", "Managing social media"], correct: 1 },
    { q: "What is a meta description?", options: ["Website title", "A short summary shown in search results", "A heading tag", "A canonical URL"], correct: 1 },
    { q: "What is PPC in digital marketing?", options: ["Page Per Click", "Pay Per Click advertising", "Public Promotion Content", "Platform Partner Campaign"], correct: 1 },
    { q: "What is on-page SEO?", options: ["Optimising external links", "Optimising elements within a webpage", "Social media marketing", "Email marketing"], correct: 1 },
    { q: "What is a conversion in marketing?", options: ["Currency exchange", "A desired action completed by a visitor", "Website visit", "Ad impression"], correct: 1 },
    { q: "What is content marketing?", options: ["Paid advertising", "Creating valuable content to attract an audience", "Email blasts", "Cold calling"], correct: 1 },
    { q: "What does SERP stand for?", options: ["Social Engagement Rate Performance", "Search Engine Results Page", "Site Evaluation and Ranking Process", "Secure Email Relay Protocol"], correct: 1 },
    { q: "What is a canonical URL?", options: ["The homepage URL", "The preferred URL for a page when duplicates exist", "A social media link", "A tracking pixel"], correct: 1 },
    { q: "What is email marketing?", options: ["Spamming inboxes", "Sending targeted emails to subscribers to drive engagement", "Cold emailing leads", "Buying email lists"], correct: 1 },
    { q: "What is the purpose of A/B testing?", options: ["Testing code", "Comparing two versions to see which performs better", "SEO auditing", "Analysing backlinks"], correct: 1 },
    { q: "What is bounce rate?", options: ["Email unsubscribe rate", "Percentage of visitors who leave without taking action", "Ad click rate", "Page load speed"], correct: 1 },
    { q: "What is social media marketing?", options: ["Creating social media platforms", "Using social media to promote products and engage audiences", "Buying followers", "Running PPC ads"], correct: 1 },
    { q: "What is Google Search Console used for?", options: ["Creating Google Ads", "Monitoring website performance in Google Search", "Social media scheduling", "Email campaigns"], correct: 1 },
    { q: "What is a landing page?", options: ["A homepage", "A standalone page designed to convert visitors", "An error page", "A product listing"], correct: 1 },
    { q: "What is influencer marketing?", options: ["Advertising on TV", "Collaborating with influential people to promote products", "Display advertising", "Email marketing"], correct: 1 },
    { q: "What is organic traffic?", options: ["Traffic from paid ads", "Natural traffic from search engines without paying", "Social media traffic", "Email traffic"], correct: 1 },
    { q: "What is schema markup?", options: ["Styling web pages", "Structured data helping search engines understand content", "Tracking pixels", "Email automation"], correct: 1 },
    { q: "What is a sales funnel?", options: ["A product feature", "The journey from awareness to purchase", "An email tool", "A landing page type"], correct: 1 },
    { q: "What does ROI stand for?", options: ["Rate Of Interaction", "Return On Investment", "Reach Of Impressions", "Result Of Impact"], correct: 1 },
    { q: "What is remarketing/retargeting?", options: ["Rebranding a company", "Showing ads to users who previously visited your site", "Email re-engagement", "Organic SEO strategy"], correct: 1 },
    { q: "What is an impression in digital marketing?", options: ["A click on an ad", "Each time an ad is displayed to a user", "A website visit", "A conversion"], correct: 1 },
  ],
  "Cloud Computing - AWS": [
    { q: "What does EC2 stand for in AWS?", options: ["Elastic Compute Cloud", "Enhanced Cloud Computing", "Elastic Configuration Console", "Enterprise Cloud Controller"], correct: 0 },
    { q: "What is Amazon S3 primarily used for?", options: ["Running virtual machines", "Object/file storage", "Database management", "DNS routing"], correct: 1 },
    { q: "What does IAM stand for in AWS?", options: ["Internet Access Management", "Identity and Access Management", "Instance and App Manager", "Integrated API Module"], correct: 1 },
    { q: "What is a VPC in AWS?", options: ["Virtual Public Cloud", "Virtual Private Cloud — isolated network", "Verified Permission Control", "Volume Provisioning Cluster"], correct: 1 },
    { q: "What is an AWS Security Group?", options: ["An IAM permission set", "A virtual firewall controlling EC2 traffic", "A VPC subnet", "A CloudWatch alarm"], correct: 1 },
    { q: "What is AWS Lambda?", options: ["A virtual machine service", "Serverless compute — run code without managing servers", "A container service", "A DNS service"], correct: 1 },
    { q: "What is Amazon RDS?", options: ["Remote Desktop Service", "Managed relational database service", "Real-time Data Streaming", "Resource Distribution System"], correct: 1 },
    { q: "What is Amazon CloudFront?", options: ["A code repository", "AWS Content Delivery Network (CDN)", "A monitoring service", "A database service"], correct: 1 },
    { q: "What is Amazon Route 53?", options: ["A compute service", "AWS DNS and domain registration service", "A storage service", "A load balancer"], correct: 1 },
    { q: "What is an AMI (Amazon Machine Image)?", options: ["A container image", "A template for launching EC2 instances (OS + software)", "An IAM policy", "An S3 object"], correct: 1 },
    { q: "What is Amazon EBS?", options: ["Elastic Business Suite", "Elastic Block Store — persistent block storage for EC2", "Encrypted Backup System", "Event Bus Service"], correct: 1 },
    { q: "What does AWS Auto Scaling do?", options: ["Scales database queries", "Automatically adjusts EC2 capacity based on demand", "Scales S3 storage", "Manages IAM users"], correct: 1 },
    { q: "What is Elastic Load Balancing?", options: ["Scales S3 buckets", "Distributes incoming traffic across multiple EC2 instances", "Manages RDS failover", "Balances IAM permissions"], correct: 1 },
    { q: "What is Amazon DynamoDB?", options: ["A relational database", "AWS managed NoSQL database service", "A caching service", "A file storage service"], correct: 1 },
    { q: "What is AWS CloudWatch?", options: ["A time service", "Monitoring and observability service for AWS resources", "A container registry", "A DNS tool"], correct: 1 },
    { q: "What is AWS CloudFormation?", options: ["A CI/CD tool", "Infrastructure as Code — provision resources using templates", "A container service", "A monitoring tool"], correct: 1 },
    { q: "What is Amazon SNS?", options: ["Simple Network Service", "Simple Notification Service — pub/sub messaging", "Serverless Node Service", "Secure Name System"], correct: 1 },
    { q: "What is Amazon SQS?", options: ["Simple Query Service", "Simple Queue Service — managed message queuing", "Secure Queue System", "Storage Query Service"], correct: 1 },
    { q: "What is AWS Elastic Beanstalk?", options: ["A monitoring tool", "PaaS service to deploy and manage applications automatically", "A serverless service", "A VPN service"], correct: 1 },
    { q: "What is a NACL in AWS?", options: ["Network Application Cache Layer", "Network Access Control List — stateless subnet firewall", "NAT Allowed Connection List", "Node API Call Limit"], correct: 1 },
    { q: "What is AWS ECS?", options: ["Elastic Configuration Service", "Elastic Container Service — managed Docker containers", "Enhanced Cloud Service", "Event Control System"], correct: 1 },
    { q: "What is AWS EKS?", options: ["Elastic Key Store", "Elastic Kubernetes Service — managed Kubernetes", "Enhanced Knowledge System", "Event Kafka Service"], correct: 1 },
    { q: "What is the AWS shared responsibility model?", options: ["AWS manages everything", "AWS manages infrastructure; customer manages data/apps/access", "Customer manages everything", "Shared billing model"], correct: 1 },
    { q: "What is an AWS Availability Zone?", options: ["A billing region", "Physically separate data centers within a region", "A VPC subnet", "A CloudFront edge location"], correct: 1 },
    { q: "What is an AWS IAM Role?", options: ["A user account", "A set of permissions that can be assigned to AWS services", "A billing plan", "A VPC configuration"], correct: 1 },
  ],
};

// DevOps sub-track → use DevOps question bank
const DEVOPS_SUBTRACKS = ["DevOps - Docker & Containers", "DevOps - Kubernetes & Orchestration", "DevOps - Jenkins & CI/CD", "DevOps - Terraform & IaC", "DevOps - Full DevOps Path"];

// Practical config per course
type PracticalType = "github" | "screenshot";
type PracticalConfig = { type: PracticalType; title: string; task: string; placeholder?: string; uploadLabel?: string };

const PRACTICAL: Record<string, PracticalConfig> = {
  "Web Development": {
    type: "github", title: "Portfolio Project",
    task: "Build a personal portfolio website with HTML, CSS, and JavaScript. Include: Home, About, Skills, and Contact sections. Push the complete code to a GitHub repository.",
    placeholder: "https://github.com/yourusername/portfolio",
  },
  "Generative AI": {
    type: "github", title: "AI Chatbot Project",
    task: "Build a simple AI chatbot using Python with OpenAI API or HuggingFace Transformers. The bot should maintain conversation history and respond meaningfully. Push all code + README to GitHub.",
    placeholder: "https://github.com/yourusername/ai-chatbot",
  },
  "Python Programming": {
    type: "github", title: "Mini Python Project",
    task: "Build a Python CLI application: To-Do Manager, Quiz App, Student Grade Tracker, or similar. Use at least 3 concepts from this course (OOP, file handling, error handling, modules). Push to GitHub.",
    placeholder: "https://github.com/yourusername/python-project",
  },
  "Java Development": {
    type: "github", title: "Student Management System",
    task: "Build a Student Management System in Java: Add student, View all students, Delete student, Search by name. Use OOP (classes, constructors, ArrayList). Push the full project to GitHub.",
    placeholder: "https://github.com/yourusername/student-management",
  },
  "Application Support": {
    type: "github", title: "Troubleshooting Runbook",
    task: "Write a detailed runbook in Markdown for: 'A web application is returning 500 errors — document step-by-step troubleshooting: commands to run, what to check, and how to resolve it'. Push the runbook + sample log file to a GitHub repo.",
    placeholder: "https://github.com/yourusername/runbook",
  },
  "DevOps": {
    type: "github", title: "Docker Containerisation Project",
    task: "Containerise a web app (Node.js, Python Flask, or any) using Docker. Create: Dockerfile + docker-compose.yml for multi-container setup. Build the image, run it, verify at localhost, then push all code to GitHub.",
    placeholder: "https://github.com/yourusername/docker-project",
  },
  "AI Image Generation": {
    type: "screenshot", title: "AI Image Portfolio",
    task: "Using any tool (Midjourney, DALL-E, Stable Diffusion, Adobe Firefly), generate 5 unique AI images of different styles/subjects. Write the prompt used for each image. Upload a screenshot/PDF collage showing all 5 images with their prompts.",
    uploadLabel: "Upload screenshot or PDF showing your 5 AI-generated images with prompts",
  },
  "Digital Marketing & SEO": {
    type: "screenshot", title: "SEO Audit Report",
    task: "Pick any public website. Perform an SEO audit using any free tool (Ubersuggest, Screaming Frog, Google Search Console, or SEMrush). Document: current rankings, missing meta tags, page speed score, broken links, and 3 recommendations. Upload a screenshot of your audit report.",
    uploadLabel: "Upload screenshot of your SEO audit report",
  },
  "Cloud Computing - AWS": {
    type: "screenshot", title: "EC2 Web Hosting",
    task: "Complete this AWS practical: 1) Create an EC2 instance (t2.micro, Free Tier) with Amazon Linux 2, 2) SSH into it, 3) Install Apache (httpd), 4) Create a simple index.html with your name and course, 5) Open port 80 in Security Group, 6) Access via the Public IP. Upload a screenshot showing the live website in your browser with the EC2 Public IP visible in the URL bar.",
    uploadLabel: "Upload screenshot of your hosted website running on EC2 Public IP",
  },
};

// For DevOps sub-tracks, use Docker practical
DEVOPS_SUBTRACKS.forEach(t => {
  const trackType = t.includes("Kubernetes") ? "Kubernetes" : t.includes("Terraform") ? "Terraform" : "Docker";
  PRACTICAL[t] = {
    type: "github",
    title: trackType === "Kubernetes"
      ? "Kubernetes Deployment Manifests"
      : trackType === "Terraform"
      ? "Terraform Infrastructure Code"
      : "Docker Containerisation Project",
    task: trackType === "Kubernetes"
      ? "Write Kubernetes manifests for a web app: Deployment.yaml (2 replicas), Service.yaml (NodePort), ConfigMap.yaml. Apply them to Minikube/Kind, verify pods are running (`kubectl get pods`). Push all YAML files to GitHub."
      : trackType === "Terraform"
      ? "Write Terraform code to provision an AWS EC2 instance: main.tf, variables.tf, outputs.tf. Run `terraform plan` and take a screenshot. Push all .tf files to GitHub (no secrets!)."
      : "Containerise a web app using Docker. Create: Dockerfile + docker-compose.yml. Build the image, run it, verify at localhost. Push all code to GitHub.",
    placeholder: `https://github.com/yourusername/${trackType.toLowerCase()}-project`,
  };
});

const FALLBACK = "Web Development";

function getQuestions(course: string): Question[] {
  if (DEVOPS_SUBTRACKS.includes(course)) return QB["DevOps"] || [];
  return QB[course] || QB[FALLBACK];
}

function getPractical(course: string): PracticalConfig {
  return PRACTICAL[course] || PRACTICAL[FALLBACK];
}

export default function Assessment() {
  const [, setLocation] = useLocation();

  const course      = sessionStorage.getItem("paidCourse") || FALLBACK;
  const studentName = sessionStorage.getItem("studentName") || "Student";
  const questions   = getQuestions(course);
  const practical   = getPractical(course);

  // Answer state — locked once clicked
  const [locked, setLocked]     = useState<Record<number, number>>({}); // qi → chosen option
  const [current, setCurrent]   = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore]       = useState(0);

  // Practical state
  const [githubLink, setGithubLink] = useState("");
  const [practicalFile, setPracticalFile] = useState<File | null>(null);
  const [showPractical, setShowPractical] = useState(false);

  useEffect(() => {
    const paid = sessionStorage.getItem("paymentVerified");
    if (!paid) setLocation("/contribution");
  }, [setLocation]);

  const lockAnswer = (qi: number, optIdx: number) => {
    if (locked[qi] !== undefined) return; // already answered
    setLocked(prev => ({ ...prev, [qi]: optIdx }));
  };

  const handleSubmit = () => {
    const pr = practical;
    if (pr.type === "github" && !githubLink.trim()) {
      alert("Please paste your GitHub project link before submitting."); return;
    }
    if (pr.type === "screenshot" && !practicalFile) {
      alert("Please upload your screenshot/file before submitting."); return;
    }
    const correct = questions.reduce((acc, q, i) => acc + (locked[i] === q.correct ? 1 : 0), 0);
    setScore(correct);
    sessionStorage.setItem("assessmentCompleted", "true");
    sessionStorage.setItem("assessmentScore", correct.toString());
    setShowResult(true);
  };

  const answeredCount  = Object.keys(locked).length;
  const allAnswered    = answeredCount === questions.length;
  const progressPct    = Math.round((answeredCount / questions.length) * 100);
  const isLastQuestion = current === questions.length - 1;

  // ── Result screen ──────────────────────────────────────────────────────────
  if (showResult) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="min-h-screen bg-[#050a15] pt-24 pb-16 px-4 flex items-center justify-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="max-w-lg w-full">
          <div className="glass-panel rounded-3xl p-10 border border-white/10 text-center">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="mx-auto w-24 h-24 rounded-full flex items-center justify-center mb-6"
              style={{ background: pct >= 52 ? "rgba(34,197,94,0.2)" : "rgba(234,179,8,0.2)", boxShadow: pct >= 52 ? "0 0 40px rgba(34,197,94,0.3)" : "0 0 40px rgba(234,179,8,0.3)" }}
            >
              <Trophy className="w-12 h-12" style={{ color: pct >= 52 ? "#22c55e" : "#eab308" }} />
            </motion.div>

            <h2 className="text-3xl font-bold text-white mb-2 font-orbitron">Assessment Complete!</h2>
            <p className="text-gray-400 mb-8">{pct >= 52 ? `Great work, ${studentName}!` : `Good effort, ${studentName}!`}</p>

            {/* Score ring */}
            <div className="flex items-center justify-center gap-10 mb-8">
              <div className="text-center"><p className="text-4xl font-bold text-green-400">{score}</p><p className="text-xs text-gray-400 mt-1">Correct</p></div>
              <div className="relative w-20 h-20">
                <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
                  <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
                  <circle cx="40" cy="40" r="32" fill="none"
                    stroke={pct >= 52 ? "#22c55e" : "#eab308"} strokeWidth="8"
                    strokeDasharray={`${2 * Math.PI * 32}`}
                    strokeDashoffset={`${2 * Math.PI * 32 * (1 - pct / 100)}`}
                    strokeLinecap="round"
                    style={{ transition: "stroke-dashoffset 1s ease" }}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">{pct}%</span>
                </div>
              </div>
              <div className="text-center"><p className="text-4xl font-bold text-red-400">{questions.length - score}</p><p className="text-xs text-gray-400 mt-1">Wrong</p></div>
            </div>

            {/* Q&A Review */}
            <div className="mb-6 text-left space-y-2 max-h-48 overflow-y-auto pr-2">
              {questions.map((q, i) => {
                const chosen  = locked[i];
                const correct = q.correct;
                const isRight = chosen === correct;
                return (
                  <div key={i} className={`flex items-start gap-2 text-xs p-2 rounded-lg ${isRight ? "bg-green-500/10" : "bg-red-500/10"}`}>
                    {isRight
                      ? <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                      : <XCircle    className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5"    />}
                    <span className="text-gray-300 flex-1">{i + 1}. {q.q.length > 60 ? q.q.slice(0, 60) + "…" : q.q}</span>
                    {!isRight && <span className="text-green-400 flex-shrink-0">✓ {q.options[correct]}</span>}
                  </div>
                );
              })}
            </div>

            <button onClick={() => setLocation("/certificate")}
              className="btn-apply w-full justify-center" style={{ display: "flex" }}
            >
              <Trophy className="w-5 h-5" /> Get My Certificate
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // ── Practical screen ───────────────────────────────────────────────────────
  if (showPractical) {
    return (
      <div className="min-h-screen bg-[#050a15] pt-24 pb-16 px-4">
        <div className="max-w-2xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-panel rounded-3xl p-8 border border-purple-500/20">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-purple-400 bg-purple-500/20">
                {practical.type === "github" ? <Github className="w-5 h-5" /> : <Upload className="w-5 h-5" />}
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-purple-400 font-semibold">Practical Task</p>
                <h2 className="text-white font-bold text-xl font-orbitron">{practical.title}</h2>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-6">
              <p className="text-gray-300 text-sm leading-relaxed">{practical.task}</p>
            </div>

            {practical.type === "github" ? (
              <div className="space-y-3">
                <label className="text-sm font-medium text-gray-300 block">GitHub Repository Link <span className="text-red-400">*</span></label>
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus-within:border-purple-500/50 transition-all">
                  <Link2 className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <input type="url" value={githubLink} onChange={e => setGithubLink(e.target.value)}
                    placeholder="https://github.com/yourusername/your-project"
                    className="flex-1 bg-transparent text-white placeholder-gray-500 focus:outline-none text-sm"
                  />
                  {githubLink && <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <label className="text-sm font-medium text-gray-300 block">{practical.uploadLabel} <span className="text-red-400">*</span></label>
                <input type="file" accept="image/*,.pdf" onChange={e => e.target.files?.[0] && setPracticalFile(e.target.files[0])} id="practical-upload" className="hidden" />
                <label htmlFor="practical-upload"
                  className={`flex flex-col items-center justify-center w-full h-28 border-2 border-dashed rounded-xl cursor-pointer transition-all ${
                    practicalFile ? "border-purple-500 bg-purple-500/5" : "border-white/20 bg-white/5 hover:border-purple-500/50"
                  }`}
                >
                  {practicalFile ? (
                    <div className="flex flex-col items-center text-purple-400">
                      <CheckCircle2 className="w-7 h-7 mb-1" />
                      <span className="text-sm font-medium">{practicalFile.name}</span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center text-gray-400">
                      <Upload className="w-7 h-7 mb-1" />
                      <span className="text-sm">Click to upload</span>
                      <span className="text-xs mt-1 opacity-60">PNG, JPG, PDF · max 10MB</span>
                    </div>
                  )}
                </label>
              </div>
            )}

            <div className="mt-6 flex gap-3">
              <button onClick={() => setShowPractical(false)}
                className="px-5 py-3 rounded-xl border border-white/20 text-gray-300 hover:bg-white/10 transition-all text-sm flex-shrink-0"
              >
                ← Back to Questions
              </button>
              <button onClick={handleSubmit}
                disabled={(practical.type === "github" && !githubLink.trim()) || (practical.type === "screenshot" && !practicalFile)}
                className="btn-apply flex-1 justify-center disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none text-sm"
                style={{ display: "flex" }}
              >
                <CheckCircle2 className="w-4 h-4" /> Submit Assessment & Get Certificate
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // ── Questions screen ───────────────────────────────────────────────────────
  const q         = questions[current];
  const isAnswered = locked[current] !== undefined;
  const chosen     = locked[current];

  const optionStyle = (oi: number): string => {
    if (!isAnswered) {
      return "border-white/10 bg-white/5 text-gray-300 hover:border-primary/50 hover:bg-white/10 cursor-pointer";
    }
    if (oi === q.correct) return "border-green-500 bg-green-500/15 text-white";
    if (oi === chosen)    return "border-red-500 bg-red-500/15 text-white";
    return "border-white/5 bg-white/[0.02] text-gray-500 opacity-50";
  };

  return (
    <div className="min-h-screen bg-[#050a15] pt-24 pb-16 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <Brain className="w-5 h-5 text-primary" />
            <span className="text-primary text-xs font-semibold uppercase tracking-widest">Skill Assessment</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-white font-orbitron">{course}</h1>
          <p className="text-gray-400 text-sm mt-1">Answer all 25 questions, then complete the practical task to unlock your certificate.</p>
        </motion.div>

        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between text-xs text-gray-400 mb-2">
            <span>Question {current + 1} / {questions.length}</span>
            <span>{answeredCount} answered · {progressPct}%</span>
          </div>
          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div className="h-full rounded-full" style={{ background: "linear-gradient(90deg, #00d4ff, #8b5cf6)" }}
              animate={{ width: `${progressPct}%` }} transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div key={current}
            initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
            className="glass-panel rounded-2xl p-6 border border-white/10 mb-5"
          >
            <div className="flex items-start gap-3 mb-6">
              <span className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-[#050a15]"
                style={{ background: "linear-gradient(135deg, #00d4ff, #8b5cf6)" }}>{current + 1}</span>
              <p className="text-white font-medium text-lg leading-relaxed">{q.q}</p>
            </div>

            <div className="space-y-3">
              {q.options.map((opt, oi) => (
                <motion.button key={oi} onClick={() => lockAnswer(current, oi)}
                  whileHover={!isAnswered ? { scale: 1.01 } : {}} whileTap={!isAnswered ? { scale: 0.99 } : {}}
                  className={`w-full text-left px-4 py-3 rounded-xl border transition-all duration-200 flex items-center gap-3 ${optionStyle(oi)}`}
                >
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all ${
                    isAnswered && oi === q.correct ? "bg-green-500 text-white"
                    : isAnswered && oi === chosen ? "bg-red-500 text-white"
                    : !isAnswered ? "bg-white/10 text-gray-400"
                    : "bg-white/5 text-gray-600"
                  }`}>
                    {String.fromCharCode(65 + oi)}
                  </span>
                  <span className="flex-1">{opt}</span>
                  {isAnswered && oi === q.correct && <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />}
                  {isAnswered && oi === chosen && oi !== q.correct && <XCircle className="w-4 h-4 text-red-400 flex-shrink-0" />}
                </motion.button>
              ))}
            </div>

            {/* Feedback */}
            {isAnswered && (
              <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
                className={`mt-4 flex items-center gap-2 text-sm font-medium ${chosen === q.correct ? "text-green-400" : "text-red-400"}`}
              >
                {chosen === q.correct
                  ? <><CheckCircle2 className="w-4 h-4" /> Correct! Well done.</>
                  : <><XCircle className="w-4 h-4" /> Incorrect. The correct answer is highlighted in green.</>}
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => setCurrent(c => Math.max(0, c - 1))} disabled={current === 0}
            className="px-5 py-2.5 rounded-xl border border-white/20 text-gray-300 hover:bg-white/10 transition-all disabled:opacity-30 text-sm"
          >← Previous</button>

          {/* Question dot nav */}
          <div className="flex gap-1 flex-wrap justify-center max-w-xs">
            {questions.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)}
                className={`w-6 h-6 rounded text-[10px] font-medium transition-all ${
                  i === current ? "text-black" : locked[i] !== undefined ? (locked[i] === questions[i].correct ? "bg-green-500/20 border border-green-500/40 text-green-400" : "bg-red-500/20 border border-red-500/40 text-red-400") : "bg-white/5 border border-white/10 text-gray-500"
                }`}
                style={i === current ? { background: "linear-gradient(135deg, #00d4ff, #8b5cf6)" } : {}}
              >{i + 1}</button>
            ))}
          </div>

          {isLastQuestion ? (
            <button
              onClick={() => {
                if (!allAnswered) { alert(`Please answer all ${questions.length} questions first.`); return; }
                setShowPractical(true);
              }}
              className="px-5 py-2.5 rounded-xl font-semibold text-sm text-black transition-all hover:opacity-90 disabled:opacity-40"
              style={{ background: allAnswered ? "linear-gradient(135deg, #00d4ff, #8b5cf6)" : "rgba(255,255,255,0.1)" }}
            >
              Practical →
            </button>
          ) : (
            <button onClick={() => { if (isAnswered) setCurrent(c => Math.min(questions.length - 1, c + 1)); }}
              disabled={!isAnswered}
              className="px-5 py-2.5 rounded-xl border border-primary/50 text-primary hover:bg-primary/10 transition-all text-sm flex items-center gap-1 disabled:opacity-30"
            >Next <ChevronRight className="w-4 h-4" /></button>
          )}
        </div>

        {!allAnswered && (
          <div className="flex items-center gap-2 text-yellow-400 text-xs px-2">
            <span>⚠</span> {questions.length - answeredCount} question(s) unanswered — answer all to unlock the practical task
          </div>
        )}
      </div>
    </div>
  );
}
