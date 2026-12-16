export const lab = {
  name: "World Representation Lab",
  institution: "Shanghai University of Finance and Economics",
  school: "School of Computing and Artificial Intelligence",
  github: "https://github.com/World-Representation-Lab"
};

// Each group accepts any number of people. Photos are relative to the assets directory.
// Faculty email and Scholar links also appear in Contact and Publications.
export const members = {
  faculty: [
    {
      name: "Chenghao Xiao",
      title: "Founder & PI\nAssistant Professor",
      photo: "members/chenghao-xiao.webp",
      url: "https://scai.sufe.edu.cn/xch/main.htm",
      email: "xiaochenghao@sufe.edu.cn",
      scholar: "https://scholar.google.com/citations?user=1GtWLmIAAAAJ"
    },
    {
      name: "Yijie Li",
      title: "PI\nAssistant Professor",
      photo: "members/yijie-li.jpg",
      url: "https://cs-liyj.github.io/",
      email: "liyijie@sufe.edu.cn",
      scholar: "https://scholar.google.com/citations?user=NBMaRwoAAAAJ"
    }
  ],
  students: [  {
    name: "Zipeng Hou",
    title: "Masters Student\nSUFE",
    photo: "members/zipeng-hou.jpg",
  },
  {
    name: "Yikai Dong",
    title: "PhD Student\nSUFE",
    photo: "members/yikai-dong.jpg",
  },
  {
    name: "Shengxue Feng",
    title: "Masters Student\nSUFE",
    photo: "members/shengxue-feng.jpg",
  },
  {
    name: "Rongxin Tang",
    title: "RA\nSUFE",
    photo: "members/rongxin-tang.jpg",
  },
  {
    name: "Yuran Wang",
    title: "RA\nSUFE",
    photo: "members/yuran-wang.jpg",
  }
],
  advisory: []
};

export const papers = {
  web: {
    title: "World Embedding Benchmark",
    credit: "Yiqi Liu et al.",
    venue: "arXiv", year: 2026,
    paper: "https://arxiv.org/abs/2610.03632",
    code: "https://github.com/World-Representation-Lab/World-Embedding-Benchmark",
    note: "8,000 simulated cases across 80 families let us test whether a video embedding preserves physical properties and matches the right description."
  },
  pixel: {
    title: "On the Design Fundamentals of Pixel Text Representation Learning",
    credit: "Chaohao Yuan et al.",
    venue: "EMNLP", year: 2026,
    paper: "https://aclanthology.org/2026.emnlp-main.2412/",
    code: "https://github.com/Pixel-Linguist/Pixel-Linguist-II",
    note: "Pixel Linguist II tests how resolution, layout, visual grounding, and multilingual training affect representations of text rendered as images."
  },
  adb: {
    title: "AutoDataBench: A Data-centric Testbed for Accelerating Auto Research",
    credit: "Ruifeng Yuan et al.",
    venue: "arXiv", year: 2026,
    paper: "https://arxiv.org/abs/2609.40097",
    code: "https://github.com/AutoDataBench/AutoDataBench",
    note: "With the training setup held fixed, can an agent diagnose a problem in a dataset, edit the data, and predict the effect on the next run?"
  },
  env: {
    title: "Understanding the Behaviors of Environment-aware Information Retrieval",
    credit: "Ruifeng Yuan et al.",
    venue: "ACL", year: 2026,
    paper: "https://aclanthology.org/2026.acl-long.2013/",
    code: "https://github.com/LCO-Embedding/Envs-aware-Information-Retrieval",
    note: "We train a query writer against different retrievers and measure which ways of asking a question transfer between them."
  },
  lco: {
    title: "Scaling Language-Centric Omnimodal Representation Learning",
    credit: "Chenghao Xiao et al.",
    venue: "NeurIPS", year: 2025,
    paper: "https://arxiv.org/abs/2510.11693",
    code: "https://github.com/LCO-Embedding/LCO-Embedding",
    note: "LCO-Embedding studies how generative pretraining aligns modalities and how that alignment can be used for retrieval."
  },
  mieb: {
    title: "MIEB: Massive Image Embedding Benchmark",
    credit: "Chenghao Xiao et al.",
    venue: "ICCV", year: 2025,
    paper: "https://arxiv.org/abs/2504.10471",
    code: "https://github.com/embeddings-benchmark/mteb",
    note: "MIEB tests how well image representations transfer across 130 tasks in 38 languages, from image retrieval to clustering."
  },
  // Show these papers on the research page only.
  matrix: {
    selected: false,
    title: "A Single-Chain Analog Backscatter Tag for Multi-Sensor Multiplexing",
    credit: "Yijie Li et al.",
    venue: "SenSys", year: 2026,
    paper: "https://doi.org/10.1145/3774906.3802756",
    project: "https://github.com/cs-liyj/MATRIX",
    note: "Matrix combines simultaneous readings from up to five sensors on one low-power tag. A receiver recovers each reading from the radio waves the tag reflects."
  },
  mudis: {
    selected: false,
    title: "MuDiS: An Audio-independent, Wide-angle, and Leak-free Multi-directional Speaker",
    credit: "Yijie Li et al.",
    venue: "MobiCom", year: 2024,
    paper: "https://doi.org/10.1145/3636534.3649360",
    project: "https://acousticmudis.github.io/",
    note: "MuDiS uses ultrasound to direct different sounds toward individual listeners. Two people in the same room can hear different audio from a single speaker."
  }
};

// The homepage pairs each research question with a paper in the publication list.
export const featuredQuestions = [
  {
    paper: "lco",
    label: "Cross-modal",
    question: "How does generative pretraining align images and language?",
    shortTitle: "LCO-Embedding",
    image: "features/crossmodal.webp",
    alt: "The trailing feathers of a white egret in flight dissolve into printed dots and lines."
  },
  {
    paper: "web",
    label: "Physics",
    question: "Which physical properties can we recover from a video embedding?",
    shortTitle: "World Embedding Benchmark",
    image: "features/dynamics.webp",
    alt: "Two sets of silver wave crests intersect on dark water."
  },
  {
    paper: "env",
    label: "Agents",
    question: "How should an agent adapt its query to a different retriever?",
    shortTitle: "Environment-aware Information Retrieval",
    image: "features/retrieval.webp",
    alt: "A cream index card with an amber tab stands out from rows of filed cards."
  }
];

export const directions = [
  {
    slug: "world-representations",
    image: "world-study.webp",
    color: "mint",
    title: "World representations",
    alt: "Reflective spheres trace a bounce over a dark teal measuring grid.",
    summary: "What does a video embedding remember about motion, materials, and the laws of physics?",
    question: "Can a vector distinguish a change in appearance from a change in the physics?",
    approach: "Change the elasticity of a ball while keeping its color and shape fixed. A model that captures the change should be able to find another clip with a similar rebound, even when the ball looks different. We use controlled simulation to test this question with known physical parameters.",
    next: "We study which physical quantities can be recovered from frozen embeddings, and when a retrieved example can guide a video generator toward a more plausible motion.",
    works: ["web"]
  },
  {
    slug: "generative-pretraining",
    image: "generative-study.webp",
    color: "violet",
    title: "Generative pretraining",
    alt: "A sequence of violet glass panes resolves a grainy field into a luminous sphere.",
    summary: "When a model learns to generate an image, which visual concepts emerge along the way?",
    question: "At what point in training does an image generator learn features that another task can use?",
    approach: "We study generative training one checkpoint at a time. Holding the architecture fixed lets us ask when a visual feature becomes recoverable, how it changes with more data, and whether it helps retrieve a related image.",
    next: "Our work on multimodal embeddings also asks how much cross-modal alignment a generative model has already learned before it sees a contrastive learning objective.",
    works: ["lco", "pixel", "mieb"]
  },
  {
    slug: "retrieval-and-agents",
    image: "retrieval-study.webp",
    color: "amber",
    title: "Retrieval & agents",
    alt: "A continuous amber light path winds between rows of charcoal blocks.",
    summary: "How can an agent learn what to look for and how to ask for it in a new environment?",
    question: "What should an agent change when the same question reaches a different search engine?",
    approach: "A keyword index and a dense retriever can return different evidence for the same query. We study how an agent uses that feedback to reformulate a question and how well a learned search strategy transfers to an unfamiliar retriever.",
    next: "In automated research, we ask a related question about data. After changing a training example, can an agent anticipate the effect and use the outcome to plan its next experiment?",
    works: ["env", "adb"]
  },
  {
    slug: "sensing-and-interaction",
    image: "sensing-study.webp",
    color: "green",
    title: "Sensing & interaction",
    alt: "Illustration of a wireless sensor with a fine copper coil on a green leaf.",
    summary: "How can sound and wireless sensors help a model detect changes that are hard to see?",
    question: "Can a model tell that the soil is drying before a plant starts to wilt?",
    approach: "Yijie Li designs mobile systems that use sound, light, and radio waves to sense the environment and interact with people. His work includes a speaker that delivers different audio to listeners in the same room and a wireless tag that reads several sensors at once.",
    next: "In a plant study, the tag tracked light, temperature, soil moisture, and water level. Pairing these readings with time-lapse video would let us test how much a video embedding reveals about soil moisture. Would that estimate still hold if we changed the lighting?",
    works: ["matrix", "mudis"]
  }
];
