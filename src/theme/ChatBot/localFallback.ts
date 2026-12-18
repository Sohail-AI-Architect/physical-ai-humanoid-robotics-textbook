import type { Citation } from './types';

/**
 * Local, textbook-grounded fallback for the Physical AI Assistant.
 *
 * The live FastAPI RAG backend is always tried first. When it is unreachable,
 * returns an error, or replies with its generic "backend unavailable" message,
 * the assistant answers from this compact index instead of showing a dead-end
 * error. Every entry is grounded in the textbook pages under `docs/` and links
 * to the real source chapter through the normal citation pills.
 */

type GroundingScope = 'global' | 'selected_text';

interface LocalSource {
  chapterTitle: string;
  sectionTitle: string;
  urlFragment: string;
}

interface LocalPassage {
  id: string;
  topic: string;
  keywords: string[];
  answer: string;
  sources: LocalSource[];
}

export interface LocalAnswer {
  answer: string;
  citations: Citation[];
}

const GREETING_PATTERN =
  /^(hi|hey|hello|hola|howdy|yo|sup|salam|assalam|assalamualaikum|namaste|good (morning|afternoon|evening)|thanks|thank you|shukriya)\b[\s!,.?]*$/i;

const DEGRADED_PATTERNS = [
  /trouble connecting to my ai backend/i,
  /backend services \([^)]*openrouter[^)]*cohere[^)]*qdrant[^)]*\)/i,
  /please try again in a moment\.? if the problem persists/i,
  /^error formatting response:/i,
];

const GREETING_ANSWER =
  "Hello! 👋 I'm your Physical AI study companion for the *Physical AI & Humanoid Robotics* textbook. " +
  'Ask me about Physical AI foundations, ROS 2, Gazebo & Unity simulation, NVIDIA Isaac, VLA models, ' +
  'hardware requirements, or the capstone — or highlight text on any page to ask about it.';

const FALLBACK_ANSWER =
  "I couldn't find a direct match for that in the local textbook index, but I can help with the book's core topics:\n\n" +
  '- **Physical AI foundations** — embodied intelligence, sensors, and the perception–reasoning–action loop\n' +
  '- **ROS 2** — nodes, topics, services, actions, URDF, and launch files\n' +
  '- **Gazebo & Unity** — digital twins, SDF, and physics simulation\n' +
  '- **NVIDIA Isaac** — Isaac Sim, Isaac ROS, Isaac Lab, VSLAM, Nav2, and reinforcement learning\n' +
  '- **VLA & capstone** — Vision-Language-Action models and the Voice-to-Action pipeline\n\n' +
  'Try rephrasing with a topic keyword, for example: "Explain ROS 2 nodes and topics" or "What are VLA models?"';

const PASSAGES: LocalPassage[] = [
  {
    id: 'physical-ai',
    topic: 'What is Physical AI?',
    keywords: [
      'physical ai',
      'physical',
      'ai',
      'artificial intelligence',
      'embodied intelligence',
      'embodied',
      'embodiment',
      'intelligence',
      'definition',
      'foundations',
      'foundation',
      'digital brain',
      'humanoid',
      'humanoids',
      'humanoid form',
      'perceive',
      'perception',
      'reasoning',
      'act',
      'action',
      'closed loop',
      'closed-loop control',
      'world model',
      'world modeling',
      'three pillars',
      'why humanoids',
      'introduction',
      'intro',
    ],
    answer:
      '**Physical AI** is the field of AI systems embedded in physical agents — robots, autonomous vehicles, and drones — that must perceive, reason, and act in the real, unpredictable world rather than only in software.\n\n' +
      'The textbook defines it through three capabilities:\n' +
      '- **Perceive** the world through sensors (RGB and depth cameras, LiDAR, IMUs, force/torque sensors, microphones)\n' +
      '- **Reason** about spatial relationships, physics, and human intent\n' +
      '- **Act** through actuators such as motors, grippers, and legs, where actions have real-world consequences\n\n' +
      'At its core is **Embodied Intelligence**: intelligence develops through a physical body interacting with the world. As Week 1–2 puts it, *"the world is the best model of itself"* — an embodied agent keeps querying the real world through sensors and updating its beliefs in real time.\n\n' +
      'The course summarizes Physical AI with three pillars:\n' +
      '1. **Sensing** — rich multi-modal perception of the physical world\n' +
      '2. **World Modeling** — maintaining an internal representation of the environment\n' +
      '3. **Closed-Loop Control** — continuous feedback between sensing and acting\n\n' +
      'Humanoids are a major focus because the world is built for human bodies — doorknobs, stairs, and tools — so a humanoid can operate in human-scale environments and collaborate alongside people without modifying infrastructure.',
    sources: [
      {
        chapterTitle: 'Introduction to Physical AI',
        sectionTitle: 'What Is Physical AI?',
        urlFragment: '/intro-physical-ai',
      },
      {
        chapterTitle: 'Week 1–2: Foundations of Physical AI',
        sectionTitle: 'Embodied Intelligence, Sensors & the Perception-Reasoning-Action Loop',
        urlFragment: '/intro-physical-ai/week-1-2-foundations',
      },
    ],
  },
  {
    id: 'sensors',
    topic: 'Sensors used in humanoid robots',
    keywords: [
      'sensors',
      'sensor',
      'sensor modalities',
      'sensor systems',
      'rgb camera',
      'camera',
      'cameras',
      'depth camera',
      'realsense',
      'zed',
      'lidar',
      'imu',
      'inertial measurement unit',
      'force torque',
      'force/torque',
      'f/t sensor',
      'tactile',
      'microphone',
      'microphone array',
      'audio',
      'sensing',
      'perception',
    ],
    answer:
      'Physical AI robots combine several **sensor modalities** (Week 1–2):\n\n' +
      '- **RGB Camera** — object detection, face recognition, navigation\n' +
      '- **Depth Camera (Intel RealSense, ZED)** — 3D mapping and obstacle avoidance\n' +
      '- **LiDAR** — precise laser-range mapping and SLAM\n' +
      '- **IMU (Inertial Measurement Unit)** — balance, orientation, and fall detection\n' +
      '- **Force/Torque (F/T) Sensors** — grasping, tactile feedback, and contact-force control\n' +
      '- **Microphone Array** — voice commands and sound localization\n\n' +
      'These sensors feed the perception stage of the **perception–reasoning–action loop**: raw sensor data is processed into a world state, the agent plans an action, and it publishes commands to the robot’s actuators.',
    sources: [
      {
        chapterTitle: 'Week 1–2: Foundations of Physical AI',
        sectionTitle: 'Sensor Systems Overview',
        urlFragment: '/intro-physical-ai/week-1-2-foundations',
      },
    ],
  },
  {
    id: 'ros2',
    topic: 'ROS 2 architecture, nodes and topics',
    keywords: [
      'ros 2',
      'ros2',
      'ros',
      'robot operating system',
      'middleware',
      'nervous system',
      'node',
      'nodes',
      'topic',
      'topics',
      'pub sub',
      'publish subscribe',
      'publisher',
      'subscriber',
      'service',
      'services',
      'action',
      'actions',
      'parameter',
      'parameters',
      'computational graph',
      'graph',
      'rclpy',
      'python',
      'launch',
      'launch file',
      'launch files',
      'urdf',
      'dds',
      'qos',
      'module 1',
      'ros 2 humble',
      'humble',
      'communication',
      'robot software',
    ],
    answer:
      '**ROS 2 (Robot Operating System 2)** is the industry-standard robotics middleware — the "nervous system" of a robot. It connects sensors, processors, and actuators into one reactive system, replacing ROS 1 with **DDS** for real-time communication, security features, multi-robot support, and **QoS** policies for sensor data.\n\n' +
      'ROS 2 software is organized as a **computational graph** of communicating processes called **nodes**:\n\n' +
      '| Concept | Description | Example |\n' +
      '|---|---|---|\n' +
      '| **Node** | Single-purpose process | Camera driver, motion planner |\n' +
      '| **Topic** | Publish/subscribe message channel | `/camera/image_raw` |\n' +
      '| **Service** | Request–response call | `/robot/get_state` |\n' +
      '| **Action** | Long-running goal with feedback | `/navigate_to_pose` |\n' +
      '| **Parameter** | Runtime-configurable value | `max_velocity: 0.5` |\n\n' +
      'In Python (`rclpy`), a node creates a publisher on a topic (for example `/robot/status`) and publishes messages from a timer callback, while a subscriber listens for them. A **URDF** XML file describes the robot’s links and joints, and a **launch file** starts multiple nodes together with their parameters.',
    sources: [
      {
        chapterTitle: 'Module 1: The Robotic Nervous System (ROS 2)',
        sectionTitle: 'Why ROS 2?',
        urlFragment: '/module-1-ros2',
      },
      {
        chapterTitle: 'Week 3–5: ROS 2 Architecture & Nodes',
        sectionTitle: 'The ROS 2 Computational Graph',
        urlFragment: '/week-3-5-ros2-fundamentals',
      },
    ],
  },
  {
    id: 'ros2-communication',
    topic: 'ROS 2 topics vs services vs actions',
    keywords: [
      'topic vs service',
      'topics vs services',
      'difference between a topic and a service',
      'difference between topic and service',
      'topic service difference',
      'service vs topic',
      'when to use topic',
      'when to use service',
      'request response',
      'pub sub',
      'action vs service',
      'service vs action',
      'ros2 comparison',
      'topic service action',
      'ros 2 comparison',
    ],
    answer:
      'In ROS 2, the communication pattern depends on what the interaction needs:\n\n' +
      '- **Topic (publish/subscribe):** a many-to-many, asynchronous stream of messages — ideal for continuous sensor data such as `/camera/image_raw`.\n' +
      '- **Service (request/response):** a one-to-one synchronous call that returns a reply — ideal for quick queries or commands such as `/robot/get_state`.\n' +
      '- **Action:** a long-running goal that provides feedback and a final result — ideal for navigation such as `/navigate_to_pose`.\n' +
      '- **Parameter:** runtime-configurable values on a node, such as `max_velocity: 0.5`.\n\n' +
      'In short: a **Topic** streams data without waiting for a reply, while a **Service** is for asking a question and waiting for an answer.',
    sources: [
      {
        chapterTitle: 'Week 3–5: ROS 2 Architecture & Nodes',
        sectionTitle: 'The ROS 2 Computational Graph',
        urlFragment: '/week-3-5-ros2-fundamentals',
      },
    ],
  },
  {
    id: 'urdf',
    topic: 'URDF robot description format',
    keywords: [
      'urdf',
      'robot description',
      'links',
      'link',
      'joints',
      'joint',
      'xml',
      'sdf',
      'urdf to sdf',
      'robot model',
      'humanoid urdf',
      'kinematics',
      'describe a robot',
      'base link',
      'neck joint',
    ],
    answer:
      '**URDF (Unified Robot Description Format)** is an XML format that describes a robot’s structure as **links** (rigid bodies such as `base_link` and `head_link`) connected by **joints** (for example, a revolute `neck_joint`), along with geometry, collision, inertial properties, and joint limits.\n\n' +
      'Week 3–5 builds a minimal humanoid torso URDF with a box torso and a spherical head, then loads it in RViz and prints joint states. For Gazebo, the URDF is converted to **SDF (Simulation Description Format)** with `gz sdf -p my_humanoid.urdf > my_humanoid.sdf`, which adds physics properties such as mass, friction, and collision.',
    sources: [
      {
        chapterTitle: 'Week 3–5: ROS 2 Architecture & Nodes',
        sectionTitle: 'URDF – Describing Your Robot',
        urlFragment: '/week-3-5-ros2-fundamentals',
      },
      {
        chapterTitle: 'Module 2: The Digital Twin (Gazebo & Unity)',
        sectionTitle: 'URDF to SDF',
        urlFragment: '/module-2-gazebo-unity',
      },
    ],
  },
  {
    id: 'gazebo-unity',
    topic: 'Gazebo, Unity and digital twins',
    keywords: [
      'gazebo',
      'unity',
      'unity robotics hub',
      'robotics hub',
      'digital twin',
      'digital twins',
      'simulation',
      'sim',
      'simulate',
      'simulator',
      'gazebo harmonic',
      'harmonic',
      'physics simulation',
      'physics',
      'hri',
      'human robot interaction',
      'human-robot interaction',
      'urdf to sdf',
      'sdf',
      'synthetic data',
      'dataset generation',
      'safe testing',
      'regression testing',
      'module 2',
      'virtual replica',
    ],
    answer:
      '**Module 2 — The Digital Twin** covers using a high-fidelity virtual replica of a robot and its environment for **safe testing** (crash virtually, not physically), **parallel development**, **dataset generation**, and **regression testing**.\n\n' +
      'The textbook compares the two simulators:\n\n' +
      '| Feature | Gazebo (Harmonic) | Unity (Robotics Hub) |\n' +
      '|---|---|---|\n' +
      '| Physics engine | ODE / Bullet / DART | PhysX |\n' +
      '| ROS 2 integration | Native | via `ros-tcp-endpoint` |\n' +
      '| Visual fidelity | Medium | Very high |\n' +
      '| Sensor simulation | Excellent | Good |\n' +
      '| Best for | ROS 2 development | HRI, perception datasets |\n\n' +
      'Gazebo uses **SDF (Simulation Description Format)**, which extends URDF with physics properties. A typical workflow is to convert the robot (`gz sdf -p my_humanoid.urdf > my_humanoid.sdf`), launch the world in Gazebo Harmonic (`gz sim my_world.sdf`), and connect it to ROS 2 with `ros_gz_sim`. Unity’s Robotics Hub adds very high visual fidelity for Human–Robot Interaction and perception datasets.',
    sources: [
      {
        chapterTitle: 'Module 2: The Digital Twin (Gazebo & Unity)',
        sectionTitle: 'Digital Twins, Gazebo vs Unity & URDF to SDF',
        urlFragment: '/module-2-gazebo-unity',
      },
    ],
  },
  {
    id: 'gazebo-vs-isaac',
    topic: 'Gazebo vs NVIDIA Isaac',
    keywords: [
      'gazebo vs isaac',
      'gazebo vs nvidia',
      'gazebo vs nvidia isaac',
      'compare gazebo',
      'gazebo or isaac',
      'unity vs isaac',
      'unity vs nvidia',
      'isaac vs gazebo',
      'isaac vs unity',
      'gazebo isaac',
      'difference gazebo isaac',
      'gazebo isaac comparison',
      'simulation vs isaac',
      'which simulator',
    ],
    answer:
      'They serve different layers of the robotics stack:\n\n' +
      '- **Gazebo Harmonic (Module 2)** is a physics-first **digital twin** with native ROS 2 integration, excellent sensor simulation, and ODE/Bullet/DART physics. It is best for day-to-day ROS 2 development, testing URDF/SDF robot models, and safe regression testing. **Unity Robotics Hub** adds very high visual fidelity for Human–Robot Interaction and perception datasets.\n' +
      '- **NVIDIA Isaac (Module 3)** is an AI and GPU-accelerated platform: **Isaac Sim** (photorealistic Omniverse simulation), **Isaac ROS** (GPU-accelerated ROS 2 perception such as VSLAM), **Isaac Lab** (reinforcement-learning training for locomotion), and **Isaac Perceptor** (multi-camera 3D perception).\n\n' +
      'A practical progression is to start with Gazebo/Unity for physics and ROS 2 integration, then use Isaac Sim and Isaac ROS for GPU-accelerated perception, VSLAM/Nav2, and RL with domain randomization for sim-to-real transfer.',
    sources: [
      {
        chapterTitle: 'Module 2: The Digital Twin (Gazebo & Unity)',
        sectionTitle: 'Gazebo vs Unity',
        urlFragment: '/module-2-gazebo-unity',
      },
      {
        chapterTitle: 'Module 3: The AI-Robot Brain (NVIDIA Isaac)',
        sectionTitle: 'The NVIDIA Isaac Platform',
        urlFragment: '/module-3-nvidia-isaac',
      },
    ],
  },
  {
    id: 'nvidia-isaac',
    topic: 'NVIDIA Isaac platform',
    keywords: [
      'nvidia',
      'isaac',
      'isaac sim',
      'isaac ros',
      'isaac lab',
      'isaac perceptor',
      'omniverse',
      'gpu accelerated',
      'gpu-accelerated',
      'ai robot brain',
      'robot brain',
      'ai brain',
      'jetson',
      'edge deployment',
      'perception',
      'photorealistic simulation',
      'module 3',
    ],
    answer:
      '**Module 3 — The AI-Robot Brain (NVIDIA Isaac)** is a complete robotics development platform with four main components:\n\n' +
      '| Component | Purpose |\n' +
      '|---|---|\n' +
      '| **Isaac Sim** | Photorealistic robot simulation built on NVIDIA Omniverse |\n' +
      '| **Isaac ROS** | GPU-accelerated ROS 2 perception packages |\n' +
      '| **Isaac Lab** | Reinforcement-learning training environment |\n' +
      '| **Isaac Perceptor** | Multi-camera 3D perception stack |\n\n' +
      'In the course you connect Isaac Sim to a ROS 2 workspace, use Isaac ROS for GPU-accelerated perception and **Visual SLAM (VSLAM)** for localization and mapping (no GPS or external markers), configure **Nav2** for autonomous navigation, and train a locomotion policy in **Isaac Lab** with domain randomization for sim-to-real transfer.',
    sources: [
      {
        chapterTitle: 'Module 3: The AI-Robot Brain (NVIDIA Isaac)',
        sectionTitle: 'The NVIDIA Isaac Platform',
        urlFragment: '/module-3-nvidia-isaac',
      },
    ],
  },
  {
    id: 'vslam-nav2',
    topic: 'Visual SLAM (VSLAM) and Nav2 navigation',
    keywords: [
      'vslam',
      'visual slam',
      'slam',
      'mapping',
      'localization',
      'map',
      'nav2',
      'navigation',
      'autonomous navigation',
      'path planning',
      'obstacle avoidance',
      'costmap',
      'costmap layers',
      'pure pursuit',
      'dwb',
      'smac',
      'waypoints',
      'navigate',
      'ros 2 navigation stack',
      'lab 3',
    ],
    answer:
      '**VSLAM (Visual SLAM)** lets a robot build a map and localize itself using only cameras — no GPS or external markers. With **Isaac ROS**, the `isaac_ros_visual_slam` node runs GPU-accelerated Visual SLAM and publishes the map, odometry frame, and robot pose.\n\n' +
      '**Nav2** is the ROS 2 navigation stack that uses that map to drive autonomously:\n' +
      '- **Path planning** — A*, Dijkstra, and SMAC\n' +
      '- **Obstacle avoidance** — costmap layers\n' +
      '- **Goal pursuit** — controllers such as Pure Pursuit and DWB\n\n' +
      'A typical launch is `ros2 launch nav2_bringup bringup_launch.py map:=/path/to/map.yaml params_file:=/path/to/nav2_params.yaml`. In Lab 3, you use Isaac ROS VSLAM to map a simulated room and then navigate to three waypoints autonomously with Nav2.',
    sources: [
      {
        chapterTitle: 'Module 3: The AI-Robot Brain (NVIDIA Isaac)',
        sectionTitle: 'Visual SLAM with Isaac ROS & Nav2',
        urlFragment: '/module-3-nvidia-isaac',
      },
    ],
  },
  {
    id: 'reinforcement-learning',
    topic: 'Reinforcement learning and sim-to-real',
    keywords: [
      'reinforcement learning',
      'rl',
      'locomotion',
      'walking',
      'walk',
      'gait',
      'policy',
      'training',
      'train',
      'isaac lab',
      'domain randomization',
      'sim to real',
      'sim-to-real',
      'simtoreal',
      'transfer',
      'friction',
      'randomization',
    ],
    answer:
      '**Isaac Lab** is where you train locomotion policies (walking gaits) in simulation using reinforcement learning. A training config defines the simulation (for example `dt=0.005`, a 200 Hz simulation that renders every 4 steps), rewards (such as positive reward for forward velocity and negative for energy use), observations, and actions.\n\n' +
      'Because a policy trained only in simulation can fail on real hardware, the course uses **domain randomization** for sim-to-real transfer:\n' +
      '- **Physics:** ±20% friction, mass, and damping coefficients\n' +
      '- **Visual:** lighting, texture, and camera noise\n' +
      '- **Dynamics:** motor delays and sensor noise',
    sources: [
      {
        chapterTitle: 'Module 3: The AI-Robot Brain (NVIDIA Isaac)',
        sectionTitle: 'Reinforcement Learning with Isaac Lab & Domain Randomization',
        urlFragment: '/module-3-nvidia-isaac',
      },
    ],
  },
  {
    id: 'vla',
    topic: 'Vision-Language-Action (VLA) models',
    keywords: [
      'vla',
      'vla models',
      'vla model',
      'vision language action',
      'vision-language-action',
      'vision language action models',
      'rt-2',
      'rt2',
      'openvla',
      'pi0',
      'π0',
      'physical intelligence',
      'robot foundation model',
      'foundation model',
      'vision',
      'language',
      'action',
      'multimodal',
      'what are vla models',
      'what is vla',
    ],
    answer:
      '**Vision-Language-Action (VLA) models** combine three capabilities in one robot policy:\n\n' +
      '- **Vision** — camera perception of the environment (object detection, pose estimation)\n' +
      '- **Language** — natural-language understanding of human instructions\n' +
      '- **Action** — low-level robot control commands\n\n' +
      'The textbook names Google’s **RT-2**, Physical Intelligence’s **π0**, and **OpenVLA** as examples. In the course, VLA concepts come together in the **Voice-to-Action** pipeline: a voice command is transcribed, turned into a plan, and executed with ROS 2 navigation, perception, and manipulation — ending in the capstone where the humanoid responds to a spoken request such as "Pick up the cup from the table."',
    sources: [
      {
        chapterTitle: 'Module 4: Vision-Language-Action (VLA) & Capstone',
        sectionTitle: 'What Is Vision-Language-Action (VLA)?',
        urlFragment: '/module-4-vla-capstone',
      },
    ],
  },
  {
    id: 'voice-to-action',
    topic: 'Voice-to-Action pipeline',
    keywords: [
      'voice',
      'voice command',
      'voice to action',
      'voice-to-action',
      'whisper',
      'transcribe',
      'transcription',
      'gpt',
      'gpt-4',
      'gpt-4o-mini',
      'plan',
      'action plan',
      'task planning',
      'pipeline',
      'vla pipeline',
      'navigate_to',
      'pick_up',
      'place_at',
      'openai',
      'speech',
    ],
    answer:
      'The **Voice-to-Action** pipeline in Module 4 connects natural language to robot actions:\n\n' +
      '1. **Voice input** — the user speaks a command (for example, "Pick up the cup from the table").\n' +
      '2. **Whisper** — audio is transcribed to text with OpenAI Whisper (`whisper-1`).\n' +
      '3. **GPT planner** — a model such as GPT-4o-mini receives the command and world state and returns a JSON action plan (actions like `navigate_to(x, y)`, `pick_up(object)`, `place_at(x, y, z)`).\n' +
      '4. **ROS 2 + Nav2** — the robot navigates to the target pose, e.g. with `ActionClient(self, NavigateToPose, "/navigate_to_pose")`.\n' +
      '5. **Computer vision** — an object detector such as YOLOv8 locates the object.\n' +
      '6. **Manipulation** — the robot arm/gripper grasps and places the object.\n' +
      '7. **Confirmation** — the robot announces completion, for example via text-to-speech.',
    sources: [
      {
        chapterTitle: 'Module 4: Vision-Language-Action (VLA) & Capstone',
        sectionTitle: 'The Voice-to-Action Pipeline',
        urlFragment: '/module-4-vla-capstone',
      },
    ],
  },
  {
    id: 'capstone-assessments',
    topic: 'Capstone project, labs, grading and deadlines',
    keywords: [
      'capstone',
      'capstone project',
      'final project',
      'autonomous humanoid assistant',
      'humanoid assistant',
      'pick up the cup',
      'pick up',
      'grasp',
      'grasping',
      'assessment',
      'assessments',
      'grading',
      'grade',
      'rubric',
      'points',
      '350',
      '150',
      'quiz',
      'quizzes',
      'labs',
      'lab assignments',
      'lab 1',
      'lab 2',
      'lab 4',
      'deadlines',
      'submission',
      'demo video',
      'written report',
      'deliverables',
      'yolov8',
      'object detection',
    ],
    answer:
      'The course is graded out of **350 points**:\n\n' +
      '| Component | Points |\n' +
      '|---|---|\n' +
      '| Weekly quizzes (13 × 5) | 65 |\n' +
      '| Lab assignments (4 modules) | 100 |\n' +
      '| Final Capstone Project | 150 |\n' +
      '| Participation | 35 |\n\n' +
      '**Lab milestones:** Lab 1 ROS 2 publisher/subscriber (end of Week 5), Lab 2 Gazebo camera simulation (Week 7), Lab 3 Isaac ROS VSLAM + Nav2 waypoints (Week 10), Lab 4 VLA text-command prototype (Week 12).\n\n' +
      '**Capstone — "Autonomous Humanoid Assistant" (150 pts):** voice recognition & transcription (20), GPT task planning with valid JSON (25), navigation to target (30), object detection accuracy (25), successful grasp (25), a 90-second narrated demo video (15), and code quality & documentation (10). Submit a GitHub repository with README and live link, the 90-second demo video, and a 500-word written report by the end of Week 13.',
    sources: [
      {
        chapterTitle: 'Assessments & Capstone Project',
        sectionTitle: 'Weekly Structure, Labs & Capstone Rubric',
        urlFragment: '/assessments-capstone',
      },
      {
        chapterTitle: 'Module 4: Vision-Language-Action (VLA) & Capstone',
        sectionTitle: 'Capstone Project Requirements',
        urlFragment: '/module-4-vla-capstone',
      },
    ],
  },
  {
    id: 'hardware',
    topic: 'Hardware requirements and robot platforms',
    keywords: [
      'hardware',
      'hardware requirements',
      'requirements',
      'computer',
      'pc',
      'workstation',
      'gpu',
      'rtx',
      '4070',
      '4090',
      'ram',
      'cpu',
      'storage',
      'budget',
      'cost',
      'price',
      'affordable',
      'jetson',
      'jetson orin nano',
      'orin',
      'realsense',
      'd435i',
      'tier',
      'setup',
      'buy',
      'robot platform',
      'unitree',
      'g1',
      'go2',
      'quadruped',
      'hiwonder',
      'aiarm',
      'arm',
      'cloud',
      'aws',
      'vast',
    ],
    answer:
      'There are three hardware tiers in the textbook:\n\n' +
      '- **Tier 1 — High-performance workstation (full course):** minimum RTX 4070 Ti (12 GB VRAM), Intel i7-12700 / Ryzen 7, 32 GB DDR5 RAM, 512 GB NVMe, Ubuntu 22.04 LTS; recommended RTX 4090 (24 GB), 64 GB RAM. Estimated cost **$2,000–$4,000**. Used for running NVIDIA Isaac Sim and training RL policies locally.\n' +
      '- **Tier 2 — Economy student kit (~$700):** NVIDIA Jetson Orin Nano 8 GB (~$250), Intel RealSense D435i depth camera + IMU (~$150), powered USB hub, 256 GB storage, and cooling (~$670–$720 total), running JetPack 6.0+.\n' +
      '- **Tier 3 — Robot platforms:** Unitree G1 full humanoid (~$16,000), Unitree Go2 quadruped (~$1,600–$3,200; good for navigation and SLAM), or Hiwonder AiArm 6-DOF desktop arm (~$400; good for manipulation and pick-and-place).\n\n' +
      'All tiers need **Ubuntu 22.04**, **ROS 2 Humble**, and **Python 3.10+**; Isaac ROS also needs the NVIDIA Container Toolkit and CUDA 11.8+.',
    sources: [
      {
        chapterTitle: 'Hardware Requirements',
        sectionTitle: 'Hardware Tiers, Robot Platforms & Software Requirements',
        urlFragment: '/hardware-requirements',
      },
    ],
  },
  {
    id: 'course-overview',
    topic: 'Course structure, weeks and prerequisites',
    keywords: [
      'course',
      'course structure',
      'curriculum',
      'syllabus',
      'weeks',
      '13 week',
      '13-week',
      'roadmap',
      'prerequisites',
      'overview',
      'start',
      'where to start',
      'what will i learn',
      'modules',
      'module',
      'textbook',
      'book',
      'program',
    ],
    answer:
      '**Physical AI & Humanoid Robotics** is a 13-week, university-level program laid out in four modules:\n\n' +
      '| Weeks | Module | Focus |\n' +
      '|---|---|---|\n' +
      '| 1–2 | Introduction | Foundations of Physical AI, embodied intelligence, sensors |\n' +
      '| 3–5 | Module 1 — ROS 2 | The robotic nervous system: nodes, topics, services, URDF |\n' +
      '| 6–7 | Module 2 — Gazebo & Unity | Digital twins, physics simulation, HRI |\n' +
      '| 8–10 | Module 3 — NVIDIA Isaac | AI robot brain: Isaac Sim/ROS/Lab, VSLAM, Nav2, RL |\n' +
      '| 11–13 | Module 4 — VLA & Capstone | Voice-to-Action pipeline and autonomous humanoid capstone |\n\n' +
      'Prerequisites are Python 3.10+, basic Linux/Ubuntu command-line familiarity, and a recommended (not required) understanding of neural networks. The capstone asks you to build a humanoid that takes a voice command, plans with GPT-4, navigates with ROS 2 + Nav2, and grasps an object using computer vision.',
    sources: [
      {
        chapterTitle: 'Physical AI & Humanoid Robotics',
        sectionTitle: 'Course Structure & Prerequisites',
        urlFragment: '/',
      },
    ],
  },
];

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'am',
  'of', 'to', 'in', 'on', 'at', 'by', 'for', 'with', 'and', 'or', 'but', 'if',
  'then', 'so', 'as', 'that', 'this', 'these', 'those', 'it', 'its', 'they',
  'them', 'their', 'there', 'here', 'i', 'me', 'my', 'we', 'us', 'our', 'you',
  'your', 'he', 'she', 'him', 'her', 'his', 'do', 'does', 'did', 'doing', 'done',
  'have', 'has', 'had', 'can', 'could', 'should', 'would', 'will', 'shall',
  'may', 'might', 'must', 'what', 'which', 'who', 'whom', 'whose', 'when',
  'where', 'why', 'how', 'about', 'into', 'from', 'than', 'too', 'very', 'just',
  'also', 'not', 'no', 'yes', 'please', 'tell', 'explain', 'give', 'describe',
  'show', 'help', 'want', 'need', 'know', 'let', 'some', 'any', 'all', 'more',
  'most', 'much', 'many', 'other', 'another', 'one', 'ones', 'using', 'use', 'used',
]);

const SYNONYM_GROUPS: string[][] = [
  ['ros2', 'ros'],
  ['simulation', 'sim', 'simulator', 'gazebo', 'unity'],
  ['navigation', 'nav2', 'navigate'],
  ['grasp', 'grasping', 'pick'],
  ['locomotion', 'walking', 'walk', 'gait'],
  ['reinforcement', 'rl'],
  ['price', 'cost', 'budget', 'affordable'],
  ['sensor', 'sensors', 'perception'],
  ['vla', 'vision', 'language', 'action'],
];

const SYNONYMS = new Map<string, string[]>();
for (const group of SYNONYM_GROUPS) {
  for (const word of group) {
    SYNONYMS.set(
      word,
      group.filter((candidate) => candidate !== word),
    );
  }
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

function stem(token: string): string {
  if (token.length > 4 && token.endsWith('ies')) return `${token.slice(0, -3)}y`;
  if (
    token.length > 3 &&
    token.endsWith('s') &&
    !token.endsWith('ss') &&
    !token.endsWith('us')
  ) {
    return token.slice(0, -1);
  }
  return token;
}

function tokenize(text: string): string[] {
  return normalize(text)
    .split(' ')
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token))
    .map(stem);
}

function expandTokens(tokens: Iterable<string>): Set<string> {
  const expanded = new Set<string>();
  for (const token of tokens) {
    expanded.add(token);
    for (const synonym of SYNONYMS.get(token) ?? []) {
      expanded.add(stem(synonym));
    }
  }
  return expanded;
}

function scorePassage(passage: LocalPassage, queryNorm: string, queryTokens: Set<string>): number {
  const terms = [passage.topic, ...passage.keywords];
  const matchedPhrases = new Set<string>();
  let score = 0;

  for (const term of terms) {
    const termNorm = normalize(term);
    if (!termNorm) continue;

    if (termNorm.includes(' ')) {
      if (queryNorm.includes(` ${termNorm} `)) {
        if (!matchedPhrases.has(termNorm)) {
          matchedPhrases.add(termNorm);
          score += 3 + termNorm.split(' ').length * 2;
        }
      } else {
        // Partial credit when only part of a phrase appears (e.g. "operating system").
        for (const word of termNorm.split(' ')) {
          if (STOP_WORDS.has(word)) continue;
          if (queryTokens.has(stem(word))) score += 0.75;
        }
      }
    } else if (queryTokens.has(stem(termNorm))) {
      score += 2.2;
    }
  }

  return score;
}

/** True when the live backend replied with its known "service unavailable" text. */
export function isDegradedBackendAnswer(answer: string | null | undefined): boolean {
  if (!answer || !answer.trim()) return true;
  return DEGRADED_PATTERNS.some((pattern) => pattern.test(answer));
}

export function isGreeting(query: string): boolean {
  return GREETING_PATTERN.test(query.trim());
}

/**
 * Retrieve the best textbook-grounded answer locally for a question.
 * Used only when the live RAG backend cannot return a usable answer.
 */
export function retrieveLocalAnswer(
  query: string,
  options: { scope?: GroundingScope; selectedText?: string } = {},
): LocalAnswer {
  const trimmed = query.trim();
  const selectedText = options.selectedText?.trim() ?? '';
  const isSelectedTextScope = options.scope === 'selected_text' && selectedText.length > 0;

  if (!isSelectedTextScope && isGreeting(trimmed)) {
    return { answer: GREETING_ANSWER, citations: [] };
  }

  const retrievalText = isSelectedTextScope
    ? `${trimmed} ${selectedText.slice(0, 800)}`
    : trimmed;
  const queryNorm = ` ${normalize(retrievalText)} `;
  const baseTokens = tokenize(retrievalText);
  const queryTokens = expandTokens(baseTokens);

  const ranked = PASSAGES.map((passage) => ({
    passage,
    score: scorePassage(passage, queryNorm, queryTokens),
  })).sort((a, b) => b.score - a.score);

  const top = ranked[0];

  if (!top || top.score < 2.2) {
    if (isSelectedTextScope) {
      return {
        answer:
          `Here is the highlighted passage:\n\n> ${selectedText.slice(0, 500)}${selectedText.length > 500 ? '…' : ''}\n\n` +
          FALLBACK_ANSWER,
        citations: [],
      };
    }
    return { answer: FALLBACK_ANSWER, citations: [] };
  }

  const citations: Citation[] = top.passage.sources.map((source, index) => ({
    chunk_id: `local-${top.passage.id}-${index}`,
    chapter_title: source.chapterTitle,
    section_title: source.sectionTitle,
    url_fragment: source.urlFragment,
    relevance_score: Number(Math.min(0.98, 0.6 + Math.min(top.score, 20) / 50).toFixed(2)),
  }));

  const answer = isSelectedTextScope
    ? `Based on the highlighted passage, here is the relevant explanation from the textbook:\n\n${top.passage.answer}`
    : top.passage.answer;

  return { answer, citations };
}
