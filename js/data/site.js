/* js/data/site.js: ALL home-page content lives here. Edit text, links, photos and the work index. */
/* Images are referenced by file name; they live in /img (see img/README.md). */
const IMG_DIR = "img/";

/* ================= EDIT ME: content ================= */
const ME = {
  roles: ["Machine learning engineer", "Data and AI engineer", "Deep learning, EEG and forecasting"],
  contact: [
    ["Email", "vinshentwianata@gmail.com", "mailto:vinshentwianata@gmail.com"],
    ["Phone", "+62 896-5484-1277", "tel:+628965484277"],
    ["GitHub", "github.com/vinschzen", "https://github.com/vinschzen"],
    [
      "LinkedIn",
      "linkedin.com/in/vinshent-l-wianata-a88085260",
      "https://linkedin.com/in/vinshent-l-wianata-a88085260",
    ],
    ["Site", "vinshent-portfolio.vercel.app", "https://vinshent-portfolio.vercel.app"],
  ],
  slots: [
    ["workplace.jpg", "At BP Tapera"],
    ["code.jpg", "Coding session"],
    ["dashboard.png", "Metabase dashboard"],
  ],
  job: {
    t: "Data Engineering/Analytics",
    o: "BP Tapera, Ministry of Finance (Kemenkeu)",
    m: "2025 – present · Housing subsidy division",
    subs: [
      [
        "Ingestion and orchestration",
        "Airbyte pulls from source systems; Apache Airflow schedules the pipelines end to end.",
      ],
      [
        "Transformation",
        "Cleaning and modelling workflows turn raw, multi-source records into analysis-ready datasets.",
      ],
      [
        "Forecasting",
        "Dynamic regression, ARIMA / SARIMAX, LightGBM and XGBoost compared per dataset for national housing-subsidy projections.",
      ],
      ["Dashboards", "Metabase views for stakeholders, supporting reporting and decisions."],
    ],
  },
  apple: {
    t: "Apple Academy",
    o: "Task-keeping app with a 3D AR feature",
    m: "Swift · 2024",
    subs: [
      ["The app", "A task-keeping app written in Swift."],
      [
        "The AR feature",
        "Camera input becomes a live 3D scene: the app places and tracks virtual objects in the space around the device.",
      ],
      [
        "The loop",
        "Every frame is processed, the device’s pose and nearby surfaces are estimated, and 3D telemetry such as position, distance and orientation is computed to keep content anchored.",
      ],
    ],
  },
  stack: [
    ["Languages", "Python, JavaScript, Java, C#, Rust"],
    ["Data engineering", "ETL / ELT, Airbyte, Apache Airflow, Metabase, Pandas, NumPy"],
    ["ML and DL", "TensorFlow, Keras, LightGBM, XGBoost, ARIMA / SARIMAX, Librosa, Matplotlib"],
    [
      "Domains",
      "CNN, RNN, EEG signal processing, motor imagery, BCI, LLM integration, Gemini RAG, generative AI",
    ],
    ["Cloud", "Google Cloud Platform, AWS, Firebase, Colab Pro, Git"],
  ],
};

/* Work index shown on Home and Work. Each entry points at a standalone page in /works.
   If you rename a work, update its title / years / blurb here AND inside its own works/*.html file. */
const WORKS = [
  {
    id: "eeg",
    n: "i",
    y: "2024 – 25",
    title: "Reading intent from brain signals",
    short:
      "Undergraduate thesis: a desktop BCI app that turns a Muse 2 headset’s live EEG into real-time control of a virtual arm.",
    file: "handlink-eeg.html",
  },
  {
    id: "etl",
    n: "ii",
    y: "2025 – now",
    title: "From source systems to stakeholder dashboards",
    short: "End-to-end ETL for housing-subsidy data inside a Ministry of Finance agency.",
    file: "etl-pipelines.html",
  },
  {
    id: "forecast",
    n: "iii",
    y: "2025 – now",
    title: "Statistical models against gradient boosting",
    short: "Dynamic regression, SARIMAX, LightGBM and XGBoost compared across several datasets.",
    file: "forecasting.html",
  },
  {
    id: "lib",
    n: "iv",
    y: "2024",
    title: "Teaching an LLM to read a marketplace",
    short:
      "A capstone e-commerce app for local sustainable energy, with an AI chatbot that answers from the catalogue. Published on Google Play.",
    file: "lightning-in-a-bottle.html",
  },
];
