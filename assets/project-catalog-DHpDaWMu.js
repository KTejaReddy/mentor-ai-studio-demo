const m=[{id:"p-ai-chatbot",slug:"ai-chatbot",title:"AI Chatbot",description:"A conversational assistant with streaming responses, session history and cost control — the classic entry point into LLM application engineering.",careerIds:["ai-engineer","backend-developer","full-stack-developer","ai-product-engineer"],roadmapSkillIds:["python","fastapi","react","postgresql","rest-apis","llm-development"],domain:"AI / NLP",category:"LLM Applications",difficulty:"beginner",projectType:"fundamental",complexity:{architecture:"low",coding:"medium",ai:"medium",database:"low",deployment:"low"},stack:["React","FastAPI","LLM API","PostgreSQL","Redis"],skills:["LLM APIs","Streaming","REST APIs","SQL","Prompt design","State management"],prerequisites:["JavaScript","Python basics","REST basics"],tags:["llm","chatbot","streaming","full-stack","api"],featured:!0,recommended:!0,templateId:"ai-chatbot",nextSlugs:["rag-application","ai-agent"]},{id:"p-rag-application",slug:"rag-application",title:"RAG Application — Chat With Your Documents",description:"Upload documents, embed and index them, then ask questions answered from your own content with citations. The definitive RAG project.",careerIds:["ai-engineer","machine-learning-engineer","backend-developer","ai-agent-developer","nlp-engineer"],roadmapSkillIds:["python","fastapi","vector-databases","postgresql","llm-development","prompt-engineering"],domain:"AI / NLP",category:"RAG & Knowledge",difficulty:"intermediate",projectType:"integration",complexity:{architecture:"medium",coding:"medium",ai:"high",database:"medium",deployment:"medium"},stack:["React","FastAPI","Embeddings API","pgvector","PostgreSQL","LLM API"],skills:["Embeddings","Vector search","Chunking","RAG","Evaluation","Prompt engineering"],prerequisites:["Python","REST APIs","Basic SQL"],tags:["rag","embeddings","vector-db","llm","document"],featured:!0,recommended:!0,templateId:"rag-application",prerequisiteSlugs:["ai-chatbot"],nextSlugs:["distributed-rag-platform","llm-evaluation-harness"]},{id:"p-ai-agent",slug:"ai-agent",title:"AI Agent Workflow",description:"An agent that plans, calls tools and iterates until a task is done — the ReAct loop, tool schemas and safety that modern agentic apps are built on.",careerIds:["ai-agent-developer","ai-engineer","backend-developer"],roadmapSkillIds:["python","fastapi","llm-development","ai-agents","langchain","redis"],domain:"AI / Agents",category:"Agentic AI",difficulty:"advanced",projectType:"integration",complexity:{architecture:"medium",coding:"high",ai:"high",database:"low",deployment:"medium"},stack:["React","FastAPI","LLM API","Tool runner","Redis"],skills:["Tool calling","ReAct loop","LLM orchestration","Safety","Async programming"],prerequisites:["Python","LLM APIs","Async programming"],tags:["agents","tools","llm","reasoning"],recommended:!0,templateId:"ai-agent",prerequisiteSlugs:["ai-chatbot","rest-api-service"],nextSlugs:["distributed-rag-platform","ai-customer-support"]},{id:"p-recommendation-system",slug:"recommendation-system",title:"Recommendation System",description:"Personalized recommendations with collaborative filtering and matrix factorization — ratings data, SVD, evaluation and serving.",careerIds:["machine-learning-engineer","data-scientist","backend-developer"],roadmapSkillIds:["python","pandas","scikit-learn","python-data-science","postgresql","numpy"],domain:"Machine Learning",category:"Recommenders",difficulty:"intermediate",projectType:"integration",complexity:{architecture:"medium",coding:"medium",ai:"high",database:"medium",deployment:"low"},stack:["Python","Pandas","scikit-learn","FastAPI","PostgreSQL"],skills:["Collaborative filtering","Matrix factorization","Evaluation metrics","Data wrangling","API serving"],prerequisites:["Python","Pandas","Linear algebra basics"],tags:["ml","recommender","svd","collaborative-filtering","data"],featured:!0,templateId:"recommendation-system",prerequisiteSlugs:["ml-prediction-system"],nextSlugs:["fraud-detection-system","time-series-forecasting"]},{id:"p-computer-vision",slug:"computer-vision-classifier",title:"Computer Vision Classifier",description:"Train and serve an image classifier on a custom dataset with transfer learning, export to ONNX and predict from a web UI.",careerIds:["computer-vision-engineer","machine-learning-engineer","deep-learning-engineer"],roadmapSkillIds:["python","pytorch","tensorflow","opencv","deep-learning"],domain:"Machine Learning",category:"Computer Vision",difficulty:"intermediate",projectType:"integration",complexity:{architecture:"medium",coding:"medium",ai:"high",database:"low",deployment:"medium"},stack:["Python","PyTorch","FastAPI","React","ONNX"],skills:["Transfer learning","CNNs","Data augmentation","Model export","Inference serving"],prerequisites:["Python","PyTorch basics","CNN concepts"],tags:["cv","deep-learning","pytorch","onnx","image"],recommended:!0,templateId:"computer-vision",prerequisiteSlugs:["ml-prediction-system"],nextSlugs:["object-detection-system"]},{id:"p-ml-prediction",slug:"ml-prediction-system",title:"ML Prediction System",description:"Train a regression or classification model on real data, evaluate it honestly and serve predictions through an API with an input form.",careerIds:["machine-learning-engineer","data-scientist","data-analyst"],roadmapSkillIds:["python","pandas","scikit-learn","python-data-science","numpy"],domain:"Machine Learning",category:"Classic ML",difficulty:"beginner",projectType:"fundamental",complexity:{architecture:"low",coding:"medium",ai:"medium",database:"low",deployment:"low"},stack:["Python","scikit-learn","Pandas","FastAPI"],skills:["Data cleaning","Model training","Evaluation","Model persistence","API serving"],prerequisites:["Python","Pandas","Basic statistics"],tags:["ml","prediction","scikit-learn","regression"],recommended:!0,templateId:"ml-prediction",nextSlugs:["recommendation-system","fraud-detection-system"]},{id:"p-data-dashboard",slug:"data-dashboard",title:"Data Dashboard",description:"Real-time analytics dashboard with KPIs, interactive charts and filters — SQL aggregation through to a polished React UI.",careerIds:["data-analyst","frontend-developer","backend-developer","data-visualization-specialist"],roadmapSkillIds:["sql","postgresql","react","python-data-science","matplotlib"],domain:"Data",category:"Analytics",difficulty:"beginner",projectType:"fundamental",complexity:{architecture:"low",coding:"medium",ai:"low",database:"medium",deployment:"low"},stack:["React","Recharts","FastAPI","PostgreSQL"],skills:["SQL aggregation","Charting","API design","Data visualization","UX"],prerequisites:["SQL basics","JavaScript"],tags:["dashboard","analytics","sql","charts"],featured:!0,templateId:"data-dashboard",nextSlugs:["bi-analytics-dashboard","data-warehouse-etl"]},{id:"p-sentiment-analysis",slug:"sentiment-analysis",title:"Sentiment Analysis System",description:"Classify text as positive, negative or neutral with a real NLP pipeline — cleaning, vectorization, model training and a live API.",careerIds:["nlp-engineer","data-scientist","machine-learning-engineer"],roadmapSkillIds:["python","nlp","scikit-learn","pandas","python-data-science"],domain:"AI / NLP",category:"Text Analytics",difficulty:"beginner",projectType:"fundamental",complexity:{architecture:"low",coding:"medium",ai:"medium",database:"low",deployment:"low"},stack:["Python","scikit-learn","Pandas","FastAPI"],skills:["Text preprocessing","TF-IDF / embeddings","Classification","Evaluation","Serving"],prerequisites:["Python","Pandas","Basic ML concepts"],tags:["nlp","sentiment","classification","text"],recommended:!0,prerequisiteSlugs:["ml-prediction-system"],nextSlugs:["document-intelligence-platform"],doc:`## 1. Project Title
Sentiment Analysis System

## 2. Project Summary
Users paste (or submit) text — reviews, tweets, support tickets — and the system returns a sentiment label (positive / neutral / negative) with confidence. You build a real NLP pipeline: text cleaning, feature extraction (TF-IDF or word vectors), a trained classifier and a FastAPI endpoint with a small web form.

## 3. Problem Statement
Organizations drown in unstructured text. Knowing whether feedback is positive or negative at scale is the first step toward acting on it — but doing it by hand does not scale.

## 4. What You Will Build
- A text-cleaning + preprocessing module
- A feature extractor (TF-IDF, later word embeddings)
- A trained classifier (logistic regression → linear SVM → optionally a small neural net)
- A REST API: POST /api/predict → {label, confidence}
- A minimal web UI + batch CSV evaluation script

## 5. Learning Objectives
- Clean and normalize noisy text correctly
- Understand TF-IDF and why stopwords/lemmatization matter
- Train and honestly evaluate a text classifier
- Serve a model behind a real API

## 6. Prerequisites
Required: Python, pandas, basic classification concepts. Recommended: scikit-learn, basic NLP vocabulary. Optional: an embeddings API.

## 7. Features
Core: predict endpoint, cleaning pipeline, confidence scores, batch CSV scorer.
Advanced: class probability breakdown, per-label examples, streaming UI.
Optional: domain-specific re-training command.
Future: transformer-based model, active learning.

## 8. User Flow
\`\`\`
Text input → Clean → Vectorize → Model.predict_proba → {label, confidence} → UI
\`\`\`

## 9. System Architecture
\`\`\`
Browser form → API (FastAPI) → PreprocessService → Vectorizer → Classifier → JSON
                                          ↓
                                   Model file (joblib)
\`\`\`

## 10. Component Architecture
TextCleaner, VectorizerWrapper, ModelRegistry, PredictService, EvalRunner, API router.

## 11. Database Architecture
predictions (id, text_hash, label, confidence, created_at) — an audit log. Optional: a labeled_examples table for future re-training.

## 12. API Architecture
POST /api/predict (text → {label, confidence}) · POST /api/predict/batch (CSV → scores) · GET /api/model/info (classes, metrics).

## 13. AI/ML Architecture
Text → lowercase/tokenize → TF-IDF (train-time fit, never refit at inference) → classifier → softmax probabilities. Evaluate with accuracy + per-class precision/recall on a held-out split.

## 14. Technology Stack
scikit-learn — fast, explainable classic NLP models. Pandas — data. joblib — persistence. FastAPI — serving. React or a simple HTML form — UI.

## 15. Development Phases
Phase 1: dataset + cleaning. Phase 2: features + baseline. Phase 3: tuned classifier + eval. Phase 4: persist + API. Phase 5: UI + batch scorer. Phase 6: tests + deploy.

## 16. Task Breakdown
- [ ] Collect a labeled sentiment dataset (e.g. reviews)
- [ ] Build the text cleaning pipeline
- [ ] Implement TF-IDF vectorization
- [ ] Train a baseline classifier
- [ ] Evaluate with per-class metrics
- [ ] Persist the model
- [ ] Build the predict API
- [ ] Build the web form UI
- [ ] Add the batch CSV evaluator
- [ ] Write tests and deploy

## 17. Testing Strategy
Unit: cleaning edge cases (emoji, punctuation, HTML). Eval: holdout accuracy, per-class F1. API: golden tests with known texts.

## 18. Deployment Architecture
API + model on a small server (Render/Fly). Env: MODEL_PATH. Cache the model in memory at startup.

## 19. Security Considerations
Cap input length, rate-limit predict, sanitize error messages, validate file uploads in batch mode.

## 20. MVP Definition
MVP: TF-IDF + logistic regression + predict API + form. V2: SVM + batch scorer. V3: embeddings model. Production: retraining pipeline, drift monitoring.

## 21. Career Relevance
NLP Engineer, Data Scientist, ML Engineer. Skills: text preprocessing, TF-IDF, classification, evaluation, model serving.`},{id:"p-document-intelligence",slug:"document-intelligence-platform",title:"Document Intelligence Platform",description:"Upload PDFs and ask questions grounded in their content — parsing, chunking, embeddings, retrieval and cited answers at production quality.",careerIds:["ai-engineer","nlp-engineer","backend-developer","ai-product-engineer"],roadmapSkillIds:["python","fastapi","vector-databases","llm-development","prompt-engineering","postgresql"],domain:"AI / NLP",category:"RAG & Knowledge",difficulty:"advanced",projectType:"real-world",complexity:{architecture:"high",coding:"high",ai:"high",database:"high",deployment:"high"},stack:["React","FastAPI","pgvector","PostgreSQL","Embeddings API","LLM API","Worker queue"],skills:["PDF parsing","Chunking strategies","Hybrid retrieval","Reranking","Citation generation","Evaluation"],prerequisites:["Python","REST APIs","RAG fundamentals","SQL"],tags:["rag","documents","pdf","enterprise","retrieval"],featured:!0,recommended:!0,prerequisiteSlugs:["rag-application"],nextSlugs:["distributed-rag-platform","llm-evaluation-harness"],doc:`## 1. Project Title
Document Intelligence Platform

## 2. Project Summary
An enterprise-grade version of "chat with your documents": users upload PDFs and text files, the system parses, chunks and embeds them, then answers questions with retrieved passages, citations and confidence. Where the RAG Application template is a learning project, this one is built like a product — background ingestion, metadata filters, reranking and an eval suite.

## 3. Problem Statement
Teams have thousands of PDFs (contracts, manuals, policies) and no fast way to query them. Generic LLMs hallucinate and know nothing about private content.

## 4. What You Will Build
- Upload + background ingestion pipeline (queue, retries, status)
- PDF/text parsing with layout awareness
- Configurable chunking (fixed-size with overlap + section-aware)
- Vector index (pgvector) with metadata filters
- Hybrid retrieval (vector + keyword) with reranking
- Grounded answer generation with citations
- An evaluation suite of golden Q&A pairs

## 5. Learning Objectives
- Design a robust ingestion pipeline with retries and idempotency
- Compare chunking strategies on real retrieval quality
- Implement hybrid search and simple reranking
- Build and run an offline evaluation set

## 6. Prerequisites
Required: Python, REST APIs, RAG concepts, SQL. Recommended: async Python, vector database basics.

## 7. Features
Core: upload, ingest status, Q&A with citations, document list/delete.
Advanced: metadata filters, hybrid search, reranking, confidence scores.
Optional: document versioning, per-document ACL.
Future: real-time re-indexing, feedback loop, multi-document synthesis.

## 8. User Flow
\`\`\`
Upload PDF → Queue → Parse → Chunk → Embed → Index (status: ingesting → ready)
Ask question → Retrieve (vector + keyword) → Rerank → LLM → Answer + citations
\`\`\`

## 9. System Architecture
\`\`\`
Frontend → API (FastAPI)
  ├── Ingest Service (worker queue) → Parser → Chunker → Embeddings → pgvector
  └── Query Service → Hybrid Retriever → Reranker → LLM → Answer
\`\`\`

## 10. Component Architecture
IngestService, PdfParser, Chunker, VectorStore, HybridRetriever, Reranker, Generator, EvalSuite, DocumentService.

## 11. Database Architecture
documents (id, name, status, size, created_at); chunks (id, document_id FK, content, embedding vector, metadata jsonb, position); HNSW index on embedding; GIN index on metadata. Index on documents(status).

## 12. API Architecture
POST /api/documents (multipart) · GET /api/documents · GET /api/documents/:id/status · POST /api/documents/:id/reindex · DELETE /api/documents/:id · POST /api/chat (question → answer + citations) · POST /api/chat/feedback.

## 13. AI/ML Architecture
Query → embed → vector search (top 50) + keyword search (top 50) → merge/dedupe → rerank (cross-encoder or LLM judge) → top-k → prompt with chunks + "cite [n]" instructions → grounded answer. Evaluation: golden set of 50+ Q&A pairs, scored by recall@k and answer correctness.

## 14. Technology Stack
FastAPI — async API. pgvector — vector search in Postgres (one database, no extra infra). Redis/queue — background ingestion. Embeddings + LLM APIs. React — UI.

## 15. Development Phases
Phase 1: upload + status. Phase 2: parsing + chunking. Phase 3: embeddings + index. Phase 4: hybrid retrieval + rerank. Phase 5: generation + citations. Phase 6: eval suite. Phase 7: hardening + deploy.

## 16. Task Breakdown
- [ ] Build upload API with multipart handling
- [ ] Implement PDF parser (text + layout)
- [ ] Implement configurable chunker
- [ ] Embed and store chunks in pgvector
- [ ] Implement vector + keyword hybrid retrieval
- [ ] Add metadata filters
- [ ] Add reranking step
- [ ] Generate answers with citations
- [ ] Build the eval suite (golden Q&A)
- [ ] Add ingestion retries and status UI
- [ ] Write tests and deploy

## 17. Testing Strategy
Unit: chunker, parser edge cases. Integration: ingest → retrieve round-trip. Eval: recall@k, citation correctness. Security: prompt-injection attempts inside documents must not leak instructions.

## 18. Deployment Architecture
API + worker (separate process) + Postgres(pgvector) + object storage for originals. Env: EMBEDDING_API_KEY, LLM_API_KEY, DATABASE_URL, QUEUE_URL. Retry with exponential backoff; DLQ for poisoned documents.

## 19. Security Considerations
File type + size validation, virus scan hook, per-document access control, prompt-injection hardening, rate limits, PII redaction policy.

## 20. MVP Definition
MVP: plain-text upload → chunk → embed → Q&A with one citation. V2: PDFs + status + delete. V3: hybrid search + rerank + filters. Production: ACLs, evals, monitoring, feedback loop.

## 21. Career Relevance
AI Engineer, NLP Engineer, AI Product Engineer, Backend Engineer. Skills: RAG at scale, retrieval quality, evaluation, async systems.`},{id:"p-object-detection",slug:"object-detection-system",title:"Object Detection System",description:"Detect and localize objects in images with a trained detector — dataset prep, transfer learning, inference and a live web demo.",careerIds:["computer-vision-engineer","deep-learning-engineer","machine-learning-engineer"],roadmapSkillIds:["python","pytorch","tensorflow","opencv","deep-learning"],domain:"Machine Learning",category:"Computer Vision",difficulty:"advanced",projectType:"integration",complexity:{architecture:"high",coding:"high",ai:"high",database:"low",deployment:"high"},stack:["Python","PyTorch","OpenCV","FastAPI","React","ONNX"],skills:["Bounding-box labeling","Detection models (YOLO/SSD)","Anchor/box decoding","NMS","mAP evaluation","Inference serving"],prerequisites:["Python","PyTorch","CNN concepts","The Computer Vision Classifier project"],tags:["cv","object-detection","yolo","pytorch","deep-learning"],featured:!0,recommended:!0,prerequisiteSlugs:["computer-vision-classifier"],nextSlugs:[],doc:`## 1. Project Title
Object Detection System

## 2. Project Summary
A web app where users upload an image and get bounding boxes with class labels and confidence (e.g. cars, people, defects). You prepare a labeled dataset, fine-tune a detection model (YOLO-style or SSD with a pretrained backbone), export to ONNX and serve with a live demo. Detection is the natural step up from classification.

## 3. Problem Statement
Classification says "a car is in this image"; detection says where. Real systems — autonomous driving, inspection, surveillance — need localization with confidence.

## 4. What You Will Build
- Labeled dataset (COCO subset or custom) with bounding boxes
- Augmentation pipeline (flip, scale, mosaic)
- Fine-tuned detector (YOLO/SSD with pretrained backbone)
- Training loop: anchors, losses, LR schedule
- Post-processing: NMS, confidence thresholding
- Evaluation: mAP@0.5, precision/recall curves
- ONNX export + inference service
- Web demo: upload → boxes drawn on image

## 5. Learning Objectives
- Prepare and augment detection datasets
- Understand anchor boxes, losses and NMS
- Train a detector that actually localizes
- Evaluate honestly with mAP

## 6. Prerequisites
Required: Python, PyTorch, CNN concepts. Recommended: the Computer Vision Classifier project.

## 7. Features
Core: dataset, training, NMS, mAP, inference API, demo UI.
Advanced: transfer from COCO weights, confidence tuning.
Optional: video inference, tracker.
Future: instance segmentation, edge deployment.

## 8. User Flow
\`\`\`
Label images → augment → train (backbone + head) → evaluate (mAP) → export ONNX → upload → detect → boxes + confidences
\`\`\`

## 9. System Architecture
\`\`\`
Dataset → Trainer (PyTorch) → checkpoints → Evaluator (mAP) → ONNX export → Inference API (ONNX Runtime) → Web demo
\`\`\`

## 10. Component Architecture
DatasetBuilder, Augmentor, DetectorModel, Trainer, Nms, Evaluator, OnnxExporter, InferenceService, DemoUi.

## 11. Database Architecture
predictions (id, image_path, boxes jsonb, classes, confidences, ts) — an inference log table.

## 12. API Architecture
POST /api/detect (multipart image → {boxes, classes, scores}) · GET /api/model/info (classes, mAP).

## 13. AI/ML Architecture
Image → resize → backbone features → detection head (boxes + classes) → decode anchors → NMS → boxes. Training: composite loss (localization + classification), mAP on validation; ONNX for CPU serving.

## 14. Technology Stack
PyTorch — training. OpenCV — preprocessing + drawing. ONNX Runtime — serving. FastAPI — API. React — demo.

## 15. Development Phases
Phase 1: dataset + labels. Phase 2: augmentation. Phase 3: model + training. Phase 4: NMS + evaluation. Phase 5: ONNX export. Phase 6: API + demo. Phase 7: tuning + deploy.

## 16. Task Breakdown
- [ ] Build labeled detection dataset
- [ ] Build augmentation pipeline
- [ ] Set up detector with pretrained backbone
- [ ] Train with proper losses + schedule
- [ ] Implement NMS
- [ ] Evaluate with mAP + PR curves
- [ ] Export to ONNX
- [ ] Build detection API
- [ ] Build web demo with drawn boxes
- [ ] Tune confidence threshold + deploy

## 17. Testing Strategy
Eval: mAP@0.5 on held-out set; per-class AP. API: golden image → expected boxes. Demo: upload → boxes render correctly. Edge: no-object images produce empty results (threshold).

## 18. Deployment Architecture
Inference API + ONNX model (CPU-friendly) + object storage. Env: MODEL_PATH, THRESHOLD. Cache model in memory; batch for throughput.

## 19. Security Considerations
Validate uploads, cap image size, rate-limit detect, sanitize filenames.

## 20. MVP Definition
MVP: 3-5 classes, trained detector, NMS, detect API. V2: mAP + confidence tuning. V3: video inference + tracker. Production: quantization, edge deployment.

## 21. Career Relevance
Computer Vision Engineer, Deep Learning Engineer, ML Engineer. Skills: detection models, anchors, NMS, mAP, ONNX serving.`},{id:"p-time-series",slug:"time-series-forecasting",title:"Time-Series Forecasting Platform",description:"Forecast sales, demand or metrics from historical data — ETS/ARIMA baselines, feature engineering and honest walk-forward evaluation.",careerIds:["data-scientist","machine-learning-engineer","data-analyst","research-scientist"],roadmapSkillIds:["python","pandas","numpy","scikit-learn","python-data-science","matplotlib"],domain:"Machine Learning",category:"Time Series",difficulty:"intermediate",projectType:"real-world",complexity:{architecture:"medium",coding:"medium",ai:"high",database:"medium",deployment:"medium"},stack:["Python","Pandas","statsmodels","scikit-learn","FastAPI","PostgreSQL"],skills:["Time-series analysis","Seasonality/decomposition","ARIMA & ETS","Walk-forward validation","Forecast serving"],prerequisites:["Python","Pandas","Basic statistics"],tags:["time-series","forecasting","statistics","demand"],recommended:!0,prerequisiteSlugs:["ml-prediction-system"],nextSlugs:["fraud-detection-system","mlops-training-pipeline"],doc:`## 1. Project Title
Time-Series Forecasting Platform

## 2. Project Summary
Users upload historical series (daily sales, website traffic, sensor readings), the platform decomposes it (trend/seasonality/residual), trains baseline and tuned forecasting models, and serves point forecasts with confidence intervals through an API and dashboard.

## 3. Problem Statement
Businesses plan inventory, staffing and budgets on guesses. A reproducible forecasting pipeline turns history into a defensible prediction.

## 4. What You Will Build
- Data loading + resampling + missing-value handling
- Decomposition and stationarity checks (ADF test)
- Baseline models: naive, seasonal naive, ETS
- ARIMA/SARIMA + a gradient-boosting model with lag features
- Walk-forward evaluation with error metrics (MAE, RMSE, MAPE)
- Forecast API + dashboard with prediction intervals

## 5. Learning Objectives
- Treat time series correctly (no random train/test splits)
- Diagnose trend/seasonality/stationarity
- Compare statistical vs ML forecasts honestly
- Present uncertainty with confidence intervals

## 6. Prerequisites
Required: Python, pandas, statistics basics. Recommended: scikit-learn, linear regression intuition.

## 7. Features
Core: upload CSV, decomposition plot, baseline + SARIMA forecast, walk-forward metrics.
Advanced: gradient boosting with lag/rolling features, prediction intervals.
Optional: anomaly overlay, multi-series comparison.
Future: deep learning (LSTM/Transformer) as an ensemble member.

## 8. User Flow
\`\`\`
Upload series → Resample/Clean → Decompose → Fit models → Walk-forward eval → Forecast + intervals
\`\`\`

## 9. System Architecture
\`\`\`
Frontend → API → ForecastService → model registry (joblib) → PostgreSQL (series + forecasts)
                          └→ training job (offline, scheduled)
\`\`\`

## 10. Component Architecture
SeriesLoader, Resampler, Decomposer, ModelFactory, WalkForwardEvaluator, ForecastService, Storage.

## 11. Database Architecture
series (id, name, frequency); observations (series_id FK, ts, value, PK(series_id, ts)); forecasts (series_id, horizon, value, lower, upper, model, created_at).

## 12. API Architecture
POST /api/series (upload) · GET /api/series/:id · POST /api/series/:id/forecast?horizon=30 · GET /api/series/:id/decomposition · GET /api/series/:id/metrics.

## 13. AI/ML Architecture
History → resample → ADF test → differencing (if needed) → SARIMA fit; separately, lag/rolling feature matrix → gradient boosting. Walk-forward: refit on expanding window, score each step, average errors. Final forecast = best model with 80% intervals.

## 14. Technology Stack
statsmodels — SARIMA/ETS. scikit-learn — feature-based model. Pandas — resampling. FastAPI — serving. PostgreSQL — storage. Matplotlib/Recharts — plots.

## 15. Development Phases
Phase 1: loader + cleaning. Phase 2: decomposition + tests. Phase 3: baselines. Phase 4: SARIMA + ML model. Phase 5: walk-forward eval. Phase 6: API + dashboard. Phase 7: deploy.

## 16. Task Breakdown
- [ ] Build CSV loader with frequency detection
- [ ] Handle missing values and outliers
- [ ] Implement decomposition + ADF test
- [ ] Implement naive + seasonal-naive baselines
- [ ] Fit SARIMA with auto order selection
- [ ] Build gradient-boosting model with lag features
- [ ] Implement walk-forward evaluation
- [ ] Build forecast API with intervals
- [ ] Build dashboard with plots
- [ ] Write tests and deploy

## 17. Testing Strategy
Unit: resampling, metric math. Eval: walk-forward MAPE vs baselines. API: forecast endpoint returns sensible ranges. Regression: model file versioning.

## 18. Deployment Architecture
Offline training job (cron) + API service + Postgres. Env: DATABASE_URL, MODEL_DIR. Retrain on schedule; serve latest model artifact.

## 19. Security Considerations
Validate CSV schema, cap upload size, rate-limit forecast, sanitize series names.

## 20. MVP Definition
MVP: upload → decompose → naive + SARIMA → forecast chart. V2: ML model + intervals. V3: multi-series + anomalies. Production: retraining pipeline, drift alerts.

## 21. Career Relevance
Data Scientist, ML Engineer, Data Analyst. Skills: time-series analysis, walk-forward validation, forecasting, serving.`},{id:"p-fraud-detection",slug:"fraud-detection-system",title:"Fraud Detection System",description:"Detect fraudulent transactions with an imbalanced-data ML pipeline — resampling, threshold tuning, explainability and a review queue.",careerIds:["machine-learning-engineer","data-scientist","cybersecurity-analyst"],roadmapSkillIds:["python","pandas","scikit-learn","fastapi","python-data-science"],domain:"Machine Learning",category:"Risk & Security ML",difficulty:"advanced",projectType:"real-world",complexity:{architecture:"medium",coding:"high",ai:"high",database:"medium",deployment:"high"},stack:["Python","scikit-learn","Pandas","FastAPI","PostgreSQL","Redis"],skills:["Imbalanced classification","Precision/recall tuning","Threshold optimization","Model explainability","Real-time scoring"],prerequisites:["Python","Pandas","Classification concepts","SQL"],tags:["fraud","security","imbalanced-data","ml","risk"],featured:!0,recommended:!0,prerequisiteSlugs:["ml-prediction-system","recommendation-system"],nextSlugs:["mlops-training-pipeline","model-monitoring-platform"],doc:`## 1. Project Title
Fraud Detection System

## 2. Project Summary
A transaction scoring service: each transaction is evaluated in real time by a model trained on historical transactions, flagged transactions land in a review queue, and analysts confirm or dismiss them — creating a feedback loop that retrains the model.

## 3. Problem Statement
Fraud is rare (often <1% of transactions) but expensive. Naive accuracy is meaningless when 99.5% of cases are legitimate — you must optimize for catching fraud without drowning reviewers in false alarms.

## 4. What You Will Build
- Imbalanced dataset handling (undersample/oversample, class weights)
- Feature engineering (amount velocity, merchant history, time-of-day)
- Gradient-boosting classifier with tuned decision threshold
- Real-time scoring API with risk score + top contributing features
- Analyst review queue + feedback capture
- Scheduled retraining on confirmed labels

## 5. Learning Objectives
- Work with imbalanced data honestly (no accuracy-trap)
- Tune thresholds with precision/recall and business cost
- Explain individual predictions (SHAP-style contributions)
- Close the loop: model → review → labels → retrain

## 6. Prerequisites
Required: Python, pandas, classification concepts. Recommended: gradient boosting, SQL.

## 7. Features
Core: scoring API, review queue, threshold tuning, feature importance.
Advanced: per-prediction explanations, drift stats, batch backtest.
Optional: rule layer (velocity limits) in front of the model.
Future: real-time streaming features, adversarial retraining.

## 8. User Flow
\`\`\`
Transaction → Feature builder → Model.score → risk score → above threshold? → Review queue
Analyst verdict → label stored → periodic retrain job
\`\`\`

## 9. System Architecture
\`\`\`
Payment events → FeatureService → ScoringService (model) → Decision (pass/review)
                                          ↓                    ↓
                                     Model artifact       Review queue → labels → retrain job
\`\`\`

## 10. Component Architecture
FeatureBuilder, Scorer, ThresholdPolicy, ReviewApi, LabelStore, RetrainJob, ModelRegistry.

## 11. Database Architecture
transactions (id, amount, merchant, ts, features jsonb); scores (transaction_id FK, risk_score, decision, model_version); reviews (score_id FK, analyst_verdict, ts) — labels feed retraining.

## 12. API Architecture
POST /api/score (transaction → {risk, decision, features}) · GET /api/reviews?status=pending · POST /api/reviews/:id (verdict) · GET /api/model/info (version, threshold, metrics).

## 13. AI/ML Architecture
Features → scaled → boosted trees (XGBoost/LightGBM) → probability → threshold policy → decision. Optimize threshold against a cost matrix (false negative cost >> false positive). Evaluate with precision@k, recall@k and AUC on a time-split test set — never random split (leakage!).

## 14. Technology Stack
XGBoost/LightGBM — best-in-class tabular. Pandas — features. FastAPI — low-latency scoring. PostgreSQL — store + review queue. Redis — caching features.

## 15. Development Phases
Phase 1: dataset + EDA. Phase 2: features. Phase 3: model + threshold. Phase 4: scoring API. Phase 5: review queue UI. Phase 6: retrain loop. Phase 7: deploy + monitor.

## 16. Task Breakdown
- [ ] Load transactions dataset and inspect class balance
- [ ] Engineer features (velocity, merchant history, time)
- [ ] Split by time (no random split)
- [ ] Train gradient boosting with class weights
- [ ] Tune decision threshold with cost matrix
- [ ] Evaluate with precision@k + AUC
- [ ] Build scoring API
- [ ] Build review queue + verdict capture
- [ ] Implement scheduled retraining
- [ ] Write tests and deploy

## 17. Testing Strategy
Unit: feature builder consistency. Eval: time-split AUC, precision@k, simulated cost. API: latency budget (<100ms p95). Integration: score → review → retrain round-trip.

## 18. Deployment Architecture
Scoring API (horizontal scale) + Postgres + scheduled retrain job (cron/airflow). Env: DATABASE_URL, MODEL_PATH, THRESHOLD. Warm model in memory; load-test under peak transaction rate.

## 19. Security Considerations
Rate-limit scoring, audit every decision, protect reviewer access, avoid leaking features into logs, PII minimization.

## 20. MVP Definition
MVP: score API + threshold + review queue. V2: explanations + backtest. V3: retrain loop + drift stats. Production: streaming features, adversarial monitoring.

## 21. Career Relevance
ML Engineer, Data Scientist, Cybersecurity Analyst. Skills: imbalanced ML, precision/recall, explainability, real-time scoring, MLOps.`},{id:"p-mlops-pipeline",slug:"mlops-training-pipeline",title:"MLOps Training Pipeline",description:"Reproducible model training: versioned data, experiment tracking, containerized training and a model registry with promotion to production.",careerIds:["mlops-engineer","machine-learning-engineer","devops-engineer"],roadmapSkillIds:["mlops","docker","python","ci-cd","python-data-science"],domain:"MLOps",category:"ML Infrastructure",difficulty:"advanced",projectType:"industry",complexity:{architecture:"high",coding:"medium",ai:"medium",database:"medium",deployment:"high"},stack:["Python","Docker","MLflow","GitHub Actions","S3","PostgreSQL"],skills:["Experiment tracking","Data versioning","Reproducibility","Model registry","CI/CD for ML"],prerequisites:["Python","Docker basics","A trained model you can retrain","Git"],tags:["mlops","pipeline","mlflow","docker","ci-cd"],recommended:!0,prerequisiteSlugs:["ml-prediction-system","ci-cd-pipeline"],nextSlugs:["model-monitoring-platform","distributed-rag-platform"],doc:`## 1. Project Title
MLOps Training Pipeline

## 2. Project Summary
Take an existing training script (e.g. your ML Prediction System) and industrialize it: data is versioned, every run is tracked with metrics and artifacts, training runs in a container on a schedule or trigger, and only models that pass validation are promoted to the registry and served.

## 3. Problem Statement
"Works on my machine" is the #1 ML failure. Untracked data, unlogged runs and manual model copying make results unreproducible and rollbacks impossible.

## 4. What You Will Build
- Data versioning (hash/register datasets, DVC-style or S3 + manifest)
- Experiment tracking (MLflow: params, metrics, artifacts per run)
- Dockerized training job with pinned dependencies
- CI pipeline: lint, unit tests, then train on trigger
- Model registry with stages (staging → production)
- Validation gate: only models beating the current champion get promoted
- A small API serving the promoted model with version info

## 5. Learning Objectives
- Make any ML experiment reproducible
- Track experiments so comparisons are honest
- Automate training and model promotion with CI
- Roll back a bad model safely

## 6. Prerequisites
Required: Python, Git, Docker basics, an existing training script. Recommended: CI/CD concepts.

## 7. Features
Core: dataset registration, MLflow tracking, Docker job, registry + stages.
Advanced: validation gate vs champion, automatic retraining trigger.
Optional: drift checks on promotion, A/B shadow serving.
Future: feature store, multi-step DAG.

## 8. User Flow
\`\`\`
Code push → CI (lint + tests) → Train job (docker) → Metrics logged → Validation gate → Promote → Serve
\`\`\`

## 9. System Architecture
\`\`\`
Git → GitHub Actions → build image → run training (params, dataset hash)
  → MLflow tracking server → registry → validation → serve (FastAPI + model file)
\`\`\`

## 10. Component Architecture
DatasetRegistry, Trainer (dockerized), MlflowClient, Validator, RegistryPromoter, ServingApi, ConfigStore.

## 11. Database Architecture
MLflow backend: experiments, runs, params, metrics, artifacts (metadata in SQLite/Postgres, artifacts in S3). No custom schema needed.

## 12. API Architecture
CI webhook triggers training · GET /api/model/active (current champion + metrics) · POST /api/predict (served model) · GET /api/runs (experiment history).

## 13. AI/ML Architecture
dataset_hash + params → training run → metrics (val loss, F1) → compare to champion → promote if better. Everything about the run is logged — that is the point of the project.

## 14. Technology Stack
MLflow — tracking + registry. Docker — reproducible environment. GitHub Actions — automation. S3 — artifacts. FastAPI — serving.

## 15. Development Phases
Phase 1: Dockerize training. Phase 2: MLflow tracking. Phase 3: dataset registry. Phase 4: CI pipeline. Phase 5: validation gate + registry stages. Phase 6: serving + docs.

## 16. Task Breakdown
- [ ] Dockerize the training script with pinned deps
- [ ] Add MLflow tracking (params, metrics, artifacts)
- [ ] Implement dataset registration with content hash
- [ ] Create CI workflow (lint, tests, build image)
- [ ] Add train-on-trigger job
- [ ] Implement validation gate vs champion
- [ ] Add registry stages (staging/production)
- [ ] Serve promoted model with version endpoint
- [ ] Test a full retrain + promotion round-trip
- [ ] Document the pipeline

## 17. Testing Strategy
Unit: validation gate logic. Integration: push → train → promote end-to-end in CI. Eval: champion comparison on a fixed eval set. DR: restore a previous champion.

## 18. Deployment Architecture
GitHub Actions runners + MLflow server + S3 + serving API. Env: MLFLOW_TRACKING_URI, S3 creds, REGISTRY_STAGE. Secrets in CI, never in images.

## 19. Security Considerations
Restrict registry promotion to CI, scan container images, secret management, audit promotion events.

## 20. MVP Definition
MVP: dockerized train + MLflow + manual promote. V2: CI automation + validation gate. V3: scheduled retraining + drift checks. Production: multi-step DAG, feature store.

## 21. Career Relevance
MLOps Engineer, ML Engineer, DevOps Engineer. Skills: experiment tracking, containerization, CI/CD for ML, model registry, reproducibility.`},{id:"p-model-monitoring",slug:"model-monitoring-platform",title:"Model Monitoring Platform",description:"Watch production models for drift, data quality and performance degradation — dashboards, alerts and automated retraining triggers.",careerIds:["mlops-engineer","site-reliability-engineer","machine-learning-engineer"],roadmapSkillIds:["mlops","docker","python","python-data-science","linux"],domain:"MLOps",category:"ML Infrastructure",difficulty:"expert",projectType:"industry",complexity:{architecture:"high",coding:"high",ai:"high",database:"high",deployment:"high"},stack:["Python","FastAPI","PostgreSQL","Prometheus-style metrics","Docker","React"],skills:["Drift detection","Data quality checks","SLOs","Alerting","Scheduled jobs","Root-cause analysis"],prerequisites:["MLOps concepts","Python","Docker","A model in production to monitor"],tags:["mlops","monitoring","drift","sre","alerting"],featured:!0,prerequisiteSlugs:["mlops-training-pipeline"],nextSlugs:["distributed-rag-platform"],doc:`## 1. Project Title
Model Monitoring Platform

## 2. Project Summary
A monitoring service that ingests live model predictions and ground-truth feedback, computes drift and quality metrics on a schedule, surfaces them on a dashboard and fires alerts when SLOs are breached — closing the loop with an automatic retraining trigger.

## 3. Problem Statement
Models decay silently: data drifts, features break, and accuracy erodes weeks before anyone notices. By the time a bug surfaces in user metrics, real damage is done.

## 4. What You Will Build
- Prediction + feedback ingestion API
- Scheduled drift jobs (PSI/KS on feature distributions, prediction drift)
- Data quality checks (missing rates, out-of-range, schema drift)
- Performance evaluation when labels arrive (delayed feedback)
- Dashboard with time-series of all metrics
- Alert rules with thresholds + paging
- Retraining trigger webhook into your MLOps pipeline

## 5. Learning Objectives
- Define and measure model SLOs
- Detect data and concept drift statistically
- Build alerting that fires on signal, not noise
- Automate the monitor → retrain loop

## 6. Prerequisites
Required: Python, Docker, statistics basics, an ML system you own. Recommended: MLOps pipeline (the Training Pipeline project).

## 7. Features
Core: ingestion, drift jobs, quality checks, dashboard, alerts.
Advanced: delayed-label evaluation, alert deduplication, retrain trigger.
Optional: shadow comparisons between model versions.
Future: root-cause analysis, auto-rollback.

## 8. User Flow
\`\`\`
Predictions + labels → Ingest API → scheduled jobs compute metrics → dashboard
  → alert rule breached → notification → retrain webhook → new model
\`\`\`

## 9. System Architecture
\`\`\`
Model service → Ingestion API → metrics DB (Postgres)
                         → Scheduler (drift/quality jobs) → dashboard (React)
                         → AlertEngine → notifications → retrain trigger
\`\`\`

## 10. Component Architecture
IngestService, DriftDetector, QualityChecker, LabelJoiner, MetricStore, AlertEngine, DashboardApi, RetrainHook.

## 11. Database Architecture
predictions (id, model_version, features jsonb, prediction, ts); labels (prediction_id FK, actual, ts); daily_metrics (model_version, metric, value, window); alerts (rule, severity, status, ts).

## 12. API Architecture
POST /api/ingest/prediction · POST /api/ingest/label · GET /api/metrics?model=&window= · GET /api/dashboard/summary · POST /api/alerts (rule config) · POST /api/retrain (trigger webhook).

## 13. AI/ML Architecture
Baseline distribution (training data) vs live distribution → PSI (features), KS test (scores). Label delay → offline join → accuracy drift. Alert rules: threshold + min duration (avoid flapping). Retrain when drift or accuracy breaches for N consecutive windows.

## 14. Technology Stack
FastAPI — ingestion + APIs. PostgreSQL — metrics store. Celery/cron — scheduled jobs. React — dashboard. Prometheus-style counters — infra health.

## 15. Development Phases
Phase 1: ingestion. Phase 2: metric computation jobs. Phase 3: dashboard. Phase 4: alert engine. Phase 5: retrain trigger. Phase 6: hardening + deploy.

## 16. Task Breakdown
- [ ] Build prediction/label ingestion API
- [ ] Store metrics in time-series-friendly schema
- [ ] Implement PSI drift detection
- [ ] Implement data quality checks
- [ ] Implement delayed-label evaluation
- [ ] Build dashboard with metric charts
- [ ] Build alert rules engine
- [ ] Add notification + deduplication
- [ ] Add retrain trigger webhook
- [ ] Test the full loop and deploy

## 17. Testing Strategy
Unit: drift math against synthetic shifts. Integration: ingest → job → metric → alert. Chaos: simulate a data outage → alert fires. E2E: breached SLO → retrain triggered.

## 18. Deployment Architecture
Ingest + workers + Postgres + dashboard behind auth. Env: DATABASE_URL, ALERT_WEBHOOK_URL, RETRAIN_URL. Run jobs on a schedule with backfill capability.

## 19. Security Considerations
Authenticate ingestion, protect the dashboard, validate payloads, alert on ingestion failure too (silence is a signal).

## 20. MVP Definition
MVP: ingest + drift job + dashboard. V2: quality checks + alerts. V3: label eval + retrain trigger. Production: root-cause analysis, auto-rollback.

## 21. Career Relevance
MLOps Engineer, SRE, ML Engineer. Skills: drift detection, SLOs, alerting, scheduled data jobs, production ML ownership.`},{id:"p-distributed-rag",slug:"distributed-rag-platform",title:"Distributed RAG Platform",description:"A horizontally scalable RAG service: sharded vector index, worker-based ingestion, caching and an eval-gated release process. The AI capstone.",careerIds:["ai-engineer","mlops-engineer","backend-developer","ai-agent-developer"],roadmapSkillIds:["python","fastapi","vector-databases","docker","redis","llm-development","mlops"],domain:"AI / NLP",category:"RAG & Knowledge",difficulty:"expert",projectType:"capstone",complexity:{architecture:"high",coding:"high",ai:"high",database:"high",deployment:"high"},stack:["Python","FastAPI","pgvector/Qdrant","Redis","Docker","Kubernetes","LLM API"],skills:["Horizontal scaling","Sharded retrieval","Caching","Backpressure","Eval-gated deploys","Kubernetes"],prerequisites:["RAG fundamentals","Python","Docker","Distributed systems basics"],tags:["rag","scaling","kubernetes","capstone","system-design"],featured:!0,recommended:!0,prerequisiteSlugs:["rag-application","document-intelligence-platform","mlops-training-pipeline"],nextSlugs:[],doc:`## 1. Project Title
Distributed RAG Platform

## 2. Project Summary
The capstone for AI engineers: take your RAG application and make it production-scale. Multiple API replicas behind a load balancer, ingestion decoupled onto worker pods, a sharded vector index, response caching, and an evaluation suite that gates every prompt or model change before release.

## 3. Problem Statement
A single-process RAG app fails the moment usage grows: ingestion blocks queries, the index outgrows one node, and prompt changes ship without evidence.

## 4. What You Will Build
- Stateless query API (scales horizontally)
- Separate ingestion workers with a queue (backpressure, retries)
- Vector index sharding (hash by document) with read replicas
- Response + embedding caching (Redis)
- Rate limiting and per-tenant isolation
- Eval suite (golden set) run in CI; deploys gated on recall@k + answer quality
- Helm/K8s manifests + load tests

## 5. Learning Objectives
- Decouple ingestion from querying
- Shard and replicate a vector index
- Cache without serving stale embeddings
- Gate AI changes with an automated eval suite

## 6. Prerequisites
Required: RAG experience, Docker, Kubernetes basics. Recommended: the Document Intelligence Platform project first.

## 7. Features
Core: stateless API, worker ingestion, sharded index, caching, evals in CI.
Advanced: per-tenant sharding, semantic cache, circuit breakers on LLM calls.
Optional: canary deploys, shadow prompts.
Future: multi-region, hybrid index federation.

## 8. User Flow
\`\`\`
Upload → queue → worker → chunk/embed → shard index (ready)
Query → LB → API replica → cache? → retrieve (sharded) → rerank → LLM → answer
\`\`\`

## 9. System Architecture
\`\`\`
            ┌────────────── LB ──────────────┐
            ↓                                ↓
      Query API replicas               Ingest workers
            ↓                                ↓
       Redis cache                    Sharded vector index (shard 0..N)
            ↓                                ↓
         LLM API ← rerank                 Postgres (metadata)
\`\`\`

## 10. Component Architecture
ApiGateway, QueryService, Retriever (shard router), CacheLayer, IngestionWorker, QueueClient, EvalRunner, TenantMiddleware, LbConfig.

## 11. Database Architecture
documents (id, tenant_id, shard, status); chunks (id, document_id, embedding, shard_id); shard_map (hash → shard); Postgres for metadata; Redis for cache + queue.

## 12. API Architecture
POST /api/documents (→ queue) · GET /api/documents/:id/status · POST /api/chat (→ any replica) · GET /api/health · POST /api/tenants. Internal: queue produce/consume, shard read/write.

## 13. AI/ML Architecture
Query → embed (cache) → route to shards by tenant hash → merge top-k → rerank → prompt → answer. Eval suite: 100+ golden Q&A; CI blocks deploys where recall@k or answer score regresses.

## 14. Technology Stack
FastAPI — API replicas. Qdrant/pgvector — sharded vectors. Redis — cache + queue. Kubernetes — orchestration. GitHub Actions — eval-gated CI.

## 15. Development Phases
Phase 1: stateless refactor. Phase 2: queue + workers. Phase 3: sharding. Phase 4: caching. Phase 5: eval gate in CI. Phase 6: K8s + load test. Phase 7: tenant isolation + hardening.

## 16. Task Breakdown
- [ ] Refactor query path to be stateless
- [ ] Move ingestion to queue + worker pods
- [ ] Shard the vector index by tenant hash
- [ ] Add embedding + response caching
- [ ] Build the golden eval suite
- [ ] Gate deploys on eval in CI
- [ ] Write Helm manifests
- [ ] Load-test query path (p95 latency target)
- [ ] Add per-tenant rate limiting
- [ ] Document the architecture

## 17. Testing Strategy
Unit: shard router, cache keys. Integration: ingest on worker → query from replica. Eval: CI gate. Load: k6/Vegeta — p95 < 800ms at target QPS. Chaos: kill a shard replica, queries must fail over.

## 18. Deployment Architecture
K8s: api Deployment (HPA), worker Deployment, StatefulSet shards, Redis + Postgres managed. Env: per-service secrets. Canary new model versions.

## 19. Security Considerations
Tenant isolation at shard + query level, rate limits, prompt-injection hardening, audit ingestion, secret rotation.

## 20. MVP Definition
MVP: stateless API + queue ingestion. V2: sharding + caching. V3: eval gate + K8s. Production: multi-region, semantic cache, canaries.

## 21. Career Relevance
AI Engineer, MLOps Engineer, Backend Engineer, AI Agent Developer. Skills: distributed systems, RAG at scale, eval-driven AI, Kubernetes.`},{id:"p-llm-eval",slug:"llm-evaluation-harness",title:"LLM Evaluation Harness",description:"A test suite for LLM features: golden sets, LLM-as-judge scoring, regression tracking and prompt/version comparison — evals as engineering.",careerIds:["prompt-engineer","mlops-engineer","ai-engineer","ai-product-engineer","research-scientist"],roadmapSkillIds:["python","llm-development","prompt-engineering","python-data-science","git"],domain:"AI / NLP",category:"LLM Engineering",difficulty:"advanced",projectType:"research",complexity:{architecture:"medium",coding:"medium",ai:"high",database:"medium",deployment:"medium"},stack:["Python","LLM APIs","Pandas","SQLite","Git"],skills:["Golden datasets","LLM-as-judge","Metric design","Regression tracking","Prompt versioning"],prerequisites:["Python","LLM API experience","Basic evaluation concepts"],tags:["llm","evals","testing","prompts","judge"],recommended:!0,prerequisiteSlugs:["ai-chatbot"],nextSlugs:["document-intelligence-platform","model-monitoring-platform"],doc:`## 1. Project Title
LLM Evaluation Harness

## 2. Project Summary
A command-line + web harness that runs a suite of test cases against any LLM prompt/version, scores the outputs (exact, rubric, or LLM-as-judge), stores results in SQLite, and reports regressions across runs. Prompt engineering without evals is guessing — this makes it measurable.

## 3. Problem Statement
Prompts and model versions change constantly, and "it feels better" is not a metric. Teams need automated, comparable evaluation to know if a change actually improved quality.

## 4. What You Will Build
- Case format (input, expected, rubric, category)
- Runner that calls your LLM feature and captures outputs
- Scorers: exact match, contains, regex, rubric, LLM-as-judge (with judge prompt)
- SQLite result store with run history
- Regression report: per-case deltas between runs
- A simple web report + CSV export

## 5. Learning Objectives
- Write golden datasets that survive ambiguity
- Design scoring rubrics (and judge prompts) that correlate with humans
- Track regressions like you track unit-test failures
- Compare prompts/models on the same data

## 6. Prerequisites
Required: Python, an LLM feature you maintain. Recommended: prompt engineering experience.

## 7. Features
Core: case runner, 3+ scorers, run history, regression report.
Advanced: LLM-as-judge with calibration, category breakdowns.
Optional: auto-regression gate in CI.
Future: human review queues, evals from production traffic.

## 8. User Flow
\`\`\`
Edit cases/prompt → Run harness → Score each case → Store run → Compare to previous → Report
\`\`\`

## 9. System Architecture
\`\`\`
CLI/Web → CaseLoader → Runner → LLM feature (prompt under test)
                         → Scorers (exact/rubric/judge) → SQLite → Reporter
\`\`\`

## 10. Component Architecture
CaseLoader, Runner, ScorerRegistry, JudgeClient, ResultStore, Reporter, CiGate.

## 11. Database Architecture
runs (id, prompt_version, model, ts); cases (id, category, input, expected, rubric); results (run_id, case_id, output, score, judge_reason).

## 12. API Architecture
CLI: run, list, compare. Web: GET /runs · GET /runs/:id · GET /compare?from=&to= · POST /runs (trigger). CI: exit non-zero on regression.

## 13. AI/ML Architecture
Output → scorer. For judge scoring: judge prompt + criteria → score 1-5 + reason; calibrate judge against a human-labeled subset; report judge agreement (Cohen's kappa) to prove it's trustworthy.

## 14. Technology Stack
Python — harness. SQLite — zero-ops store. Pandas — reports. Any LLM API — the system under test and the judge.

## 15. Development Phases
Phase 1: case format + runner. Phase 2: scorers. Phase 3: SQLite store. Phase 4: regression reports. Phase 5: judge calibration. Phase 6: CI gate + web UI.

## 16. Task Breakdown
- [ ] Define case schema (input, expected, rubric)
- [ ] Build runner with retries and cost tracking
- [ ] Implement exact/contains/regex scorers
- [ ] Implement rubric scorer
- [ ] Implement LLM-as-judge with reason
- [ ] Store runs in SQLite
- [ ] Build regression comparison report
- [ ] Calibrate judge vs human labels
- [ ] Add CI gate on regression
- [ ] Build simple web report

## 17. Testing Strategy
Unit: each scorer. Integration: run a tiny suite end-to-end. Validation: judge vs human agreement; ensure cases cover edge behavior.

## 18. Deployment Architecture
CLI runs anywhere; web report served statically; CI job runs the suite on push. Env: LLM_API_KEY. Cap cost per run.

## 19. Security Considerations
Never log raw secrets in cases, rate-limit API calls, cap concurrent runs.

## 20. MVP Definition
MVP: runner + exact scorer + SQLite + compare. V2: judge + rubric. V3: CI gate + calibration. Production: prod-traffic evals, human review.

## 21. Career Relevance
Prompt Engineer, MLOps Engineer, AI Engineer, AI Product Engineer. Skills: eval design, LLM-as-judge, regression tracking, prompt versioning.`},{id:"p-genai-studio",slug:"generative-ai-image-studio",title:"Generative AI Image Studio",description:"A product-style app around a generative model: prompt library, parameter controls, history, favorites and moderation — GenAI product engineering.",careerIds:["ai-product-engineer","prompt-engineer","full-stack-developer","ui-ux-designer"],roadmapSkillIds:["generative-ai","llm-development","react","nodejs","prompt-engineering","typescript"],domain:"Generative AI",category:"GenAI Products",difficulty:"intermediate",projectType:"portfolio",complexity:{architecture:"medium",coding:"medium",ai:"medium",database:"medium",deployment:"medium"},stack:["React","TypeScript","Node.js","Image-gen API","PostgreSQL","S3"],skills:["Prompt engineering","GenAI product UX","Cost management","Content moderation","API design"],prerequisites:["JavaScript/TypeScript","REST APIs","Basic React"],tags:["generative-ai","images","product","prompts","ux"],recommended:!0,prerequisiteSlugs:["ai-chatbot"],nextSlugs:["ai-customer-support"],doc:`## 1. Project Title
Generative AI Image Studio

## 2. Project Summary
A polished web app where users write image prompts, tune generation parameters (model, size, style, seed), see results in a gallery, favorite and re-roll, with moderation and cost controls behind the scenes. This is a GenAI PRODUCT project: the model API is a dependency, the product decisions are the work.

## 3. Problem Statement
Raw model APIs are unusable for normal users — no prompt library, no history, no guardrails, no cost visibility. A thin, thoughtful product layer makes generative AI approachable and safe.

## 4. What You Will Build
- Prompt composer with style presets + prompt tips
- Parameter panel (model, size, steps, seed, style)
- Generation queue with progress + re-roll
- Gallery with favorites + history (per user)
- Moderation pass (blocked-content detection) before display
- Cost/usage panel (per-user limits)
- Optional: prompt improvement via an LLM

## 5. Learning Objectives
- Design product UX around model latency and cost
- Engineer prompts (and prompt-improvement flows)
- Build moderation + safety rails into a GenAI product
- Manage per-user quotas and billing basics

## 6. Prerequisites
Required: TypeScript, React, REST. Recommended: prompt engineering basics.

## 7. Features
Core: composer, parameter panel, gallery, history, favorites.
Advanced: moderation, prompt-improve, usage/cost panel.
Optional: style transfer presets, batch generation.
Future: team workspaces, credit system.

## 8. User Flow
\`\`\`
Write prompt → tune params → generate (queue) → moderation → gallery
→ favorite / re-roll / edit → history
\`\`\`

## 9. System Architecture
\`\`\`
Frontend (React) → API (Node) → Generation queue → Image API
                                → Moderator → S3 (results) → PostgreSQL (history)
\`\`\`

## 10. Component Architecture
Composer, ParamPanel, GenerationQueue, Moderator, Gallery, FavoritesStore, UsageService, PromptImprover.

## 11. Database Architecture
users (id, plan); generations (id, user_id, prompt, params jsonb, image_url, status, cost, created_at); favorites (user_id, generation_id, PK both); usage (user_id, month, credits_used).

## 12. API Architecture
POST /api/generations (prompt + params → job) · GET /api/generations/:id (status/result) · POST /api/generations/:id/reroll · POST /api/favorites · GET /api/usage · POST /api/prompts/improve (LLM).

## 13. AI/ML Architecture
Prompt → (optional LLM improve) → image-gen API → moderation classifier → store. Prompt engineering lives in the composer presets and the improve flow — both are your models' prompt surface.

## 14. Technology Stack
React + TypeScript — product UI. Node — API. Image-gen API — generation. S3 — storage. PostgreSQL — history. Redis — queue.

## 15. Development Phases
Phase 1: composer + params. Phase 2: generation queue + API. Phase 3: gallery + history. Phase 4: favorites + usage. Phase 5: moderation. Phase 6: prompt improve + polish.

## 16. Task Breakdown
- [ ] Build prompt composer with presets
- [ ] Build parameter panel
- [ ] Implement generation queue + status
- [ ] Integrate image-gen API
- [ ] Build gallery with re-roll
- [ ] Add favorites + history
- [ ] Add usage + cost tracking
- [ ] Implement moderation pass
- [ ] Add prompt-improve flow
- [ ] Write tests and deploy

## 17. Testing Strategy
Unit: moderation edge cases, usage math. API: generation lifecycle. E2E: compose → generate → favorite. Safety: blocked prompts never reach storage.

## 18. Deployment Architecture
Frontend (Vercel) + API + queue worker + S3 + Postgres. Env: IMAGE_API_KEY, MODERATION_API_KEY, DATABASE_URL. Cost-capped per user.

## 19. Security Considerations
Moderation before display, per-user quotas, rate limits, sanitize prompts, protect stored images via signed URLs.

## 20. MVP Definition
MVP: composer + generate + gallery. V2: history/favorites + usage. V3: moderation + prompt improve. Production: credits, workspaces, billing.

## 21. Career Relevance
AI Product Engineer, Prompt Engineer, Full Stack Developer. Skills: GenAI product UX, prompt engineering, moderation, cost management.`},{id:"p-ai-support",slug:"ai-customer-support",title:"AI Customer Support Copilot",description:"A support assistant grounded in your knowledge base with escalation to humans — intent routing, RAG answers and a handoff queue.",careerIds:["ai-product-engineer","ai-agent-developer","full-stack-developer","nlp-engineer"],roadmapSkillIds:["llm-development","langchain","react","nodejs","vector-databases","prompt-engineering"],domain:"AI / NLP",category:"LLM Applications",difficulty:"intermediate",projectType:"real-world",complexity:{architecture:"medium",coding:"medium",ai:"high",database:"medium",deployment:"medium"},stack:["React","Node.js","LLM API","Vector DB","PostgreSQL","Redis"],skills:["Intent classification","RAG over support docs","Escalation design","Conversation state","Feedback loops"],prerequisites:["JavaScript/Node","REST APIs","RAG basics"],tags:["support","copilot","rag","agents","product"],recommended:!0,prerequisiteSlugs:["ai-chatbot","rag-application"],nextSlugs:["ai-agent","document-intelligence-platform"],doc:`## 1. Project Title
AI Customer Support Copilot

## 2. Project Summary
A support assistant that answers questions from your own help docs (RAG), detects when it cannot help, and escalates to a human with full context. Users get instant answers; agents get clean, pre-resolved conversations. The routing and handoff design is the real engineering.

## 3. Problem Statement
Support teams drown in repetitive questions. A chatbot that hallucinates is worse than none; a chatbot without a human handoff strands frustrated customers.

## 4. What You Will Build
- Support-docs ingestion (chunk → embed → index)
- Conversation state machine (greeting → answering → escalate)
- Intent routing: billing vs technical vs account vs human
- Grounded answers with confidence + doc citations
- Escalation queue with conversation transcript + suggested actions
- Feedback capture (thumbs up/down) feeding eval set

## 5. Learning Objectives
- Design a conversation state machine, not a stateless prompt
- Route intents reliably (classifier or LLM router)
- Decide when to escalate with confidence thresholds
- Improve answers from real feedback

## 6. Prerequisites
Required: Node/JS, REST, RAG concepts. Recommended: the RAG Application project.

## 7. Features
Core: docs ingestion, chat with citations, escalation queue, feedback.
Advanced: intent routing, confidence-based deflection, agent suggestions.
Optional: multilingual answers, proactive follow-ups.
Future: voice, ticketing integration.

## 8. User Flow
\`\`\`
User message → Intent router → RAG answer (confident?) → reply + citations
                    ↓ low confidence → escalate to queue (context attached) → agent resolves
\`\`\`

## 9. System Architecture
\`\`\`
Web chat → API → ConversationManager → IntentRouter → Retriever → LLM
                        ↓ escalate                        ↓ feedback
                  Escalation queue → agent console       Eval store
\`\`\`

## 10. Component Architecture
ConversationManager, IntentRouter, DocRetriever, AnswerGenerator, ConfidenceGate, EscalationQueue, AgentConsole, FeedbackStore.

## 11. Database Architecture
conversations (id, user_id, status, created_at); messages (conversation_id FK, role, content, ts); escalations (conversation_id FK, reason, agent_id, resolved_at); feedback (message_id FK, rating, note).

## 12. API Architecture
POST /api/chat (message → reply + citations) · POST /api/documents (ingest) · GET /api/escalations?status=open · POST /api/escalations/:id/claim · POST /api/feedback.

## 13. AI/ML Architecture
Message + state → intent router (LLM with constrained output) → RAG retrieval → answer + confidence → gate: answer or escalate. Feedback periodically mined to grow the golden eval set; re-run evals before prompt changes ship.

## 14. Technology Stack
Node.js — API + WebSocket chat. LLM API — router + generator. Vector DB — docs. PostgreSQL — state + queue. Redis — session cache.

## 15. Development Phases
Phase 1: chat scaffold. Phase 2: docs ingestion. Phase 3: RAG answers + citations. Phase 4: intent router. Phase 5: confidence gate + escalation. Phase 6: agent console. Phase 7: feedback loop + deploy.

## 16. Task Breakdown
- [ ] Build chat API with conversation state
- [ ] Ingest support docs (chunk/embed/index)
- [ ] Generate answers with citations
- [ ] Implement intent router
- [ ] Add confidence gate
- [ ] Build escalation queue + agent console
- [ ] Add feedback capture
- [ ] Seed golden eval set from feedback
- [ ] Write tests and deploy

## 17. Testing Strategy
Unit: state machine transitions, gate thresholds. Integration: ingest → ask → cite. Eval: deflection rate, escalation appropriateness on golden set. E2E: low-confidence question reaches queue.

## 18. Deployment Architecture
Web app + API + worker (ingestion) + vector DB + Postgres. Env: LLM_API_KEY, EMBEDDING_API_KEY, DATABASE_URL. Monitor deflection rate + escalation resolution time.

## 19. Security Considerations
Never leak another user's data into retrieval, rate-limit chat, agent auth on the console, PII handling in transcripts.

## 20. MVP Definition
MVP: docs ingestion + grounded chat + feedback. V2: intent routing + confidence gate. V3: escalation queue + agent console. Production: eval-gated prompts, ticketing integration.

## 21. Career Relevance
AI Product Engineer, AI Agent Developer, Full Stack Developer, NLP Engineer. Skills: conversation design, RAG, intent routing, escalation systems, eval loops.`},{id:"p-data-warehouse",slug:"data-warehouse-etl",title:"Data Warehouse & ELT Pipeline",description:"Move raw data into a warehouse with idempotent ELT, dbt-style transformations, quality tests and a star-schema analytics model.",careerIds:["data-engineer","analytics-engineer","bi-developer","data-analyst"],roadmapSkillIds:["python","sql","postgresql","python-data-science","bash"],domain:"Data Engineering",category:"Warehousing",difficulty:"advanced",projectType:"industry",complexity:{architecture:"high",coding:"medium",ai:"low",database:"high",deployment:"high"},stack:["Python","SQL","PostgreSQL","dbt","Airflow","S3"],skills:["ELT design","Idempotent loads","Dimensional modeling","Data quality tests","Orchestration"],prerequisites:["SQL","Python","Database fundamentals"],tags:["data-engineering","elt","warehouse","sql","orchestration"],featured:!0,recommended:!0,prerequisiteSlugs:["data-dashboard","rest-api-service"],nextSlugs:["streaming-data-pipeline","bi-analytics-dashboard"],doc:`## 1. Project Title
Data Warehouse & ELT Pipeline

## 2. Project Summary
A production-style analytics stack: raw data lands in a staging schema, transformation layers (staging → intermediate → marts) turn it into a star schema, every model has data-quality tests, and an orchestrator schedules and backfills the whole DAG. This is how real data teams build warehouses.

## 3. Problem Statement
Analysts can't query production databases directly (load + correctness + governance), and one-off SQL scripts produce unreviewable, unreproducible numbers.

## 4. What You Will Build
- Raw → staging ingestion (idempotent, incremental where possible)
- dbt transformation layers with naming conventions
- Star schema marts (facts + dimensions)
- Data quality tests (uniqueness, not-null, freshness, referential integrity)
- Airflow/orchestrator DAG with retries and backfills
- Documentation generated from the models

## 5. Learning Objectives
- Design idempotent, incremental ELT
- Model a star schema from messy source data
- Write tests that guard analytic correctness
- Orchestrate and backfill pipelines safely

## 6. Prerequisites
Required: SQL, Python, database basics. Recommended: the Data Dashboard project.

## 7. Features
Core: staging loads, transformation layers, star schema, tests, scheduling.
Advanced: incremental models, snapshots (SCD2), freshness checks.
Optional: exposure tests on dashboards, lineage views.
Future: streaming ingestion, column-level lineage.

## 8. User Flow
\`\`\`
Source → staging (EL) → intermediate (dbt) → marts (star schema) → tests pass → analytics consume
\`\`\`

## 9. System Architecture
\`\`\`
Sources (CSV/API/DB) → Airflow → raw schema → dbt (staging/intermediate/marts)
                                                ↓
                                          Tests + docs → BI dashboards
\`\`\`

## 10. Component Architecture
IngestionJob, RawLoader, dbtProject (models/tests/docs), Scheduler (DAG), TestRunner, FreshnessMonitor.

## 11. Database Architecture
Schemas: raw, staging, intermediate, marts. Marts: fact_orders, dim_customers, dim_products, dim_dates. Every model: unique/not-null keys, FK tests to parents, freshness on sources.

## 12. API Architecture
No user-facing API — analytics surface is SQL/BI. Internal: Airflow DAG endpoints, dbt run/backfill commands, test result reporting.

## 13. AI/ML Architecture
None required. Optional: anomaly detection on freshness/volume, or an LLM assistant over warehouse docs (a natural follow-up RAG project).

## 14. Technology Stack
dbt — transformation + tests (SQL-first). Airflow — orchestration. PostgreSQL — warehouse. S3 — raw storage. Python — ingestion scripts.

## 15. Development Phases
Phase 1: raw ingestion. Phase 2: staging models. Phase 3: intermediate. Phase 4: marts (star schema). Phase 5: tests. Phase 6: Airflow DAG. Phase 7: docs + backfill policy.

## 16. Task Breakdown
- [ ] Set up raw schema + ingestion scripts
- [ ] Make loads idempotent (full refresh)
- [ ] Build staging models (cleaning, typing)
- [ ] Build intermediate models (joins, business logic)
- [ ] Build star schema marts
- [ ] Add uniqueness/not-null/FK tests
- [ ] Add source freshness tests
- [ ] Build Airflow DAG with retries
- [ ] Generate docs from models
- [ ] Run a full backfill + validate counts

## 17. Testing Strategy
dbt tests on every model; row-count reconciliation vs sources; unique key checks; re-run after schema changes; a "known numbers" test suite from business logic.

## 18. Deployment Architecture
Airflow + dbt runner + warehouse (managed). Env: warehouse creds, S3 keys. Schedules in the DAG; backfills run with catchup.

## 19. Security Considerations
Least-privilege warehouse roles, no secrets in code, row-level access for sensitive marts, audit log of runs.

## 20. MVP Definition
MVP: raw → staging → one mart + tests. V2: full star schema + Airflow. V3: incremental + snapshots. Production: freshness SLOs, lineage, column-level access.

## 21. Career Relevance
Data Engineer, Analytics Engineer, BI Developer, Data Analyst. Skills: ELT, dimensional modeling, dbt, orchestration, data quality.`},{id:"p-streaming-pipeline",slug:"streaming-data-pipeline",title:"Streaming Data Pipeline",description:"Ingest events in real time, process them with windowed aggregations and serve live dashboards — the streaming counterpart to batch ELT.",careerIds:["data-engineer","devops-engineer","data-scientist"],roadmapSkillIds:["python","redis","docker","bash","python-data-science"],domain:"Data Engineering",category:"Streaming",difficulty:"advanced",projectType:"industry",complexity:{architecture:"high",coding:"high",ai:"low",database:"high",deployment:"high"},stack:["Python","Redis Streams","Kafka (optional)","Docker","PostgreSQL","React"],skills:["Stream ingestion","Windowing","Exactly-once-ish processing","Backpressure","Live dashboards"],prerequisites:["Python","Docker","Basic distributed systems concepts"],tags:["streaming","events","kafka","real-time","data"],recommended:!0,prerequisiteSlugs:["data-warehouse-etl","realtime-chat-notifications"],nextSlugs:["model-monitoring-platform"],doc:`## 1. Project Title
Streaming Data Pipeline

## 2. Project Summary
Events (clicks, sensor reads, orders) are produced continuously; a consumer group ingests them, applies windowed aggregations (per-minute counts, rolling averages, rate limits), stores summaries and raw events, and feeds a live dashboard. You learn the streaming mindset: unbounded data, lag, replay and backpressure.

## 3. Problem Statement
Batch pipelines report yesterday. Product, ops and fraud teams need decisions on events as they happen — with bounded lag and without losing data during bursts.

## 4. What You Will Build
- A producer that emits realistic events at a controllable rate
- A stream/broker (Redis Streams first, optionally Kafka)
- A consumer group with checkpointing and replay
- Windowed aggregations (tumbling + sliding windows)
- Summary store (Postgres/Redis) + raw event archive
- Live dashboard (WebSocket updates) + lag/health panel

## 5. Learning Objectives
- Model unbounded data and consumer groups
- Handle lag, replays and out-of-order events
- Choose window semantics (tumbling/sliding) per metric
- Operate a pipeline that survives a burst

## 6. Prerequisites
Required: Python, Docker, async programming. Recommended: the Real-Time Chat project (pub/sub experience).

## 7. Features
Core: producer, stream, consumer group, windows, dashboard.
Advanced: exactly-once-ish dedupe, lag alerts, replay from offset.
Optional: dead-letter queue, schema validation.
Future: Kafka upgrade path, stream processing framework.

## 8. User Flow
\`\`\`
Events → stream → consumer group → window aggregations → summaries → live dashboard
                              ↓ replay on failure → dead-letter
\`\`\`

## 9. System Architecture
\`\`\`
Producer (events) → Broker (Redis Streams/Kafka) → Consumers (group)
                                                   → Aggregator (windows) → store → WS dashboard
                                                   → Archiver → object storage
\`\`\`

## 10. Component Architecture
EventProducer, BrokerClient, ConsumerGroup, WindowAggregator, Deduper, Archiver, LagMonitor, DashboardApi.

## 11. Database Architecture
Redis Streams: event stream + consumer group offsets. PostgreSQL: windowed summaries (metric, window_start, window_end, value) + dead-letter. Object storage: raw archives.

## 12. API Architecture
Internal: produce/consume stream APIs. Public: WS /api/live (dashboard feed) · GET /api/metrics?window= · GET /api/health (lag, consumer status).

## 13. AI/ML Architecture
None required. Optional: anomaly detection on metric streams (spike detection) — a natural extension using the same pipeline.

## 14. Technology Stack
Redis Streams — zero-ops broker to start. Python (asyncio) — consumers. PostgreSQL — summaries. WebSocket — live feed. Docker — reproducible services.

## 15. Development Phases
Phase 1: producer + stream. Phase 2: consumer group + checkpointing. Phase 3: windowed aggregations. Phase 4: summary store. Phase 5: live dashboard. Phase 6: lag monitoring + replay. Phase 7: burst testing + deploy.

## 16. Task Breakdown
- [ ] Build event producer with rate control
- [ ] Set up Redis Streams + consumer group
- [ ] Implement checkpointing + resume
- [ ] Implement tumbling window aggregations
- [ ] Implement sliding window (rolling average)
- [ ] Store summaries in Postgres
- [ ] Build live WS dashboard
- [ ] Add lag + health monitoring
- [ ] Test burst (10x rate) + replay
- [ ] Write docs and deploy

## 17. Testing Strategy
Unit: window math, dedupe. Integration: produce → consume → summarize end-to-end. Load: burst test — assert lag recovers and no data loss (count reconciliation). Chaos: kill a consumer, verify replay.

## 18. Deployment Architecture
Docker Compose (producer, broker, consumers, db, dashboard) → later K8s. Env: REDIS_URL, DATABASE_URL, PARTITIONS. Scale consumers horizontally with group.

## 19. Security Considerations
Authenticate producers, validate event schema, cap event size, alert on sustained lag.

## 20. MVP Definition
MVP: producer → stream → one tumbling window → dashboard. V2: sliding windows + replay. V3: dedupe + dead-letter. Production: Kafka, schema registry, auto-scaling.

## 21. Career Relevance
Data Engineer, DevOps Engineer, Data Scientist. Skills: streaming, windowing, consumer groups, backpressure, real-time ops.`},{id:"p-bi-dashboard",slug:"bi-analytics-dashboard",title:"BI Analytics Dashboard",description:"A BI developer's end-to-end build: semantic layer, star schema, KPI definitions and governed dashboards non-technical users can explore.",careerIds:["bi-developer","power-bi-developer","data-analyst","data-visualization-specialist"],roadmapSkillIds:["sql","excel","python-data-science","python","matplotlib"],domain:"Data",category:"Business Intelligence",difficulty:"intermediate",projectType:"real-world",complexity:{architecture:"medium",coding:"low",ai:"low",database:"medium",deployment:"medium"},stack:["SQL","PostgreSQL","Power BI / Looker Studio","Excel","Python"],skills:["Semantic layer design","KPI definitions","Star schema","Dashboard design","Governance"],prerequisites:["SQL","Excel basics","The Data Dashboard project (recommended)"],tags:["bi","dashboard","kpi","semantic-layer","analytics"],recommended:!0,prerequisiteSlugs:["data-dashboard","data-warehouse-etl"],nextSlugs:[],doc:`## 1. Project Title
BI Analytics Dashboard

## 2. Project Summary
A governed analytics product: define a semantic layer of business metrics (revenue, retention, funnel), build the supporting star schema, then deliver self-serve dashboards where stakeholders can filter and drill without writing SQL. This is the BI developer's core skill set — metrics as a product.

## 3. Problem Statement
Every team computes "revenue" differently, dashboards contradict each other, and analysts are a bottleneck for every new question. Business needs ONE definition of truth, self-serve.

## 4. What You Will Build
- A metrics dictionary (name, definition, formula, owner)
- Star schema marts for the chosen domain
- Semantic layer (measures/calculated fields with consistent definitions)
- 3-4 governed dashboards (exec, ops, funnel)
- Row-level security on sensitive metrics
- Refresh schedule + freshness reporting

## 5. Learning Objectives
- Define business metrics unambiguously (and test them)
- Design a semantic layer that keeps definitions consistent
- Build dashboards that answer questions, not just display charts
- Govern access without freezing iteration

## 6. Prerequisites
Required: SQL, spreadsheet basics. Recommended: the Data Dashboard and Data Warehouse projects.

## 7. Features
Core: metrics dictionary, star schema, semantic layer, 3 dashboards.
Advanced: row-level security, drill-through, parameterized filters.
Optional: alerting on KPI thresholds.
Future: embedded analytics, natural-language queries.

## 8. User Flow
\`\`\`
Business question → metric dictionary → semantic layer → dashboard filter/drill → answer
\`\`\`

## 9. System Architecture
\`\`\`
Warehouse marts (star schema) → semantic layer (measures) → BI tool → governed dashboards
                                                             → row-level security
\`\`\`

## 10. Component Architecture
MetricsDictionary, SemanticLayer, MartBuilder (SQL), DashboardTemplates, RowSecurity, RefreshScheduler.

## 11. Database Architecture
Star schema marts: fact_sales, dim_customer, dim_product, dim_date. Semantic layer maps measures to SQL; row-level security via dim/org filters.

## 12. API Architecture
BI tool connects to the semantic layer (no hand-written dashboards SQL). Refresh via scheduled pipeline; freshness table for governance.

## 13. AI/ML Architecture
None required. Optional later: natural-language query over the semantic layer (an LLM project in itself — see Document Intelligence).

## 14. Technology Stack
PostgreSQL — warehouse. Power BI / Looker Studio — semantic layer + dashboards. Excel — lightweight analysis. Python — refresh automation.

## 15. Development Phases
Phase 1: metrics dictionary. Phase 2: marts. Phase 3: semantic layer. Phase 4: dashboards. Phase 5: security + refresh. Phase 6: governance docs.

## 16. Task Breakdown
- [ ] Write the metrics dictionary
- [ ] Build the star schema marts
- [ ] Define measures in the semantic layer
- [ ] Build the exec dashboard
- [ ] Build the ops dashboard
- [ ] Build the funnel dashboard
- [ ] Add row-level security
- [ ] Set up refresh + freshness reporting
- [ ] Document definitions for stakeholders
- [ ] Validate numbers against SQL truth

## 17. Testing Strategy
Metric tests: every KPI matches a reference SQL query. Freshness tests: data not older than X. Security tests: users only see permitted rows.

## 18. Deployment Architecture
Warehouse + BI service (cloud) with scheduled refresh. Env: warehouse creds, BI service account. Dashboards published to governed workspaces.

## 19. Security Considerations
Row-level security, role-based workspaces, export controls on sensitive measures, audit of dashboard access.

## 20. MVP Definition
MVP: 1 mart + 3 KPIs + 1 dashboard. V2: semantic layer + 3 dashboards. V3: row security + alerts. Production: embedded analytics, NLQ.

## 21. Career Relevance
BI Developer, Power BI Developer, Data Analyst, Data Visualization Specialist. Skills: semantic layers, KPI definition, star schemas, dashboard design, governance.`}],g=[{id:"p-ecommerce",slug:"ecommerce-store",title:"E-Commerce Store",description:"Products, cart, checkout and orders — the classic three-tier commerce app with test-mode payments and server-side price safety.",careerIds:["full-stack-developer","backend-developer"],roadmapSkillIds:["react","nodejs","expressjs","postgresql","sql","rest-apis"],domain:"Web",category:"Commerce",difficulty:"intermediate",projectType:"real-world",complexity:{architecture:"medium",coding:"medium",ai:"low",database:"high",deployment:"medium"},stack:["React","Node/Express","PostgreSQL","Stripe test mode"],skills:["Data modeling","Payments integration","State management","Server-side validation","Order flows"],prerequisites:["JavaScript","REST APIs","SQL"],tags:["ecommerce","full-stack","payments","cart"],featured:!0,templateId:"ecommerce-store",nextSlugs:["saas-platform","job-board-platform"]},{id:"p-saas",slug:"saas-platform",title:"SaaS Platform",description:"Multi-tenant app with subscriptions, billing and per-tenant data isolation — the architecture behind almost every modern SaaS.",careerIds:["full-stack-developer","backend-developer","devops-engineer","cloud-engineer"],roadmapSkillIds:["react","fastapi","postgresql","redis","rest-apis","sql"],domain:"Web / Product",category:"SaaS",difficulty:"advanced",projectType:"industry",complexity:{architecture:"high",coding:"high",ai:"low",database:"high",deployment:"high"},stack:["React","FastAPI","PostgreSQL","Stripe","Redis"],skills:["Multi-tenancy","Subscription billing","Webhooks","Tenant isolation","Security"],prerequisites:["REST","SQL","Auth basics"],tags:["saas","multi-tenant","billing","subscriptions"],recommended:!0,templateId:"saas-platform",prerequisiteSlugs:["ecommerce-store"],nextSlugs:["api-gateway-service","realtime-collab-editor"]},{id:"p-realtime-app",slug:"realtime-chat-notifications",title:"Real-Time Chat & Notifications",description:"Live events over WebSockets with presence, pub/sub fan-out and durable history — the foundation of every real-time product.",careerIds:["backend-developer","full-stack-developer"],roadmapSkillIds:["python","redis","postgresql","react","rest-apis"],domain:"Web / Real-time",category:"Real-time",difficulty:"intermediate",projectType:"integration",complexity:{architecture:"medium",coding:"high",ai:"low",database:"medium",deployment:"medium"},stack:["React","FastAPI/WebSockets","Redis Pub/Sub","PostgreSQL"],skills:["WebSockets","Pub/sub","Presence","Async programming","Horizontal scaling"],prerequisites:["Async Python/JS","WebSocket concepts"],tags:["websockets","realtime","chat","pubsub"],templateId:"real-time-app",nextSlugs:["realtime-collab-editor","streaming-data-pipeline"]},{id:"p-dev-tool",slug:"developer-cli-tool",title:"Developer Tool / CLI",description:"A practical command-line utility with clean UX, tests and CI — the fastest way to ship something real developers use daily.",careerIds:["software-engineer","backend-developer"],roadmapSkillIds:["python","git","bash","github"],domain:"Developer Tools",category:"CLI & Tooling",difficulty:"beginner",projectType:"fundamental",complexity:{architecture:"low",coding:"medium",ai:"low",database:"low",deployment:"low"},stack:["Python","Typer/Click","pytest","GitHub Actions"],skills:["CLI design","Testing","CI/CD","Packaging","Error handling"],prerequisites:["Python","Terminal comfort"],tags:["cli","developer-tools","testing","ci"],recommended:!0,templateId:"dev-tool",nextSlugs:["rest-api-service"]},{id:"p-edu-platform",slug:"educational-platform",title:"Educational Platform",description:"Courses, lessons and progress tracking — content modeling, enrollment and learner dashboards end to end.",careerIds:["full-stack-developer","backend-developer","frontend-developer"],roadmapSkillIds:["react","fastapi","postgresql","sql","rest-apis"],domain:"Education",category:"EdTech",difficulty:"intermediate",projectType:"real-world",complexity:{architecture:"medium",coding:"medium",ai:"low",database:"high",deployment:"medium"},stack:["React","FastAPI","PostgreSQL","S3"],skills:["Content modeling","Progress tracking","Role-based access","REST design"],prerequisites:["REST","SQL","React"],tags:["edtech","courses","learning","full-stack"],templateId:"educational-platform",nextSlugs:["job-board-platform"]},{id:"p-rest-api",slug:"rest-api-service",title:"REST API Service",description:"A production-style REST API: routing, validation, persistence, error handling and tests — the fundamental backend skill for every career.",careerIds:["backend-developer","full-stack-developer","ai-engineer","software-engineer"],roadmapSkillIds:["rest-apis","nodejs","fastapi","postgresql","sql","git"],domain:"Backend",category:"API Development",difficulty:"beginner",projectType:"fundamental",complexity:{architecture:"low",coding:"medium",ai:"low",database:"medium",deployment:"low"},stack:["Node.js (or FastAPI)","PostgreSQL","REST","Docker"],skills:["REST design","Request validation","Error handling","SQL & persistence","API testing"],prerequisites:["JavaScript or Python","HTTP basics","SQL basics"],tags:["api","rest","backend","fundamental","sql"],recommended:!0,prerequisiteSlugs:["developer-cli-tool"],nextSlugs:["url-shortener","api-test-automation","ml-prediction-system"],doc:`## 1. Project Title
REST API Service

## 2. Project Summary
A production-style REST API for a simple domain (e.g. a notes/tasks API): clean routing, request validation, database persistence, consistent error responses, pagination, authentication basics and a real test suite. This is the fundamental backend project — nearly every other project in the library builds on these skills.

## 3. Problem Statement
Every application is a set of APIs. Getting routing, validation, errors and persistence right — with tests — is the baseline skill for backend, full-stack and AI engineers alike.

## 4. What You Will Build
- Resource CRUD endpoints with proper HTTP verbs + status codes
- Request validation (schema-based, 422-style errors)
- PostgreSQL persistence with migrations
- Consistent error format + structured logging
- Pagination + filtering + sorting
- Simple token auth on protected routes
- Automated tests (unit + integration) and a Docker setup

## 5. Learning Objectives
- Design REST resources and status codes correctly
- Validate input at the boundary
- Persist with migrations and indexes
- Test an API like a professional

## 6. Prerequisites
Required: JavaScript or Python, HTTP basics, SQL basics.

## 7. Features
Core: CRUD, validation, persistence, errors, tests.
Advanced: pagination, auth, structured logging.
Optional: OpenAPI docs, rate limiting.
Future: versioning, caching.

## 8. User Flow
\`\`\`
Client → router → validation → service → repository → DB → response (consistent errors)
\`\`\`

## 9. System Architecture
\`\`\`
Client → API layer (routes + validation) → Service layer (business logic) → Repository → PostgreSQL
  → error handler → consistent JSON errors + logs
\`\`\`

## 10. Component Architecture
Router, ValidationMiddleware, ResourceService, Repository, ErrorHandler, AuthMiddleware, Pagination, Migrations.

## 11. Database Architecture
resources table (id, fields, created_at, updated_at) with a migration history; indexes on filtered/sorted columns; foreign keys where relational.

## 12. API Architecture
GET /api/resources?page=&sort= · POST /api/resources · GET /api/resources/:id · PUT /api/resources/:id · DELETE /api/resources/:id · POST /api/auth/login.

## 13. AI/ML Architecture
None — but this API is the serving surface that every AI project (chatbot, ML prediction) builds on.

## 14. Technology Stack
Node + Express (or FastAPI) — API. PostgreSQL — persistence. Joi/Zod (or Pydantic) — validation. Vitest/pytest — tests. Docker — dev env.

## 15. Development Phases
Phase 1: scaffold + health. Phase 2: CRUD + validation. Phase 3: persistence + migrations. Phase 4: errors + logging. Phase 5: pagination. Phase 6: auth. Phase 7: tests + deploy.

## 16. Task Breakdown
- [ ] Scaffold API with health endpoint
- [ ] Implement CRUD routes
- [ ] Add request validation
- [ ] Add persistence with migrations
- [ ] Build consistent error handler
- [ ] Add structured logging
- [ ] Add pagination + sorting
- [ ] Add token auth
- [ ] Write unit + integration tests
- [ ] Dockerize and deploy

## 17. Testing Strategy
Unit: validation, service logic. Integration: CRUD against a test DB, auth flows. Contract: status codes + error shapes asserted.

## 18. Deployment Architecture
API + managed Postgres. Env: DATABASE_URL, JWT_SECRET. Health + readiness endpoints for orchestration.

## 19. Security Considerations
Validate everything, hash passwords, token expiry, rate-limit auth, no secrets in code.

## 20. MVP Definition
MVP: CRUD + validation + persistence + tests. V2: pagination + auth. V3: OpenAPI + rate limits. Production: caching, observability.

## 21. Career Relevance
Backend Developer, Full Stack Developer, AI Engineer, Software Engineer. Skills: REST design, validation, SQL, error handling, API testing.`},{id:"p-url-shortener",slug:"url-shortener",title:"URL Shortener & Analytics",description:"Short links with redirects, unique-code generation, click analytics and caching — a tiny classic that teaches a surprising amount of backend.",careerIds:["backend-developer","full-stack-developer","software-engineer"],roadmapSkillIds:["nodejs","expressjs","redis","postgresql","rest-apis","javascript"],domain:"Web",category:"Backend Services",difficulty:"beginner",projectType:"fundamental",complexity:{architecture:"low",coding:"medium",ai:"low",database:"medium",deployment:"low"},stack:["Node.js","Express","PostgreSQL","Redis","React"],skills:["REST design","ID generation","Caching","Redirect handling","Click analytics"],prerequisites:["JavaScript","REST basics"],tags:["url-shortener","backend","redis","caching"],recommended:!0,prerequisiteSlugs:["developer-cli-tool"],nextSlugs:["api-gateway-service","realtime-chat-notifications"],doc:`## 1. Project Title
URL Shortener & Analytics

## 2. Project Summary
A service that turns long URLs into short codes, redirects visitors at scale, and records click analytics (count, referrer, country via geo-IP, device). You learn REST design, collision-safe code generation, caching hot links and asynchronous analytics writes.

## 3. Problem Statement
Long URLs are ugly to share, hard to type and unmeasurable. Teams and individuals need short links plus basic click insight.

## 4. What You Will Build
- POST /api/links (create short code from URL)
- GET /:code (302 redirect) with analytics capture
- Code generation that stays unique under concurrency
- Click counts + recent events per link
- Cache of hot links in Redis; DB as source of truth
- A minimal dashboard listing links and click charts

## 5. Learning Objectives
- Design a simple, correct REST API
- Generate collision-resistant short codes
- Cache reads while keeping writes durable
- Capture analytics without slowing the redirect

## 6. Prerequisites
Required: JavaScript/Node, REST basics. Recommended: SQL.

## 7. Features
Core: create, redirect, click count, link list.
Advanced: custom slugs, expiration, geo analytics.
Optional: QR code, rate limiting per user.
Future: auth, teams, bulk create.

## 8. User Flow
\`\`\`
Create link → code stored (unique) → visitor hits /:code → Redis hit? → redirect
  → analytics event queued → DB counter updated (async)
\`\`\`

## 9. System Architecture
\`\`\`
React dashboard → API (Express) → LinkService → PostgreSQL (source of truth)
                                     → Redis cache (hot reads)
  Redirect path: visitor → GET /:code → cache → 302 → analytics queue → counter
\`\`\`

## 10. Component Architecture
LinkService, CodeGenerator, CacheLayer, AnalyticsWriter, RedirectHandler, DashboardApi.

## 11. Database Architecture
links (id, code UNIQUE, url, user_id, created_at, expires_at); clicks (id, link_id FK, referrer, ip, ua, ts) — indexed on (link_id, ts). Counters can be denormalized on links.

## 12. API Architecture
POST /api/links (url → {code, shortUrl}) · GET /:code (redirect) · GET /api/links/:id/stats (count + series) · DELETE /api/links/:id.

## 13. AI/ML Architecture
None required. Optional: link-spam detection or title auto-extraction via LLM.

## 14. Technology Stack
Node + Express — simple async API. PostgreSQL — durable links/clicks. Redis — hot-cache + async counter queue. React — dashboard.

## 15. Development Phases
Phase 1: link CRUD. Phase 2: redirect + uniqueness. Phase 3: analytics capture. Phase 4: Redis cache. Phase 5: stats API + dashboard. Phase 6: tests + deploy.

## 16. Task Breakdown
- [ ] Build link create API
- [ ] Implement collision-safe code generation
- [ ] Implement redirect endpoint
- [ ] Capture click analytics asynchronously
- [ ] Add Redis hot-cache with invalidation
- [ ] Build stats aggregation API
- [ ] Build dashboard with click charts
- [ ] Write tests and deploy

## 17. Testing Strategy
Unit: code generation, cache invalidation. API: create → redirect → stats. Load: redirect path must stay fast under cache-miss bursts.

## 18. Deployment Architecture
API + Redis + Postgres (managed). Env: DATABASE_URL, REDIS_URL. Cache hot links; expire cache entries on link deletion.

## 19. Security Considerations
Validate URLs (block javascript:/file:), rate-limit creation, sanitize analytics fields, protect admin actions.

## 20. MVP Definition
MVP: create + redirect + click count. V2: cache + stats chart. V3: custom slugs + expiry. Production: auth, teams, geo analytics.

## 21. Career Relevance
Backend Developer, Full Stack Developer. Skills: REST, caching, async writes, uniqueness under concurrency.`},{id:"p-file-storage",slug:"file-storage-service",title:"File Storage Service",description:"An S3-style object store: upload, download, versioning, presigned URLs and access control — storage engineering without the hype.",careerIds:["backend-developer","cloud-engineer","software-engineer"],roadmapSkillIds:["nodejs","aws","docker","rest-apis","javascript"],domain:"Backend",category:"Storage",difficulty:"advanced",projectType:"system-design",complexity:{architecture:"high",coding:"high",ai:"low",database:"medium",deployment:"high"},stack:["Node.js","S3","PostgreSQL","Docker","React"],skills:["Object storage","Multipart upload","Presigned URLs","Versioning","Access control"],prerequisites:["Node/JS","REST APIs","Cloud storage basics"],tags:["storage","files","s3","upload","system-design"],recommended:!0,prerequisiteSlugs:["url-shortener","rest-api-service"],nextSlugs:["video-streaming-platform","saas-platform"],doc:`## 1. Project Title
File Storage Service

## 2. Project Summary
A personal/team object store: users upload files (with large-file multipart support), browse folders, download via presigned URLs, and every change is versioned. Metadata lives in Postgres; bytes live in S3-compatible storage. This is the architecture behind most cloud file features.

## 3. Problem Statement
Uploading files to a web server directly is slow, fragile and wasteful (no resumability, no versioning, no access control). Teams need a storage layer with controlled access and audit.

## 4. What You Will Build
- Multipart upload with resume (client + server)
- Folder/bucket model with nesting
- Presigned URL generation for direct S3 access
- Versioning + restore previous versions
- Permissions (owner/shared/read-only)
- Web UI: uploader with progress, browser, version list

## 5. Learning Objectives
- Design metadata/bytes separation (DB + object storage)
- Implement resumable multipart uploads
- Use presigned URLs to keep bytes off your API server
- Model versioning and access control

## 6. Prerequisites
Required: Node/JS, REST, basics of cloud object storage. Recommended: SQL.

## 7. Features
Core: upload (multipart), download, browse, delete.
Advanced: versioning, presigned URLs, sharing.
Optional: thumbnail generation for images, trash/restore.
Future: deduplication, encryption at rest.

## 8. User Flow
\`\`\`
Upload → initiate multipart → parts → complete → metadata stored → presigned URL available
Browse/Share → version list → restore
\`\`\`

## 9. System Architecture
\`\`\`
Web UI → API (Node) → MetadataService → PostgreSQL (objects, versions, acl)
                       → Presigner → S3 (bytes)
Client ⇄ S3 directly (presigned PUT/GET)
\`\`\`

## 10. Component Architecture
UploadCoordinator, MultipartClient, Presigner, VersionService, AclService, FolderService, ThumbnailWorker.

## 11. Database Architecture
objects (id, key, name, parent_id, size, version, owner_id, created_at); versions (object_id FK, version, etag, size, uploaded_at); acl (object_id, principal, permission). Unique (key, version).

## 12. API Architecture
POST /api/objects/initiate (multipart start) · PUT /api/objects/:id/part · POST /api/objects/:id/complete · GET /api/objects/:id/url (presigned) · GET /api/objects/:id/versions · PUT /api/acl.

## 13. AI/ML Architecture
None required. Optional: content-based dedupe or automatic tagging (vision) on upload.

## 14. Technology Stack
Node.js — API. S3-compatible storage — bytes. PostgreSQL — metadata. Presigned URLs — direct client↔S3. React — UI.

## 15. Development Phases
Phase 1: object metadata model. Phase 2: single-part upload. Phase 3: multipart + resume. Phase 4: presigned download. Phase 5: versioning. Phase 6: ACL + sharing. Phase 7: UI polish + deploy.

## 16. Task Breakdown
- [ ] Design metadata schema
- [ ] Implement single-part upload
- [ ] Implement multipart upload with resume
- [ ] Implement presigned URL generation
- [ ] Implement versioning + restore
- [ ] Implement folder model
- [ ] Implement ACL + sharing
- [ ] Build upload/browser UI
- [ ] Add thumbnails worker (optional)
- [ ] Write tests and deploy

## 17. Testing Strategy
Unit: version math, ACL evaluation. Integration: multipart upload round-trip. E2E: upload → share → download via presigned URL. Security: unauthorized reads fail.

## 18. Deployment Architecture
API + Postgres + S3 + optional worker. Env: S3 creds, DATABASE_URL. Presigned URLs expire (15 min); versioning retention policy.

## 19. Security Considerations
Presigned URL expiry + scope, ACL checks on every op, virus scan hook on upload, rate limits, audit log.

## 20. MVP Definition
MVP: single-part upload + browse + download. V2: multipart + presigned. V3: versioning + sharing. Production: dedupe, encryption, retention policies.

## 21. Career Relevance
Backend Developer, Cloud Engineer, Software Engineer. Skills: object storage, multipart uploads, presigned URLs, versioning, ACLs.`},{id:"p-job-board",slug:"job-board-platform",title:"Job Board Platform",description:"Companies post jobs, candidates search and apply — search relevance, applications pipeline and company dashboards.",careerIds:["full-stack-developer","backend-developer","frontend-developer"],roadmapSkillIds:["react","nodejs","expressjs","postgresql","sql","rest-apis"],domain:"Web",category:"Marketplace",difficulty:"intermediate",projectType:"real-world",complexity:{architecture:"medium",coding:"medium",ai:"low",database:"high",deployment:"medium"},stack:["React","Node/Express","PostgreSQL","Redis"],skills:["Search & filtering","Application workflow","Role-based auth","File upload (resumes)","Email notifications"],prerequisites:["JavaScript","REST","SQL","React"],tags:["job-board","marketplace","search","full-stack"],recommended:!0,prerequisiteSlugs:["ecommerce-store","rest-api-service"],nextSlugs:["social-feed-app","saas-platform"],doc:`## 1. Project Title
Job Board Platform

## 2. Project Summary
A two-sided marketplace: companies post jobs; candidates search, filter and apply with a resume; companies review applicants in a pipeline board. You learn role-based multi-user design, search relevance and a real application workflow with notifications.

## 3. Problem Statement
Job listings are scattered across channels. Both sides need structure: employers want qualified applicants organized; candidates want relevant, filterable opportunities with one-click applications.

## 4. What You Will Build
- Company + candidate accounts with roles
- Job posting CRUD with rich fields
- Search + filters (location, type, skills, salary)
- Application flow (apply, resume upload, status: applied → review → interview → offer)
- Company pipeline dashboard
- Email/in-app notifications on status changes
- Candidate profile + saved jobs

## 5. Learning Objectives
- Model two user types with separate permissions
- Build relevant search over structured data
- Design a stateful workflow (application statuses)
- Handle file uploads safely

## 6. Prerequisites
Required: JavaScript, REST, SQL, React. Recommended: the E-Commerce Store project.

## 7. Features
Core: postings, search, apply, pipeline, profiles.
Advanced: resume parsing hints, saved searches, salary filters.
Optional: application analytics per company.
Future: matching/recommendations (see Recommendation System).

## 8. User Flow
\`\`\`
Candidate: search → filters → job → apply (resume) → status updates
Company: post job → receive applications → pipeline → move status → notify
\`\`\`

## 9. System Architecture
\`\`\`
React → API → AuthService (roles) → JobService → search index (Postgres) → DB
                          → ApplicationService → status machine → notifications (queue)
                          → ResumeService → object storage
\`\`\`

## 10. Component Architecture
AuthService, JobService, SearchService, ApplicationService, PipelineBoard, NotificationWorker, ResumeStore.

## 11. Database Architecture
users (id, role, email); companies (id, name); jobs (id, company_id FK, title, location, type, salary, status, ts); applications (id, job_id, user_id, status, resume_path, ts); saved_jobs (user_id, job_id).

## 12. API Architecture
POST /api/jobs · GET /api/jobs?q=&location=&type= · POST /api/jobs/:id/apply · GET /api/applications?company= · PATCH /api/applications/:id/status · POST /api/notifications.

## 13. AI/ML Architecture
None required. Optional: relevance scoring of applications vs job description, or resume parsing — both build naturally on this project.

## 14. Technology Stack
Node + Express — API. PostgreSQL — relational core + search (tsvector). Redis — notifications queue. React — candidate + company UIs. S3 — resumes.

## 15. Development Phases
Phase 1: auth + roles. Phase 2: jobs CRUD + search. Phase 3: applications. Phase 4: pipeline board. Phase 5: notifications. Phase 6: profiles + saved jobs. Phase 7: polish + deploy.

## 16. Task Breakdown
- [ ] Build role-based auth (candidate/company)
- [ ] Build job posting CRUD
- [ ] Implement search + filters
- [ ] Implement apply flow with resume upload
- [ ] Build application status machine
- [ ] Build company pipeline board
- [ ] Add status-change notifications
- [ ] Build candidate profile + saved jobs
- [ ] Write tests and deploy

## 17. Testing Strategy
Unit: status transitions, search relevance. API: role permissions. Integration: apply → status change → notification. Security: candidate cannot read company pipelines.

## 18. Deployment Architecture
Frontend (Vercel) + API + Postgres + object storage + worker. Env: DATABASE_URL, S3 creds, SMTP/queue URL. Notifications via queue to keep apply path fast.

## 19. Security Considerations
Role checks on every endpoint, validate resume file types, rate-limit applications, protect company data from candidates.

## 20. MVP Definition
MVP: post + search + apply + basic pipeline. V2: notifications + profiles. V3: saved searches + analytics. Production: matching, resume parsing.

## 21. Career Relevance
Full Stack Developer, Backend Developer, Frontend Developer. Skills: role-based auth, search, stateful workflows, uploads, notifications.`},{id:"p-social-feed",slug:"social-feed-app",title:"Social Feed Application",description:"Posts, follows, timeline and likes with feed fan-out — the data-modeling patterns behind every social product.",careerIds:["full-stack-developer","backend-developer"],roadmapSkillIds:["react","nodejs","expressjs","redis","postgresql","sql"],domain:"Web",category:"Social",difficulty:"advanced",projectType:"system-design",complexity:{architecture:"high",coding:"high",ai:"low",database:"high",deployment:"high"},stack:["React","Node.js","PostgreSQL","Redis","S3"],skills:["Feed fan-out","Denormalization","Pagination (cursors)","Likes/comments","Real-time events"],prerequisites:["JavaScript","REST","SQL","The Real-Time Chat project (recommended)"],tags:["social","feed","follow","system-design"],recommended:!0,prerequisiteSlugs:["realtime-chat-notifications","job-board-platform"],nextSlugs:["realtime-collab-editor"],doc:`## 1. Project Title
Social Feed Application

## 2. Project Summary
A Twitter-like product: users follow each other, post updates, like and comment, and see a timeline. The interesting engineering is the feed: push vs pull fan-out, cursor pagination, and denormalized counts — classic social-system design patterns.

## 3. Problem Statement
A naive "all posts" query breaks at scale: timelines must be per-user, fresh, and paginated without pages jumping. Counts (likes) must stay correct under heavy writes.

## 4. What You Will Build
- Auth + profiles + follow graph
- Posts with media uploads
- Like + comment with live counts
- Home timeline (pull model: query followed users' recent posts)
- Optional push fan-out: write-on-follow, materialized per-user timelines
- Cursor-based pagination everywhere
- Real-time new-post indicator (WebSocket)

## 5. Learning Objectives
- Design the follow graph and choose feed fan-out strategy
- Implement stable cursor pagination
- Keep denormalized counters consistent
- Scale reads with caching

## 6. Prerequisites
Required: JavaScript, REST, SQL. Recommended: Redis, real-time basics.

## 7. Features
Core: posts, follow, timeline, likes, comments.
Advanced: push fan-out, cursor pagination, real-time updates.
Optional: hashtags, reposts.
Future: recommendations (see Recommendation System).

## 8. User Flow
\`\`\`
User follows A,B → A posts → timeline query (pull) or push to followers' feeds
Like → counter updated (transactionally) → UI reflects instantly
\`\`\`

## 9. System Architecture
\`\`\`
React → API → PostService → PostgreSQL (posts, follows, likes)
              → TimelineService → cache (Redis) → feed
              → WS gateway → real-time indicators
\`\`\`

## 10. Component Architecture
AuthService, FollowGraph, PostService, TimelineService (pull/push), LikeService, CommentService, MediaStore, FeedCache.

## 11. Database Architecture
users (id, handle); follows (follower_id, followee_id, PK both); posts (id, author_id, content, media, created_at); likes (post_id, user_id, PK both); comments (id, post_id, author_id, content, ts). Index posts(author_id, created_at DESC).

## 12. API Architecture
POST /api/posts · GET /api/timeline?cursor=&limit= · POST /api/follows · POST /api/posts/:id/like · GET /api/posts/:id/comments · GET /api/users/:id/feed.

## 13. AI/ML Architecture
None required. Optional: relevance ranking of timeline, or toxicity moderation on posts — both natural extensions.

## 14. Technology Stack
Node + Express — API. PostgreSQL — relational core. Redis — feed cache + counters. S3 — media. React — UI.

## 15. Development Phases
Phase 1: auth + profiles. Phase 2: posts + media. Phase 3: follow graph. Phase 4: pull timeline + cursor pagination. Phase 5: likes/comments. Phase 6: push fan-out. Phase 7: real-time + deploy.

## 16. Task Breakdown
- [ ] Build auth + profiles
- [ ] Build posts with media upload
- [ ] Build follow graph
- [ ] Implement pull timeline
- [ ] Implement cursor pagination
- [ ] Add likes with consistent counters
- [ ] Add comments
- [ ] Implement push fan-out (write-on-follow)
- [ ] Add real-time new-post indicator
- [ ] Write tests and deploy

## 17. Testing Strategy
Unit: fan-out logic, counter consistency. API: pagination stability (no dupes/gaps under concurrent posts). Load: timeline query latency with caching.

## 18. Deployment Architecture
Frontend + API + Postgres + Redis + S3 + WS gateway. Env: DATABASE_URL, REDIS_URL, S3 creds. Cache timelines; invalidate on new posts.

## 19. Security Considerations
Rate-limit posts/likes, validate media, moderation hooks, private-account enforcement in timeline queries.

## 20. MVP Definition
MVP: posts + follow + pull timeline. V2: likes/comments + cursor pagination. V3: push fan-out + real-time. Production: recommendations, moderation, CDN.

## 21. Career Relevance
Full Stack Developer, Backend Developer. Skills: feed fan-out, denormalization, cursor pagination, caching, real-time.`},{id:"p-video-streaming",slug:"video-streaming-platform",title:"Video Streaming Platform",description:"Upload, transcode, and stream video with adaptive bitrate — HLS packaging, thumbnails and playback analytics.",careerIds:["full-stack-developer","backend-developer","devops-engineer","cloud-engineer"],roadmapSkillIds:["nodejs","aws","docker","react","javascript"],domain:"Media",category:"Streaming",difficulty:"advanced",projectType:"industry",complexity:{architecture:"high",coding:"high",ai:"low",database:"medium",deployment:"high"},stack:["Node.js","FFmpeg","AWS S3 + CloudFront","PostgreSQL","React"],skills:["Video processing","HLS adaptive streaming","Job queues","CDN delivery","Playback analytics"],prerequisites:["Node/JS","Cloud basics","The File Storage project (recommended)"],tags:["video","streaming","hls","ffmpeg","media"],recommended:!0,prerequisiteSlugs:["file-storage-service"],nextSlugs:[],doc:`## 1. Project Title
Video Streaming Platform

## 2. Project Summary
A video platform where users upload videos; a worker transcodes them into multiple qualities (HLS adaptive bitrate), generates thumbnails, and the player streams through a CDN with playback analytics. This mirrors how YouTube/Vimeo pipelines work at small scale.

## 3. Problem Statement
Playing a raw video file over the internet is a terrible experience: no seeking, no quality adaptation, huge bandwidth. Video must be transcoded and packaged for adaptive streaming.

## 4. What You Will Build
- Upload with resumable multipart (reuse File Storage patterns)
- Transcode worker: FFmpeg → HLS (multiple renditions + master playlist)
- Thumbnail + sprite generation
- Player (hls.js) with quality switching
- CDN delivery via CloudFront/S3
- Playback analytics (views, watch time, drop-off)

## 5. Learning Objectives
- Understand video codecs, segments and HLS packaging
- Build an async transcode pipeline with retries
- Deliver video through a CDN correctly (cache keys, TTLs)
- Measure playback quality honestly

## 6. Prerequisites
Required: Node/JS, cloud storage basics. Recommended: the File Storage Service project.

## 7. Features
Core: upload, transcode (2-3 qualities), player, thumbnails.
Advanced: adaptive bitrate, resume playback, captions.
Optional: video trimming, reactions.
Future: live streaming, recommendation (see Recommender).

## 8. User Flow
\`\`\`
Upload → queue → transcode (360/720/1080 + master) → thumbnails → ready
Play → hls.js picks rendition by bandwidth → analytics events
\`\`\`

## 9. System Architecture
\`\`\`
Web → API → UploadService → S3 (origin)
              → Queue → TranscodeWorker (FFmpeg) → HLS assets → CloudFront
Player → CloudFront (HLS) → analytics collector → Postgres
\`\`\`

## 10. Component Architecture
UploadService, TranscodeWorker, HlsPackager, Thumbnailer, CdnService, AnalyticsCollector, PlayerApi.

## 11. Database Architecture
videos (id, title, status, duration, created_at); renditions (video_id, quality, url, bitrate, size); analytics_events (video_id, event, ts, seconds, user_id); thumbnails (video_id, url, position).

## 12. API Architecture
POST /api/videos (initiate) · POST /api/videos/:id/parts · POST /api/videos/:id/complete · GET /api/videos/:id/playlist (master URL) · POST /api/analytics (events) · GET /api/videos/:id/stats.

## 13. AI/ML Architecture
None required. Optional: auto-captions (speech-to-text), content moderation on frames, or recommendation — all extensions of this platform.

## 14. Technology Stack
FFmpeg — transcoding. S3 + CloudFront — origin + CDN. Node — API + queue. PostgreSQL — metadata + analytics. hls.js + React — player.

## 15. Development Phases
Phase 1: upload. Phase 2: transcode worker (single quality). Phase 3: HLS packaging + master. Phase 4: player. Phase 5: CDN config. Phase 6: thumbnails. Phase 7: analytics + deploy.

## 16. Task Breakdown
- [ ] Build upload pipeline (multipart)
- [ ] Build transcode worker with FFmpeg
- [ ] Produce HLS renditions + master playlist
- [ ] Generate thumbnails
- [ ] Build player with quality switching
- [ ] Configure CDN distribution
- [ ] Collect playback analytics
- [ ] Build video stats page
- [ ] Add retries + failure handling
- [ ] Write tests and deploy

## 17. Testing Strategy
Unit: manifest generation. Integration: upload → transcode → playback. E2E: watch a video end-to-end. Load: CDN cache-hit rate, player stall metrics.

## 18. Deployment Architecture
API + queue + transcode workers (autoscale) + S3 + CloudFront + Postgres. Env: S3 creds, CDN id, DATABASE_URL. Cache HLS segments long (immutable); invalidate on re-encode.

## 19. Security Considerations
Signed URLs for private videos, validate uploads, moderation on upload, analytics privacy.

## 20. MVP Definition
MVP: upload → single-quality HLS → player. V2: multi-quality + thumbnails. V3: analytics + resume. Production: captions, live, recommendations.

## 21. Career Relevance
Full Stack Developer, Backend Developer, DevOps Engineer, Cloud Engineer. Skills: video processing, HLS, job queues, CDN, analytics.`},{id:"p-mobile-fitness",slug:"mobile-fitness-app",title:"Mobile Fitness & Habit App",description:"A cross-platform mobile app with workouts, streaks and offline-first local data — real mobile development from day one.",careerIds:["mobile-app-developer","android-developer","ios-developer","flutter-developer","react-native-developer"],roadmapSkillIds:["dart","kotlin","swift","firebase","javascript"],domain:"Mobile",category:"Health & Fitness",difficulty:"beginner",projectType:"portfolio",complexity:{architecture:"medium",coding:"medium",ai:"low",database:"medium",deployment:"medium"},stack:["Flutter or React Native","SQLite/local storage","Firebase","REST API"],skills:["Cross-platform UI","Local persistence","State management","Push notifications","App store basics"],prerequisites:["Programming basics","One mobile framework","REST basics"],tags:["mobile","fitness","flutter","react-native","offline-first"],recommended:!0,prerequisiteSlugs:["developer-cli-tool"],nextSlugs:["realtime-chat-notifications"],doc:`## 1. Project Title
Mobile Fitness & Habit App

## 2. Project Summary
A cross-platform mobile app for tracking workouts and habits: log sessions, see streaks, set goals, get reminders, all working offline first and syncing when online. You learn real mobile engineering — navigation, local DB, state, notifications — not just UI.

## 3. Problem Statement
Fitness apps that require connectivity fail users at the gym. Users need fast logging, clear streaks and reminders that work everywhere.

## 4. What You Will Build
- Onboarding + profile setup (goals, level)
- Workout logging (exercise, sets, reps, duration)
- Habit tracking with daily check-ins
- Streak calculation + calendar view
- Charts (volume over time, consistency)
- Local-first storage (SQLite/Drift) with sync
- Local + push notifications for reminders

## 5. Learning Objectives
- Architect a mobile app with navigation and state
- Build offline-first with sync
- Manage local persistence correctly (schema + migrations)
- Ship to a device and store

## 6. Prerequisites
Required: one mobile framework (Flutter or React Native), basic REST.

## 7. Features
Core: workouts, habits, streaks, calendar, charts.
Advanced: offline sync, notifications, goals.
Optional: social streaks, export data.
Future: wearables integration, AI coaching (see AI projects).

## 8. User Flow
\`\`\`
Open app → log workout (offline) → streak updates → charts refresh
→ reminder fires → check-in → sync when online
\`\`\`

## 9. System Architecture
\`\`\`
Mobile app → State (Riverpod/Redux) → Local DB (SQLite) ← sync → API (REST)
                        ↓
              Notifications (local + push)
\`\`\`

## 10. Component Architecture
AuthFlow, WorkoutLogger, HabitTracker, StreakEngine, CalendarView, Charts, LocalStore, SyncService, NotificationService.

## 11. Database Architecture
Local SQLite: workouts (id, date, exercise, sets, reps); habits (id, name, target); checkins (habit_id, date, PK habit+date). Server mirrors with user_id + updated_at for sync.

## 12. API Architecture
POST /api/sync (dirty records → server) · GET /api/sync (pull) · POST /api/users · push token registration.

## 13. AI/ML Architecture
None required. Optional: adaptive workout suggestions based on history (see Recommendation System).

## 14. Technology Stack
Flutter (or React Native) — one codebase. Drift/SQLite — local DB. Firebase — auth + push. REST API — sync. Charts — fl_chart.

## 15. Development Phases
Phase 1: scaffold + navigation. Phase 2: local DB + schema. Phase 3: workout logging. Phase 4: habits + streaks. Phase 5: charts + calendar. Phase 6: notifications. Phase 7: sync + deploy.

## 16. Task Breakdown
- [ ] Scaffold app with navigation
- [ ] Design local schema + migrations
- [ ] Build workout logging screen
- [ ] Build habit check-in flow
- [ ] Implement streak engine
- [ ] Add calendar + charts
- [ ] Add local notifications
- [ ] Implement offline-first sync
- [ ] Wire push notifications
- [ ] Test on device and deploy

## 17. Testing Strategy
Unit: streak math, sync conflict resolution. Widget: key screens. Integration: offline log → online sync. Device: notifications + background behavior.

## 18. Deployment Architecture
App store (TestFlight/Play internal) + Firebase + sync API. Env: API_URL, Firebase config. Version the local schema; migrate on upgrade.

## 19. Security Considerations
Encrypt local DB (sensitive health data), HTTPS sync, minimal permissions, privacy policy.

## 20. MVP Definition
MVP: log workouts + streaks offline. V2: habits + calendar + charts. V3: sync + push. Production: wearables, social, AI coaching.

## 21. Career Relevance
Mobile App Developer, Android/iOS Developer, Flutter Developer, React Native Developer. Skills: cross-platform UI, offline-first, local persistence, notifications.`},{id:"p-platformer-game",slug:"2d-platformer-game",title:"2D Platformer Game",description:"A complete 2D platformer: player controller, physics, level design, enemies and UI — the fundamentals of game development.",careerIds:["game-developer","game-programmer","unity-developer"],roadmapSkillIds:["csharp","blender","javascript"],domain:"Games",category:"2D Games",difficulty:"beginner",projectType:"fundamental",complexity:{architecture:"medium",coding:"medium",ai:"low",database:"low",deployment:"low"},stack:["Unity","C#","Sprite assets","FMOD/audio (optional)"],skills:["Player controller","Physics tuning","Level design","Game loop","UI/HUD","State machines"],prerequisites:["C# basics","Game dev fundamentals"],tags:["game","platformer","unity","2d"],recommended:!0,prerequisiteSlugs:["developer-cli-tool"],nextSlugs:["3d-adventure-game"],doc:`## 1. Project Title
2D Platformer Game

## 2. Project Summary
A polished 2D platformer: the player runs, jumps (with coyote time + jump buffering), collects items, defeats enemies and completes levels. You learn the core game-dev loop — physics feel, state machines, level design and UI — end to end.

## 3. Problem Statement
Game feel is everything: a platformer with floaty controls is unplayable regardless of art. The engineering is in tight, tunable player physics and clean systems.

## 4. What You Will Build
- Player controller (move, jump, double-jump, coyote time, buffers)
- Tilemap-based levels with respawn points
- Enemies with simple AI (patrol/chase)
- Collectibles + score + lives
- Checkpoint + death/respawn system
- Main menu, HUD, pause, win/lose screens
- Audio hooks + screen shake/polish

## 5. Learning Objectives
- Tune platforming physics deliberately (variables, not magic numbers)
- Use finite state machines for player/enemy behavior
- Structure scenes, prefabs and data (ScriptableObjects)
- Ship a complete game loop with menus and UI

## 6. Prerequisites
Required: C# basics, Unity fundamentals.

## 7. Features
Core: movement, jump feel, enemies, levels, HUD.
Advanced: double jump, checkpoints, collectibles.
Optional: boss, time trial, local 2-player.
Future: level editor, leaderboards (see backend projects).

## 8. User Flow
\`\`\`
Menu → Level → Play (move/jump/collect) → Enemy hit → respawn at checkpoint → Goal → Next level
\`\`\`

## 9. System Architecture
\`\`\`
SceneManager → GameState (menu/playing/paused/levelcomplete)
PlayerController (FSM) + EnemyAI (FSM) → Physics/rigidbody → Tilemap
UI (HUD, pause, menus) → AudioManager → EventBus (game events)
\`\`\`

## 10. Component Architecture
PlayerController, PlayerAnimator, EnemyAI, CollectibleSystem, CheckpointSystem, LevelManager, GameStateMachine, UIManager, AudioManager, EventBus.

## 11. Database Architecture
None in v1 — save progress to PlayerPrefs/local JSON. Optional later: cloud saves via REST.

## 12. API Architecture
None — client-side game. Optional: score submission API later.

## 13. AI/ML Architecture
None required. Enemy "AI" is a behavior state machine (patrol → chase → attack) — this is game AI, the skill being learned.

## 14. Technology Stack
Unity — engine. C# — logic. Tilemap system — levels. ScriptableObjects — data-driven tuning. Sprite assets — art.

## 15. Development Phases
Phase 1: player controller. Phase 2: tilemap level. Phase 3: enemies. Phase 4: collectibles + checkpoints. Phase 5: UI + game states. Phase 6: polish (audio, screen shake). Phase 7: build + playtest.

## 16. Task Breakdown
- [ ] Build player movement + jump feel
- [ ] Add coyote time + jump buffering
- [ ] Design a tilemap level
- [ ] Build enemy patrol/chase AI
- [ ] Add collectibles + score
- [ ] Add checkpoints + respawn
- [ ] Build HUD + menus + pause
- [ ] Add audio + screen shake
- [ ] Playtest and tune feel
- [ ] Build and ship a playable build

## 17. Testing Strategy
Unit: FSM transitions, scoring. Manual: playtest runs per level, tuning passes documented. CI: build compiles on push.

## 18. Deployment Architecture
WebGL build (itch.io) + optional desktop build. No server needed in v1.

## 19. Security Considerations
N/A for a local game; sanitize any user-provided names/inputs.

## 20. MVP Definition
MVP: one level, run/jump, goal. V2: enemies + collectibles. V3: checkpoints + menus. Production: full game with 5+ levels, save system.

## 21. Career Relevance
Game Developer, Game Programmer, Unity Developer. Skills: player controller, FSMs, level design, game feel, shipping.`},{id:"p-3d-game",slug:"3d-adventure-game",title:"3D Adventure Game",description:"A 3D third-person adventure: character controller, camera, environment, interaction and a quest system in Unity or Unreal.",careerIds:["game-developer","unity-developer","unreal-engine-developer","game-programmer"],roadmapSkillIds:["csharp","cpp","blender"],domain:"Games",category:"3D Games",difficulty:"advanced",projectType:"integration",complexity:{architecture:"high",coding:"high",ai:"low",database:"medium",deployment:"medium"},stack:["Unity (or Unreal)","C#/C++","Blender","NavMesh","FMOD"],skills:["3D character controller","Camera systems","Animation blending","NavMesh AI","Quest systems","Save games"],prerequisites:["C# (or C++)","Unity/Unreal basics","The 2D Platformer project (recommended)"],tags:["game","3d","adventure","unity","unreal"],recommended:!0,prerequisiteSlugs:["2d-platformer-game"],nextSlugs:["ar-vr-training-app"],doc:`## 1. Project Title
3D Adventure Game

## 2. Project Summary
A third-person 3D adventure: the player explores an environment, talks to NPCs, picks up items, solves simple quests and fights or avoids enemies. This project covers the systems that every 3D game shares — character control, cameras, animation, AI navigation and quest state.

## 3. Problem Statement
3D games fail on feel and coherence: janky cameras, characters that clip geometry, quests that lose state. The systems must be built deliberately and integrate cleanly.

## 4. What You Will Build
- Third-person character controller (locomotion, jump, interaction)
- Smooth follow/orbit camera with collision
- Environment with colliders + interactables
- Animation controller (idle/walk/run/jump)
- NPC dialogue + simple quest system (state machine + save data)
- NavMesh enemy AI (patrol/chase)
- Inventory + item pickup
- Save/load game state

## 5. Learning Objectives
- Build a 3D character + camera that feel good
- Design a data-driven quest/inventory system
- Use NavMesh AI properly
- Persist game state cleanly

## 6. Prerequisites
Required: C# (Unity) or C++ (Unreal), engine fundamentals. Recommended: 2D Platformer first.

## 7. Features
Core: controller, camera, environment, dialogue, quests.
Advanced: inventory, NavMesh enemies, save system.
Optional: combat, crafting, minimap.
Future: multiplayer (see Real-Time Chat for networking basics).

## 8. User Flow
\`\`\`
Start → load save → explore → interact/NPC → quest update → collect → objective complete → save
\`\`\`

## 9. System Architecture
\`\`\`
GameManager → QuestSystem (FSM + data) → SaveSystem
PlayerController + CameraRig → Environment (colliders) → Interactables
EnemyAI (NavMesh) → DialogueSystem → InventorySystem → UI
\`\`\`

## 10. Component Architecture
PlayerController, CameraRig, AnimationController, QuestSystem, DialogueManager, InventorySystem, EnemyAI, InteractionSystem, SaveSystem, UIManager.

## 11. Database Architecture
Save data: JSON/ScriptableObjects — quest states, inventory, player transform, flags. Optional later: cloud saves via REST.

## 12. API Architecture
None — client-side. Optional: leaderboards/cloud saves.

## 13. AI/ML Architecture
Game AI: NavMesh pathfinding + behavior trees/state machines for enemies; NPC dialogue graphs. This is the AI skill in this project.

## 14. Technology Stack
Unity (C#) or Unreal (C++). Blender — assets. NavMesh — pathfinding. FMOD/Wwise — audio. Addressables — content management.

## 15. Development Phases
Phase 1: controller + camera. Phase 2: environment + interactions. Phase 3: animation. Phase 4: dialogue + quests. Phase 5: enemy AI. Phase 6: inventory + save. Phase 7: polish + build.

## 16. Task Breakdown
- [ ] Build third-person controller
- [ ] Build camera rig with collision
- [ ] Create environment with colliders
- [ ] Add animation controller
- [ ] Build dialogue system
- [ ] Build quest system with save data
- [ ] Add NavMesh enemy AI
- [ ] Add inventory + pickup
- [ ] Implement save/load
- [ ] Playtest + optimize + build

## 17. Testing Strategy
Unit: quest state machine, save serialization. Manual: full playthrough checklist. Performance: frame budget per scene (profiler).

## 18. Deployment Architecture
Standalone/WebGL build + optional itch/Steam. Version the save format.

## 19. Security Considerations
N/A locally; validate save files against tampering/version mismatch.

## 20. MVP Definition
MVP: controller + one scene + interaction. V2: dialogue + quests. V3: enemies + inventory + save. Production: full game with 3+ quests.

## 21. Career Relevance
Game Developer, Unity Developer, Unreal Engine Developer, Game Programmer. Skills: 3D control, cameras, animation, NavMesh AI, quest/save systems.`},{id:"p-web3-dapp",slug:"web3-dapp",title:"Web3 Decentralized App",description:"A dApp with smart contracts, wallet connection, on-chain state and a real frontend — blockchain development beyond the buzzwords.",careerIds:["web3-developer","blockchain-developer","smart-contract-engineer"],roadmapSkillIds:["javascript","typescript","react","nodejs","cryptography"],domain:"Blockchain",category:"Web3",difficulty:"advanced",projectType:"real-world",complexity:{architecture:"high",coding:"high",ai:"low",database:"medium",deployment:"high"},stack:["Solidity","Hardhat","Ethers.js","React","TypeScript","IPFS"],skills:["Smart contracts","Wallet integration","Gas optimization","Testing (Hardhat)","Decentralized storage"],prerequisites:["JavaScript/TypeScript","React","Blockchain fundamentals"],tags:["web3","blockchain","smart-contract","dapp"],recommended:!0,prerequisiteSlugs:["rest-api-service"],nextSlugs:[],doc:`## 1. Project Title
Web3 Decentralized App

## 2. Project Summary
A real dApp: smart contracts deployed to a testnet, a React frontend that connects a wallet, signs transactions and reads on-chain state, plus IPFS storage for off-chain content. Pick a meaningful use case (crowdfunding, registry, simple marketplace) — the architecture is what you're learning.

## 3. Problem Statement
Centralized systems have single points of failure and opaque trust. A dApp shows how state, ownership and payments can live on a public, verifiable chain — with real UX tradeoffs.

## 4. What You Will Build
- Solidity contracts (e.g. crowdfunding: create campaign, contribute, withdraw)
- Hardhat project with tests + deployment scripts
- Wallet connection (MetaMask/WalletConnect)
- Contract interaction layer (Ethers.js) with transaction states
- Event-driven UI updates (campaign events)
- IPFS upload for metadata/attachments
- Testnet deployment + verification

## 5. Learning Objectives
- Write secure, gas-conscious Solidity
- Test contracts before touching a frontend
- Handle wallet UX (network, approvals, pending tx)
- Think in events and on-chain state, not databases

## 6. Prerequisites
Required: JS/TypeScript, React, blockchain fundamentals.

## 7. Features
Core: contracts, wallet connect, read/write flows, event feed.
Advanced: upgradeable pattern, multisig basics, gas metering.
Optional: token rewards, ENS names.
Future: layer-2 deployment.

## 8. User Flow
\`\`\`
Connect wallet → read state (free) → write tx (sign in wallet) → pending → confirmed via event → UI update
\`\`\`

## 9. System Architecture
\`\`\`
React dApp → Ethers.js → Wallet (MetaMask) → RPC → Testnet (contracts)
                → IPFS (off-chain content) → events → UI state
\`\`\`

## 10. Component Architecture
ContractLayer (typed wrappers), WalletProvider, TxManager (pending/confirmed/error), EventListener, IpfsClient, CampaignUI.

## 11. Database Architecture
On-chain: contract storage is the database. Off-chain: indexer (optional) + IPFS for blobs. No traditional DB for core state.

## 12. API Architecture
No REST backend — the contract ABI is the API surface. Reads: eth_call. Writes: signed transactions. Events: subscriptions.

## 13. AI/ML Architecture
None required. Optional: an off-chain AI layer for metadata analysis (guard against malicious content) — clearly labeled as off-chain.

## 14. Technology Stack
Solidity + Hardhat — contracts + tests. Ethers.js — interaction. React + TypeScript — UI. IPFS — storage. Testnet — deployment.

## 15. Development Phases
Phase 1: contract design + tests. Phase 2: deployment scripts. Phase 3: wallet connect. Phase 4: read/write flows. Phase 5: event-driven UI. Phase 6: IPFS. Phase 7: testnet deploy + polish.

## 16. Task Breakdown
- [ ] Write core contracts
- [ ] Write contract tests (revert paths, access control)
- [ ] Add deployment + verification scripts
- [ ] Build wallet connection
- [ ] Build typed contract layer
- [ ] Implement read/write transaction flows
- [ ] Subscribe to contract events
- [ ] Add IPFS metadata storage
- [ ] Deploy to testnet and verify
- [ ] Write docs and harden UX

## 17. Testing Strategy
Unit: contract functions + modifiers. Integration: Hardhat local chain → full flows. Security: reentrancy, overflow, access-control tests. E2E: wallet flow on testnet.

## 18. Deployment Architecture
Frontend (static) + contracts on testnet (later mainnet). Env: RPC URL, contract addresses, IPFS gateway. Frontend serves the verified ABI.

## 19. Security Considerations
Audit-style review of contracts, checks-effects-interactions pattern, reentrancy guards, never store secrets client-side, warn on real funds.

## 20. MVP Definition
MVP: one contract + wallet connect + core flow. V2: events + IPFS. V3: upgradeable + extra features. Production: audit, mainnet, indexer.

## 21. Career Relevance
Web3 Developer, Blockchain Developer, Smart Contract Engineer. Skills: Solidity, testing, wallet UX, events, decentralized storage.`},{id:"p-headless-cms",slug:"headless-cms-site",title:"Headless CMS Website",description:"A content site powered by WordPress/headless CMS with a custom frontend — content modeling, previews and fast static delivery.",careerIds:["wordpress-developer","frontend-developer","full-stack-developer"],roadmapSkillIds:["php","react","javascript","html","css"],domain:"Web",category:"Content",difficulty:"beginner",projectType:"real-world",complexity:{architecture:"low",coding:"medium",ai:"low",database:"medium",deployment:"low"},stack:["WordPress","REST API","React","Tailwind CSS","Vercel"],skills:["Content modeling","CMS APIs","Headless architecture","Static generation","SEO"],prerequisites:["HTML/CSS","JavaScript basics","Basic PHP (optional)"],tags:["cms","wordpress","headless","content","frontend"],recommended:!0,prerequisiteSlugs:["developer-cli-tool"],nextSlugs:["rest-api-service"],doc:`## 1. Project Title
Headless CMS Website

## 2. Project Summary
A content website (blog/news/portfolio) where WordPress acts as a headless CMS and a React frontend consumes it via the REST API, with static generation for speed and SEO. Editors get a familiar CMS; users get a fast, modern site.

## 3. Problem Statement
Traditional WordPress themes mix content and presentation, making sites slow and hard to customize. Teams want editor-friendly CMS + a custom frontend.

## 4. What You Will Build
- WordPress setup with custom post types + fields (ACF)
- REST API exposure with custom endpoints
- React frontend consuming the API
- Static generation at build time (or ISR-style revalidation)
- Categories, tags, search, pagination
- Draft preview flow for editors
- SEO meta handling

## 5. Learning Objectives
- Model content for editors (custom post types + fields)
- Design a clean headless API contract
- Build a fast frontend with static generation
- Handle previews and cache invalidation

## 6. Prerequisites
Required: HTML/CSS, JavaScript. Recommended: React basics.

## 7. Features
Core: post types, REST API, frontend, categories.
Advanced: previews, search, pagination.
Optional: multi-language, image optimization.
Future: edge rendering, A/B content.

## 8. User Flow
\`\`\`
Editor writes post in WP → API exposes → build fetches → static site → user reads (fast)
\`\`\`

## 9. System Architecture
\`\`\`
WordPress (CMS + DB) → REST API → build step (SSG) → static site (CDN)
  Editor preview → draft endpoint → frontend draft mode
\`\`\`

## 10. Component Architecture
CmsClient (typed API), ContentTypes, ListPages, PostPage, PreviewMode, SeoComponent, SearchBox.

## 11. Database Architecture
WordPress tables + custom post types (projects, posts, authors) + ACF field groups. The frontend has no DB — it reads the API.

## 12. API Architecture
GET /wp-json/wp/v2/posts · custom: /wp-json/custom/v1/projects · preview: /wp-json/custom/v1/preview/:id (auth).

## 13. AI/ML Architecture
None required. Optional: auto-tagging or summarization of posts via LLM (see AI projects).

## 14. Technology Stack
WordPress — CMS. PHP — custom endpoints. React + Tailwind — frontend. Vercel/Netlify — static build. 

## 15. Development Phases
Phase 1: WordPress + post types. Phase 2: custom endpoints. Phase 3: frontend list/detail. Phase 4: categories + search. Phase 5: static generation. Phase 6: previews + SEO. Phase 7: deploy.

## 16. Task Breakdown
- [ ] Set up WordPress with custom post types
- [ ] Add custom fields (ACF)
- [ ] Build custom REST endpoints
- [ ] Build frontend list + detail pages
- [ ] Add categories, tags, pagination
- [ ] Implement static generation
- [ ] Add draft preview flow
- [ ] Add SEO meta handling
- [ ] Deploy to CDN

## 17. Testing Strategy
API: endpoint contracts. Frontend: list/detail rendering, preview auth. Build: SSG succeeds with real content. SEO: meta tags present.

## 18. Deployment Architecture
WordPress hosted + static frontend on CDN. Env: WP_API_URL, PREVIEW_SECRET. Rebuild on content publish (webhook).

## 19. Security Considerations
Preview auth via secret, sanitize API output, rate-limit custom endpoints, hide WP admin.

## 20. MVP Definition
MVP: post type + list/detail. V2: categories + search. V3: previews + SSG. Production: multi-language, image optimization.

## 21. Career Relevance
WordPress Developer, Frontend Developer, Full Stack Developer. Skills: content modeling, headless APIs, static generation, previews, SEO.`},{id:"p-desktop-app",slug:"desktop-app",title:"Desktop Application",description:"A cross-platform desktop app (Electron/Tauri) with native menus, local storage and system integration.",careerIds:["desktop-app-developer","frontend-developer","software-engineer"],roadmapSkillIds:["javascript","typescript","nodejs","react","css"],domain:"Desktop",category:"Native Apps",difficulty:"intermediate",projectType:"portfolio",complexity:{architecture:"medium",coding:"medium",ai:"low",database:"low",deployment:"medium"},stack:["Electron (or Tauri)","TypeScript","React","SQLite","IPC"],skills:["Main/renderer architecture","IPC","Native menus","Local persistence","Packaging & signing"],prerequisites:["JavaScript/TypeScript","React basics"],tags:["desktop","electron","tauri","native"],recommended:!0,prerequisiteSlugs:["developer-cli-tool"],nextSlugs:["file-storage-service"],doc:`## 1. Project Title
Desktop Application

## 2. Project Summary
A cross-platform desktop app (Electron or Tauri) — pick a genuinely useful tool (note vault, image organizer, local file search). You learn the desktop architecture: main vs renderer processes, IPC, native menus, local databases and OS integration.

## 3. Problem Statement
Web apps can't reach system resources (files, tray, native menus) and require a browser. Power users need fast, always-available desktop tools with local data.

## 4. What You Will Build
- Main process (native APIs, windowing, tray)
- Renderer UI (React) 
- Secure IPC channels (typed)
- Local persistence (SQLite) for app data
- Native menus, tray icon, keyboard shortcuts
- File/folder access with system dialogs
- Packaging (installer) + auto-update

## 5. Learning Objectives
- Understand the main/renderer/isolated architecture
- Design secure IPC with validation
- Use native capabilities (dialogs, tray, menus)
- Package and sign for your OS

## 6. Prerequisites
Required: JavaScript/TypeScript, React basics.

## 7. Features
Core: windowed app, IPC, local DB, native menus.
Advanced: tray, global shortcuts, file dialogs, auto-update.
Optional: system notifications, multi-window.
Future: plugins, cloud sync.

## 8. User Flow
\`\`\`
Launch (tray optional) → main process → renderer loads → user acts → IPC → main handles native → persist locally
\`\`\`

## 9. System Architecture
\`\`\`
Main process (Node/Tauri) ← IPC (typed, validated) → Renderer (React)
   ├── WindowManager         ├── UI components
   ├── Native dialogs        ├── App state
   ├── SQLite store          └── Settings
   └── Tray/menus
\`\`\`

## 10. Component Architecture
Main: AppBootstrap, WindowManager, IpcRouter, NativeService, SqliteStore, TrayManager. Renderer: AppShell, FeatureViews, IpcClient, StateStore.

## 11. Database Architecture
Local SQLite: items (id, name, path, meta, created_at); settings (key, value). File-based exports optional.

## 12. API Architecture
No external API — IPC channels are the surface: e.g. ipc:file:pick, ipc:db:query, ipc:settings:get. Validate every channel's payload in main.

## 13. AI/ML Architecture
None required. Optional: local embeddings search over your data (see RAG projects) — a compelling desktop AI feature.

## 14. Technology Stack
Electron (mature) or Tauri (smaller, Rust core). TypeScript — shared types across IPC. React — UI. SQLite — local data.

## 15. Development Phases
Phase 1: scaffold main/renderer. Phase 2: IPC foundation. Phase 3: local DB. Phase 4: feature UI. Phase 5: native menus/tray. Phase 6: packaging. Phase 7: auto-update + polish.

## 16. Task Breakdown
- [ ] Scaffold main + renderer processes
- [ ] Build typed IPC layer with validation
- [ ] Set up SQLite store
- [ ] Build the core feature UI
- [ ] Add native menus + shortcuts
- [ ] Add tray + notifications
- [ ] Wire file dialogs
- [ ] Package installer for your OS
- [ ] Add auto-update
- [ ] Test across platforms

## 17. Testing Strategy
Unit: IPC validation, store logic. Integration: renderer→main round-trips. E2E: launch → use feature → data persists. Packaging: install fresh on clean machine.

## 18. Deployment Architecture
Installers (Windows/macOS/Linux) + auto-update feed. Env: update server URL, signing certs. Sign builds; verify integrity on update.

## 19. Security Considerations
Validate all IPC payloads, contextIsolation on, no nodeIntegration in renderer, sanitize file paths.

## 20. MVP Definition
MVP: window + one feature + local store. V2: native menus + tray. V3: auto-update + packaging. Production: signed builds, multi-platform CI.

## 21. Career Relevance
Desktop App Developer, Frontend Developer, Software Engineer. Skills: desktop architecture, IPC, native integration, packaging.`},{id:"p-api-gateway",slug:"api-gateway-service",title:"API Gateway Service",description:"A gateway in front of microservices: routing, auth, rate limiting, caching and observability — the front door of every distributed system.",careerIds:["backend-developer","platform-engineer","solutions-architect"],roadmapSkillIds:["nodejs","redis","docker","rest-apis","javascript"],domain:"Backend",category:"Infrastructure",difficulty:"advanced",projectType:"system-design",complexity:{architecture:"high",coding:"high",ai:"low",database:"medium",deployment:"high"},stack:["Node.js","Redis","Docker","PostgreSQL","Prometheus"],skills:["Reverse proxying","Rate limiting","JWT verification","Caching","Request logging","Graceful degradation"],prerequisites:["Node/JS","REST","Docker","Auth concepts"],tags:["gateway","microservices","rate-limiting","proxy","system-design"],featured:!0,recommended:!0,prerequisiteSlugs:["rest-api-service","url-shortener"],nextSlugs:["saas-platform","distributed-rag-platform"],doc:`## 1. Project Title
API Gateway Service

## 2. Project Summary
A single entry point in front of several backend services: routes by path, verifies JWTs, enforces per-key rate limits, caches hot responses, and emits structured logs/metrics. This is the layer every real microservice deployment has — build it yourself to understand it.

## 3. Problem Statement
Multiple services mean duplicated auth, inconsistent rate limits, scattered logging and a sprawling client contract. Teams need one controlled front door.

## 4. What You Will Build
- Route table (path → upstream service, with rewrites)
- Reverse proxy with timeouts + retries
- JWT verification middleware
- Sliding-window rate limiting (Redis) per key
- Response caching for GET endpoints
- Structured request logs + Prometheus-style metrics
- Health aggregation across upstreams
- Admin API to view/update routes and limits

## 5. Learning Objectives
- Design a proxy that is correct under failure
- Implement distributed rate limiting
- Centralize auth without a single point of trust failure
- Make the gateway observable

## 6. Prerequisites
Required: Node/JS, REST, Docker, auth basics.

## 7. Features
Core: routing, proxy, JWT, rate limits, logs.
Advanced: caching, retries with backoff, health aggregation.
Optional: canary routing per header.
Future: service discovery, WebSocket proxying.

## 8. User Flow
\`\`\`
Client → gateway → auth check → rate limit → route → upstream → response (maybe cached) → log + metric
\`\`\`

## 9. System Architecture
\`\`\`
Clients → Gateway (Node)
   ├── AuthMiddleware (JWT verify) → Redis (rate limit) → Router → Upstream services
   ├── CacheMiddleware → Redis cache
   └── Logging/Metrics → Prometheus/ELK
Admin UI → Admin API → route table (Postgres/JSON)
\`\`\`

## 10. Component Architecture
Router, ProxyHandler, AuthMiddleware, RateLimiter, CacheMiddleware, RetryPolicy, MetricsEmitter, HealthAggregator, AdminApi.

## 11. Database Architecture
routes (path, upstream, methods, auth_required, cache_ttl); rate_limits (key, window, count) in Redis; access_logs (ts, path, status, latency, user) in Postgres.

## 12. API Architecture
Gateway routes: /auth/*, /users/*, /orders/* (proxied). Admin: GET /admin/routes · PUT /admin/routes · GET /admin/health · GET /metrics.

## 13. AI/ML Architecture
None required. Optional: anomaly detection on gateway logs (see Model Monitoring) or LLM-based request classification.

## 14. Technology Stack
Node.js — high-concurrency proxy. Redis — rate limits + cache. Docker — deploy. PostgreSQL — routes + logs. Prometheus — metrics.

## 15. Development Phases
Phase 1: router + proxy. Phase 2: JWT auth. Phase 3: rate limiting. Phase 4: caching. Phase 5: logging/metrics. Phase 6: retries + health. Phase 7: admin API + deploy.

## 16. Task Breakdown
- [ ] Build route table + proxy handler
- [ ] Add timeouts and error mapping
- [ ] Implement JWT verification middleware
- [ ] Implement sliding-window rate limiter
- [ ] Add response caching with TTL
- [ ] Add retry with backoff
- [ ] Emit structured logs + metrics
- [ ] Build health aggregation endpoint
- [ ] Build admin API for routes
- [ ] Load-test and deploy

## 17. Testing Strategy
Unit: rate-limit math, route matching. Integration: proxy to a fake upstream. Security: invalid JWT, spoofed headers. Load: p95 latency + limit enforcement under burst.

## 18. Deployment Architecture
Gateway replicas behind a LB (stateless except Redis) + Redis + Postgres. Env: JWT_SECRET, REDIS_URL, DATABASE_URL, UPSTREAMS. Graceful shutdown; drain before deploy.

## 19. Security Considerations
JWT verification with key rotation, never trust client-forwarded auth, limit body size, TLS termination, rate-limit admin API.

## 20. MVP Definition
MVP: routing + JWT + rate limit. V2: caching + retries. V3: metrics + admin. Production: service discovery, canaries, WebSocket.

## 21. Career Relevance
Backend Developer, Platform Engineer, Solutions Architect. Skills: proxying, distributed rate limiting, auth, caching, observability.`},{id:"p-collab-editor",slug:"realtime-collab-editor",title:"Real-Time Collaborative Editor",description:"Multiple users editing one document live — CRDT/OT conflict resolution, presence cursors and collaborative UX. The distributed-systems capstone.",careerIds:["full-stack-developer","backend-developer","software-engineer"],roadmapSkillIds:["react","nodejs","redis","postgresql","typescript","javascript"],domain:"Web / Real-time",category:"Collaboration",difficulty:"expert",projectType:"capstone",complexity:{architecture:"high",coding:"high",ai:"low",database:"high",deployment:"high"},stack:["React","TypeScript","Node.js","WebSockets","Redis","PostgreSQL","CRDT library"],skills:["OT/CRDT conflict resolution","Operational transforms","Presence","WebSocket scaling","Collaborative UX"],prerequisites:["TypeScript","Real-time experience (Real-Time Chat project)","Distributed systems basics"],tags:["collaboration","crdt","ot","realtime","capstone"],featured:!0,recommended:!0,prerequisiteSlugs:["realtime-chat-notifications","realtime-chat-notifications"],nextSlugs:[],doc:`## 1. Project Title
Real-Time Collaborative Editor

## 2. Project Summary
A Google-Docs-style editor: many users edit the same document simultaneously, see each other's cursors, and never lose work — even when edits race. The core is conflict resolution (CRDT or OT): you will implement or integrate a CRDT, apply operations, broadcast deltas and persist a consistent document.

## 3. Problem Statement
Simultaneous edits to one document must converge to one consistent result for everyone. "Last write wins" destroys work; naive locking kills collaboration.

## 4. What You Will Build
- Document model with operations (insert/delete/format)
- CRDT (or OT) integration for conflict-free merge
- WebSocket broadcast of operations to room members
- Presence: cursors + selections per user
- Persistence: document snapshot + operation log (replay)
- Auth + document sharing
- Editor UI (rich text) wired to the CRDT state

## 5. Learning Objectives
- Understand why concurrent edits conflict and how CRDTs/OT solve it
- Apply operations with correct ordering (causal delivery)
- Persist a log that can be replayed or snapshot/compacted
- Scale rooms across multiple WS instances

## 6. Prerequisites
Required: TypeScript, WebSockets, the Real-Time Chat project. Recommended: distributed-systems theory basics.

## 7. Features
Core: live editing, cursors, persistence, auth.
Advanced: offline edits queued + merged on reconnect, comments.
Optional: format history/undo, export.
Future: multiplayer selection awareness at scale.

## 8. User Flow
\`\`\`
Open doc → join room (WS) → edit → operation broadcast → all clients apply → save snapshot + log
Offline → queue ops → reconnect → merge → converge
\`\`\`

## 9. System Architecture
\`\`\`
Editors (React + CRDT) ⇄ WS Gateway (Node, rooms) ⇄ Redis pub/sub (cross-instance)
                                     ↓
                    DocumentService → Postgres (snapshots + op log)
\`\`\`

## 10. Component Architecture
CrdtCore (merge logic), OpGenerator, BroadcastService, PresenceTracker, RoomRegistry, SnapshotStore, OpLog, DocumentApi.

## 11. Database Architecture
documents (id, title, owner_id, snapshot jsonb, version); operations (id, document_id FK, op jsonb, seq, client_id, ts); doc_members (document_id, user_id, role). Snapshot + op log enable replay.

## 12. API Architecture
WS /api/ws?doc= (ops + presence) · HTTP GET /api/documents/:id (initial state) · POST /api/documents · sharing endpoints. Ops protocol: {clientId, seq, op}.

## 13. AI/ML Architecture
None required. Optional: AI summarization/completion of documents (see LLM projects) layered on the same data.

## 14. Technology Stack
Yjs (CRDT) or custom OT — conflict resolution. Node — WS gateway. Redis — pub/sub across instances. PostgreSQL — snapshots + log. React — editor UI.

## 15. Development Phases
Phase 1: document + op model. Phase 2: CRDT integration. Phase 3: WS broadcast. Phase 4: presence cursors. Phase 5: persistence + replay. Phase 6: auth + sharing. Phase 7: offline + scale.

## 16. Task Breakdown
- [ ] Design op model (insert/delete/format)
- [ ] Integrate CRDT library
- [ ] Build WS room + broadcast
- [ ] Add presence (cursors/selections)
- [ ] Persist snapshots + op log
- [ ] Implement replay from log
- [ ] Add auth + document sharing
- [ ] Queue offline ops + merge on reconnect
- [ ] Scale across instances with Redis
- [ ] Test convergence under concurrent edits

## 17. Testing Strategy
Unit: CRDT merge converges (property tests: random interleavings → same final state). Integration: two clients edit concurrently → identical result. Load: many cursors in one room. Recovery: replay after crash.

## 18. Deployment Architecture
WS gateway (autoscale, stateless) + Redis + Postgres. Env: REDIS_URL, DATABASE_URL, JWT_SECRET. Snapshot + compact the op log periodically.

## 19. Security Considerations
Doc membership checks on every op, rate-limit ops, validate op ranges, encrypt at rest, audit access.

## 20. MVP Definition
MVP: two users, one doc, CRDT merge, persistence. V2: cursors + sharing. V3: offline merge + comments. Production: compaction, multi-region, scale testing.

## 21. Career Relevance
Full Stack Developer, Backend Developer, Software Engineer. Skills: CRDT/OT, real-time systems, conflict resolution, presence, distributed persistence.`}],h=[{id:"p-ci-cd",slug:"ci-cd-pipeline",title:"CI/CD Pipeline",description:"Automated test, build and deploy for a real app — environments, gates, artifacts and rollbacks. The DevOps foundation skill.",careerIds:["devops-engineer","platform-engineer","site-reliability-engineer","software-engineer"],roadmapSkillIds:["ci-cd","docker","github","git","bash","jenkins"],domain:"DevOps",category:"CI/CD",difficulty:"intermediate",projectType:"industry",complexity:{architecture:"medium",coding:"medium",ai:"low",database:"low",deployment:"high"},stack:["GitHub Actions (or Jenkins)","Docker","Bash","Cloud deploy target"],skills:["Pipeline design","Environment management","Artifact management","Deploy strategies","Rollbacks"],prerequisites:["Git","Docker basics","A small app you own"],tags:["ci-cd","devops","github-actions","automation","deploy"],featured:!0,recommended:!0,prerequisiteSlugs:["developer-cli-tool","rest-api-service"],nextSlugs:["infrastructure-as-code","kubernetes-platform"],doc:`## 1. Project Title
CI/CD Pipeline

## 2. Project Summary
Take a small app you already have and automate everything between "push" and "running in production": lint + unit tests, build container images, push artifacts, deploy to dev/staging, run smoke tests, and promote to production with one-click rollback.

## 3. Problem Statement
Manual deploys are slow, error-prone and unrepeatable. Every team needs a pipeline where "main is always deployable" is enforced by automation, not discipline.

## 4. What You Will Build
- CI workflow: lint, typecheck, unit tests on every push/PR
- Container build + push to a registry
- Dev/staging/production environments with promotion gates
- Smoke + integration tests after deploy
- One-click (or automated) rollback
- Status badges + failure notifications

## 5. Learning Objectives
- Design pipeline stages with clear gates
- Manage environments and promotion safely
- Build and version container images
- Roll back confidently

## 6. Prerequisites
Required: Git, Docker basics, an app to deploy. Recommended: basic shell scripting.

## 7. Features
Core: CI on push, image build, staged deploys, smoke tests.
Advanced: promotion approvals, rollback automation, caching.
Optional: canary deploys, dependency scanning.
Future: GitOps (see Infrastructure as Code).

## 8. User Flow
\`\`\`
Push/PR → lint+tests → build image → push registry → deploy dev → tests → deploy staging → approve → prod
\`\`\`

## 9. System Architecture
\`\`\`
Git → CI runner → jobs (test/build) → registry (image) → deploy job → environments
                                                                → smoke test job → notification
\`\`\`

## 10. Component Architecture
WorkflowDefinition, TestJob, BuildJob, ArtifactRegistry, DeployJob, SmokeTestJob, PromotionGate, RollbackScript, Notifier.

## 11. Database Architecture
None in v1 — the pipeline is code (YAML) + CI provider state. Optional later: deployment history store.

## 12. API Architecture
CI provider webhooks/APIs: trigger workflows, read status, dispatch deploys. Deploy target API: create release.

## 13. AI/ML Architecture
None required. Optional: failure triage assistant that reads pipeline logs (LLM).

## 14. Technology Stack
GitHub Actions — CI/CD (or Jenkins for self-hosted). Docker — build/packaging. Bash — glue. Any cloud — deploy target.

## 15. Development Phases
Phase 1: CI for tests. Phase 2: image build + registry. Phase 3: dev deploy. Phase 4: staging + smoke. Phase 5: promotion + prod. Phase 6: rollback + notifications.

## 16. Task Breakdown
- [ ] Set up CI workflow (lint + tests)
- [ ] Add caching for faster runs
- [ ] Build and push container images
- [ ] Automate dev environment deploy
- [ ] Add staging environment
- [ ] Add smoke tests post-deploy
- [ ] Add promotion gate to production
- [ ] Implement rollback script
- [ ] Add failure notifications
- [ ] Document the pipeline

## 17. Testing Strategy
The pipeline itself is tested by running it: CI fails on bad code, deploy fails on bad image, smoke fails on broken app. Chaos: break a test → verify pipeline stops the deploy.

## 18. Deployment Architecture
CI runner + container registry + deploy targets per environment. Env: registry creds, deploy secrets (stored as CI secrets, never in code).

## 19. Security Considerations
Secrets in the vault, not the repo; least-privilege deploy creds; pin base images; scan images for vulnerabilities.

## 20. MVP Definition
MVP: CI tests + dev deploy. V2: staging + smoke. V3: promotion + rollback. Production: canaries, GitOps, dependency scanning.

## 21. Career Relevance
DevOps Engineer, Platform Engineer, SRE, Software Engineer. Skills: pipeline design, environments, artifact management, rollbacks.`},{id:"p-infra-as-code",slug:"infrastructure-as-code",title:"Infrastructure as Code (Terraform)",description:"Provision cloud infrastructure declaratively with Terraform — modules, state, environments and drift control.",careerIds:["cloud-engineer","devops-engineer","platform-engineer","cloud-architect"],roadmapSkillIds:["terraform","aws","azure","google-cloud","bash","ci-cd"],domain:"Cloud",category:"IaC",difficulty:"advanced",projectType:"industry",complexity:{architecture:"high",coding:"medium",ai:"low",database:"medium",deployment:"high"},stack:["Terraform","AWS (or Azure/GCP)","Docker","GitHub Actions"],skills:["Declarative provisioning","Terraform modules","Remote state","Environments","Drift control"],prerequisites:["Cloud basics","Git","The CI/CD Pipeline project (recommended)"],tags:["terraform","iac","cloud","infrastructure","aws"],recommended:!0,prerequisiteSlugs:["ci-cd-pipeline"],nextSlugs:["kubernetes-platform","cloud-migration"],doc:`## 1. Project Title
Infrastructure as Code (Terraform)

## 2. Project Summary
Provision a real cloud environment (VPC, subnets, instances, RDS, S3, load balancer) entirely with Terraform: modular, versioned, with remote state, and applied through CI — not the console. Destroy and recreate it from scratch to prove reproducibility.

## 3. Problem Statement
Clicking through cloud consoles produces unreviewable, undriftable, unshareable infrastructure. Teams need the whole environment as versioned, reviewable code.

## 4. What You Will Build
- Terraform project with provider + backend (remote state)
- Reusable modules: vpc, compute, database, storage
- Workspaces/environments (dev/staging/prod)
- Variables + validation + locals
- CI pipeline: plan on PR, apply on merge
- Drift detection (plan on schedule) + destroy guard
- Documentation of the whole architecture

## 5. Learning Objectives
- Think of infrastructure as versioned state
- Write reusable Terraform modules
- Manage remote state safely (locking, isolation)
- Apply infra changes through review, not consoles

## 6. Prerequisites
Required: cloud fundamentals, Git. Recommended: CI/CD Pipeline project.

## 7. Features
Core: modules, remote state, environments, CI apply.
Advanced: drift detection, destroy protection, data sources.
Optional: policy checks (sentinel/OPA), cost estimation.
Future: GitOps with ArgoCD.

## 8. User Flow
\`\`\`
PR changes TF → CI plan (diff) → review → merge → CI apply → environment updated → drift scan
\`\`\`

## 9. System Architecture
\`\`\`
Terraform (modules: vpc/compute/db/storage) → provider → cloud (dev/staging/prod)
State (S3 + DynamoDB lock) ← CI runner (plan/apply)
\`\`\`

## 10. Component Architecture
RootModule, VpcModule, ComputeModule, DbModule, StorageModule, BackendConfig, EnvConfig (tfvars), Cipipeline.

## 11. Database Architecture
Remote state: S3 bucket + DynamoDB lock table. The DB it provisions (RDS) is infrastructure, managed by the db module.

## 12. API Architecture
No app API — the surface is terraform CLI (init/plan/apply/destroy) + CI orchestration + provider APIs.

## 13. AI/ML Architecture
None required. Optional: an LLM assistant for Terraform diffs ("explain this plan").

## 14. Technology Stack
Terraform — IaC. AWS (or Azure/GCP) — cloud. GitHub Actions — plan/apply CI. tfsec/checkov — static checks.

## 15. Development Phases
Phase 1: provider + backend. Phase 2: vpc module. Phase 3: compute module. Phase 4: db + storage. Phase 5: environments. Phase 6: CI plan/apply. Phase 7: drift + hardening.

## 16. Task Breakdown
- [ ] Set up remote state with locking
- [ ] Write the vpc module
- [ ] Write the compute module
- [ ] Write the db module
- [ ] Write the storage module
- [ ] Add dev/staging/prod environments
- [ ] Add CI plan on PR + apply on merge
- [ ] Add tfsec/checkov checks
- [ ] Add drift detection
- [ ] Destroy + recreate to prove reproducibility

## 17. Testing Strategy
terraform validate + plan as CI gates; tflint/tfsec static checks; destroy-and-recreate test proves idempotency; review every plan diff.

## 18. Deployment Architecture
CI runner with cloud creds (least-privilege), remote state per environment. Env: cloud creds in vault, TF_BACKEND config.

## 19. Security Considerations
Least-privilege provider creds, no secrets in state (sensitive values marked), destroy protection on prod, audit CI approvals.

## 20. MVP Definition
MVP: one module + one environment + remote state. V2: modules + environments. V3: CI apply + drift. Production: policy as code, GitOps.

## 21. Career Relevance
Cloud Engineer, DevOps Engineer, Platform Engineer, Cloud Architect. Skills: Terraform, modules, remote state, environments, drift control.`},{id:"p-kubernetes",slug:"kubernetes-platform",title:"Kubernetes Deployment Platform",description:"Containerize an app and run it on Kubernetes — manifests, Helm, ingress, scaling, probes and self-healing.",careerIds:["kubernetes-engineer","devops-engineer","site-reliability-engineer","platform-engineer"],roadmapSkillIds:["kubernetes","docker","bash","ci-cd","linux"],domain:"Cloud",category:"Container Orchestration",difficulty:"advanced",projectType:"industry",complexity:{architecture:"high",coding:"medium",ai:"low",database:"medium",deployment:"high"},stack:["Kubernetes","Docker","Helm","Ingress","kubectl","Prometheus"],skills:["Pod/deployment design","Helm charts","Probes & health","Autoscaling","Ingress/networking","Self-healing"],prerequisites:["Docker","Linux basics","CI/CD experience"],tags:["kubernetes","helm","containers","orchestration","devops"],featured:!0,recommended:!0,prerequisiteSlugs:["ci-cd-pipeline","infrastructure-as-code"],nextSlugs:["observability-platform"],doc:`## 1. Project Title
Kubernetes Deployment Platform

## 2. Project Summary
Take a containerized app (from your CI/CD project) and run it on Kubernetes properly: deployments with rolling updates, services + ingress, config/secrets, liveness/readiness probes, horizontal autoscaling, and a Helm chart to package it all. The app should survive node failures and deploys without downtime.

## 3. Problem Statement
One container is not a platform. Teams need declarative orchestration: self-healing, rolling updates, scaling and consistent environments.

## 4. What You Will Build
- Containerized app with proper image tagging
- Deployment + Service + Ingress manifests
- ConfigMaps + Secrets (externalized)
- Liveness/readiness/startup probes
- HorizontalPodAutoscaler on CPU/requests
- Helm chart parameterizing environments
- Rollout strategy (rolling/blue-green) + rollback demo
- kube dashboard-free: kubectl/Helm + docs

## 5. Learning Objectives
- Model apps declaratively (desired state, not steps)
- Wire networking: Service → Ingress → DNS
- Prove self-healing (kill a pod, watch it recover)
- Package and release with Helm

## 6. Prerequisites
Required: Docker, Linux, CI/CD. Recommended: IaC concepts.

## 7. Features
Core: deployment, service, ingress, probes, HPA.
Advanced: Helm, resource limits, node affinity.
Optional: blue-green via Helm, network policies.
Future: GitOps (ArgoCD), operators.

## 8. User Flow
\`\`\`
helm install → pods scheduled → probes pass → ingress routes → traffic flows
Scale (load) → HPA adds replicas → kill pod → Deployment recreates → zero downtime
\`\`\`

## 9. System Architecture
\`\`\`
Ingress → Service → Deployment (replicas) → Pods (probes, limits)
  ↑ env/config: ConfigMap + Secrets
  ↑ scaling: HPA → metrics
  ↑ release: Helm chart → values per env
\`\`\`

## 10. Component Architecture
DeploymentManifests, ServiceConfig, IngressRules, ProbeConfig, HpaConfig, HelmChart, SecretManagement, RolloutStrategy.

## 11. Database Architecture
App DB runs as a StatefulSet (or managed outside the cluster); manifests: PVC + StatefulSet for local dev; document tradeoffs vs managed DB.

## 12. API Architecture
Kubernetes API (declarative objects) + ingress routes to the app. No custom API needed.

## 13. AI/ML Architecture
None required. Optional: log-anomaly assistant (see LLM projects) or prediction for autoscaling (see Time-Series).

## 14. Technology Stack
Kubernetes — orchestration. Helm — packaging. Prometheus — metrics source for HPA. kubectl — ops. Docker — images.

## 15. Development Phases
Phase 1: image + manifests. Phase 2: service + ingress. Phase 3: config + secrets. Phase 4: probes. Phase 5: HPA. Phase 6: Helm packaging. Phase 7: rollout + failover tests.

## 16. Task Breakdown
- [ ] Create Deployment manifest
- [ ] Add Service + Ingress
- [ ] Externalize config via ConfigMap + Secrets
- [ ] Add liveness/readiness probes
- [ ] Set resource requests/limits
- [ ] Configure HPA
- [ ] Package a Helm chart
- [ ] Test rolling update + rollback
- [ ] Prove self-healing (kill pods)
- [ ] Document the platform

## 17. Testing Strategy
Manifest validation (kubeconform), conftest policy checks, live chaos tests: kill pod, scale spike, failed image rollback — each must recover.

## 18. Deployment Architecture
Cluster (kind/minikube locally, managed EKS/GKE later) + Helm releases per env. Env: kubeconfig, registry creds. ArgoCD/GitOps as the evolution path.

## 19. Security Considerations
Network policies, least-privilege RBAC, image scanning, secrets via external provider (not plain manifests), TLS ingress.

## 20. MVP Definition
MVP: deployment + service + probes. V2: ingress + HPA. V3: Helm + rollouts. Production: GitOps, operators, multi-cluster.

## 21. Career Relevance
Kubernetes Engineer, DevOps Engineer, SRE, Platform Engineer. Skills: orchestration, probes, autoscaling, Helm, self-healing systems.`},{id:"p-observability",slug:"observability-platform",title:"Observability Platform",description:"Metrics, logs and traces for your services — collection, dashboards, alerts and a runbook culture. See what your system is doing.",careerIds:["site-reliability-engineer","devops-engineer","platform-engineer"],roadmapSkillIds:["docker","python","linux","bash","prompt-engineering"],domain:"DevOps",category:"Observability",difficulty:"advanced",projectType:"industry",complexity:{architecture:"high",coding:"high",ai:"low",database:"high",deployment:"high"},stack:["Prometheus","Grafana","Loki/ELK","OpenTelemetry","Docker"],skills:["Metric design","Structured logging","Distributed tracing","SLOs & alerts","Dashboards"],prerequisites:["Linux","Docker","A service to observe","The CI/CD Pipeline project (recommended)"],tags:["observability","prometheus","grafana","sre","monitoring"],recommended:!0,prerequisiteSlugs:["ci-cd-pipeline","kubernetes-platform"],nextSlugs:["model-monitoring-platform"],doc:`## 1. Project Title
Observability Platform

## 2. Project Summary
Instrument your services with metrics, structured logs and traces; collect them with Prometheus/Loki (or ELK); build Grafana dashboards; and define alert rules with SLOs. The goal: when something breaks, you already know where and why.

## 3. Problem Statement
"You'll know when it breaks" is not an ops strategy. Teams need signals — metrics, logs, traces — correlated into answers, plus alerts that fire on user impact.

## 4. What You Will Build
- Instrument a service: counters, histograms, RED/USE metrics
- Structured logging (JSON, request IDs)
- OpenTelemetry tracing (spans across calls)
- Prometheus scraping + recording rules
- Log aggregation (Loki/ELK) with correlation
- Grafana dashboards (latency, errors, saturation)
- Alert rules (PromQL) + alertmanager notifications
- SLO burn-rate alerts + a simple runbook

## 5. Learning Objectives
- Choose the right metrics (RED for requests, USE for resources)
- Correlate logs ↔ traces with trace/request IDs
- Write alerts that measure user impact (SLO burn)
- Turn incidents into runbooks

## 6. Prerequisites
Required: Linux, Docker, a service you own. Recommended: CI/CD experience.

## 7. Features
Core: metrics, structured logs, traces, dashboards, alerts.
Advanced: SLO burn-rate alerts, log↔trace correlation.
Optional: custom exporters, anomaly detection.
Future: root-cause analysis (see Model Monitoring).

## 8. User Flow
\`\`\`
Service emits metrics/logs/traces → collectors → storage → dashboards
  → alert rule breached → notification → runbook → fix → verify
\`\`\`

## 9. System Architecture
\`\`\`
Service (instrumented) → Prometheus (metrics) → Grafana (dashboards)
                       → Loki/ELK (logs)   → Alertmanager → notifications
                       → OTLP → Jaeger (traces)
\`\`\`

## 10. Component Architecture
InstrumentationLayer, MetricExporter, LogPipeline, TraceCollector, PrometheusConfig, AlertRules, DashboardTemplates, SloCalculator, RunbookRepo.

## 11. Database Architecture
TSDB (Prometheus), log store (Loki/ELK), trace store (Jaeger) — these are the "databases" of the platform.

## 12. API Architecture
Standard endpoints: /metrics (Prometheus), OTLP collector, /ready /health on the service. Alertmanager webhook → Slack/email.

## 13. AI/ML Architecture
None required. Optional: anomaly detection on metrics (see Model Monitoring) or an LLM that reads logs/runbooks to assist triage.

## 14. Technology Stack
Prometheus — metrics. Grafana — dashboards. Loki/ELK — logs. OpenTelemetry — traces. Alertmanager — alerts. Docker — deploy.

## 15. Development Phases
Phase 1: instrument a service. Phase 2: Prometheus scrape. Phase 3: structured logs. Phase 4: tracing. Phase 5: Grafana. Phase 6: alert rules. Phase 7: SLOs + runbooks.

## 16. Task Breakdown
- [ ] Instrument request metrics (RED)
- [ ] Export Prometheus metrics
- [ ] Add structured JSON logging with request IDs
- [ ] Add OpenTelemetry tracing
- [ ] Set up log aggregation + correlation
- [ ] Build Grafana dashboards
- [ ] Write PromQL alert rules
- [ ] Wire Alertmanager notifications
- [ ] Define SLO burn-rate alerts
- [ ] Write runbooks for common failures

## 17. Testing Strategy
Unit: metric naming/units. Integration: inject a failing dependency → error metrics rise → alert fires. Load: generate latency → dashboard reflects it. Drill: kill a pod, follow the runbook.

## 18. Deployment Architecture
Docker Compose (or k8s) for the stack + instrumented service. Env: collector endpoints, alert webhooks. Retention policies per signal.

## 19. Security Considerations
Protect dashboards (auth), avoid logging PII, authenticate scrape endpoints, alert on ingestion failure.

## 20. MVP Definition
MVP: metrics + dashboards + one alert. V2: logs + traces. V3: SLO alerts + runbooks. Production: anomaly detection, root-cause tooling.

## 21. Career Relevance
SRE, DevOps Engineer, Platform Engineer. Skills: metric design, structured logging, tracing, SLOs, alerting, runbooks.`},{id:"p-serverless",slug:"serverless-api",title:"Serverless API",description:"Build and deploy an API with serverless functions — cold starts, auth, quotas and cost-aware design.",careerIds:["cloud-engineer","backend-developer","full-stack-developer"],roadmapSkillIds:["aws","nodejs","python","rest-apis","javascript","google-cloud"],domain:"Cloud",category:"Serverless",difficulty:"intermediate",projectType:"real-world",complexity:{architecture:"medium",coding:"medium",ai:"low",database:"medium",deployment:"medium"},stack:["AWS Lambda (or Cloud Functions)","API Gateway","Node.js/Python","DynamoDB/Postgres","S3"],skills:["Function design","Cold-start management","Event-driven patterns","Quotas & auth","Cost awareness"],prerequisites:["Node/JS or Python","REST","Cloud basics"],tags:["serverless","lambda","aws","api","functions"],recommended:!0,prerequisiteSlugs:["rest-api-service"],nextSlugs:["file-storage-service","streaming-data-pipeline"],doc:`## 1. Project Title
Serverless API

## 2. Project Summary
Build a real API as serverless functions (e.g. a notes API or an image-processing API): HTTP functions behind a gateway, auth with tokens, a NoSQL/relational data store, and event-driven background work (thumbnails, emails). Learn the serverless mindset — scale to zero, pay per invocation, design around cold starts.

## 3. Problem Statement
Traditional servers idle at 3am still costing money, and autoscaling is your problem. Serverless removes capacity planning for bursty, event-driven workloads.

## 4. What You Will Build
- HTTP functions (CRUD for your domain)
- API Gateway routing + CORS
- Token auth (JWT/cognito-style) with per-user data
- Data layer (DynamoDB or serverless Postgres)
- Event-driven worker: S3 upload → thumbnail/validation function
- Quotas + usage tracking per user
- Local emulation for development + tests

## 5. Learning Objectives
- Design functions with bounded, testable inputs/outputs
- Handle cold starts and function timeouts
- Build event-driven pipelines (S3 → function → store)
- Keep costs predictable with quotas

## 6. Prerequisites
Required: JS or Python, REST, cloud basics.

## 7. Features
Core: CRUD functions, auth, gateway, data store.
Advanced: event worker, quotas, local emulator.
Optional: WebSocket function, scheduled jobs (cron).
Future: Step Functions orchestration.

## 8. User Flow
\`\`\`
Client → API Gateway → auth → function → data store → response
Upload to S3 → event → worker function → processed → notification
\`\`\`

## 9. System Architecture
\`\`\`
API Gateway → Lambda (auth, CRUD) → DynamoDB/Postgres
S3 upload → event → Lambda worker → processed output → S3/DB → notify
Scheduled rule → Lambda cron (cleanup/reports)
\`\`\`

## 10. Component Architecture
AuthFunction, CrudFunctions, DataAccess, EventWorker, ScheduledJob, QuotaTracker, LocalEmulator, InfraAsCode (SAM/Serverless framework).

## 11. Database Architecture
DynamoDB: table with PK user_id, SK item_id. Or serverless Postgres (Neon/Aurora). Indexes on common access patterns only.

## 12. API Architecture
REST via gateway: POST /items · GET /items/:id · PUT · DELETE. Event: S3:ObjectCreated → worker. Cron: daily usage report.

## 13. AI/ML Architecture
None required. Optional: an LLM function (summary/classification) fits naturally into the event pipeline.

## 14. Technology Stack
AWS Lambda + API Gateway (or GCP Cloud Functions). Node/Python — runtimes. DynamoDB — data. S3 — storage/events. SAM/Serverless — IaC.

## 15. Development Phases
Phase 1: local functions + emulator. Phase 2: gateway + CRUD. Phase 3: auth. Phase 4: data layer. Phase 5: event worker. Phase 6: quotas + monitoring. Phase 7: deploy + cost review.

## 16. Task Breakdown
- [ ] Scaffold functions with local emulation
- [ ] Build CRUD functions
- [ ] Wire API Gateway routing + CORS
- [ ] Add token auth + per-user data
- [ ] Set up data store with access patterns
- [ ] Build S3 → worker event pipeline
- [ ] Add scheduled cleanup/report job
- [ ] Add per-user quotas
- [ ] Add monitoring + alerting
- [ ] Deploy and review costs

## 17. Testing Strategy
Unit: function logic. Integration: emulator end-to-end. Event: upload → worker → output. Load: burst test — assert no throttling; monitor cold-start latency.

## 18. Deployment Architecture
Serverless framework/SAM deploys functions + gateway + resources. Env: table names, auth config. Watch CloudWatch logs + cost alarms.

## 19. Security Considerations
Least-privilege IAM per function, validate inputs, token expiry, encrypt data, don't log secrets.

## 20. MVP Definition
MVP: CRUD functions + gateway + data. V2: auth + event worker. V3: quotas + monitoring. Production: orchestration, multi-region.

## 21. Career Relevance
Cloud Engineer, Backend Developer, Full Stack Developer. Skills: function design, event-driven patterns, cold starts, quotas, cost engineering.`},{id:"p-db-replication",slug:"database-replication",title:"Database Replication & Failover",description:"Primary-replica replication, read scaling, failover and point-in-time recovery for a live database — the DBA's core operational skill.",careerIds:["database-engineer","database-administrator","site-reliability-engineer"],roadmapSkillIds:["postgresql","mysql","linux","bash","sql"],domain:"Databases",category:"Database Ops",difficulty:"expert",projectType:"industry",complexity:{architecture:"high",coding:"medium",ai:"low",database:"high",deployment:"high"},stack:["PostgreSQL (or MySQL)","Replication","pgBackRest","HAProxy","Linux"],skills:["Streaming replication","Read replicas","Failover automation","Backup/recovery","Capacity planning"],prerequisites:["SQL","Linux","Database internals basics","A database with real data"],tags:["database","replication","failover","postgres","dba"],featured:!0,recommended:!0,prerequisiteSlugs:["rest-api-service","sql-query-optimizer"],nextSlugs:[],doc:`## 1. Project Title
Database Replication & Failover

## 2. Project Summary
Take a PostgreSQL (or MySQL) database serving a real application and make it resilient: streaming replication to replicas, read traffic routed to replicas, automatic failover when the primary dies, plus a tested backup/recovery story with point-in-time recovery.

## 3. Problem Statement
A single database is a single point of failure — hardware dies, disks fill, queries spike. Production databases need replication, failover and provable recovery.

## 4. What You Will Build
- Primary + replica setup with streaming replication
- Read/write splitting (app-level or HAProxy)
- Failover automation (Patroni or manual runbook)
- Backup strategy: full + WAL archiving, PITR
- Recovery drill: restore to a point in time
- Monitoring: replication lag, disk, connections
- Capacity plan: when to scale reads vs writes

## 5. Learning Objectives
- Configure and verify streaming replication
- Design failover that is fast and safe
- Prove recoverability with real drills
- Monitor the signals that predict trouble

## 6. Prerequisites
Required: SQL, Linux, database fundamentals. Recommended: a small app writing to the DB.

## 7. Features
Core: replication, read replicas, backups, monitoring.
Advanced: automated failover (Patroni), PITR, lag alerts.
Optional: logical replication for reporting, encryption at rest.
Future: multi-region, sharding.

## 8. User Flow
\`\`\`
Writes → primary → WAL → replicas (streaming)
Reads → replica(s) via LB
Primary dies → failover promotes replica → app reconnects → drill documented
\`\`\`

## 9. System Architecture
\`\`\`
App writes → Primary (Postgres) ── WAL streaming ──→ Replica 1 / Replica 2
App reads → HAProxy → replicas
Failover: Patroni → promote replica → new primary → app DNS/LB updated
Backups: pgBackRest full + WAL archive → PITR restore
\`\`\`

## 10. Component Architecture
ReplicationConfig, BackupJob, PitrRestore, FailoverCoordinator, ReadRouter, LagMonitor, CapacityPlan, Runbooks.

## 11. Database Architecture
The project IS database operations: schemas untouched, but you manage primary/replica topology, WAL archiving, and retention.

## 12. API Architecture
App-level: read/write split via connection config. Ops: pgBackRest commands, patroni REST API, monitoring endpoints.

## 13. AI/ML Architecture
None required. Optional: capacity forecasting (see Time-Series) using the monitoring data.

## 14. Technology Stack
PostgreSQL — the database. Streaming replication + Patroni — HA. HAProxy/PgBouncer — routing. pgBackRest — backups. Prometheus + exporters — monitoring.

## 15. Development Phases
Phase 1: primary + replica. Phase 2: read/write split. Phase 3: backups + PITR. Phase 4: lag monitoring. Phase 5: manual failover drill. Phase 6: automated failover (Patroni). Phase 7: capacity plan + docs.

## 16. Task Breakdown
- [ ] Set up primary + streaming replica
- [ ] Verify replication lag stays ~0
- [ ] Configure read/write splitting
- [ ] Implement full + WAL backups
- [ ] Prove point-in-time recovery in a drill
- [ ] Add lag + disk + connection monitoring
- [ ] Write manual failover runbook
- [ ] Automate failover with Patroni
- [ ] Test app reconnection after failover
- [ ] Write the capacity plan

## 17. Testing Strategy
Recovery drills: restore from backup to a target time, verify data. Failover drills: kill primary, measure RTO/RPO, app must reconnect. Load: read scaling actually improves p95.

## 18. Deployment Architecture
Primary + replicas (VMs or managed-ish), HAProxy, backup storage. Env: DB creds, backup paths, monitoring config. Document RTO/RPO targets.

## 19. Security Considerations
Encrypted replication, least-privilege DB roles, backup encryption, restrict failover API, audit all ops.

## 20. MVP Definition
MVP: replica + backups + manual failover. V2: lag monitoring + PITR. V3: automated failover. Production: multi-region, sharding, capacity automation.

## 21. Career Relevance
Database Engineer, DBA, SRE. Skills: replication, failover, backup/recovery, lag monitoring, capacity planning.`},{id:"p-sql-optimizer",slug:"sql-query-optimizer",title:"SQL Query Performance Analyzer",description:"Diagnose and fix slow queries: EXPLAIN analysis, index design, schema refactors and before/after benchmarks.",careerIds:["database-engineer","data-analyst","backend-developer","database-administrator"],roadmapSkillIds:["sql","postgresql","mysql","bash","python"],domain:"Databases",category:"Database Performance",difficulty:"intermediate",projectType:"real-world",complexity:{architecture:"medium",coding:"medium",ai:"low",database:"high",deployment:"low"},stack:["PostgreSQL (or MySQL)","EXPLAIN ANALYZE","pg_stat_statements","Python","Index tooling"],skills:["EXPLAIN reading","Index design","Query rewriting","Schema modeling","Benchmarking"],prerequisites:["SQL","Database basics"],tags:["sql","performance","indexes","postgres","optimization"],recommended:!0,prerequisiteSlugs:["rest-api-service","data-dashboard"],nextSlugs:["database-replication"],doc:`## 1. Project Title
SQL Query Performance Analyzer

## 2. Project Summary
A toolkit + workflow for making slow database queries fast: capture slow queries (pg_stat_statements), explain them, design indexes, rewrite queries, and benchmark before/after with honest numbers. You build the tooling AND learn to read the plans.

## 3. Problem Statement
Slow queries are the silent killer of applications. Without a systematic method — capture, explain, index, measure — "optimization" is guesswork.

## 4. What You Will Build
- Slow-query capture (pg_stat_statements / slow log)
- Query analysis report: EXPLAIN (ANALYZE, BUFFERS) parsed into readable form
- Index recommendation workflow (with justification, not guessing)
- Benchmark harness: same query, before/after, N runs, stats
- A small dataset generator to make the problem realistic
- Documentation: top 10 anti-patterns found + fixes

## 5. Learning Objectives
- Read EXPLAIN plans and find the bottleneck node
- Design indexes deliberately (covering, composite, partial)
- Rewrite queries that defeat indexes
- Measure honestly (warm caches, many runs, outliers)

## 6. Prerequisites
Required: SQL, basic database knowledge.

## 7. Features
Core: slow-log capture, explain report, index workflow, benchmark.
Advanced: covering/composite/partial index analysis, parameterized queries.
Optional: query plan visualization.
Future: automatic index advisor (ML).

## 8. User Flow
\`\`\`
Capture slow queries → pick one → EXPLAIN ANALYZE → identify scan/join issue → design index/rewrite → benchmark → verify
\`\`\`

## 9. System Architecture
\`\`\`
App DB → pg_stat_statements → capture job → analysis tool → report (markdown/HTML)
Benchmark harness → before/after timings → comparison
\`\`\`

## 10. Component Architecture
SlowQueryCollector, ExplainParser, PlanRenderer, IndexAdvisor, BenchmarkRunner, DatasetGenerator, ReportWriter.

## 11. Database Architecture
You work on an existing schema (e.g. orders/customers with realistic volume). The analyzer's own metadata lives in a small table (query signatures, notes, timings).

## 12. API Architecture
No public API — CLI/SQL tooling. Internal: SQL functions to snapshot stats, benchmark runner scripts.

## 13. AI/ML Architecture
None required. Optional: an LLM that explains EXPLAIN output ("why is this node slow?") — a great LLM+DB combo project.

## 14. Technology Stack
PostgreSQL (or MySQL) — target. EXPLAIN ANALYZE/BUFFERS — analysis. pg_stat_statements — capture. Python — tooling. Docker — reproducible dataset.

## 15. Development Phases
Phase 1: dataset + schema. Phase 2: slow-query capture. Phase 3: explain parser/report. Phase 4: benchmark harness. Phase 5: index workflow + docs.

## 16. Task Breakdown
- [ ] Generate a realistic dataset (1M+ rows)
- [ ] Enable slow-query capture
- [ ] Parse EXPLAIN ANALYZE output
- [ ] Build the analysis report
- [ ] Build the benchmark harness
- [ ] Find 5 real slow queries
- [ ] Design + apply indexes for each
- [ ] Rewrite at least 2 queries
- [ ] Document before/after numbers
- [ ] Write the anti-pattern guide

## 17. Testing Strategy
Benchmarks are the tests: before/after on the same data, warm cache, N runs, median + p95. Verify index usage via EXPLAIN (no Seq Scan surprises).

## 18. Deployment Architecture
Dockerized DB + tooling; reports as static files. Env: DB connection. Keep the dataset generator versioned.

## 19. Security Considerations
Only analyze your own DB, redact PII in reports, no destructive operations without flags.

## 20. MVP Definition
MVP: capture + explain report + one optimized query. V2: benchmark harness + 5 cases. V3: index advisor workflow. Production: automated regression of query plans.

## 21. Career Relevance
Database Engineer, Data Analyst, Backend Developer, DBA. Skills: EXPLAIN analysis, index design, query rewriting, benchmarking.`},{id:"p-api-testing",slug:"api-test-automation",title:"API Test Automation Suite",description:"A maintainable automated test suite for a real API — contract checks, data-driven cases, CI integration and reporting.",careerIds:["qa-engineer","automation-tester","manual-tester","backend-developer"],roadmapSkillIds:["javascript","rest-apis","ci-cd","github","bash"],domain:"QA",category:"Test Automation",difficulty:"beginner",projectType:"fundamental",complexity:{architecture:"low",coding:"medium",ai:"low",database:"low",deployment:"low"},stack:["JavaScript","Vitest/Jest","Supertest","GitHub Actions","REST API"],skills:["Test design","Data-driven testing","Contract validation","Fixtures & cleanup","CI integration"],prerequisites:["JavaScript","REST basics"],tags:["qa","testing","api","automation","ci"],recommended:!0,prerequisiteSlugs:["rest-api-service","developer-cli-tool"],nextSlugs:["performance-testing","ci-cd-pipeline"],doc:`## 1. Project Title
API Test Automation Suite

## 2. Project Summary
An automated test suite for a real REST API (use one you built, or a public one): happy paths, error paths, auth, validation and edge cases — organized, data-driven, runnable in CI with clear reports.

## 3. Problem Statement
Manual API testing doesn't scale and regressions slip through. Teams need a fast, readable suite that runs on every push and catches contract breaks.

## 4. What You Will Build
- Test project setup (Vitest + Supertest)
- Test organization: auth, resources, errors, validation
- Data-driven tests (tables of cases)
- Fixtures + cleanup (isolated test data)
- Contract assertions (schema checks)
- CI workflow running the suite
- Reports + coverage

## 5. Learning Objectives
- Write tests that document the API contract
- Design data-driven cases for edge coverage
- Keep tests fast, isolated and deterministic
- Integrate tests into CI so they gate deploys

## 6. Prerequisites
Required: JavaScript, REST basics.

## 7. Features
Core: happy/error path tests, data-driven cases, CI.
Advanced: schema contract checks, auth flow tests, test isolation.
Optional: property-based testing, coverage thresholds.
Future: contract testing between services.

## 8. User Flow
\`\`\`
Push → CI installs → runs suite (auth → CRUD → errors) → reports → gate (pass/fail)
\`\`\`

## 9. System Architecture
\`\`\`
Test runner (Vitest) → Supertest → API under test → fixtures/cleanup
CI (GitHub Actions) → reports + coverage → PR status
\`\`\`

## 10. Component Architecture
TestSetup, AuthHelpers, ResourceSpecs, ErrorCases, ValidationCases, DataDrivenRunner, ContractAssertions, CiWorkflow, Reporters.

## 11. Database Architecture
None — tests use the API and fixtures; cleanup restores state (or use a disposable test DB).

## 12. API Architecture
Tests hit the real API surface: auth endpoints, resource CRUD, error responses. Contract checks assert status codes, headers and response schemas.

## 13. AI/ML Architecture
None required. Optional: an LLM that suggests missing edge cases or explains failures.

## 14. Technology Stack
Vitest (or Jest) — runner. Supertest — HTTP assertions. Zod — schema contract checks. GitHub Actions — CI.

## 15. Development Phases
Phase 1: project setup. Phase 2: auth tests. Phase 3: CRUD happy paths. Phase 4: error + validation. Phase 5: data-driven cases. Phase 6: contract checks. Phase 7: CI + coverage.

## 16. Task Breakdown
- [ ] Set up test runner + supertest
- [ ] Write auth flow tests
- [ ] Write CRUD happy paths
- [ ] Write error and 4xx cases
- [ ] Write validation cases
- [ ] Add data-driven test tables
- [ ] Add schema contract assertions
- [ ] Add fixtures + cleanup
- [ ] Wire CI workflow
- [ ] Add coverage reporting

## 17. Testing Strategy
The suite is the deliverable: every test documents a behavior. Keep tests isolated (fresh state), fast (<1 min), and deterministic; flaky tests get fixed immediately.

## 18. Deployment Architecture
CI runs the suite per PR; nightly run against staging. Env: API base URL, test creds (CI secrets).

## 19. Security Considerations
Never commit real credentials; use test accounts; avoid PII in fixtures.

## 20. MVP Definition
MVP: auth + CRUD + error tests. V2: data-driven + contract checks. V3: CI + coverage gates. Production: contract testing across services.

## 21. Career Relevance
QA Engineer, Automation Tester, Backend Developer. Skills: test design, data-driven testing, contract validation, CI integration.`},{id:"p-performance-testing",slug:"performance-testing",title:"Load & Performance Testing",description:"Realistic load tests for an API — scenarios, bottlenecks, capacity planning and reports that drive decisions.",careerIds:["performance-test-engineer","qa-engineer","manual-tester","backend-developer"],roadmapSkillIds:["javascript","rest-apis","ci-cd","bash","linux"],domain:"QA",category:"Performance",difficulty:"intermediate",projectType:"real-world",complexity:{architecture:"medium",coding:"medium",ai:"low",database:"medium",deployment:"medium"},stack:["k6","JavaScript","Grafana","Docker","CI"],skills:["Load scenarios","Benchmark design","Bottleneck analysis","Capacity planning","Reporting"],prerequisites:["JavaScript","REST","Linux basics"],tags:["performance","load-testing","k6","capacity"],recommended:!0,prerequisiteSlugs:["api-test-automation","rest-api-service"],nextSlugs:["observability-platform"],doc:`## 1. Project Title
Load & Performance Testing

## 2. Project Summary
Load-test a real API (yours or a public one) with k6: realistic user scenarios, ramp-ups, soak tests and spike tests; measure latency percentiles and error rates; find the bottleneck; and produce a report that recommends capacity. This is how teams answer "can it handle launch day?"

## 3. Problem Statement
"Works in dev" says nothing about production. Teams need to know: at what concurrency does the API degrade, where is the bottleneck, and how much capacity do we need?

## 4. What You Will Build
- k6 test scenarios (typical user journey)
- Load profiles: ramp, soak (30 min), spike
- Thresholds (p95 < X, error rate < Y) with CI gates
- Metrics collection (k6 → Grafana/Influx)
- Bottleneck analysis: DB connections, CPU, memory
- Capacity report: max sustainable RPS + recommendations
- CI integration: smoke load test on every deploy

## 5. Learning Objectives
- Design realistic load scenarios
- Read latency distributions and saturation signals
- Find the bottleneck (app, DB, network)
- Turn measurements into capacity recommendations

## 6. Prerequisites
Required: JavaScript, REST. Recommended: Linux, basic observability.

## 7. Features
Core: scenarios, ramp/spike/soak, thresholds, report.
Advanced: bottleneck analysis, CI gate, real-time metrics.
Optional: distributed load, browser tests (k6 browser).
Future: performance budget dashboards.

## 8. User Flow
\`\`\`
Define scenario → run ramp test → collect metrics → thresholds pass? → analyze bottleneck → report capacity
\`\`\`

## 9. System Architecture
\`\`\`
k6 runner (CI/local) → API under test → load (RPS, VUs)
Metrics → InfluxDB → Grafana (live dashboards)
Analysis: app logs + DB stats + server metrics → bottleneck report
\`\`\`

## 10. Component Architecture
Scenarios, LoadProfiles, ThresholdConfig, MetricsExporter, BottleneckProbe, ReportGenerator, CiGate.

## 11. Database Architecture
None directly — you observe the app's DB during tests (connection pools, slow queries) as part of bottleneck analysis.

## 12. API Architecture
Tests exercise the real API endpoints your users hit; thresholds assert on HTTP latencies + errors.

## 13. AI/ML Architecture
None required. Optional: predictive capacity modeling from test results (see Time-Series).

## 14. Technology Stack
k6 — load generation. Grafana + Influx — metrics. Docker — isolated test env. CI — gating.

## 15. Development Phases
Phase 1: basic scenario. Phase 2: load profiles. Phase 3: thresholds. Phase 4: metrics stack. Phase 5: bottleneck analysis. Phase 6: capacity report. Phase 7: CI gate.

## 16. Task Breakdown
- [ ] Write a realistic user scenario in k6
- [ ] Add ramp-up profile
- [ ] Add soak (30-min) profile
- [ ] Add spike profile
- [ ] Set thresholds (p95, errors)
- [ ] Wire metrics to Grafana
- [ ] Run bottleneck analysis (DB/app/server)
- [ ] Write the capacity report
- [ ] Add CI smoke load gate
- [ ] Document results

## 17. Testing Strategy
Repeatability: same scenario, same env, comparable numbers. Baselines: run before/after app changes. The report answers: max RPS, bottleneck, recommended capacity.

## 18. Deployment Architecture
k6 runner in CI + optional dedicated load box; metrics stack via Docker Compose. Env: API URL, load token.

## 19. Security Considerations
Load-test staging, not prod (or prod with explicit approval); never ship credentials in test scripts.

## 20. MVP Definition
MVP: ramp test + thresholds + report. V2: soak/spike + metrics stack. V3: CI gate + capacity model. Production: continuous perf budgets.

## 21. Career Relevance
Performance Test Engineer, QA Engineer, Backend Developer. Skills: load scenarios, latency analysis, bottleneck finding, capacity planning.`},{id:"p-cloud-migration",slug:"cloud-migration",title:"Cloud Migration & Architecture Review",description:"Move a legacy app to the cloud with a documented strategy — assessment, re-platforming, cost analysis and post-migration verification.",careerIds:["cloud-engineer","solutions-architect","cloud-architect","devops-engineer"],roadmapSkillIds:["aws","azure","google-cloud","terraform","linux","bash"],domain:"Cloud",category:"Migration",difficulty:"advanced",projectType:"system-design",complexity:{architecture:"high",coding:"medium",ai:"low",database:"medium",deployment:"high"},stack:["AWS (or Azure/GCP)","Terraform","Docker","PostgreSQL","Linux"],skills:["Migration assessment","6Rs strategy","Re-platforming","Cost modeling","Cutover planning"],prerequisites:["Cloud basics","Linux","IaC experience (Terraform project)"],tags:["cloud","migration","solutions-architect","strategy","cost"],recommended:!0,prerequisiteSlugs:["infrastructure-as-code"],nextSlugs:[],doc:`## 1. Project Title
Cloud Migration & Architecture Review

## 2. Project Summary
Take a small legacy app (a VM-hosted monolith you stand up yourself, or a containerized app running "old school") and migrate it to the cloud properly: assess, choose a strategy (6Rs), re-platform with IaC, estimate cost, cut over with a rollback plan, and verify performance post-migration. The deliverable is the documented journey plus the working cloud deployment.

## 3. Problem Statement
"Move it to the cloud" is not a plan. Without assessment, strategy, cost modeling and rollback, migrations fail — expensively.

## 4. What You Will Build
- Assessment doc: current architecture, dependencies, risks
- 6Rs decision per component (rehost/replatform/refactor/…)
- Target architecture diagram (VPC, compute, DB, storage)
- Terraform/IaC for the target environment
- Cost model: before vs after (approximate, with assumptions)
- Cutover plan + rollback procedure
- Post-migration verification (functionality + performance)

## 5. Learning Objectives
- Run a structured migration assessment
- Choose the right migration strategy per component
- Model cloud costs honestly (and watch them)
- Execute a cutover with rollback

## 6. Prerequisites
Required: cloud basics, Linux, IaC (Terraform project recommended).

## 7. Features
Core: assessment, 6Rs, target architecture, IaC, cutover.
Advanced: cost model, performance verification, security review.
Optional: blue/green cutover, load test post-migration.
Future: modernization (serverless/microservices) as phase 2.

## 8. User Flow
\`\`\`
Assess → strategy (6Rs) → design target → IaC build → test in cloud → cost check → cutover → verify → rollback ready
\`\`\`

## 9. System Architecture
\`\`\`
Legacy (VM) → target: VPC → ALB → compute (ASG) → RDS → S3
Terraform provisions everything; app containerized or rehosted as decided per component
\`\`\`

## 10. Component Architecture
AssessmentDoc, MigrationStrategy (6Rs), TargetArchitecture, TerraformModules, CostModel, CutoverPlan, RollbackPlan, VerificationSuite.

## 11. Database Architecture
Legacy DB → managed RDS (or lift-and-shift EC2 DB per strategy). Migration approach: dump/restore + incremental sync during cutover window.

## 12. API Architecture
The app's own API surface stays the same (that's the point); you change DNS/LB to the new environment at cutover.

## 13. AI/ML Architecture
None required. Optional: LLM-assisted dependency analysis of the legacy codebase.

## 14. Technology Stack
AWS (or Azure/GCP) — target. Terraform — IaC. Docker — packaging. RDS — managed DB. CloudWatch — verification metrics.

## 15. Development Phases
Phase 1: assessment. Phase 2: strategy. Phase 3: target design. Phase 4: IaC build. Phase 5: app deploy + test. Phase 6: cost model. Phase 7: cutover + verify.

## 16. Task Breakdown
- [ ] Write the assessment document
- [ ] Decide 6Rs per component
- [ ] Draw the target architecture
- [ ] Provision target with Terraform
- [ ] Deploy the app + migrate data
- [ ] Test functionality in cloud
- [ ] Build the cost model
- [ ] Write cutover + rollback plan
- [ ] Execute cutover
- [ ] Verify + document results

## 17. Testing Strategy
Pre-cutover: full functional test in cloud env. Data: verify row counts + integrity after migration. Performance: compare before/after latency. Rollback drill: switch back within target RTO.

## 18. Deployment Architecture
Target env via Terraform, CI deploys the app, DNS cutover with TTL management. Env: cloud creds, DNS provider. Budget alerts on.

## 19. Security Considerations
Security review of target (SG rules, IAM), encrypt data, no secrets in code, least-privilege creds.

## 20. MVP Definition
MVP: rehost one component + cutover. V2: re-platform + IaC everything. V3: cost model + perf verification. Production: modernization phase 2.

## 21. Career Relevance
Cloud Engineer, Solutions Architect, Cloud Architect, DevOps Engineer. Skills: migration assessment, 6Rs, IaC, cost modeling, cutover planning.`},{id:"p-homelab-server",slug:"homelab-server",title:"Linux Homelab Server",description:"A self-hosted Linux server: users, services, containers, networking and backups — the hands-on sysadmin foundation.",careerIds:["linux-administrator","network-engineer","systems-engineer","information-technology"],roadmapSkillIds:["linux","bash","networking","docker","git"],domain:"Systems",category:"Server Administration",difficulty:"beginner",projectType:"fundamental",complexity:{architecture:"medium",coding:"low",ai:"low",database:"low",deployment:"medium"},stack:["Linux","Bash","Docker","Nginx","systemd","SSH"],skills:["User/perm management","Service management","Networking","Container hosting","Backups","SSH hardening"],prerequisites:["Terminal comfort","Basic networking"],tags:["linux","homelab","sysadmin","self-hosted","bash"],recommended:!0,prerequisiteSlugs:["developer-cli-tool"],nextSlugs:["ci-cd-pipeline","api-gateway-service"],doc:`## 1. Project Title
Linux Homelab Server

## 2. Project Summary
Stand up a real Linux server (a VM is fine) and make it useful: users with proper permissions, SSH hardening, systemd services, Docker-hosted apps (e.g. a notes app + reverse proxy), firewalling, monitoring and automated backups. This is the sysadmin's hands-on foundation.

## 3. Problem Statement
Cloud skills are built on Linux fundamentals. Without owning users, processes, networking and backups, every higher-level tool is magic.

## 4. What You Will Build
- Server install + SSH key auth + firewall (ufw)
- User management with sudo groups
- systemd services for your own scripts/apps
- Docker + compose hosting 2-3 apps behind Nginx reverse proxy
- DNS/static IP basics + certbot TLS
- Monitoring: uptime, disk, memory alerts
- Automated backups (cron + rsync/restic)
- A README documenting the whole setup

## 5. Learning Objectives
- Manage users, permissions and services confidently
- Secure SSH and the network surface
- Run services as containers and via systemd
- Back up and restore (and prove it)

## 6. Prerequisites
Required: terminal comfort, basic networking.

## 7. Features
Core: users, SSH, firewall, systemd, Docker, reverse proxy.
Advanced: TLS, monitoring, backups, cron jobs.
Optional: fail2ban, log rotation, Ansible-ize it.
Future: Terraform it (see Infrastructure as Code).

## 8. User Flow
\`\`\`
Boot server → harden SSH → add users → deploy services (systemd/Docker) → proxy + TLS
→ monitor → backup cron → document
\`\`\`

## 9. System Architecture
\`\`\`
Internet → firewall (ufw) → Nginx (TLS) → apps (Docker/systemd)
Users (sudo groups) + cron backups (restic → external) + monitoring (uptime/logs)
\`\`\`

## 10. Component Architecture
UserSetup, SshHardening, FirewallConfig, ServiceDefinitions (systemd), DockerCompose, ReverseProxy, BackupJob, MonitoringScripts, Docs.

## 11. Database Architecture
App data lives in Docker volumes; backups snapshot volumes + configs. Document restore steps.

## 12. API Architecture
No custom API — ports + services are the surface: 22 (SSH), 80/443 (proxy), app ports internal only.

## 13. AI/ML Architecture
None required. Optional: an LLM assistant for logs/troubleshooting (see LLM projects).

## 14. Technology Stack
Linux (Ubuntu/Debian) — base. Bash — automation. systemd — services. Docker — apps. Nginx + certbot — proxy + TLS. restic/rsync — backups.

## 15. Development Phases
Phase 1: install + SSH. Phase 2: users + firewall. Phase 3: systemd services. Phase 4: Docker apps + proxy. Phase 5: TLS + DNS. Phase 6: monitoring + backups. Phase 7: docs + hardening.

## 16. Task Breakdown
- [ ] Install the OS + network config
- [ ] Set up SSH keys, disable password auth
- [ ] Configure ufw firewall
- [ ] Create users with proper sudo scoping
- [ ] Write a systemd service for a script
- [ ] Deploy 2-3 apps with Docker Compose
- [ ] Set up Nginx reverse proxy
- [ ] Add TLS via certbot
- [ ] Set up monitoring alerts
- [ ] Automate backups and test a restore

## 17. Testing Strategy
Every change is verified live: SSH from another machine, firewall drops test ports, service restarts cleanly, backup restore proven end-to-end.

## 18. Deployment Architecture
The server itself is the deployment. Env: SSH config, DNS records. Keep a restore runbook next to the backups.

## 19. Security Considerations
SSH key-only, minimal packages, firewall by default, fail2ban optional, regular updates, backup encryption.

## 20. MVP Definition
MVP: SSH + users + one systemd service. V2: Docker apps + proxy. V3: TLS + monitoring + backups. Production: IaC, log centralization.

## 21. Career Relevance
Linux Administrator, Network Engineer, Systems Engineer, IT. Skills: Linux ops, SSH security, services, containers, backups.`}],y=[{id:"p-web-scanner",slug:"web-app-security-scanner",title:"Web Application Security Scanner",description:"An automated scanner that finds common web vulnerabilities — SQLi, XSS, misconfigurations — with safe, controlled testing.",careerIds:["application-security-engineer","ethical-hacker","penetration-tester","security-engineer"],roadmapSkillIds:["web-security","python","owasp","bash","rest-apis"],domain:"Cybersecurity",category:"AppSec",difficulty:"advanced",projectType:"industry",complexity:{architecture:"high",coding:"high",ai:"low",database:"medium",deployment:"medium"},stack:["Python","OWASP ZAP APIs","SQL injection payloads","Docker","PostgreSQL"],skills:["Vulnerability discovery","Payload design","OWASP Top 10","Safe testing practices","Reporting"],prerequisites:["Python","HTTP/web fundamentals","OWASP Top 10 knowledge"],tags:["security","scanner","owasp","pentest","appsec"],featured:!0,recommended:!0,prerequisiteSlugs:["rest-api-service","api-test-automation"],nextSlugs:["network-intrusion-detection","security-log-analyzer"],doc:`## 1. Project Title
Web Application Security Scanner

## 2. Project Summary
An automated scanner that crawls a target web app (a deliberately vulnerable one you run — e.g. DVWA/Owasp Juice Shop) and probes for common vulnerabilities: reflected/XSS injection points, SQL injection, insecure headers, open redirects, misconfigurations. Results are scored, prioritized and reported. You build the scanner AND learn to read the OWASP Top 10 in practice.

## 3. Problem Statement
Manual pentesting doesn't scale to every endpoint on every release. Automated scanning catches low-hanging vulnerabilities early — but only if it's built safely and reports honestly (no false-confidence).

## 4. What You Will Build
- Crawler: discover routes, params, forms
- Injection probes: SQLi (error-based, boolean), XSS (reflected)
- Header + TLS misconfiguration checks
- Passive checks (security headers, cookie flags)
- Result store + severity scoring (CVSS-ish)
- HTML/markdown report with evidence (request/response)
- Safe-mode guard: scope checks, rate limits, no destructive payloads
- CI integration against your staging app

## 5. Learning Objectives
- Understand how common web attacks actually work
- Design payloads that are safe and detectable
- Score and prioritize findings
- Build scanners that don't break targets

## 6. Prerequisites
Required: Python, HTTP fundamentals, OWASP Top 10 basics.

## 7. Features
Core: crawl, SQLi/XSS probes, header checks, report.
Advanced: auth-aware scanning, false-positive triage.
Optional: plugin architecture for new checks.
Future: API scanning, LLM-assisted triage.

## 8. User Flow
\`\`\`
Configure scope → crawl → probe → score → report → fix → rescan
\`\`\`

## 9. System Architecture
\`\`\`
CLI/API → Crawler → RequestFactory (payloads) → target (scope-checked)
          → Detector (SQLi/XSS/headers) → ResultStore → Scoring → Report
\`\`\`

## 10. Component Architecture
Crawler, ScopeGuard, PayloadEngine, SqlInjectionDetector, XssDetector, HeaderChecker, ResultStore, Scorer, Reporter, CiHook.

## 11. Database Architecture
scans (id, target, started_at, status); findings (scan_id FK, check, severity, evidence jsonb, url); no target data stored beyond findings.

## 12. API Architecture
CLI + optional REST: POST /api/scans · GET /api/scans/:id/findings · GET /api/reports/:id · GET /api/checks.

## 13. AI/ML Architecture
None required. Optional: LLM-assisted false-positive triage or remediation advice for each finding.

## 14. Technology Stack
Python — engine. Requests/httpx — HTTP. OWASP ZAP API — optional deep scanning. PostgreSQL — results. Docker — target + scanner isolation.

## 15. Development Phases
Phase 1: crawler. Phase 2: SQLi probe. Phase 3: XSS probe. Phase 4: passive checks. Phase 5: scoring + report. Phase 6: safety + CI. Phase 7: hardening.

## 16. Task Breakdown
- [ ] Build scope-safe crawler
- [ ] Implement SQLi detection (error + boolean)
- [ ] Implement reflected XSS detection
- [ ] Add security-header checks
- [ ] Add cookie + TLS checks
- [ ] Implement severity scoring
- [ ] Build evidence-rich report
- [ ] Add rate limiting + scope guard
- [ ] Run against a deliberately vulnerable app
- [ ] Wire CI scan + document results

## 17. Testing Strategy
Golden tests: known-vulnerable app → expected findings. Safety: scanner against a clean app → zero destructive side effects. False positives: manual triage set.

## 18. Deployment Architecture
Dockerized scanner + result DB; CI job per staging deploy. Env: target scope config, auth tokens for auth-aware scans.

## 19. Security Considerations
Scope enforcement (only allowed hosts), rate limits, no destructive payloads, findings stored with access control, never scan production without permission.

## 20. MVP Definition
MVP: crawl + SQLi/XSS + report. V2: scoring + passive checks. V3: CI integration. Production: API scanning, plugin checks, LLM triage.

## 21. Career Relevance
Application Security Engineer, Ethical Hacker, Penetration Tester, Security Engineer. Skills: vulnerability discovery, payload design, OWASP, safe testing, reporting.`},{id:"p-log-analyzer",slug:"security-log-analyzer",title:"Security Log Analyzer (SIEM-lite)",description:"Ingest logs, detect suspicious patterns with rules and baselines, and investigate from a timeline — a mini-SIEM you understand.",careerIds:["cybersecurity-analyst","soc-analyst","security-engineer"],roadmapSkillIds:["python","linux","bash","python-data-science","networking"],domain:"Cybersecurity",category:"Detection & Response",difficulty:"intermediate",projectType:"real-world",complexity:{architecture:"medium",coding:"medium",ai:"medium",database:"medium",deployment:"medium"},stack:["Python","Log ingestion","SQLite/PostgreSQL","Dashboards (React)","ELK optional"],skills:["Log parsing","Detection rules","Baseline anomaly detection","Timeline investigation","Alert triage"],prerequisites:["Python","Linux","Basic networking"],tags:["security","siem","logs","detection","soc"],recommended:!0,prerequisiteSlugs:["developer-cli-tool","homelab-server"],nextSlugs:["network-intrusion-detection","model-monitoring-platform"],doc:`## 1. Project Title
Security Log Analyzer (SIEM-lite)

## 2. Project Summary
A mini-SIEM: ingest application/auth/firewall logs, parse them into structured events, apply detection rules (failed-login bursts, impossible travel, privilege changes), flag anomalies with baselines, and investigate from a unified timeline UI. You learn detection engineering from first principles.

## 3. Problem Statement
Logs are noise until they're signal. Analysts need automated triage — rules that catch known badness and baselines that catch the unusual — plus a timeline to investigate quickly.

## 4. What You Will Build
- Log parser framework (auth.log, nginx, custom JSON)
- Event store with normalized fields (time, actor, action, source)
- Detection rules: threshold, sequence, correlation
- Baseline anomaly detection (stats on login volume per source)
- Alert triage queue (new/open/closed)
- Timeline + entity investigation view (user/source drill-down)
- Report: top detections, time to triage

## 5. Learning Objectives
- Normalize heterogeneous logs into one schema
- Write detection rules that don't flood alerts
- Use baselines to catch anomalies rules miss
- Triage and investigate from a timeline

## 6. Prerequisites
Required: Python, Linux, networking basics.

## 7. Features
Core: parsers, event store, rule engine, timeline UI.
Advanced: baselines, correlation rules, triage queue.
Optional: alert deduplication, MITRE ATT&CK mapping.
Future: ML anomaly detection, agent-based collection.

## 8. User Flow
\`\`\`
Logs → parse → normalize → rules + baselines → alerts → triage queue
Investigate: entity → timeline → related events → verdict → close
\`\`\`

## 9. System Architecture
\`\`\`
Log sources → collector → parser pipeline → event store (Postgres)
RuleEngine + BaselineEngine → alerts → triage UI (React)
Investigation: entity timeline API
\`\`\`

## 10. Component Architecture
LogCollector, ParserRegistry, EventNormalizer, RuleEngine, BaselineEngine, AlertStore, TriageQueue, TimelineApi, ReportGenerator.

## 11. Database Architecture
events (id, ts, actor, action, source_ip, detail jsonb); alerts (id, rule, severity, status, events refs); baselines (metric, window, mean, stddev, updated_at). Index on (actor, ts) and (source_ip, ts).

## 12. API Architecture
POST /api/ingest (logs) · GET /api/events?actor=&window= · GET /api/alerts?status= · POST /api/alerts/:id/verdict · GET /api/timeline/:entity.

## 13. AI/ML Architecture
Optional: baseline engine is statistical (z-scores); an ML model could rank alert severity (see ML projects). Keep the core deterministic.

## 14. Technology Stack
Python — parsing + rules. PostgreSQL — events. React — triage/timeline UI. Optional ELK for scale.

## 15. Development Phases
Phase 1: parsers + store. Phase 2: rule engine. Phase 3: alert queue. Phase 4: baselines. Phase 5: timeline UI. Phase 6: reports. Phase 7: hardening.

## 16. Task Breakdown
- [ ] Build log parser framework
- [ ] Normalize events into one schema
- [ ] Implement threshold rules
- [ ] Implement sequence/correlation rules
- [ ] Build alert store + triage queue
- [ ] Implement baseline anomaly detection
- [ ] Build entity timeline API
- [ ] Build triage/timeline UI
- [ ] Generate detection report
- [ ] Write tests and docs

## 17. Testing Strategy
Unit: parsers against sample logs, rule logic. Integration: ingest → rule fires → alert. Eval: known-attack dataset → detections with acceptable false-positive rate.

## 18. Deployment Architecture
Collector + parser workers + Postgres + UI. Env: log sources config, DATABASE_URL. Retention policy on events.

## 19. Security Considerations
Protect the SIEM itself, restrict alert access, avoid logging sensitive payloads, alert on ingestion gaps.

## 20. MVP Definition
MVP: parse + threshold rules + alert list. V2: baselines + timeline. V3: correlation + triage workflow. Production: scale-out, MITRE mapping, ML ranking.

## 21. Career Relevance
Cybersecurity Analyst, SOC Analyst, Security Engineer. Skills: log parsing, detection engineering, baselines, triage, investigation.`},{id:"p-password-manager",slug:"password-manager",title:"Password Manager",description:"A local-first password vault with real cryptography — PBKDF2/Argon2, AES-GCM, master-password derivation and zero-knowledge design.",careerIds:["security-engineer","application-security-engineer"],roadmapSkillIds:["cryptography","python","javascript","linux"],domain:"Cybersecurity",category:"Applied Crypto",difficulty:"advanced",projectType:"research",complexity:{architecture:"high",coding:"high",ai:"low",database:"medium",deployment:"medium"},stack:["Python (or Rust)","Argon2","AES-GCM","SQLite","Tauri/Electron optional"],skills:["Key derivation","Authenticated encryption","Zero-knowledge design","Secure storage","Threat modeling"],prerequisites:["Python","Cryptography fundamentals","Linux"],tags:["security","cryptography","password-manager","encryption","zero-knowledge"],featured:!0,recommended:!0,prerequisiteSlugs:["developer-cli-tool","desktop-app"],nextSlugs:["encryption-service"],doc:`## 1. Project Title
Password Manager

## 2. Project Summary
A local-first password vault: the master password is stretched with Argon2/PBKDF2, every secret is encrypted with AES-GCM using keys derived from the master password, and the encrypted vault is all that ever touches disk. Learn applied cryptography — not by implementing crypto primitives yourself, but by composing them correctly.

## 3. Problem Statement
People reuse passwords because vaults are intimidating and opaque. A well-designed vault is secure AND usable — and building one teaches the crypto decisions that matter.

## 4. What You Will Build
- Master-password enrollment: derive KEK via Argon2 (params + salt stored)
- Vault encryption: AES-GCM per entry (random nonce, AAD)
- Entry CRUD: sites, usernames, passwords, notes, TOTP seeds
- Clipboard copy with auto-clear + lock timeout
- Backup/export (encrypted) + import
- Threat model doc: what an attacker with the file can/cannot do
- Optional sync: encrypted blobs only (server never sees plaintext)

## 5. Learning Objectives
- Derive keys correctly (KDFs, salts, parameters)
- Use authenticated encryption properly (nonces, AAD)
- Design zero-knowledge systems (server can't read data)
- Write a real threat model and validate against it

## 6. Prerequisites
Required: Python, crypto fundamentals, Linux.

## 7. Features
Core: vault, CRUD, clipboard, lock.
Advanced: TOTP, encrypted export/import, encrypted sync.
Optional: password generator, breach-check (hash-based).
Future: browser extension, hardware-key support.

## 8. User Flow
\`\`\`
Master password → Argon2 → KEK → decrypt vault header → unlock
Add entry → AES-GCM encrypt → save → lock after timeout
Sync: encrypted blob upload only
\`\`\`

## 9. System Architecture
\`\`\`
CLI/UI → CryptoCore (Argon2, AES-GCM) → VaultStore (encrypted file/SQLite)
            ↓                              ↓
     master password (never stored)   ciphertext only
            └── encrypted sync client → server (blobs only)
\`\`\`

## 10. Component Architecture
KeyDeriver, CryptoCore, VaultStore, EntryModel, ClipboardService, LockManager, SyncClient, Generator, ThreatModelDoc.

## 11. Database Architecture
Encrypted vault file/SQLite: header (kdf params, salt, nonce) + entries (ciphertext, nonce, aad, version). No plaintext ever stored.

## 12. API Architecture
Sync server (optional): PUT/GET encrypted blob only, keyed by account. Never receives master password or plaintext.

## 13. AI/ML Architecture
None required — this project is about NOT adding attack surface. Optional: strength heuristics for generated passwords.

## 14. Technology Stack
Python + cryptography lib (or Rust). Argon2 — KDF. AES-GCM — authenticated encryption. SQLite — vault storage. Tauri — optional desktop UI.

## 15. Development Phases
Phase 1: KDF + vault format. Phase 2: crypto core. Phase 3: entry CRUD. Phase 4: clipboard + lock. Phase 5: export/import. Phase 6: encrypted sync. Phase 7: threat model + audit.

## 16. Task Breakdown
- [ ] Design vault format (versioned)
- [ ] Implement Argon2 key derivation
- [ ] Implement AES-GCM encrypt/decrypt with AAD
- [ ] Build entry CRUD over encrypted store
- [ ] Add clipboard + auto-clear
- [ ] Add auto-lock timeout
- [ ] Implement encrypted export/import
- [ ] Implement encrypted sync client
- [ ] Write the threat model
- [ ] Audit: test wrong password, tampered file, replay

## 17. Testing Strategy
Unit: KDF params, encryption round-trips, nonce uniqueness. Security tests: wrong master password fails, tampered ciphertext fails auth, exported blob contains no plaintext. Property: encrypt/decrypt round-trip on random data.

## 18. Deployment Architecture
Local app + optional sync server storing only blobs. Env: none sensitive client-side. Rotation: versioned vault format for future upgrades.

## 19. Security Considerations
Never store master password, use constant-time comparisons, wipe memory where possible, autolock, protect against file-tampering.

## 20. MVP Definition
MVP: KDF + vault + CRUD. V2: clipboard + lock + generator. V3: TOTP + export. Production: sync, hardware keys, extension.

## 21. Career Relevance
Security Engineer, Application Security Engineer. Skills: key derivation, authenticated encryption, zero-knowledge design, threat modeling.`},{id:"p-network-ids",slug:"network-intrusion-detection",title:"Network Intrusion Detection System",description:"Capture and analyze network traffic, detect suspicious patterns with rules and signatures, and visualize the attack surface.",careerIds:["security-engineer","network-engineer","soc-analyst","cybersecurity-analyst"],roadmapSkillIds:["networking","python","linux","bash","malware-analysis"],domain:"Cybersecurity",category:"Network Security",difficulty:"advanced",projectType:"industry",complexity:{architecture:"high",coding:"high",ai:"medium",database:"medium",deployment:"high"},stack:["Python","Scapy/pcap","Suricata rules (optional)","PostgreSQL","Dashboards"],skills:["Packet analysis","Signature detection","Traffic baselining","Protocol decoding","Alert correlation"],prerequisites:["Python","Networking (TCP/IP) fundamentals","Linux"],tags:["security","ids","network","packets","detection"],recommended:!0,prerequisiteSlugs:["homelab-server","security-log-analyzer"],nextSlugs:["malware-analysis-sandbox"],doc:`## 1. Project Title
Network Intrusion Detection System

## 2. Project Summary
A network IDS: capture packets (or read pcaps), decode protocols, apply signature rules (port scans, brute force, beaconing, known-bad patterns) and baselines (traffic volume anomalies), then present alerts on a dashboard with flow visualization. You learn network forensics and detection from the packet up.

## 3. Problem Statement
Attackers live on the network long before anything else notices. Teams need visibility into what's actually crossing the wire and automated flags for suspicious behavior.

## 4. What You Will Build
- Packet capture (live + pcap replay)
- Protocol decoding (TCP/UDP/HTTP/DNS)
- Flow aggregation (5-tuple, connection stats)
- Signature rules: SYN scan, SSH brute force, DNS tunneling hints, C2 beaconing (periodic small packets)
- Baseline anomaly: volume/connection spikes
- Alert store + severity scoring
- Dashboard: flows, top talkers, alerts timeline
- Export: alert feeds + pcap evidence slices

## 5. Learning Objectives
- Read packets and flows confidently
- Write signatures that detect real behaviors
- Baseline "normal" to flag the unusual
- Correlate alerts into an incident picture

## 6. Prerequisites
Required: TCP/IP, Python, Linux. Recommended: the Log Analyzer project.

## 7. Features
Core: capture, decode, signatures, alerts, dashboard.
Advanced: baselines, flow correlation, pcap evidence.
Optional: Suricata rule compatibility, ML anomaly scoring.
Future: inline blocking (IPS), encrypted-traffic analysis.

## 8. User Flow
\`\`\`
Traffic/pcap → capture → decode → flows → rules + baselines → alerts → dashboard
Investigate: alert → flow details → pcap slice → verdict
\`\`\`

## 9. System Architecture
\`\`\`
NIC/pcap → CaptureService → Decoder → FlowBuilder → DetectionEngine (rules + baseline)
                                            → AlertStore (Postgres) → Dashboard/API
\`\`\`

## 10. Component Architecture
CaptureService, ProtocolDecoder, FlowBuilder, SignatureEngine, BaselineEngine, AlertStore, EvidenceExporter, DashboardApi.

## 11. Database Architecture
flows (id, src, dst, proto, packets, bytes, start, end); alerts (id, rule, severity, flow_id, ts, detail); baseline_stats (metric, window, values). Index on (src, ts), (dst, ts).

## 12. API Architecture
POST /api/capture (start/stop) · GET /api/flows?filter= · GET /api/alerts?severity= · GET /api/alerts/:id/evidence · GET /api/top-talkers.

## 13. AI/ML Architecture
Optional: ML ranking of alert severity or anomaly scoring on flow features — a natural extension (see ML projects). Core detection stays rule/baseline-based.

## 14. Technology Stack
Python + Scapy — capture/decode. PostgreSQL — flows/alerts. React — dashboard. Optional Suricata — heavyweight rules.

## 15. Development Phases
Phase 1: capture + decode. Phase 2: flow builder. Phase 3: signature rules. Phase 4: baselines. Phase 5: alert store. Phase 6: dashboard. Phase 7: evidence + hardening.

## 16. Task Breakdown
- [ ] Implement packet capture + pcap replay
- [ ] Decode TCP/UDP/HTTP/DNS
- [ ] Build flow aggregation
- [ ] Implement SYN-scan + brute-force rules
- [ ] Implement beaconing detection
- [ ] Add traffic baseline anomalies
- [ ] Store alerts with severity
- [ ] Build flows/alerts dashboard
- [ ] Add pcap evidence export
- [ ] Test on captured attack pcaps + document

## 17. Testing Strategy
Golden pcaps (known attacks) → expected alerts. Baseline: normal traffic → few/no alerts (tune thresholds). Load: capture at realistic rates without dropping packets.

## 18. Deployment Architecture
Sensor (capture host) + analysis server + Postgres + dashboard. Env: capture interface, DATABASE_URL. Retention + rotation for pcaps.

## 19. Security Considerations
Protect the sensor, encrypt pcap storage, access control on dashboards, no PII in alert details.

## 20. MVP Definition
MVP: capture + flows + 2 signature rules. V2: baselines + dashboard. V3: evidence + correlation. Production: distributed sensors, IPS mode.

## 21. Career Relevance
Security Engineer, Network Engineer, SOC Analyst, Cybersecurity Analyst. Skills: packet analysis, signature detection, baselining, correlation.`},{id:"p-malware-sandbox",slug:"malware-analysis-sandbox",title:"Malware Analysis Sandbox",description:"A safe environment to analyze suspicious binaries — static analysis, dynamic behavior tracking and IOCs — with full isolation.",careerIds:["malware-analyst","digital-forensics-analyst","security-engineer"],roadmapSkillIds:["reverse-engineering","python","linux","malware-analysis","bash"],domain:"Cybersecurity",category:"Malware Analysis",difficulty:"expert",projectType:"research",complexity:{architecture:"high",coding:"high",ai:"medium",database:"medium",deployment:"high"},stack:["Python","Docker/VM isolation","strings/objdump/Ghidra","YARA","PostgreSQL"],skills:["Static analysis","Dynamic analysis","Sandbox isolation","YARA rules","IOC extraction","Report writing"],prerequisites:["Python","Linux","Assembly/PE basics","Reverse engineering fundamentals"],tags:["malware","sandbox","reverse-engineering","forensics","yara"],featured:!0,recommended:!0,prerequisiteSlugs:["homelab-server","network-intrusion-detection"],nextSlugs:[],doc:`## 1. Project Title
Malware Analysis Sandbox

## 2. Project Summary
A controlled pipeline for analyzing suspicious binaries: ingest a sample, run static analysis (hashes, strings, imports, YARA), execute it in an isolated sandbox (network-simulated, filesystem snapshot), capture behavioral indicators (files/registry/network/processes), and produce a structured report with IOCs. Safety and methodology are the product.

## 3. Problem Statement
Analysts can't inspect every suspicious file manually, and analyzing malware unsafely is dangerous. Teams need a repeatable, isolated pipeline that produces evidence-grade findings.

## 4. What You Will Build
- Submission API + queue (sample → job)
- Static analysis: hashes (MD5/SHA), file type, strings, imports, YARA scan
- Isolated sandbox: Docker/VM with network simulation (fake DNS/HTTP), snapshot/restore
- Dynamic capture: file ops, registry, spawned processes, network calls
- IOC extraction: domains, IPs, hashes, file paths
- Structured report (JSON + markdown) with detonation video/screenshots optional
- Sandbox safety policy: time limit, no real network, wipe after run

## 5. Learning Objectives
- Run static + dynamic analysis methodically
- Build and defend a sandbox (isolation done right)
- Extract and validate IOCs
- Write analyst-grade reports

## 6. Prerequisites
Required: Python, Linux, reverse-engineering basics, malware-analysis fundamentals.

## 7. Features
Core: submission, static analysis, sandboxed execution, IOC extraction, reports.
Advanced: YARA rule authoring, network simulation, behavior diffing.
Optional: family clustering, timeline graphs.
Future: ML classification of samples.

## 8. User Flow
\`\`\`
Submit sample → static pass → YARA → sandbox detonate (isolated) → capture behavior → IOC extraction → report
\`\`\`

## 9. System Architecture
\`\`\`
Web/CLI → Queue → StaticAnalyzer (hashes/strings/YARA) → SandboxRunner (isolated VM/container)
                                            → BehaviorCapture (files/net/processes) → IOC Extractor
                                            → ReportStore → report UI
\`\`\`

## 10. Component Architecture
SubmissionApi, StaticAnalyzer, YaraScanner, SandboxRunner, NetworkSimulator, BehaviorCapture, IocExtractor, ReportBuilder, SafetyPolicy.

## 11. Database Architecture
samples (id, filename, hashes, size, ts); analyses (sample_id, type, findings jsonb); iocs (sample_id, type, value, confidence); reports (analysis_id, markdown). Retain samples per policy.

## 12. API Architecture
POST /api/samples (upload) · GET /api/samples/:id/status · GET /api/samples/:id/report · GET /api/iocs?type= · POST /api/yara (add rules).

## 13. AI/ML Architecture
Optional: family clustering or behavior classification on features — but ground truth stays analyst-reviewed.

## 14. Technology Stack
Python — pipeline. Docker/VM — sandbox isolation. YARA — signatures. strings/objdump/Ghidra — static. PostgreSQL — results. React — UI.

## 15. Development Phases
Phase 1: submission + queue. Phase 2: static analysis. Phase 3: YARA. Phase 4: sandbox isolation. Phase 5: behavior capture. Phase 6: IOC extraction + report. Phase 7: safety hardening.

## 16. Task Breakdown
- [ ] Build submission API + queue
- [ ] Implement static analysis (hashes, strings, imports)
- [ ] Set up YARA scanning
- [ ] Build isolated sandbox with network simulation
- [ ] Capture behavior (files/processes/network)
- [ ] Extract IOCs with confidence
- [ ] Generate structured reports
- [ ] Write the sandbox safety policy
- [ ] Analyze 3 real samples (public corpus)
- [ ] Document methodology

## 17. Testing Strategy
Test with the public malware corpus (e.g. MalwareBazaar). Safety: detonate with no real network access, verify isolation escape fails, wipe after run. Eval: known samples → expected IOCs.

## 18. Deployment Architecture
Analysis server + isolated sandbox host (separate network) + DB + UI. Env: sandbox config, YARA dirs. Air-gap the sandbox network.

## 19. Security Considerations
Network isolation, resource limits, time limits, sample retention policy, analyst authentication, no internet from sandbox.

## 20. MVP Definition
MVP: static + sandbox detonation + basic report. V2: YARA + IOC extraction. V3: behavior diffing + clustering. Production: distributed analysis, ML triage.

## 21. Career Relevance
Malware Analyst, Digital Forensics Analyst, Security Engineer. Skills: static/dynamic analysis, sandboxing, YARA, IOC extraction, reporting.`},{id:"p-encryption-service",slug:"encryption-service",title:"Encryption Service (KMS-lite)",description:"A key-management API: envelope encryption, key rotation, access policies and audit — how production encryption services work.",careerIds:["security-engineer","application-security-engineer","backend-developer"],roadmapSkillIds:["cryptography","python","rest-apis","linux","fastapi"],domain:"Cybersecurity",category:"Applied Crypto",difficulty:"advanced",projectType:"industry",complexity:{architecture:"high",coding:"high",ai:"low",database:"high",deployment:"high"},stack:["Python","FastAPI","AES-GCM / ChaCha20","PostgreSQL","HSM (optional)","Redis"],skills:["Envelope encryption","Key lifecycle","Key rotation","Access policies","Audit logging"],prerequisites:["Python","Cryptography fundamentals","REST"],tags:["security","kms","encryption","keys","crypto"],recommended:!0,prerequisiteSlugs:["password-manager","rest-api-service"],nextSlugs:[],doc:`## 1. Project Title
Encryption Service (KMS-lite)

## 2. Project Summary
A Key Management Service: applications call your API to encrypt/decrypt data without ever seeing the keys. You implement envelope encryption (data keys encrypted under master keys), key versions + rotation, access policies and full audit logging — the architecture behind AWS KMS and Vault transit.

## 3. Problem Statement
Teams encrypt data with hardcoded keys in code — a catastrophic pattern. A KMS centralizes key custody, rotation and audit, and lets apps encrypt without managing keys.

## 4. What You Will Build
- Master key management (generation, storage, versions)
- Envelope encryption: data key → encrypt data → encrypt data key under master
- Encrypt/decrypt/sign API with key IDs
- Key rotation (new version, re-wrap without re-encrypting data)
- Access policies per key/principal
- Audit log of every operation (who, what, key, result)
- Admin: key lifecycle UI/API
- Threat model + docs

## 5. Learning Objectives
- Implement envelope encryption correctly
- Design key lifecycle with rotation and versioning
- Enforce access control at the key level
- Build tamper-evident audit logging

## 6. Prerequisites
Required: Python, crypto fundamentals, REST. Recommended: the Password Manager project.

## 7. Features
Core: envelope encrypt/decrypt, key versions, access policies, audit.
Advanced: rotation, signing/verifying, key export (wrapped).
Optional: HSM integration, key backup/restore.
Future: multi-region keys, threshold signing.

## 8. User Flow
\`\`\`
App: encrypt(data, keyId) → KMS: get data key → encrypt data → encrypt data key → return {ciphertext, wrappedKey}
Decrypt: unwrap data key → decrypt → audit everything
\`\`\`

## 9. System Architecture
\`\`\`
Apps → API (FastAPI) → KeyService (envelope encryption) → key store (Postgres, master keys secured)
                 → PolicyEngine → AuditLog (append-only) → Admin UI
\`\`\`

## 10. Component Architecture
EnvelopeCrypto, KeyStore, KeyRotation, PolicyEngine, AuditLogger, ApiLayer, AdminService.

## 11. Database Architecture
master_keys (id, version, wrapped/encrypted, created_at, status); data_keys (id, key_id FK, wrapped_key, created_at); access_policies (key_id, principal, action); audit_events (id, ts, principal, action, key_id, result, nonce). Audit table append-only.

## 12. API Architecture
POST /api/v1/keys (create) · POST /api/v1/encrypt · POST /api/v1/decrypt · POST /api/v1/keys/:id/rotate · PUT /api/v1/policies · GET /api/v1/audit.

## 13. AI/ML Architecture
None required. Optional: anomaly detection on audit events (see Log Analyzer).

## 14. Technology Stack
Python + cryptography lib. FastAPI — API. PostgreSQL — key metadata + audit. Redis — rate limiting. Optional HSM — master key custody.

## 15. Development Phases
Phase 1: key model + store. Phase 2: envelope encryption. Phase 3: API. Phase 4: policies. Phase 5: rotation. Phase 6: audit. Phase 7: hardening + docs.

## 16. Task Breakdown
- [ ] Design master/data key model
- [ ] Implement envelope encryption
- [ ] Build encrypt/decrypt API
- [ ] Add access policies
- [ ] Implement key rotation
- [ ] Build append-only audit log
- [ ] Add admin key lifecycle
- [ ] Add rate limiting + auth
- [ ] Write the threat model
- [ ] Test rotation + policy edge cases

## 17. Testing Strategy
Unit: envelope round-trips, version selection. Security: decrypt with revoked key fails, policy violations denied, audit tampering detected (hash chain). Rotation: old ciphertext decrypts after rotation.

## 18. Deployment Architecture
API + Postgres + optional HSM, behind auth. Env: master key seed (secure), DATABASE_URL. Backup master keys wrapped, never plaintext.

## 19. Security Considerations
Master keys encrypted at rest, rotation on compromise, least-privilege policies, audit integrity (hash-chained), no plaintext keys in logs.

## 20. MVP Definition
MVP: keys + envelope encrypt/decrypt. V2: policies + audit. V3: rotation + admin. Production: HSM, signing, multi-region.

## 21. Career Relevance
Security Engineer, Application Security Engineer, Backend Developer. Skills: envelope encryption, key lifecycle, rotation, policies, audit.`},{id:"p-phishing-detector",slug:"phishing-url-detector",title:"Phishing URL & Email Detector",description:"Classify suspicious links and emails using features, reputation checks and a lightweight ML model — security analytics in practice.",careerIds:["cybersecurity-analyst","ethical-hacker","soc-analyst"],roadmapSkillIds:["python","nlp","scikit-learn","python-data-science","web-security"],domain:"Cybersecurity",category:"Security Analytics",difficulty:"intermediate",projectType:"real-world",complexity:{architecture:"medium",coding:"medium",ai:"high",database:"medium",deployment:"medium"},stack:["Python","scikit-learn","Pandas","FastAPI","PostgreSQL"],skills:["Feature engineering","URL analysis","Email header parsing","Classification","Threat intel integration"],prerequisites:["Python","Basic ML concepts","Web/email basics"],tags:["security","phishing","ml","url-analysis","soc"],recommended:!0,prerequisiteSlugs:["ml-prediction-system","sentiment-analysis"],nextSlugs:["security-log-analyzer"],doc:`## 1. Project Title
Phishing URL & Email Detector

## 2. Project Summary
A service that scores URLs and emails for phishing risk: lexical URL features (length, suspicious TLDs, subdomain tricks), host reputation lookups, email header/body analysis, and a trained classifier producing a risk score with explanation. Analysts use it to triage reported links fast.

## 3. Problem Statement
Users click phishing links; analysts can't manually check every report. A fast, explainable risk scorer lets teams triage at machine speed.

## 4. What You Will Build
- URL feature extractor (length, entropy, TLD, punycode, redirect depth)
- Host reputation checks (free APIs: Google Safe Browsing-style, URLhaus)
- Email parser: headers, reply-to mismatch, domain vs display name
- Body features: urgency words, embedded links, attachments
- Trained classifier (gradient boosting) → risk score + top reasons
- Triage queue for analysts with verdict feedback
- Report + API for integration

## 5. Learning Objectives
- Engineer features that actually separate phishing from legit
- Combine heuristics + reputation + ML into one score
- Build an explainable security ML system
- Close the loop with analyst feedback

## 6. Prerequisites
Required: Python, basic ML, web/email fundamentals.

## 7. Features
Core: URL scoring, email parsing, classifier, triage queue.
Advanced: explanation of risk reasons, reputation integration.
Optional: screenshot/OCR of landing pages, brand-name matching.
Future: real-time browser extension.

## 8. User Flow
\`\`\`
Submit URL/email → extract features → reputation checks → classifier → risk score + reasons
Analyst reviews → verdict → feedback stored → periodic retrain
\`\`\`

## 9. System Architecture
\`\`\`
API → FeatureExtractor (URL/email) → ReputationClient → RiskModel (ML) → Scorer
      → TriageStore (Postgres) → analyst queue → feedback → retrain job
\`\`\`

## 10. Component Architecture
UrlFeatureExtractor, EmailParser, ReputationClient, RiskModel, Explainability, TriageStore, RetrainJob, ReportApi.

## 11. Database Architecture
submissions (id, input, risk_score, reasons jsonb, ts); verdicts (submission_id FK, analyst_label, ts); model_metrics (version, auc, fpr, updated_at).

## 12. API Architecture
POST /api/analyze/url · POST /api/analyze/email · GET /api/triage?status=pending · POST /api/triage/:id/verdict · GET /api/model/info.

## 13. AI/ML Architecture
Features → model → probability → threshold → risk level. Explanation via top contributing features (SHAP-lite). Retrain on accumulated analyst verdicts with time-split eval; watch for concept drift.

## 14. Technology Stack
Python + scikit-learn — classifier. Pandas — features. FastAPI — service. PostgreSQL — store + feedback. Reputation APIs — enrichment.

## 15. Development Phases
Phase 1: URL features. Phase 2: email parser. Phase 3: reputation checks. Phase 4: classifier + eval. Phase 5: explainability. Phase 6: triage UI. Phase 7: feedback loop + deploy.

## 16. Task Breakdown
- [ ] Build URL feature extractor
- [ ] Build email header/body parser
- [ ] Integrate reputation lookups
- [ ] Label a training set (public corpus)
- [ ] Train + evaluate classifier (AUC, FPR)
- [ ] Add risk explanations
- [ ] Build triage queue + verdicts
- [ ] Add retrain job on feedback
- [ ] Build report/API surface
- [ ] Test + deploy

## 17. Testing Strategy
Eval: AUC + false-positive rate on held-out set (FPR matters most — you don't want legit mail blocked). Golden: known phishing URLs score high, known good domains score low.

## 18. Deployment Architecture
API + Postgres + scheduled retrain. Env: reputation API keys, DATABASE_URL. Version the model; keep the champion model until the challenger beats it.

## 19. Security Considerations
Rate-limit analysis, don't fetch phishing targets from the scanner itself (sandbox), protect triage data, no PII in logs.

## 20. MVP Definition
MVP: URL scoring + classifier + score API. V2: email parsing + explanations. V3: triage queue + retrain. Production: extension, real-time intel feeds.

## 21. Career Relevance
Cybersecurity Analyst, Ethical Hacker, SOC Analyst. Skills: feature engineering, URL/email analysis, explainable ML, threat intel integration.`},{id:"p-compliance-dashboard",slug:"security-compliance-dashboard",title:"Security Compliance Dashboard",description:"Map controls to frameworks (ISO 27001/NIST), track evidence and gaps, and report readiness — GRC for engineers.",careerIds:["cybersecurity-analyst","security-engineer","cloud-security-engineer"],roadmapSkillIds:["python","react","sql","javascript","bash"],domain:"Cybersecurity",category:"Governance & Compliance",difficulty:"intermediate",projectType:"real-world",complexity:{architecture:"medium",coding:"medium",ai:"low",database:"medium",deployment:"medium"},stack:["React","FastAPI","PostgreSQL","Evidence store (S3)"],skills:["Control mapping","Evidence collection","Gap analysis","Framework coverage","Reporting"],prerequisites:["JavaScript/Python","SQL","Basic security concepts"],tags:["security","compliance","grc","iso-27001","audit"],recommended:!0,prerequisiteSlugs:["homelab-server","data-dashboard"],nextSlugs:["cloud-migration"],doc:`## 1. Project Title
Security Compliance Dashboard

## 2. Project Summary
A GRC tool that maps your security controls to frameworks (ISO 27001, NIST CSF), collects evidence (configs, scans, policies), tracks gaps and remediation, and produces readiness reports for audits. It turns compliance from a spreadsheet nightmare into a living system.

## 3. Problem Statement
Compliance is a mountain of spreadsheets and emails. Teams need one place that shows: which controls we have, which are evidenced, what's missing, and whether we're audit-ready.

## 4. What You Will Build
- Control library seeded with a framework (e.g. NIST CSF or ISO 27001 Annex A)
- Organization controls with status + owners
- Evidence collection: upload docs, link scan results, config snapshots
- Gap analysis: missing/insufficient controls
- Remediation tasks with due dates
- Readiness score + audit reports (exportable)
- Evidence review workflow (approve/reject)

## 5. Learning Objectives
- Understand how frameworks map to real controls
- Design evidence workflows that auditors accept
- Build gap analysis that drives action
- Report readiness honestly

## 6. Prerequisites
Required: JS/Python, SQL, basic security concepts.

## 7. Features
Core: controls, evidence, gaps, remediation, reports.
Advanced: framework coverage maps, review workflow.
Optional: automated evidence ingestion (scan imports).
Future: audit trail of changes, compliance APIs.

## 8. User Flow
\`\`\`
Map controls → assign owners → collect evidence → review → status updates → readiness report
\`\`\`

## 9. System Architecture
\`\`\`
React → API → ControlService (framework mapping) → EvidenceStore → GapEngine → Reporting
\`\`\`

## 10. Component Architecture
FrameworkLibrary, ControlService, EvidenceService, ReviewWorkflow, GapEngine, RemediationTracker, ReadinessScorer, ReportGenerator.

## 11. Database Architecture
frameworks (id, name, version); controls (id, framework_id, ref, title, category); org_controls (id, control_id, status, owner); evidence (id, org_control_id, type, url, approved); tasks (id, org_control_id, title, due).

## 12. API Architecture
GET /api/frameworks · GET /api/controls?framework= · PUT /api/org-controls/:id · POST /api/evidence · POST /api/reviews · GET /api/readiness · GET /api/reports.

## 13. AI/ML Architecture
None required. Optional: an LLM that drafts control narratives or summarizes evidence gaps.

## 14. Technology Stack
FastAPI — API. PostgreSQL — relational core. React — dashboard. S3 — evidence files. Export via PDF/markdown.

## 15. Development Phases
Phase 1: framework + controls. Phase 2: org controls + owners. Phase 3: evidence + review. Phase 4: gaps + remediation. Phase 5: readiness + reports. Phase 6: polish + deploy.

## 16. Task Breakdown
- [ ] Seed framework control library
- [ ] Build org control CRUD
- [ ] Add evidence upload + review workflow
- [ ] Implement gap analysis
- [ ] Add remediation tasks + due dates
- [ ] Build readiness score
- [ ] Generate audit reports
- [ ] Add framework coverage view
- [ ] Seed automated evidence (scan import)
- [ ] Write tests and docs

## 17. Testing Strategy
Unit: readiness math, gap logic. Integration: evidence → review → control status. E2E: complete a control's evidence → readiness rises. Report: exported report matches DB state.

## 18. Deployment Architecture
Web app + API + Postgres + S3. Env: DATABASE_URL, S3 creds. Export reports to PDF for auditors.

## 19. Security Considerations
Role-based access (auditor vs engineer), evidence integrity (immutable once approved), audit trail of changes, protect sensitive configs.

## 20. MVP Definition
MVP: controls + evidence + gaps. V2: review workflow + remediation. V3: readiness + reports. Production: automated evidence, compliance APIs.

## 21. Career Relevance
Cybersecurity Analyst, Security Engineer, Cloud Security Engineer. Skills: control mapping, evidence workflows, gap analysis, audit reporting.`}],v=[{id:"p-robotics-sim",slug:"robotics-sim",title:"Robotics Control Simulator",description:"Forward kinematics and PID control visualized in the browser — the interactive entry point to robotics math.",careerIds:["robotics-engineer","robotics-software-engineer","software-engineer"],roadmapSkillIds:["python","cpp","matlab","javascript"],domain:"Robotics",category:"Kinematics & Control",difficulty:"advanced",projectType:"simulation",complexity:{architecture:"medium",coding:"medium",ai:"low",database:"low",deployment:"low"},stack:["React","Three.js","TypeScript","math"],skills:["Forward kinematics","DH parameters","PID control","3D rendering","Matrix math"],prerequisites:["JavaScript","Linear algebra basics"],tags:["robotics","kinematics","pid","simulator","threejs"],recommended:!0,templateId:"robotics-sim",nextSlugs:["autonomous-robot-navigation","robot-arm-inverse-kinematics"]},{id:"p-autonomous-nav",slug:"autonomous-robot-navigation",title:"Autonomous Robot Navigation",description:"A robot that maps, localizes and navigates to goals while avoiding obstacles — occupancy grids, A* and reactive control.",careerIds:["robotics-engineer","robotics-software-engineer"],roadmapSkillIds:["python","opencv","linux","cpp"],domain:"Robotics",category:"Mobile Robotics",difficulty:"advanced",projectType:"integration",complexity:{architecture:"high",coding:"high",ai:"medium",database:"low",deployment:"high"},stack:["Python","OpenCV","ROS (optional)","Simulator (Gazebo/web sim)","Linux"],skills:["Sensor fusion","Occupancy mapping","A*/Dijkstra planning","PID control","Obstacle avoidance"],prerequisites:["Python","Linear algebra","Basic control theory"],tags:["robotics","navigation","slam","pathfinding","ros"],featured:!0,recommended:!0,prerequisiteSlugs:["robotics-sim","homelab-server"],nextSlugs:["warehouse-robot-fleet"],doc:`## 1. Project Title
Autonomous Robot Navigation

## 2. Project Summary
Build a mobile robot (simulated or real) that builds a map of its environment, knows where it is, plans a path to a goal and drives there while avoiding obstacles — the classic SLAM-lite + planning + control stack that every mobile robot shares.

## 3. Problem Statement
A robot that can't find its way is useless. Navigation requires solving three problems at once: where am I, where are obstacles, and how do I get to the goal safely?

## 4. What You Will Build
- Sensor model: lidar/ultrasonic (simulated) or camera-based detection
- Occupancy grid mapping from scans
- Localization: odometry + scan matching (or Monte Carlo)
- Global planning: A* over the grid
- Local planning: reactive obstacle avoidance (DWA-style)
- PID wheel control to follow the path
- Simulator harness + telemetry visualization (position, map, plan)

## 5. Learning Objectives
- Model robot motion and sensors honestly
- Build an occupancy grid and update it with uncertainty
- Plan globally (A*) and locally (avoidance) with different horizons
- Close the loop: plan → control → sense → update

## 6. Prerequisites
Required: Python, linear algebra, control basics. Recommended: the Robotics Simulator project.

## 7. Features
Core: mapping, localization, A* planning, PID, obstacle avoidance.
Advanced: Monte Carlo localization, dynamic obstacles.
Optional: waypoint missions, frontier exploration.
Future: real SLAM (Gmapping/Carto), multi-robot.

## 8. User Flow
\`\`\`
Set goal → plan (A* over map) → drive (PID) → sense → update map → replan if blocked → arrive
\`\`\`

## 9. System Architecture
\`\`\`
Simulator/world → Sensors → Mapper (occupancy grid) → Localizer (pose)
  → Planner (A*) → Local Avoidance → Controller (PID) → Actuators → world
\`\`\`

## 10. Component Architecture
SensorModel, OccupancyMapper, Localizer, GlobalPlanner, LocalPlanner, PidController, TelemetryViewer, MissionManager.

## 11. Database Architecture
None — telemetry can be logged to files/Postgres for replay and tuning analysis.

## 12. API Architecture
None — simulation harness + config files. Optional: ROS topics if you use ROS.

## 13. AI/ML Architecture
Core is classical robotics (mapping/planning/control). Optional: learned obstacle detection (see Computer Vision) or RL for control (see ML projects) as an extension.

## 14. Technology Stack
Python — everything. OpenCV — vision. Simulator (Gazebo or a 2D web sim) — world. NumPy — math. ROS — optional framework.

## 15. Development Phases
Phase 1: simulator + robot model. Phase 2: motion + odometry. Phase 3: occupancy mapping. Phase 4: localization. Phase 5: A* planning. Phase 6: PID + avoidance. Phase 7: missions + tuning.

## 16. Task Breakdown
- [ ] Set up simulator + robot model
- [ ] Model differential-drive motion
- [ ] Build occupancy grid from scans
- [ ] Implement scan matching for localization
- [ ] Implement A* planning
- [ ] Build local obstacle avoidance
- [ ] Implement PID wheel control
- [ ] Wire plan → control loop
- [ ] Build telemetry visualization
- [ ] Run missions + tune + document

## 17. Testing Strategy
Unit: grid updates, A* optimality on known maps. Integration: navigate to goal in a known map (must reach within tolerance). Robustness: add obstacles mid-run, replan must recover.

## 18. Deployment Architecture
Simulation-first (web/desktop). Env: config files for map/goals. Real robot later: same stack, new sensor drivers.

## 19. Security Considerations
Safety: collision check before any command, speed limits, emergency stop in the control loop.

## 20. MVP Definition
MVP: map + A* + PID to goal in a static map. V2: localization + dynamic obstacles. V3: missions + exploration. Production: real SLAM, multi-robot.

## 21. Career Relevance
Robotics Engineer, Robotics Software Engineer. Skills: occupancy mapping, localization, A* planning, PID control, sensor integration.`},{id:"p-robot-arm-ik",slug:"robot-arm-inverse-kinematics",title:"Robot Arm Inverse Kinematics",description:"Forward and inverse kinematics for a real arm — DH parameters, Jacobians and trajectory following, visualized in 3D.",careerIds:["robotics-engineer","mechatronics-engineer","robotics-software-engineer"],roadmapSkillIds:["python","matlab","cpp","simulink"],domain:"Robotics",category:"Arm Control",difficulty:"advanced",projectType:"research",complexity:{architecture:"medium",coding:"high",ai:"low",database:"low",deployment:"medium"},stack:["Python","NumPy","Three.js (visualization)","matplotlib"],skills:["DH parameters","Forward kinematics","Inverse kinematics","Jacobians","Trajectory planning"],prerequisites:["Python","Linear algebra (matrices)","The Robotics Simulator project (recommended)"],tags:["robotics","kinematics","arm","jacobian","trajectory"],recommended:!0,prerequisiteSlugs:["robotics-sim"],nextSlugs:["warehouse-robot-fleet"],doc:`## 1. Project Title
Robot Arm Inverse Kinematics

## 2. Project Summary
A 3D robot arm where you can command the end effector to a position; the system solves the inverse kinematics (analytically or numerically via Jacobian), animates a smooth trajectory, and visualizes the whole joint space. This is the math behind every industrial arm.

## 3. Problem Statement
Operators think in "where should the tool be", not "what joint angles achieve it". Inverse kinematics converts tool-space goals into joint commands — and handles the tricky cases (singularities, multiple solutions).

## 4. What You Will Build
- Arm model with DH parameters (3-6 DOF)
- Forward kinematics: joint angles → tool pose (homogeneous transforms)
- Inverse kinematics: tool pose → joint angles (closed-form for 3-DOF, numerical Jacobian for 6-DOF)
- Singularity detection + graceful degradation
- Trajectory: interpolate in tool space → convert to joint commands
- 3D visualization: arm, target, path, joint readouts
- Joint limits enforced throughout

## 5. Learning Objectives
- Work confidently with homogeneous transforms
- Derive and implement IK (analytic + iterative)
- Understand Jacobians and singularities
- Plan trajectories in the right space (tool vs joint)

## 6. Prerequisites
Required: Python, linear algebra, matrices. Recommended: the Robotics Simulator project.

## 7. Features
Core: FK, IK, 3D view, joint limits.
Advanced: Jacobian IK, singularities, tool-space paths.
Optional: collision avoidance, workspace visualization.
Future: dynamics, force control.

## 8. User Flow
\`\`\`
Drag target → IK solve → joint solution(s) → pick best (limit-aware) → smooth trajectory → animate
\`\`\`

## 9. System Architecture
\`\`\`
UI target → IK Solver (analytic/jacobian) → TrajectoryPlanner → joint commands → 3D render
                 ↓
        FK checker (verify solution) + joint limits + singularity warnings
\`\`\`

## 10. Component Architecture
ArmModel, ForwardKinematics, InverseKinematics, Jacobian, TrajectoryPlanner, LimitChecker, SceneRenderer, Controls.

## 11. Database Architecture
None — client-side. Optional: saved poses/configs in localStorage.

## 12. API Architecture
None — fully client-side (like the Robotics Simulator).

## 13. AI/ML Architecture
None required — this is analytical robotics. Optional: learned IK residuals for very redundant arms as research.

## 14. Technology Stack
Python — math core. NumPy — transforms. Three.js — 3D visualization. matplotlib — plots (paths, error).

## 15. Development Phases
Phase 1: DH model + FK. Phase 2: 3D rendering. Phase 3: analytic IK. Phase 4: Jacobian IK. Phase 5: trajectories. Phase 6: limits + singularities. Phase 7: polish + tests.

## 16. Task Breakdown
- [ ] Define DH parameters for the arm
- [ ] Implement forward kinematics
- [ ] Build 3D arm visualization
- [ ] Implement analytic IK (3-DOF case)
- [ ] Implement Jacobian-based IK
- [ ] Add singularity detection
- [ ] Add joint limit enforcement
- [ ] Implement tool-space trajectory planning
- [ ] Verify IK with FK round-trips
- [ ] Write tests + docs

## 17. Testing Strategy
Unit: FK matches hand-computed transforms; IK→FK round-trip error < tolerance; limits never exceeded; singular configurations flagged.

## 18. Deployment Architecture
Static web app (Vite) + optional Python service. No server required.

## 19. Security Considerations
N/A — client-side; clamp user inputs to valid ranges.

## 20. MVP Definition
MVP: 3-DOF arm + FK + analytic IK + 3D view. V2: 6-DOF + Jacobian IK. V3: trajectories + singularities. Production: collision avoidance, dynamics.

## 21. Career Relevance
Robotics Engineer, Mechatronics Engineer, Robotics Software Engineer. Skills: DH parameters, FK/IK, Jacobians, singularities, trajectory planning.`},{id:"p-warehouse-fleet",slug:"warehouse-robot-fleet",title:"Warehouse Robot Fleet Coordination",description:"Coordinate multiple robots moving items in a warehouse — traffic management, task assignment and deadlock-free routing. The robotics capstone.",careerIds:["robotics-engineer","robotics-software-engineer"],roadmapSkillIds:["python","docker","linux","cpp","networking"],domain:"Robotics",category:"Multi-Robot Systems",difficulty:"expert",projectType:"capstone",complexity:{architecture:"high",coding:"high",ai:"high",database:"medium",deployment:"high"},stack:["Python","Docker","Simulator","Redis","PostgreSQL"],skills:["Multi-agent coordination","Traffic management","Task assignment","Deadlock avoidance","Fleet simulation"],prerequisites:["Python","The Autonomous Navigation project","Distributed systems basics"],tags:["robotics","multi-robot","warehouse","coordination","capstone"],featured:!0,recommended:!0,prerequisiteSlugs:["autonomous-robot-navigation","robot-arm-inverse-kinematics"],nextSlugs:[],doc:`## 1. Project Title
Warehouse Robot Fleet Coordination

## 2. Project Summary
A fleet of robots moves items in a simulated warehouse: orders arrive, a dispatcher assigns tasks, robots navigate shared aisles without colliding or deadlocking, and the whole fleet is monitored live. This is the capstone that combines navigation, scheduling and distributed coordination.

## 3. Problem Statement
One robot is a navigation problem; ten robots are a traffic problem. Robots sharing aisles need assignment, reservation and priority to avoid gridlock — the core of modern warehouse automation.

## 4. What You Will Build
- Simulated warehouse: aisles, shelves, pickup/dropoff points
- Robot model with navigation (reuse your navigation stack)
- Dispatcher: order → task assignment (nearest available, load balancing)
- Traffic management: path reservation (cell/segment locking)
- Deadlock avoidance + recovery (timeouts, replan, priorities)
- Battery/charging management
- Live fleet dashboard: positions, tasks, throughput
- Analytics: orders/hour, robot utilization

## 5. Learning Objectives
- Design task assignment that balances load
- Prevent collisions and deadlocks in shared space
- Handle failures (robot down, task timeout)
- Measure and improve fleet throughput

## 6. Prerequisites
Required: Python, mobile robot navigation experience, distributed systems basics.

## 7. Features
Core: simulator, dispatcher, reservation traffic control, dashboard.
Advanced: deadlock recovery, battery management, priorities.
Optional: multi-pickup optimization, dynamic rebalancing.
Future: real robots, ML scheduling.

## 8. User Flow
\`\`\`
Order arrives → dispatcher assigns → robot plans path → reserves segments → moves → drops → reports → dashboard updates
\`\`\`

## 9. System Architecture
\`\`\`
Order stream → Dispatcher → FleetManager → Robot agents (nav stack)
                                   ↓
                    ReservationService (Redis) → segment locks
                                   ↓
                      Telemetry → dashboard + analytics
\`\`\`

## 10. Component Architecture
Simulator, Dispatcher, TaskQueue, ReservationService, DeadlockManager, RobotAgent, BatteryManager, TelemetryStore, DashboardApi.

## 11. Database Architecture
orders (id, item, zone, status); tasks (id, order_id, robot_id, status); telemetry (robot_id, x, y, battery, task, ts). Redis: segment reservations + task queue.

## 12. API Architecture
POST /api/orders · GET /api/fleet (positions) · POST /api/robots/:id/pause · GET /api/analytics/throughput · WS /api/live.

## 13. AI/ML Architecture
Optional: learned task assignment or congestion prediction — but deterministic assignment + reservation is the solid baseline you benchmark against.

## 14. Technology Stack
Python — agents + dispatcher. Redis — reservations + queue. PostgreSQL — orders/telemetry. Docker — services. Simulator — 2D warehouse.

## 15. Development Phases
Phase 1: simulator + robot nav. Phase 2: dispatcher + tasks. Phase 3: reservations. Phase 4: deadlock recovery. Phase 5: battery + priorities. Phase 6: dashboard. Phase 7: load test + tuning.

## 16. Task Breakdown
- [ ] Build warehouse simulator
- [ ] Reuse/integrate robot navigation
- [ ] Build dispatcher + task queue
- [ ] Implement segment reservations
- [ ] Add deadlock detection + recovery
- [ ] Add battery management
- [ ] Add task priorities
- [ ] Build live fleet dashboard
- [ ] Add throughput analytics
- [ ] Load-test with 10+ robots + document

## 17. Testing Strategy
Simulation tests: 10 robots, 100 orders → no deadlocks, no collisions (assert invariants). Stress: burst orders → throughput measured. Failure: kill a robot → tasks re-assigned.

## 18. Deployment Architecture
Simulation cluster (Docker Compose) + Redis + Postgres + dashboard. Env: fleet size, map config. Log every reservation for replay.

## 19. Security Considerations
Auth on dashboard, validate task payloads, sandbox the simulator, rate-limit order API.

## 20. MVP Definition
MVP: 3 robots + dispatcher + reservation. V2: deadlock recovery + priorities. V3: battery + analytics. Production: real robots, ML scheduling.

## 21. Career Relevance
Robotics Engineer, Robotics Software Engineer. Skills: multi-agent coordination, traffic management, task assignment, deadlock avoidance, fleet analytics.`},{id:"p-iot-weather",slug:"iot-weather-station",title:"IoT Weather Station",description:"Sensors → edge device → cloud → dashboard: a full IoT pipeline with real data, MQTT and alerts.",careerIds:["iot-engineer","embedded-engineer","electronics-engineer"],roadmapSkillIds:["c","python","linux","networking","bash"],domain:"IoT",category:"Sensing",difficulty:"beginner",projectType:"fundamental",complexity:{architecture:"medium",coding:"medium",ai:"low",database:"medium",deployment:"medium"},stack:["ESP32/Arduino","C","MQTT","Python","PostgreSQL","React"],skills:["Sensor interfacing","Embedded C","MQTT messaging","Data pipelines","Dashboards"],prerequisites:["Basic C","Electronics basics","Networking fundamentals"],tags:["iot","weather","esp32","mqtt","sensors"],recommended:!0,prerequisiteSlugs:["embedded-firmware"],nextSlugs:["smart-home-automation"],doc:`## 1. Project Title
IoT Weather Station

## 2. Project Summary
A complete IoT pipeline: an ESP32 reads temperature, humidity and pressure from sensors, publishes readings over MQTT, a broker fans them out to a Python service that stores them, and a dashboard displays live + historical data with alert thresholds. End to end — hardware to dashboard.

## 3. Problem Statement
"Connected device" means nothing until data flows reliably from sensor to screen: sampling, connectivity, power and storage all have to work together.

## 4. What You Will Build
- ESP32 firmware (C): read BME280-style sensors, WiFi + MQTT publish
- MQTT broker (Mosquitto) with topic design
- Python subscriber: parse, validate, store
- PostgreSQL time-series table + retention
- Dashboard: live values, charts (24h/7d), alerts
- Alert service: thresholds → email/telegram/webhook
- Device health: last-seen watchdog

## 5. Learning Objectives
- Interface real sensors and read datasheets
- Design MQTT topics and QoS sensibly
- Move data reliably (retries, backoff, reconnect)
- Build a monitoring loop around a device fleet

## 6. Prerequisites
Required: Basic C, electronics basics, networking fundamentals.

## 7. Features
Core: sensor reading, MQTT, storage, dashboard.
Advanced: alert thresholds, device health watchdog, history retention.
Optional: solar/battery power, multiple stations.
Future: ML forecasting (see Time-Series).

## 8. User Flow
\`\`\`
Sensor sample → firmware → MQTT publish → broker → subscriber → store → dashboard/alert
\`\`\`

## 9. System Architecture
\`\`\`
ESP32 (sensors) → MQTT broker → Python subscriber → PostgreSQL → React dashboard
                                   ↓
                              Alert engine → notifications
\`\`\`

## 10. Component Architecture
Firmware (sensor driver, mqtt client), BrokerConfig, Subscriber, StoreService, AlertEngine, DashboardApi, HealthWatchdog.

## 11. Database Architecture
readings (station_id, ts, temp, humidity, pressure); stations (id, name, location, last_seen). Time-partitioned by day for retention.

## 12. API Architecture
MQTT topics: stations/{id}/readings, stations/{id}/health. HTTP: GET /api/readings?station=&window= · GET /api/stations · POST /api/alerts.

## 13. AI/ML Architecture
Optional: forecast next-day temperature (see Time-Series Forecasting) — natural extension with the stored data.

## 14. Technology Stack
ESP32 + C — edge. Mosquitto — MQTT. Python (paho) — subscriber. PostgreSQL — storage. React + charts — dashboard.

## 15. Development Phases
Phase 1: sensor + serial output. Phase 2: WiFi + MQTT publish. Phase 3: broker + subscriber. Phase 4: storage + retention. Phase 5: dashboard. Phase 6: alerts + health. Phase 7: hardening.

## 16. Task Breakdown
- [ ] Read sensors and print over serial
- [ ] Add WiFi + NTP time sync
- [ ] Publish readings over MQTT (QoS 1)
- [ ] Set up broker + topics
- [ ] Build Python subscriber
- [ ] Store readings with retention
- [ ] Build live + history dashboard
- [ ] Add alert thresholds
- [ ] Add device health watchdog
- [ ] Test disconnect/reconnect + deploy

## 17. Testing Strategy
Unit: parsing, alert thresholds. Integration: firmware → broker → subscriber → DB → dashboard. Resilience: kill WiFi mid-run → device reconnects, no data loss (QoS + retry).

## 18. Deployment Architecture
Broker + subscriber + DB + dashboard (Docker Compose on a server). Env: broker URL, DB creds, alert webhooks. Retain readings per policy.

## 19. Security Considerations
MQTT auth + TLS, validate payloads, alert on missing data (silence is a signal), secure dashboard.

## 20. MVP Definition
MVP: sensor → MQTT → storage → dashboard. V2: alerts + health. V3: multiple stations + retention. Production: fleet management, forecasting.

## 21. Career Relevance
IoT Engineer, Embedded Engineer, Electronics Engineer. Skills: sensor interfacing, MQTT, embedded C, IoT pipelines, dashboards.`},{id:"p-smart-home",slug:"smart-home-automation",title:"Smart Home Automation Hub",description:"A local-first smart home hub: devices, rules engine, scenes and voice-friendly APIs — home automation with real state management.",careerIds:["iot-engineer","embedded-engineer","software-engineer"],roadmapSkillIds:["python","nodejs","networking","linux","bash"],domain:"IoT",category:"Automation",difficulty:"intermediate",projectType:"real-world",complexity:{architecture:"medium",coding:"medium",ai:"low",database:"medium",deployment:"medium"},stack:["Python","Node.js","MQTT","SQLite/PostgreSQL","React"],skills:["Device abstraction","Rules engine","Event-driven design","Local-first architecture","Scenes & schedules"],prerequisites:["Python","Basic networking","The IoT Weather Station project (recommended)"],tags:["iot","smart-home","automation","rules","mqtt"],recommended:!0,prerequisiteSlugs:["iot-weather-station"],nextSlugs:[],doc:`## 1. Project Title
Smart Home Automation Hub

## 2. Project Summary
A local-first smart home hub: abstract many device types (lights, switches, sensors) behind one API, let users define rules ("if motion and dark → turn on light"), scenes and schedules, and run everything reliably on a small server. No cloud required — the architectural point.

## 3. Problem Statement
Smart-home ecosystems are siloed clouds that break when the internet does. A local hub with a clean device abstraction and a rule engine gives users control and automation without dependence.

## 4. What You Will Build
- Device abstraction: light, switch, sensor, thermostat interfaces
- Simulated + real device integrations (MQTT/HTTP)
- State store (current device state, last-updated)
- Rules engine: event-driven (trigger → condition → action)
- Scenes (multiple actions at once) + schedules (cron)
- Web UI: device cards, rule editor, scene buttons
- History logging + simple analytics

## 5. Learning Objectives
- Design a device abstraction that survives new hardware
- Build a safe rules engine (no loops, debouncing)
- Run automation locally with graceful degradation
- Model state vs events correctly

## 6. Prerequisites
Required: Python, networking basics. Recommended: IoT Weather Station experience.

## 7. Features
Core: device abstraction, rules, scenes, UI.
Advanced: schedules, history, debounce/anti-loop guards.
Optional: voice interface stub, presence.
Future: ML-based automation suggestions.

## 8. User Flow
\`\`\`
Device event → hub state update → rules evaluate → actions dispatched → device commands → UI reflects
\`\`\`

## 9. System Architecture
\`\`\`
Devices (MQTT/HTTP) → Integration layer → StateStore → RuleEngine → ActionDispatcher → devices
                              ↓
                      Web UI (state + rules + scenes) → History log
\`\`\`

## 10. Component Architecture
DeviceRegistry, Integrations, StateStore, RuleEngine, SceneManager, Scheduler, ActionDispatcher, HistoryLogger, WebUi.

## 11. Database Architecture
devices (id, type, name, capabilities); state (device_id, value, updated_at); rules (id, trigger, conditions, actions, enabled); history (device_id, value, ts).

## 12. API Architecture
Device events in (MQTT) · Commands out (MQTT/HTTP) · REST: GET /api/devices · PUT /api/devices/:id/command · CRUD /api/rules · POST /api/scenes/:id/run.

## 13. AI/ML Architecture
Optional: automation suggestions or presence prediction from history — a natural ML extension.

## 14. Technology Stack
Python — hub + rules. MQTT — device comms. PostgreSQL/SQLite — state + history. React — UI. Docker — deploy.

## 15. Development Phases
Phase 1: device abstraction + simulators. Phase 2: state store. Phase 3: rules engine. Phase 4: scenes + schedules. Phase 5: UI. Phase 6: history + hardening. Phase 7: real devices.

## 16. Task Breakdown
- [ ] Define device interfaces + simulator devices
- [ ] Build MQTT integration layer
- [ ] Build state store with events
- [ ] Implement rule engine with anti-loop guards
- [ ] Add scenes
- [ ] Add schedules
- [ ] Build device + rule UI
- [ ] Add history logging
- [ ] Test automation scenarios
- [ ] Deploy on a server + document

## 17. Testing Strategy
Unit: rule evaluation, debounce, loop prevention. Integration: device event → rule → action (assert command sent). Resilience: broker down → hub caches state, reconnects.

## 18. Deployment Architecture
Docker Compose (hub + broker + DB + UI) on a small server. Env: broker URL, DB creds. Back up state + rules.

## 19. Security Considerations
Local network auth, TLS for remote access, validate commands, no secrets in rules.

## 20. MVP Definition
MVP: devices + state + simple rules + UI. V2: scenes + schedules. V3: history + analytics. Production: real integrations, voice, ML.

## 21. Career Relevance
IoT Engineer, Embedded Engineer, Software Engineer. Skills: device abstraction, rules engines, event-driven systems, local-first architecture.`},{id:"p-embedded-firmware",slug:"embedded-firmware",title:"Embedded Firmware (Bare-Metal to RTOS)",description:"Firmware for a microcontroller: GPIO, timers, interrupts, state machines and a real RTOS integration — the embedded foundation.",careerIds:["embedded-engineer","firmware-developer","embedded-systems-engineer","firmware-engineer","computer-engineer"],roadmapSkillIds:["c","cpp","linux","labview"],domain:"Embedded",category:"Firmware",difficulty:"beginner",projectType:"fundamental",complexity:{architecture:"medium",coding:"high",ai:"low",database:"low",deployment:"medium"},stack:["C/C++","STM32/AVR","FreeRTOS","Debugger","Logic analyzer"],skills:["Register-level programming","Timers/GPIO/ADC","Interrupts & ISRs","State machines","RTOS tasks"],prerequisites:["C programming","Electronics basics"],tags:["embedded","firmware","rtos","microcontroller","c"],recommended:!0,prerequisiteSlugs:["developer-cli-tool"],nextSlugs:["motor-control-system","iot-weather-station"],doc:`## 1. Project Title
Embedded Firmware (Bare-Metal to RTOS)

## 2. Project Summary
Firmware for a real microcontroller (STM32 or AVR): start bare-metal — GPIO, timers, ADC, interrupts — then build a small embedded system (e.g. a button-driven LED sequencer with a UART console) and finally port it to FreeRTOS tasks. This is the embedded engineer's foundation: hardware + C + discipline.

## 3. Problem Statement
Embedded software fails at the boundaries — timing, interrupts and memory. Understanding the hardware register level is what separates firmware engineers from app developers.

## 4. What You Will Build
- Toolchain + debug setup (STM32CubeIDE or PlatformIO)
- Bare-metal drivers: GPIO, timer, ADC, UART
- Interrupt-driven design (ISR + main loop handoff)
- A real application: button input → debounce → LED sequence + UART console commands
- State machine architecture for the application
- Port to FreeRTOS: tasks, queues, semaphores
- Documentation: pin map, timing budget, memory usage

## 5. Learning Objectives
- Read a datasheet and configure peripherals
- Write safe interrupt handlers (ISR → queue → main)
- Structure firmware with state machines
- Use an RTOS correctly (tasks, queues, priorities)

## 6. Prerequisites
Required: C, electronics basics (datasheets, pull-ups).

## 7. Features
Core: GPIO/timer/ADC/UART drivers, debounce, console.
Advanced: interrupts, RTOS tasks + queues.
Optional: DMA, low-power modes, watchdog.
Future: RTOS + network (see IoT projects).

## 8. User Flow
\`\`\`
Power on → init drivers → main loop/RTOS → events (button/timer) → state machine → outputs + console
\`\`\`

## 9. System Architecture
\`\`\`
Hardware (MCU) → Drivers (GPIO/TIM/ADC/USART) → HAL abstraction → App (state machine)
                                     → ISRs → event queue → app consumes
                                     → RTOS (tasks, queues) → console/logging
\`\`\`

## 10. Component Architecture
BoardInit, GpioDriver, TimerDriver, AdcDriver, UartDriver, EventQueue, StateMachine, Console, TaskConfig (RTOS).

## 11. Database Architecture
None — embedded. Persistent config in flash/EEPROM (key-value), documented layout.

## 12. API Architecture
None — UART console protocol (commands + responses) + debugger (SWD/JTAG).

## 13. AI/ML Architecture
Optional: a tiny NN on-device (e.g. wake-word or gesture) — see ML/edge topics; keep v1 deterministic.

## 14. Technology Stack
C/C++ — firmware. STM32CubeIDE/PlatformIO — toolchain. FreeRTOS — RTOS. Logic analyzer/scope — verification. Git — version control (binaries excluded).

## 15. Development Phases
Phase 1: toolchain + blink. Phase 2: GPIO + button (debounce). Phase 3: timer + state machine. Phase 4: ADC + UART console. Phase 5: interrupts + queue. Phase 6: RTOS port. Phase 7: hardening + docs.

## 16. Task Breakdown
- [ ] Set up toolchain + debug probe
- [ ] Blink via timer (no delays)
- [ ] Add button with debounce
- [ ] Build application state machine
- [ ] Add ADC sampling
- [ ] Add UART console commands
- [ ] Convert to interrupt-driven (ISR → queue)
- [ ] Port to FreeRTOS (tasks + queues)
- [ ] Measure timing + memory
- [ ] Document + write tests (unit for logic)

## 17. Testing Strategy
Unit: state machine + debounce logic on host (desktop C tests). Hardware: integration tests via console commands + logic analyzer timing checks.

## 18. Deployment Architecture
Flash via debugger; CI builds firmware + runs host-side unit tests on push. Env: toolchain, board config.

## 19. Security Considerations
Validate console input, watchdog for hangs, secure boot concepts for production.

## 20. MVP Definition
MVP: timer blink + button state machine. V2: ADC + console. V3: interrupts + RTOS. Production: watchdog, low-power, field update.

## 21. Career Relevance
Embedded Engineer, Firmware Developer, Embedded Systems Engineer, Firmware Engineer. Skills: register-level C, interrupts, timers, state machines, RTOS.`},{id:"p-motor-control",slug:"motor-control-system",title:"Real-Time Motor Control System",description:"PID control of a DC/brushless motor with encoder feedback — sampling, tuning and real-time constraints, visualized live.",careerIds:["embedded-systems-engineer","mechatronics-engineer","instrumentation-engineer"],roadmapSkillIds:["c","cpp","matlab","simulink","labview"],domain:"Embedded",category:"Control Systems",difficulty:"advanced",projectType:"research",complexity:{architecture:"high",coding:"high",ai:"low",database:"low",deployment:"high"},stack:["C/C++","STM32","Encoder","Motor driver","Python (tuning UI)"],skills:["PID control","Encoder feedback","Real-time sampling","Control tuning","PWM generation"],prerequisites:["C","The Embedded Firmware project","Control theory basics"],tags:["embedded","control","pid","motor","real-time"],recommended:!0,prerequisiteSlugs:["embedded-firmware"],nextSlugs:[],doc:`## 1. Project Title
Real-Time Motor Control System

## 2. Project Summary
Closed-loop speed/position control of a DC motor: encoder feedback, PID controller running at a fixed sample rate (e.g. 1 kHz), PWM output, live tuning over serial, and a Python UI that plots the response. This is the control engineering every motion system builds on.

## 3. Problem Statement
Open-loop motor commands are useless under load. Closed-loop control needs correct sampling, tuned PID gains and real-time discipline — the same pattern appears in drones, robots and industrial drives.

## 4. What You Will Build
- Encoder reading (timer quadrature) at fixed rate
- PID controller (position + velocity loops) in C
- PWM generation with dead-time considerations
- Fixed-rate control loop (timer interrupt, no blocking)
- Serial protocol for setpoints + live tuning (Kp/Ki/Kd)
- Python UI: setpoint control, response plots, step response
- Anti-windup, derivative filtering, output clamping

## 5. Learning Objectives
- Close a control loop at a fixed sample rate
- Tune PID systematically (step responses, Ziegler-Nichols → manual)
- Handle real-time constraints (ISR budget, jitter)
- Diagnose windup, oscillation and noise

## 6. Prerequisites
Required: C, embedded basics (the Firmware project), control theory fundamentals.

## 7. Features
Core: encoder, PID, PWM, tuning protocol, plots.
Advanced: anti-windup, velocity feedforward, step-response analyzer.
Optional: position profiling (trapezoidal moves).
Future: field-oriented control for BLDC.

## 8. User Flow
\`\`\`
Set target → control loop (1 kHz): read encoder → error → PID → PWM → motor
Live tune gains → step response → plots → settle time/overshoot measured
\`\`\`

## 9. System Architecture
\`\`\`
Python UI ⇄ UART ⇄ Firmware: SetpointManager → PID (1kHz timer ISR) → PWM → motor
                                    ↑ encoder (timer) → feedback
                                    → telemetry stream → UI plots
\`\`\`

## 10. Component Architecture
EncoderDriver, PidController, PwmDriver, ControlLoop, SerialProtocol, SetpointManager, TelemetryStream, TuningUI.

## 11. Database Architecture
None — telemetry streamed live; optionally logged to files/DB by the Python UI for analysis.

## 12. API Architecture
Serial protocol: setpoint, gains, mode (position/velocity), telemetry frames. No REST.

## 13. AI/ML Architecture
None required — this is classical control. Optional: gain auto-tuning via optimization (a nice numerical project).

## 14. Technology Stack
C — firmware. STM32 — MCU. Encoder + driver — hardware. Python (pySerial + matplotlib) — tuning UI.

## 15. Development Phases
Phase 1: encoder reading. Phase 2: PWM output. Phase 3: PID in C. Phase 4: fixed-rate loop. Phase 5: serial protocol. Phase 6: tuning UI + plots. Phase 7: tuning methodology + docs.

## 16. Task Breakdown
- [ ] Read encoder (quadrature timer)
- [ ] Generate PWM output
- [ ] Implement PID with clamping
- [ ] Run loop at fixed 1 kHz (ISR, measure jitter)
- [ ] Add anti-windup + derivative filter
- [ ] Build serial protocol (setpoints + gains)
- [ ] Stream telemetry
- [ ] Build Python tuning UI with step plots
- [ ] Tune: measure overshoot/settle time
- [ ] Document the tuning procedure

## 17. Testing Strategy
Unit: PID math on host. Hardware: step response → measure overshoot/settle; load disturbance → recovery. Timing: verify loop jitter < budget with scope/logic analyzer.

## 18. Deployment Architecture
Firmware flashed via debugger; Python UI runs on a laptop over USB. Env: port config. CI builds firmware + host tests.

## 19. Security Considerations
Clamp outputs (no runaway), watchdog, validate serial commands, emergency stop.

## 20. MVP Definition
MVP: encoder + PID velocity loop + tuning UI. V2: position loop + anti-windup. V3: profiling + feedforward. Production: FOC, safety-rated control.

## 21. Career Relevance
Embedded Systems Engineer, Mechatronics Engineer, Instrumentation Engineer. Skills: PID, encoder feedback, real-time sampling, tuning, PWM.`},{id:"p-drone-sim",slug:"drone-flight-simulator",title:"Drone Flight Controller Simulator",description:"Model and simulate a quadrotor — dynamics, PID attitude control and state estimation — with a 3D flight view.",careerIds:["robotics-software-engineer","aerospace-engineer","robotics-engineer"],roadmapSkillIds:["python","matlab","simulink","cpp"],domain:"Aerospace / Robotics",category:"Flight Control",difficulty:"advanced",projectType:"research",complexity:{architecture:"high",coding:"high",ai:"medium",database:"low",deployment:"medium"},stack:["Python","NumPy","Three.js","matplotlib","control theory"],skills:["Rigid-body dynamics","Attitude control (PID/quaternion)","State estimation","Simulation","Flight dynamics"],prerequisites:["Python","Linear algebra","Control basics","Physics (rigid bodies)"],tags:["drone","quadrotor","simulation","control","aerospace"],recommended:!0,prerequisiteSlugs:["motor-control-system"],nextSlugs:[],doc:`## 1. Project Title
Drone Flight Controller Simulator

## 2. Project Summary
A quadrotor simulation: model the rigid-body dynamics (forces, torques, moments of inertia), implement attitude control (quaternion/PID), add sensor noise + a simple state estimator, and fly the drone in a 3D view with a joystick/target input. This is the software core of every drone autopilot.

## 3. Problem Statement
Quadrotors are inherently unstable — they need continuous closed-loop control. Understanding the dynamics model and control loop is the foundation of flight software and of testing it safely.

## 4. What You Will Build
- Quadrotor dynamics: motor forces → body forces/torques → integration (quaternion attitude)
- PID cascade control: attitude (outer) + rate (inner)
- Motor mixing: commands → four motor speeds
- Sensor simulation: gyro/accel with noise + drift
- State estimation: complementary filter or simple EKF
- 3D flight view (Three.js) + telemetry plots
- Flight modes: rate, attitude, position (altitude hold)
- Failure modes: motor failure → behavior + recovery

## 5. Learning Objectives
- Derive and simulate rigid-body dynamics
- Cascade PID tuning for attitude/rate
- Fuse noisy sensors into an estimate
- Understand stability and failure behavior

## 6. Prerequisites
Required: Python, linear algebra, control basics, physics.

## 7. Features
Core: dynamics, cascade PID, mixing, 3D view, telemetry.
Advanced: estimator, altitude hold, failure simulation.
Optional: waypoint flight, wind disturbance.
Future: real flight controller (PX4/ArduPilot) integration.

## 8. User Flow
\`\`\`
Arm → set target attitude/altitude → cascade control → motor commands → dynamics integrate → state → sensors → estimate → view/plots
\`\`\`

## 9. System Architecture
\`\`\`
Input (joystick) → FlightController (cascade PID) → Mixer → Dynamics (rigid body)
                                    ↑ state estimate ← Estimator ← simulated sensors ← state
3D viewer + telemetry ← simulation loop
\`\`\`

## 10. Component Architecture
DynamicsModel, CascadePid, MotorMixer, SensorSim, Estimator, FlightModes, SimulationLoop, Viewer, Telemetry.

## 11. Database Architecture
None — flight logs can be saved to files (CSV) for analysis.

## 12. API Architecture
None — simulation harness; config files for gains/mass.

## 13. AI/ML Architecture
Optional: RL for stabilization as a research extension — but you must first understand the classical cascade.

## 14. Technology Stack
Python + NumPy — dynamics + control. Three.js — 3D view. matplotlib — telemetry. YAML — configs.

## 15. Development Phases
Phase 1: dynamics model. Phase 2: integration + quaternions. Phase 3: cascade PID. Phase 4: motor mixing. Phase 5: sensors + estimator. Phase 6: 3D view. Phase 7: failure modes + tuning.

## 16. Task Breakdown
- [ ] Model rigid-body dynamics (forces/torques)
- [ ] Implement quaternion integration
- [ ] Implement rate + attitude cascade PID
- [ ] Implement motor mixing
- [ ] Simulate noisy sensors
- [ ] Implement complementary filter/EKF
- [ ] Build 3D flight view
- [ ] Add altitude hold mode
- [ ] Add motor failure simulation
- [ ] Tune + document stability

## 17. Testing Strategy
Unit: dynamics energy conservation, PID tracking. Integration: hover test (attitude error < threshold), step response (overshoot/settle). Failure: motor failure → controller stabilizes or fails gracefully.

## 18. Deployment Architecture
Desktop simulation app (web viewer + Python core). Env: config files. Log flights for analysis.

## 19. Security Considerations
Simulation only — clearly separated from real hardware; validate config ranges.

## 20. MVP Definition
MVP: dynamics + rate PID + hover. V2: attitude control + estimator. V3: altitude hold + failures. Production: real flight stack integration.

## 21. Career Relevance
Robotics Software Engineer, Aerospace Engineer, Robotics Engineer. Skills: rigid-body dynamics, cascade PID, state estimation, simulation.`},{id:"p-circuit-sim",slug:"circuit-simulator",title:"Circuit Simulator (SPICE-lite)",description:"Simulate DC and transient circuits — nodal analysis, components, oscilloscope-style output — from first principles.",careerIds:["electronics-engineer","electrical-engineer","electronics-communication-engineer","electrical-electronics-engineer"],roadmapSkillIds:["python","matlab","cpp","labview"],domain:"Electronics",category:"EDA / Simulation",difficulty:"intermediate",projectType:"research",complexity:{architecture:"medium",coding:"high",ai:"low",database:"low",deployment:"low"},stack:["Python","NumPy","matplotlib","SymPy (symbolic)"],skills:["Nodal analysis","Numerical solvers","Component models","Transient simulation","Circuit understanding"],prerequisites:["Python","Linear algebra","Circuit theory (KCL/KVL)"],tags:["electronics","circuit","simulation","spice","eda"],recommended:!0,prerequisiteSlugs:["developer-cli-tool"],nextSlugs:["power-monitoring-system"],doc:`## 1. Project Title
Circuit Simulator (SPICE-lite)

## 2. Project Summary
A circuit simulator you build: parse a netlist, set up modified nodal analysis (MNA) matrices, solve DC operating points, then simulate transient behavior of RLC circuits with an oscilloscope-style output. You learn exactly what SPICE does under the hood.

## 3. Problem Statement
Simulators are black boxes; engineers trust them blindly. Building a small one teaches the math (KCL → matrices → solvers) behind every EDA tool and makes you a better circuit designer.

## 4. What You Will Build
- Netlist parser (R, L, C, V, I, D basics)
- Modified nodal analysis: build G/C matrices
- DC operating point solver (linear + simple nonlinear via Newton)
- Transient simulation (trapezoidal/BE integration)
- Component models: resistor, capacitor, inductor, ideal sources, diode (Shockley)
- Output: node voltages/currents vs time (matplotlib "scope")
- Circuit validation + clear error messages
- Optional: AC analysis (magnitude/phase vs frequency)

## 5. Learning Objectives
- Set up MNA matrices by hand and in code
- Implement numerical integration for transients
- Model nonlinear devices (Newton iterations)
- Verify your simulator against known circuits

## 6. Prerequisites
Required: Python, linear algebra, circuit theory (KCL/KVL).

## 7. Features
Core: netlist, DC solve, transient, RLC + sources.
Advanced: diode model, AC analysis, error handling.
Optional: BJT/op-amp models, .plot directives.
Future: subcircuits, Monte Carlo tolerance analysis.

## 8. User Flow
\`\`\`
Write netlist → parse → build MNA → DC solve → transient sim → plot node voltages
\`\`\`

## 9. System Architecture
\`\`\`
Netlist → Parser → ComponentModels → MNA builder → Solver (DC/Newton)
  → Integration (transient) → Results → plotter/scope view
\`\`\`

## 10. Component Architecture
NetlistParser, ComponentLibrary, MnaBuilder, DcSolver, NewtonSolver, TransientIntegrator, AcAnalyzer, Plotter, ErrorReporter.

## 11. Database Architecture
None — netlists are files; results in memory/CSV.

## 12. API Architecture
CLI: sim file.net → plots + CSV. Python API: Circuit, simulate(), plot().

## 13. AI/ML Architecture
None required. Optional: ML-based device model fitting — advanced research extension.

## 14. Technology Stack
Python + NumPy — matrices/solvers. SymPy — optional symbolic verification. matplotlib — scope plots.

## 15. Development Phases
Phase 1: netlist parser. Phase 2: MNA for resistors + sources. Phase 3: DC solver. Phase 4: transient integration. Phase 5: nonlinear (diode). Phase 6: AC analysis. Phase 7: verification + docs.

## 16. Task Breakdown
- [ ] Write netlist parser
- [ ] Build MNA matrix builder (R, V, I)
- [ ] Implement DC operating point solve
- [ ] Implement transient integration
- [ ] Add capacitor/inductor models
- [ ] Add diode model (Newton)
- [ ] Add AC analysis
- [ ] Build scope plotter
- [ ] Verify vs hand calculations
- [ ] Document + test edge cases

## 17. Testing Strategy
Golden circuits: RC time constant, RLC resonance, voltage divider — compare to hand math and a real simulator. Convergence: nonlinear circuits converge within tolerance.

## 18. Deployment Architecture
CLI + optional web UI (static). No server required.

## 19. Security Considerations
Sanitize netlist parsing, cap simulation size/time.

## 20. MVP Definition
MVP: RLC transient + scope plot. V2: diode + Newton. V3: AC analysis. Production: subcircuits, tolerance analysis.

## 21. Career Relevance
Electronics Engineer, Electrical Engineer, Electronics & Communication Engineer. Skills: nodal analysis, numerical methods, component modeling, simulation.`},{id:"p-power-monitoring",slug:"power-monitoring-system",title:"Power & Energy Monitoring System",description:"Measure and visualize electrical power quality and consumption — data acquisition, analytics and dashboards for the grid edge.",careerIds:["power-systems-engineer","instrumentation-engineer","electrical-engineer"],roadmapSkillIds:["python","scada","labview","linux","bash"],domain:"Electrical",category:"Power Systems",difficulty:"intermediate",projectType:"real-world",complexity:{architecture:"medium",coding:"medium",ai:"low",database:"high",deployment:"medium"},stack:["Python","Data acquisition","PostgreSQL (time-series)","React","Modbus/SCADA basics"],skills:["Data acquisition","Power calculations","Time-series analytics","SCADA concepts","Dashboards"],prerequisites:["Python","Electrical fundamentals (V, I, power)","Linux"],tags:["power","energy","monitoring","scada","electrical"],recommended:!0,prerequisiteSlugs:["data-dashboard","iot-weather-station"],nextSlugs:[],doc:`## 1. Project Title
Power & Energy Monitoring System

## 2. Project Summary
A system that ingests power measurements (simulated or from real energy meters over Modbus), computes electrical quantities (power, energy, power factor, harmonics overview), stores time-series data, and presents consumption + quality dashboards with anomaly alerts. This is the edge analytics layer of modern energy management.

## 3. Problem Statement
Facilities pay for energy they can't see. Understanding consumption, power quality and anomalies in real time is the first step to efficiency and reliability.

## 4. What You Will Build
- Data acquisition: simulated meters + Modbus client for real devices
- Power calculations: real/reactive/apparent power, PF, energy accumulation
- Time-series storage with aggregation (minutely → hourly → daily)
- Dashboards: consumption, power factor, peak demand, cost estimates
- Anomaly detection: spikes, PF drops, unexplained baseload
- Alerts: threshold + sustained-condition rules
- Export/reporting for energy reviews

## 5. Learning Objectives
- Understand real vs reactive power and power factor
- Design time-series aggregation pipelines
- Compute meaningful energy KPIs
- Build operational dashboards for non-technical users

## 6. Prerequisites
Required: Python, electrical fundamentals, Linux. Recommended: the Data Dashboard project.

## 7. Features
Core: acquisition, power calcs, storage, dashboards.
Advanced: anomaly detection, cost estimation, reports.
Optional: harmonics analysis, weather correlation.
Future: load forecasting (see Time-Series).

## 8. User Flow
\`\`\`
Meters → acquisition → compute power quantities → aggregate/store → dashboards
  → anomaly rule breached → alert → report
\`\`\`

## 9. System Architecture
\`\`\`
Meters (Modbus/sim) → AcquisitionService → PowerCalculator → time-series DB → aggregation jobs
                                              → Analytics (anomalies) → alerts
                                              → React dashboard + reports
\`\`\`

## 10. Component Architecture
AcquisitionService, ModbusClient, PowerCalculator, TsStore, Aggregator, AnomalyEngine, AlertService, DashboardApi, ReportGenerator.

## 11. Database Architecture
readings_raw (meter_id, ts, v, i, pf, energy_wh); readings_hourly (meter_id, ts, kwh, peak_kw, avg_pf); meters (id, name, location, ct_ratio). Aggregated tables for query speed.

## 12. API Architecture
GET /api/meters · GET /api/readings?meter=&window= · GET /api/kpis · GET /api/anomalies · POST /api/alerts.

## 13. AI/ML Architecture
Optional: load forecasting and anomaly scoring (see Time-Series and ML projects) on top of the stored data.

## 14. Technology Stack
Python — acquisition + analytics. Modbus — protocol. PostgreSQL — time-series. React + charts — dashboard. Docker — deploy.

## 15. Development Phases
Phase 1: simulated meters + acquisition. Phase 2: power calcs. Phase 3: storage + aggregation. Phase 4: dashboards. Phase 5: anomaly + alerts. Phase 6: reports. Phase 7: real devices.

## 16. Task Breakdown
- [ ] Build simulated meter feed
- [ ] Add Modbus client (or mock)
- [ ] Implement power calculations
- [ ] Store readings + aggregations
- [ ] Build consumption dashboard
- [ ] Add power-quality views
- [ ] Implement anomaly detection
- [ ] Add alert rules
- [ ] Build energy report
- [ ] Test + deploy

## 17. Testing Strategy
Unit: power math (known V/I/phase → known P/Q/PF). Integration: acquisition → store → KPI. Anomaly: injected spikes are detected. Eval: aggregations match raw sums.

## 18. Deployment Architecture
Acquisition + analytics + DB + dashboard (Docker Compose). Env: meter configs, DATABASE_URL. Retention + rollup policies.

## 19. Security Considerations
Protect meter credentials, validate Modbus payloads, restrict dashboard access, alert on acquisition loss.

## 20. MVP Definition
MVP: simulated meters + KPIs + dashboard. V2: anomalies + alerts. V3: reports + real meters. Production: forecasting, demand response.

## 21. Career Relevance
Power Systems Engineer, Instrumentation Engineer, Electrical Engineer. Skills: power calculations, data acquisition, time-series analytics, SCADA concepts.`}],f=[{id:"p-bridge-analyzer",slug:"structural-bridge-analyzer",title:"Structural Bridge Analyzer",description:"Model a truss bridge, compute member forces and deflections, and visualize stress — structural engineering from first principles.",careerIds:["civil-engineer","architect"],roadmapSkillIds:["etabs","staad-pro","python","autocad","revit"],domain:"Civil Engineering",category:"Structural Analysis",difficulty:"advanced",projectType:"research",complexity:{architecture:"medium",coding:"high",ai:"low",database:"low",deployment:"low"},stack:["Python","NumPy","matplotlib","STAAD/ETABS (validation)","AutoCAD"],skills:["Truss analysis","Matrix stiffness method","Deflection computation","Load combinations","Stress visualization"],prerequisites:["Python","Linear algebra","Structural mechanics (statics)"],tags:["civil","structures","truss","fea","engineering"],featured:!0,recommended:!0,prerequisiteSlugs:["developer-cli-tool"],nextSlugs:[],doc:`## 1. Project Title
Structural Bridge Analyzer

## 2. Project Summary
A structural analysis tool: define a truss bridge geometry (nodes, members, supports, loads), solve member forces and joint deflections using the matrix stiffness method, and visualize axial forces, reactions and deflected shape. Validate against hand calculations and a commercial tool (STAAD/ETABS).

## 3. Problem Statement
Before any bridge is built, engineers must know every member's force and every joint's deflection under load. Understanding the stiffness method — not just clicking in a tool — is the core skill.

## 4. What You Will Build
- Geometry definition (nodes, members, supports, loads)
- Matrix stiffness method solver (2D truss)
- Member force + reaction + deflection output
- Load combinations (dead + live + wind cases)
- Visualization: member forces colored by tension/compression, deflected shape
- Validation: compare to hand example + commercial tool
- Report generation (member table, max forces)

## 5. Learning Objectives
- Assemble global stiffness matrices correctly
- Apply boundary conditions and solve for displacements
- Compute member forces from displacements
- Check results against independent methods

## 6. Prerequisites
Required: Python, linear algebra, structural statics.

## 7. Features
Core: solver, forces, deflections, visualization, load cases.
Advanced: statically indeterminate handling, section checks.
Optional: influence lines, optimization of member sizes.
Future: 3D frames, nonlinear analysis.

## 8. User Flow
\`\`\`
Define geometry → assemble stiffness → apply loads → solve → forces/deflections → visualize → report
\`\`\`

## 9. System Architecture
\`\`\`
Model input (JSON) → Parser → StiffnessAssembler → Solver (NumPy) → Results
  → Visualization (matplotlib) → Report generator → validation compare
\`\`\`

## 10. Component Architecture
ModelParser, StiffnessAssembler, BoundaryCondition, Solver, ResultPostProcessor, LoadCombinator, Visualizer, Validator, ReportBuilder.

## 11. Database Architecture
None — models are files (JSON); results in memory/CSV. Optional: a library of solved examples.

## 12. API Architecture
CLI + Python API: solve(model) → results; web UI optional.

## 13. AI/ML Architecture
None required. Optional: topology optimization of the truss as a research extension.

## 14. Technology Stack
Python + NumPy — stiffness method. matplotlib — visualization. STAAD/ETABS — validation reference.

## 15. Development Phases
Phase 1: geometry model. Phase 2: stiffness assembly. Phase 3: solver. Phase 4: post-processing. Phase 5: visualization. Phase 6: load cases. Phase 7: validation + report.

## 16. Task Breakdown
- [ ] Define node/member/support model
- [ ] Build element stiffness matrices
- [ ] Assemble global stiffness matrix
- [ ] Apply boundary conditions
- [ ] Solve for displacements
- [ ] Compute member forces + reactions
- [ ] Add load combinations
- [ ] Visualize forces + deflections
- [ ] Validate vs hand example
- [ ] Validate vs STAAD/ETABS + write report

## 17. Testing Strategy
Golden examples: simple truss → forces match hand math. Symmetry checks, equilibrium checks (ΣF=0), validation against commercial software.

## 18. Deployment Architecture
CLI/desktop tool; static web UI optional. No server required.

## 19. Security Considerations
Sanitize model input, cap model size, validate units.

## 20. MVP Definition
MVP: 2D truss solve + force output. V2: visualization + load cases. V3: section checks. Production: 3D frames, optimization.

## 21. Career Relevance
Civil Engineer, Architect. Skills: stiffness method, structural analysis, load combinations, validation against tools.`},{id:"p-gearbox-design",slug:"mechanical-gearbox-design",title:"Mechanical Gearbox Design",description:"Design a gearbox end to end — gear sizing, forces, shafts and 3D CAD — with an interactive gear geometry simulator.",careerIds:["mechanical-engineer","automobile-engineer","manufacturing-engineer"],roadmapSkillIds:["solidworks","ansys","autocad","matlab","creo"],domain:"Mechanical Engineering",category:"Machine Design",difficulty:"advanced",projectType:"integration",complexity:{architecture:"high",coding:"medium",ai:"low",database:"low",deployment:"low"},stack:["SolidWorks (or Fusion 360)","MATLAB/Python","ANSYS (FEA)","AutoCAD"],skills:["Gear geometry","Torque/speed ratios","Shaft design","Bearing selection","CAD modeling","FEA verification"],prerequisites:["Mechanical fundamentals","CAD basics","Math (Python/MATLAB)"],tags:["mechanical","gearbox","gears","cad","machine-design"],recommended:!0,prerequisiteSlugs:["developer-cli-tool"],nextSlugs:["fea-stress-analysis"],doc:`## 1. Project Title
Mechanical Gearbox Design

## 2. Project Summary
Design a two-stage gearbox for a defined application (input speed/torque → output speed): choose gear ratios, size teeth (module, face width), compute forces on shafts, select bearings, model everything in CAD, and verify critical stresses with FEA. Plus an interactive gear-geometry simulator showing involute teeth and meshing.

## 3. Problem Statement
Every rotating machine needs speed/torque conversion. Gearbox design ties together geometry, forces, materials and manufacturing — the mechanical engineer's signature skill.

## 4. What You Will Build
- Requirements: input/output speed, torque, service factor
- Gear sizing: module, teeth, center distance, gear ratio split
- Force analysis: tangential/radial forces on gears and shafts
- Shaft design: diameters from bending + torsion (ASME equations)
- Bearing selection from load/life (L10)
- CAD assembly: gears, shafts, housing, bearings
- FEA check on the most loaded gear tooth/shaft
- Interactive gear simulator: involute geometry, meshing animation, ratio explorer

## 5. Learning Objectives
- Convert requirements into gear geometry
- Compute and combine gear/shaft forces
- Apply design standards (AGMA basics, ASME shaft)
- Verify a design in CAD + FEA

## 6. Prerequisites
Required: mechanical fundamentals, CAD basics, Python/MATLAB.

## 7. Features
Core: sizing calc, forces, shafts, bearings, CAD.
Advanced: FEA verification, service factors, efficiency.
Optional: gear quality classes, manufacturing notes.
Future: optimization (minimize weight/cost).

## 8. User Flow
\`\`\`
Spec → gear sizing → forces → shaft/bearing design → CAD model → FEA verify → report
\`\`\`

## 9. System Architecture
\`\`\`
Calc tool (Python/MATLAB): spec → gear geometry → forces → shafts → bearings
CAD: parametric model from calc outputs → assembly
FEA: load case from force analysis → stress check
\`\`\`

## 10. Component Architecture
SpecParser, GearSizer, ForceCalculator, ShaftDesigner, BearingSelector, CadGenerator, FeaCheck, GearSimulator, DesignReport.

## 11. Database Architecture
None — design data in spreadsheets/JSON; a parts library optional.

## 12. API Architecture
CLI/Python API for the calculator; CAD via API/parametric models.

## 13. AI/ML Architecture
None required. Optional: ML surrogate for FEA to speed optimization.

## 14. Technology Stack
Python/MATLAB — calculations. SolidWorks/Fusion 360 — CAD. ANSYS — FEA. matplotlib — plots.

## 15. Development Phases
Phase 1: requirements + gear sizing. Phase 2: forces. Phase 3: shaft design. Phase 4: bearings. Phase 5: CAD assembly. Phase 6: FEA. Phase 7: simulator + report.

## 16. Task Breakdown
- [ ] Define requirements + service factor
- [ ] Size gears (module, teeth, center distance)
- [ ] Compute gear forces
- [ ] Design shafts (ASME)
- [ ] Select bearings (L10 life)
- [ ] Build parametric CAD assembly
- [ ] Run FEA on critical part
- [ ] Build gear simulator
- [ ] Write design report
- [ ] Review against standards

## 17. Testing Strategy
Calculation checks vs textbook examples; CAD matches calc (center distance, ratios); FEA stress below allowable with factor of safety; simulator tooth engagement verified visually.

## 18. Deployment Architecture
Desktop tools (calc + CAD + FEA) + optional web simulator. No server required.

## 19. Security Considerations
N/A — engineering tooling; validate inputs, document assumptions.

## 20. MVP Definition
MVP: sizing + forces + shafts + CAD. V2: bearings + FEA. V3: simulator + report. Production: optimization, manufacturing drawings.

## 21. Career Relevance
Mechanical Engineer, Automobile Engineer, Manufacturing Engineer. Skills: gear geometry, force analysis, shaft/bearing design, CAD, FEA.`},{id:"p-fea-stress",slug:"fea-stress-analysis",title:"FEA Stress Analysis Study",description:"A complete finite element study — meshing, boundary conditions, solver and validation — on a real mechanical part.",careerIds:["mechanical-engineer","materials-engineer","aerospace-engineer"],roadmapSkillIds:["ansys","solidworks","matlab","creo"],domain:"Mechanical Engineering",category:"Simulation & FEA",difficulty:"advanced",projectType:"research",complexity:{architecture:"high",coding:"high",ai:"low",database:"low",deployment:"low"},stack:["ANSYS (or CalculiX)","SolidWorks/Fusion 360","Python","MATLAB"],skills:["Meshing","Boundary conditions","Convergence studies","Stress interpretation","FEA validation"],prerequisites:["Mechanical fundamentals","CAD basics","Solid mechanics"],tags:["fea","stress","simulation","meshing","mechanical"],recommended:!0,prerequisiteSlugs:["mechanical-gearbox-design"],nextSlugs:[],doc:`## 1. Project Title
FEA Stress Analysis Study

## 2. Project Summary
A rigorous finite element study of a real part (bracket, mount, or your gearbox housing): import geometry, define materials, mesh with a convergence study, apply loads and constraints matching the real use case, solve, interpret stresses with failure criteria, and validate the FE result against a hand calculation or experiment.

## 3. Problem Statement
FEA gives confident-looking colors that are wrong when done carelessly. The skill is in the discipline: correct boundary conditions, mesh convergence, and validation — not just clicking solve.

## 4. What You Will Build
- Part geometry (from CAD or generated)
- Material definition (yield, modulus, allowable)
- Load case: realistic forces/constraints documented
- Mesh convergence study (3+ mesh sizes, stress vs elements)
- Solve: static structural analysis
- Post-process: von Mises, max principal, factor of safety
- Failure check vs yield criteria + FOS report
- Validation: hand calc (beam/bracket) comparison or strain measurement
- A documented methodology others can repeat

## 5. Learning Objectives
- Set up FE studies that represent reality
- Run convergence studies and justify mesh
- Interpret stress fields with failure criteria
- Validate FE results independently

## 6. Prerequisites
Required: mechanical fundamentals, CAD, solid mechanics.

## 7. Features
Core: setup, mesh, solve, post-process, FOS.
Advanced: convergence study, hand-calc validation, parametric load cases.
Optional: fatigue estimate, topology suggestions.
Future: nonlinear (contact, plasticity).

## 8. User Flow
\`\`\`
Geometry → material → loads/constraints → mesh (converge) → solve → stress/FOS → validate → report
\`\`\`

## 9. System Architecture
\`\`\`
CAD geometry → FEA pre-processor (mesh + BCs) → solver (static) → post-processor
  → convergence study loop → validation (hand calc) → report
\`\`\`

## 10. Component Architecture
GeometryPrep, MaterialLibrary, LoadCaseBuilder, Mesher, ConvergenceRunner, Solver, PostProcessor, FoSReporter, Validator, StudyReport.

## 11. Database Architecture
None — study files + results; a materials library (CSV/JSON) reusable across studies.

## 12. API Architecture
FEA tool scripting API (ANSYS ACT / Python) for the parametric study.

## 13. AI/ML Architecture
Optional: surrogate models to speed up optimization loops — a research extension.

## 14. Technology Stack
ANSYS or CalculiX — solver. SolidWorks/Fusion 360 — geometry. Python — scripting + validation math. MATLAB — comparison calcs.

## 15. Development Phases
Phase 1: geometry + material. Phase 2: load case. Phase 3: first mesh + solve. Phase 4: convergence study. Phase 5: post-processing + FOS. Phase 6: hand-calc validation. Phase 7: methodology doc.

## 16. Task Breakdown
- [ ] Prepare geometry + material data
- [ ] Document the load case
- [ ] Run initial solve (coarse mesh)
- [ ] Run convergence study (3+ meshes)
- [ ] Justify final mesh choice
- [ ] Post-process stresses + FOS
- [ ] Check against failure criteria
- [ ] Validate vs hand calculation
- [ ] Write the methodology report
- [ ] Document limitations

## 17. Testing Strategy
Convergence: stress changes < threshold between meshes. Validation: FE result within X% of hand calc. Sensible BCs: displacement/load sums check out (reactions balance).

## 18. Deployment Architecture
Desktop FEA workflow with versioned study files. No server required.

## 19. Security Considerations
N/A — engineering tooling; document assumptions honestly.

## 20. MVP Definition
MVP: one part, one load case, converged mesh, FOS. V2: validation + parametric cases. V3: fatigue estimate. Production: full design validation workflow.

## 21. Career Relevance
Mechanical Engineer, Materials Engineer, Aerospace Engineer. Skills: meshing, boundary conditions, convergence, stress interpretation, validation.`},{id:"p-chemical-reactor",slug:"chemical-reactor-simulator",title:"Chemical Reactor Simulator",description:"Model batch, CSTR and PFR reactors — kinetics, conversion, heat effects — and explore operating conditions interactively.",careerIds:["chemical-engineer","biotechnologist"],roadmapSkillIds:["python","matlab","simulink","scada"],domain:"Chemical Engineering",category:"Reaction Engineering",difficulty:"advanced",projectType:"research",complexity:{architecture:"medium",coding:"high",ai:"low",database:"low",deployment:"low"},stack:["Python","SciPy (ODE solvers)","matplotlib","MATLAB/Simulink"],skills:["Reaction kinetics","CSTR/PFR design equations","ODE solving","Energy balance","Sensitivity analysis"],prerequisites:["Python","Chemical kinetics","Calculus/ODE basics"],tags:["chemical","reactor","cstr","pfr","kinetics"],recommended:!0,prerequisiteSlugs:["developer-cli-tool"],nextSlugs:[],doc:`## 1. Project Title
Chemical Reactor Simulator

## 2. Project Summary
A simulator for ideal reactors: batch, CSTR and PFR with user-defined kinetics (first/second order, reversible, Arrhenius temperature dependence). Solve the design equations, include energy balance (adiabatic or isothermal), and explore conversion vs volume/temperature interactively with sensitivity analysis.

## 3. Problem Statement
Reactor sizing and operating conditions decide the economics and safety of every chemical process. Engineers must solve design equations and understand how conversion responds to temperature, volume and feed.

## 4. What You Will Build
- Kinetics library: rate laws + Arrhenius parameters
- Batch reactor model (time → conversion)
- CSTR model (volume → conversion, design equation)
- PFR model (ODE along length)
- Energy balance: adiabatic temperature rise/fall
- Interactive explorer: sweep temperature, volume, feed
- Sensitivity analysis + conversion plots
- Validation against textbook examples

## 5. Learning Objectives
- Apply design equations for ideal reactors
- Solve coupled ODEs with numerical methods
- Handle heat effects and equilibrium limits
- Communicate results with clear plots

## 6. Prerequisites
Required: Python, chemical kinetics, calculus basics.

## 7. Features
Core: batch/CSTR/PFR, kinetics, conversion plots.
Advanced: energy balance, reversible reactions, sensitivity.
Optional: multiple reactions, selectivity.
Future: non-ideal (RTD) models.

## 8. User Flow
\`\`\`
Choose reactor + kinetics → parameters → solve design equations → conversion/temperature plots → explore scenarios
\`\`\`

## 9. System Architecture
\`\`\`
UI/CLI → ModelSelector → Kinetics (rate laws) → ReactorModels (batch/CSTR/PFR ODEs)
  → SciPy solver → EnergyBalance → Results → plots + sensitivity
\`\`\`

## 10. Component Architecture
KineticsLibrary, BatchModel, CstrModel, PfrModel, EnergyBalance, OdeSolver, ScenarioExplorer, SensitivityRunner, Plotter.

## 11. Database Architecture
None — a kinetics parameter library (JSON) reused across runs.

## 12. API Architecture
Python API + optional web UI; CLI for batch studies.

## 13. AI/ML Architecture
Optional: surrogate models or optimization of operating conditions — research extension.

## 14. Technology Stack
Python + SciPy — ODE solving. matplotlib — plots. MATLAB/Simulink — cross-validation.

## 15. Development Phases
Phase 1: kinetics library. Phase 2: batch model. Phase 3: CSTR. Phase 4: PFR. Phase 5: energy balance. Phase 6: explorer + sensitivity. Phase 7: validation + docs.

## 16. Task Breakdown
- [ ] Build kinetics library (rate laws, Arrhenius)
- [ ] Implement batch reactor model
- [ ] Implement CSTR design equation
- [ ] Implement PFR ODE model
- [ ] Add energy balance (adiabatic)
- [ ] Build scenario explorer
- [ ] Add sensitivity analysis
- [ ] Validate vs textbook examples
- [ ] Build plots + report
- [ ] Document assumptions

## 17. Testing Strategy
Golden: textbook examples (conversion matches hand solution). ODE checks: mass balance closes. Sensitivity: trends are physically sensible (higher T → faster, equilibrium limits).

## 18. Deployment Architecture
CLI + optional web app. No server required.

## 19. Security Considerations
Sanitize inputs, cap simulation effort, document assumptions.

## 20. MVP Definition
MVP: batch + CSTR + kinetics. V2: PFR + energy balance. V3: explorer + sensitivity. Production: multiple reactions, RTD.

## 21. Career Relevance
Chemical Engineer, Biotechnologist. Skills: reaction kinetics, design equations, ODE solving, energy balance, sensitivity analysis.`},{id:"p-renewable-energy",slug:"renewable-energy-simulator",title:"Renewable Energy System Simulator",description:"Model solar/wind generation, storage and demand — sizing, feasibility and grid interaction for a real site.",careerIds:["environmental-engineer","electrical-engineer","power-systems-engineer"],roadmapSkillIds:["python","matlab","simulink","excel"],domain:"Energy",category:"Renewables",difficulty:"intermediate",projectType:"real-world",complexity:{architecture:"medium",coding:"medium",ai:"low",database:"medium",deployment:"low"},stack:["Python","Pandas","matplotlib","MATLAB","Excel"],skills:["Resource modeling (solar/wind)","Storage sizing","Load profiles","Feasibility analysis","Energy economics"],prerequisites:["Python","Basic energy concepts","Data analysis"],tags:["energy","solar","wind","storage","renewables"],recommended:!0,prerequisiteSlugs:["data-dashboard"],nextSlugs:["power-monitoring-system"],doc:`## 1. Project Title
Renewable Energy System Simulator

## 2. Project Summary
Model a renewable microgrid for a site: hourly solar/wind resource from weather data, a load profile, battery storage, and grid interaction. Size components to meet reliability targets, estimate energy yield and simple economics, and explore scenarios (more panels vs more batteries).

## 3. Problem Statement
"Should we add solar?" needs an answer backed by data: what will it actually generate, what storage is needed, what does it cost, and does it pay back? Naive rules of thumb mislead.

## 4. What You Will Build
- Resource model: solar irradiance → PV output (tilt, efficiency, temperature)
- Wind model (if applicable): speed → power curve
- Load profile builder (hourly, seasonal)
- Storage model: charge/discharge, efficiency, depth-of-discharge
- Dispatch logic (simple rule-based: charge excess, discharge deficit)
- KPIs: self-consumption, reliability (loss of load), curtailment
- Simple economics: capex, savings, payback
- Scenario explorer: panel count vs battery size

## 5. Learning Objectives
- Convert resource data into energy generation
- Size storage against reliability targets
- Evaluate systems on hourly, not annual-average, math
- Communicate feasibility with honest assumptions

## 6. Prerequisites
Required: Python, pandas, basic energy concepts.

## 7. Features
Core: PV model, load profile, storage, dispatch, KPIs.
Advanced: economics, scenario sweeps, weather sensitivity.
Optional: wind + hybrid, tariff optimization.
Future: forecasting (see Time-Series).

## 8. User Flow
\`\`\`
Site data → resource models → load profile → storage + dispatch → hourly simulation → KPIs → economics → scenarios
\`\`\`

## 9. System Architecture
\`\`\`
Weather/irradiance data → PvModel / WindModel → generation profile
Load data → LoadProfile → SimulationEngine (storage + dispatch) → KPIs → Economics → Scenario explorer
\`\`\`

## 10. Component Architecture
PvModel, WindModel, LoadProfileBuilder, StorageModel, DispatchEngine, SimulationEngine, KpiCalculator, Economics, ScenarioRunner, Plotter.

## 11. Database Architecture
Inputs as CSV/JSON (weather, load); results in memory + exported reports. A small DB of scenarios optional.

## 12. API Architecture
Python API + optional web UI; CLI for batch scenario runs.

## 13. AI/ML Architecture
Optional: load forecasting or solar generation prediction (see Time-Series) to improve dispatch.

## 14. Technology Stack
Python + pandas — data + simulation. matplotlib — plots. MATLAB — cross-check. Excel — stakeholder outputs.

## 15. Development Phases
Phase 1: PV model. Phase 2: load profile. Phase 3: storage + dispatch. Phase 4: simulation + KPIs. Phase 5: economics. Phase 6: scenario explorer. Phase 7: validation + docs.

## 16. Task Breakdown
- [ ] Build PV output model
- [ ] Add wind model (optional)
- [ ] Build load profile builder
- [ ] Implement storage + dispatch logic
- [ ] Run hourly simulation
- [ ] Compute reliability + self-consumption KPIs
- [ ] Add simple economics
- [ ] Build scenario explorer
- [ ] Validate vs real site data
- [ ] Document assumptions

## 17. Testing Strategy
Model checks: PV output within expected bounds for known irradiance; energy balance closes (generation = load + charge + export); dispatch logic unit-tested.

## 18. Deployment Architecture
CLI + optional web app; scenario results exportable. No server required.

## 19. Security Considerations
N/A — analysis tooling; validate input ranges, document assumptions.

## 20. MVP Definition
MVP: PV + load + simple storage → KPIs. V2: economics + scenarios. V3: wind/hybrid + tariff. Production: forecasting, optimization.

## 21. Career Relevance
Environmental Engineer, Electrical Engineer, Power Systems Engineer. Skills: resource modeling, storage sizing, hourly simulation, energy economics.`},{id:"p-biomedical-monitor",slug:"biomedical-vitals-monitor",title:"Biomedical Vitals Monitor",description:"Acquire and process physiological signals — ECG/PPG-style — with filtering, peak detection and alerts, simulated to clinical logic.",careerIds:["biomedical-engineer","biotechnologist"],roadmapSkillIds:["python","matlab","labview","c"],domain:"Biomedical",category:"Medical Devices",difficulty:"advanced",projectType:"research",complexity:{architecture:"medium",coding:"high",ai:"medium",database:"medium",deployment:"medium"},stack:["Python","NumPy/SciPy","matplotlib","MATLAB","Signal processing"],skills:["Signal acquisition","Filtering (ECG/PPG)","Peak detection","Heart-rate algorithms","Alarm design","Regulatory awareness"],prerequisites:["Python","Signal processing basics","Physiology fundamentals"],tags:["biomedical","ecg","signals","monitoring","health"],recommended:!0,prerequisiteSlugs:["developer-cli-tool"],nextSlugs:[],doc:`## 1. Project Title
Biomedical Vitals Monitor

## 2. Project Summary
A signal-processing pipeline for physiological data: ingest ECG/PPG-style signals (synthetic or public datasets like PhysioNet), filter noise, detect R-peaks / beats, compute heart rate and variability, flag arrhythmia-like patterns, and present a monitor view with alarms — built with clinical-safety logic in mind (false alarms matter).

## 3. Problem Statement
Monitor algorithms drive alarms that clinicians trust. Getting peak detection, noise rejection and alarm thresholds right is a matter of patient safety — and a fantastic signal-processing education.

## 4. What You Will Build
- Signal loader (PhysioNet/CSV, synthetic generator)
- Preprocessing: baseline wander removal, notch + bandpass filters
- Peak detection (Pan-Tompkins-style for ECG)
- Heart rate + HRV metrics (NN intervals, SDNN)
- Rhythm classification basics: normal, brady, tachy, pause
- Alarm logic: threshold + duration + hysteresis (reduce false alarms)
- Monitor UI: waveform, HR, alarms, strip chart
- Validation against annotated datasets

## 5. Learning Objectives
- Design filters that preserve the signal and kill noise
- Implement robust peak detection
- Compute clinically meaningful metrics
- Engineer alarms with hysteresis (safety + usability)

## 6. Prerequisites
Required: Python, signal processing basics, physiology fundamentals.

## 7. Features
Core: load, filter, peaks, HR, monitor view.
Advanced: HRV, rhythm classes, annotated validation.
Optional: artifact rejection, trend alarms.
Future: ML classification (see ML projects), real hardware.

## 8. User Flow
\`\`\`
Signal → filter → peak detect → metrics → rhythm → alarm logic → monitor display
\`\`\`

## 9. System Architecture
\`\`\`
Signal source (dataset/sim) → Preprocessor (filters) → PeakDetector → MetricsEngine → RhythmClassifier → AlarmEngine → Monitor UI
\`\`\`

## 10. Component Architecture
SignalLoader, Preprocessor, PeakDetector, MetricsEngine, RhythmClassifier, AlarmEngine, MonitorView, Validator.

## 11. Database Architecture
Optional: store episodes + alarms in SQLite (patient_id, ts, event, value) for review.

## 12. API Architecture
Python API + optional web monitor; CLI for batch validation.

## 13. AI/ML Architecture
Optional: ML arrhythmia classification — a natural advanced extension; validate against the same datasets.

## 14. Technology Stack
Python + SciPy — filtering + analysis. matplotlib — waveform UI. PhysioNet data — validation. MATLAB — cross-check.

## 15. Development Phases
Phase 1: signal loader + synth. Phase 2: filtering. Phase 3: peak detection. Phase 4: metrics. Phase 5: rhythm + alarms. Phase 6: monitor UI. Phase 7: validation + docs.

## 16. Task Breakdown
- [ ] Load annotated ECG data
- [ ] Build synthetic signal generator
- [ ] Implement filter chain
- [ ] Implement peak detection
- [ ] Compute HR + HRV metrics
- [ ] Classify brady/tachy/pause
- [ ] Build alarm logic with hysteresis
- [ ] Build monitor UI
- [ ] Validate vs annotations
- [ ] Document clinical assumptions

## 17. Testing Strategy
Validation: peak detection vs annotations (sensitivity/PPV); HR within tolerance; alarms: known episodes fire, noise doesn't (false-alarm rate measured).

## 18. Deployment Architecture
Desktop/notebook tool; optional web monitor. Env: dataset paths. Document that this is educational, not a medical device.

## 19. Security Considerations
This is a learning tool — clearly labeled not-for-clinical-use; no real patient data without consent.

## 20. MVP Definition
MVP: filter + peaks + HR + monitor view. V2: HRV + rhythm + alarms. V3: validation + ML. Production: hardware integration (regulatory path).

## 21. Career Relevance
Biomedical Engineer, Biotechnologist. Skills: signal acquisition, filtering, peak detection, alarm design, validation.`},{id:"p-ux-design-system",slug:"ux-design-system",title:"UI/UX Design System",description:"A real design system: tokens, components, documentation and handoff — design engineering that ships.",careerIds:["ui-ux-designer","product-designer","interaction-designer","ui-designer","ux-designer"],roadmapSkillIds:["figma","react","tailwind-css","css","html","javascript"],domain:"Design",category:"Design Systems",difficulty:"beginner",projectType:"portfolio",complexity:{architecture:"low",coding:"medium",ai:"low",database:"low",deployment:"low"},stack:["Figma","React","Tailwind CSS","Storybook","TypeScript"],skills:["Design tokens","Component architecture","Accessibility","Documentation","Design-to-code handoff"],prerequisites:["Figma basics","HTML/CSS","React basics (recommended)"],tags:["design","design-system","figma","ui","accessibility"],featured:!0,recommended:!0,prerequisiteSlugs:["developer-cli-tool"],nextSlugs:["headless-cms-site"],doc:`## 1. Project Title
UI/UX Design System

## 2. Project Summary
Build a real design system for a product: design tokens (color, type, spacing), a component library (button, input, card, modal, etc.) in Figma AND code, a Storybook playground, and documentation that makes it usable by the whole team. This is design engineering — the skill that ships design.

## 3. Problem Statement
Inconsistent UI is a product smell. Teams need a single source of truth — tokens, components and docs — so design stays consistent without a designer in every meeting.

## 4. What You Will Build
- Design tokens: color scales, typography, spacing, radii, shadows
- Figma library: components + variants + auto-layout
- React component library: same components with tokens
- Storybook: every component, state, accessibility check
- Documentation: usage, anatomy, do/don'ts
- Accessibility: contrast, focus, ARIA, keyboard
- Handoff: Figma ↔ code token sync (style dictionary)

## 5. Learning Objectives
- Structure tokens that scale a brand
- Build accessible, composable components
- Document decisions so others can use them
- Bridge design and code without drift

## 6. Prerequisites
Required: Figma basics, HTML/CSS. Recommended: React basics.

## 7. Features
Core: tokens, components, Storybook, docs.
Advanced: themes (dark mode), icon system, token sync.
Optional: motion tokens, grid system.
Future: web component output, token CI checks.

## 8. User Flow
\`\`\`
Design tokens → Figma components → code components → Storybook → docs → product teams consume
\`\`\`

## 9. System Architecture
\`\`\`
Tokens (JSON) → Figma (design) + Style Dictionary → CSS/Tailwind → React components → Storybook + docs site
\`\`\`

## 10. Component Architecture
TokenSystem, FigmaLibrary, ComponentLibrary, StorybookStories, DocsSite, AccessibilityChecker, ThemingEngine.

## 11. Database Architecture
None — tokens as JSON/YAML in the repo; docs as markdown.

## 12. API Architecture
None — but a token JSON export is the "API" both Figma and code consume.

## 13. AI/ML Architecture
None required. Optional: an LLM assistant for doc writing or component copy.

## 14. Technology Stack
Figma — design. React + TypeScript — components. Tailwind — token-driven CSS. Storybook — playground. Style Dictionary — token sync.

## 15. Development Phases
Phase 1: tokens. Phase 2: Figma library. Phase 3: core components. Phase 4: Storybook. Phase 5: accessibility pass. Phase 6: docs. Phase 7: token sync + theming.

## 16. Task Breakdown
- [ ] Define design tokens (color/type/spacing)
- [ ] Build Figma component library
- [ ] Implement tokens in code
- [ ] Build core React components
- [ ] Add Storybook with all states
- [ ] Run accessibility checks (contrast, focus)
- [ ] Write component documentation
- [ ] Add dark theme
- [ ] Set up token sync pipeline
- [ ] Create usage guidelines

## 17. Testing Strategy
Component tests (rendering + a11y); token parity checks (design vs code); Storybook visual regression optional; contrast checks automated.

## 18. Deployment Architecture
Storybook + docs site (static). Env: none. Version the token package so consumers upgrade deliberately.

## 19. Security Considerations
N/A mostly — ensure components sanitize props, no XSS in docs.

## 20. MVP Definition
MVP: tokens + 8 components + Storybook. V2: docs + a11y pass. V3: theming + token sync. Production: full library, motion, CI checks.

## 21. Career Relevance
UI/UX Designer, Product Designer, Interaction Designer, UI Designer, UX Designer. Skills: design tokens, component architecture, accessibility, documentation, handoff.`},{id:"p-project-management",slug:"project-management-tool",title:"Project & Task Management Tool",description:"Boards, sprints, dependencies and reports — a project-management app that mirrors how PMs actually work.",careerIds:["project-manager","product-manager","business-analyst","engineering-manager"],roadmapSkillIds:["jira","trello","confluence","react","javascript","postgresql"],domain:"Product / Management",category:"Work Management",difficulty:"intermediate",projectType:"real-world",complexity:{architecture:"medium",coding:"medium",ai:"low",database:"high",deployment:"medium"},stack:["React","Node.js","PostgreSQL","WebSockets"],skills:["Workflow modeling","Data modeling (projects/tasks)","Dashboards","Collaboration","Requirements gathering"],prerequisites:["JavaScript","SQL","React"],tags:["project-management","tasks","kanban","sprints","product"],recommended:!0,prerequisiteSlugs:["job-board-platform"],nextSlugs:["saas-platform"],doc:`## 1. Project Title
Project & Task Management Tool

## 2. Project Summary
A work-management app: projects, boards (kanban), sprints, tasks with dependencies and assignees, plus dashboards (velocity, burndown, workload). You model real PM workflows — the same patterns behind Jira/Trello — with clean data modeling and collaboration.

## 3. Problem Statement
Teams juggle tasks across tools and lose track of progress, ownership and deadlines. A structured tool with clear workflow states keeps work visible and accountable.

## 4. What You Will Build
- Projects → boards → tasks with statuses
- Task fields: assignee, priority, estimate, due date, labels
- Dependencies between tasks
- Sprints (planned/active/completed)
- Drag-and-drop board view
- Dashboards: burndown, velocity, workload per person
- Activity feed + comments
- Search/filter (status, assignee, label)

## 5. Learning Objectives
- Model hierarchical work data correctly
- Design workflow states and transitions
- Build useful project analytics
- Support real collaboration patterns

## 6. Prerequisites
Required: JavaScript, SQL, React. Recommended: the Job Board project.

## 7. Features
Core: projects, boards, tasks, sprints, dashboards.
Advanced: dependencies, filters, activity feed.
Optional: attachments, notifications.
Future: time tracking, automation rules.

## 8. User Flow
\`\`\`
Create project → board → tasks → assign/prioritize → sprint → move through statuses → dashboards update
\`\`\`

## 9. System Architecture
\`\`\`
React → API → ProjectService → DB (projects/boards/tasks/sprints)
               → AnalyticsService → dashboards
               → WS → live updates + activity
\`\`\`

## 10. Component Architecture
ProjectService, BoardService, TaskService, SprintService, DependencyGraph, AnalyticsService, ActivityFeed, SearchService, WsHub.

## 11. Database Architecture
projects (id, name, key); boards (id, project_id); tasks (id, board_id, status, assignee_id, priority, estimate, due, parent_id); dependencies (task_id, depends_on); sprints (id, board_id, start, end, status); comments (task_id, author, text).

## 12. API Architecture
POST /api/projects · GET /api/boards/:id/tasks?status= · PATCH /api/tasks/:id (move) · POST /api/tasks/:id/dependencies · GET /api/analytics/burndown · GET /api/search?q=.

## 13. AI/ML Architecture
None required. Optional: effort estimation or backlog prioritization suggestions — natural extensions.

## 14. Technology Stack
React — UI. Node.js — API. PostgreSQL — relational core. WebSockets — live updates. Chart lib — dashboards.

## 15. Development Phases
Phase 1: data model. Phase 2: projects/boards/tasks. Phase 3: board view + drag-drop. Phase 4: sprints. Phase 5: dependencies. Phase 6: analytics. Phase 7: search + activity + polish.

## 16. Task Breakdown
- [ ] Design the data model
- [ ] Build project/board/task APIs
- [ ] Build board view with drag-drop
- [ ] Add task details + comments
- [ ] Implement sprints
- [ ] Add task dependencies
- [ ] Build burndown + velocity charts
- [ ] Add search + filters
- [ ] Add activity feed
- [ ] Write tests + deploy

## 17. Testing Strategy
Unit: status transitions, dependency cycles. API: task move updates history. Analytics: burndown matches task state. E2E: create → assign → sprint → complete.

## 18. Deployment Architecture
Frontend + API + Postgres. Env: DATABASE_URL. Seed demo data for testing.

## 19. Security Considerations
Role checks (admin/editor/viewer), validate task moves, protect other projects' data.

## 20. MVP Definition
MVP: projects + boards + tasks + basic dashboard. V2: sprints + dependencies. V3: activity + search. Production: notifications, automation.

## 21. Career Relevance
Project Manager, Product Manager, Business Analyst, Engineering Manager. Skills: workflow modeling, data modeling, dashboards, collaboration.`},{id:"p-erp-inventory",slug:"erp-inventory-module",title:"ERP Inventory & Procurement Module",description:"Stock levels, purchase orders, suppliers and reorder logic — the business process core every ERP consultant configures.",careerIds:["erp-consultant","sap-consultant","business-analyst","database-engineer"],roadmapSkillIds:["sql","python","react","postgresql","excel"],domain:"Enterprise Software",category:"ERP",difficulty:"advanced",projectType:"industry",complexity:{architecture:"high",coding:"high",ai:"low",database:"high",deployment:"high"},stack:["React","FastAPI/Python","PostgreSQL","Excel (imports)","Redis"],skills:["Business process modeling","Inventory control","Purchase workflows","Reconciliation","ERP data modeling"],prerequisites:["SQL","Python","Business process awareness"],tags:["erp","inventory","procurement","business","enterprise"],recommended:!0,prerequisiteSlugs:["ecommerce-store"],nextSlugs:[],doc:`## 1. Project Title
ERP Inventory & Procurement Module

## 2. Project Summary
An inventory + procurement module in the style of an ERP: items with stock levels, warehouses, purchase orders, supplier management, goods receipt, and automated reorder suggestions. You model real business processes — the bread and butter of ERP consultants — with clean data and approval workflows.

## 3. Problem Statement
Businesses lose money to stockouts and overstocking when inventory is tracked in spreadsheets. An ERP module centralizes stock, purchasing and suppliers with audit trails.

## 4. What You Will Build
- Item master: SKUs, categories, units, reorder levels
- Warehouses + stock balances (multi-location)
- Purchase orders: create, approve, receive (goods receipt)
- Supplier management + purchase history
- Stock movements ledger (in/out/adjust) with audit
- Reorder suggestions from demand + lead time
- Inventory valuation (moving average)
- Excel import/export for items and stock
- Dashboard: stock value, low stock, open POs

## 5. Learning Objectives
- Model ERP master data and transactions correctly
- Design approval workflows (PO workflow)
- Keep an auditable stock ledger
- Turn inventory data into decisions (reorder logic)

## 6. Prerequisites
Required: SQL, Python, business process awareness.

## 7. Features
Core: items, stock, POs, suppliers, ledger, dashboard.
Advanced: reorder engine, valuation, Excel import.
Optional: multi-currency, batch/lot tracking.
Future: forecasting (see Time-Series), barcode integration.

## 8. User Flow
\`\`\`
Low stock → PO created → approval → sent to supplier → goods receipt → stock + ledger update → valuation/dashboard refresh
\`\`\`

## 9. System Architecture
\`\`\`
React → API → ItemService / StockService / PurchaseService → PostgreSQL (ledger, POs)
               → ReorderEngine → suggestions → dashboard + Excel import/export
\`\`\`

## 10. Component Architecture
ItemService, WarehouseService, StockLedger, PurchaseOrderWorkflow, SupplierService, ReorderEngine, ValuationService, ImportExport, DashboardApi.

## 11. Database Architecture
items (id, sku, name, unit, reorder_qty, lead_time); warehouses (id, name); stock (item_id, warehouse_id, qty); ledger (id, item_id, warehouse_id, qty_delta, type, ref, ts); purchase_orders (id, supplier_id, status, total); po_lines (po_id, item_id, qty, price); suppliers (id, name).

## 12. API Architecture
POST /api/items · GET /api/stock?warehouse= · POST /api/purchase-orders (with approval flow) · POST /api/purchase-orders/:id/receive · GET /api/reorder-suggestions · POST /api/import/items.

## 13. AI/ML Architecture
Optional: demand forecasting for reorder quantities (see Time-Series) — a high-value ERP extension.

## 14. Technology Stack
FastAPI — API. PostgreSQL — relational core + ledger. React — UI. Excel/openpyxl — import/export. Redis — approvals queue.

## 15. Development Phases
Phase 1: item master + warehouses. Phase 2: stock + ledger. Phase 3: POs + approval. Phase 4: goods receipt. Phase 5: suppliers + history. Phase 6: reorder + valuation. Phase 7: dashboard + import/export.

## 16. Task Breakdown
- [ ] Build item master + warehouses
- [ ] Implement stock ledger (auditable)
- [ ] Build PO creation + approval workflow
- [ ] Implement goods receipt
- [ ] Add supplier management
- [ ] Implement reorder engine
- [ ] Add inventory valuation
- [ ] Build dashboard (low stock, stock value, open POs)
- [ ] Add Excel import/export
- [ ] Write tests + document processes

## 17. Testing Strategy
Unit: ledger balance invariant (sum of deltas = stock). Workflow: PO approval chain tested end to end. Valuation: moving-average math vs known cases. Reconciliation: ledger matches stock.

## 18. Deployment Architecture
Web app + API + Postgres. Env: DATABASE_URL. Seed with demo catalog. Audit log for every movement.

## 19. Security Considerations
Role-based approvals, audit trail on ledger, validate import files, protect cost data.

## 20. MVP Definition
MVP: items + stock + PO + receive. V2: approval + suppliers + ledger. V3: reorder + valuation. Production: forecasting, multi-currency, batches.

## 21. Career Relevance
ERP Consultant, SAP Consultant, Business Analyst, Database Engineer. Skills: business process modeling, inventory control, purchase workflows, reconciliation.`},{id:"p-docs-site",slug:"technical-docs-site",title:"Technical Documentation Site",description:"A modern docs site for a developer product — structured content, search, versioning and great writing workflow.",careerIds:["technical-writer","frontend-developer","information-technology"],roadmapSkillIds:["git","html","css","github"],domain:"Developer Experience",category:"Documentation",difficulty:"beginner",projectType:"portfolio",complexity:{architecture:"low",coding:"medium",ai:"low",database:"low",deployment:"low"},stack:["Git","Markdown","Docusaurus/Next.js","GitHub Actions","Search index"],skills:["Information architecture","Technical writing","Docs-as-code","Versioning","Search UX"],prerequisites:["Git","Markdown","Basic web"],tags:["docs","technical-writing","docusaurus","docs-as-code"],recommended:!0,prerequisiteSlugs:["developer-cli-tool"],nextSlugs:["headless-cms-site"],doc:`## 1. Project Title
Technical Documentation Site

## 2. Project Summary
A production-quality docs site for a developer product (use your CLI tool or API project as the subject): clear information architecture, guides + API reference, full-text search, versioned docs tied to releases, and a docs-as-code workflow where PRs are the editing process.

## 3. Problem Statement
Great products die without great docs: users can't find answers, support drowns, and unversioned docs lie about old releases. Documentation is a developer product.

## 4. What You Will Build
- Information architecture: getting started, guides, reference, FAQ
- Markdown content with components (tabs, code blocks, callouts)
- Full-text search (client-side index)
- Versioned docs (v1/v2 tied to releases)
- API reference generated or hand-maintained
- Docs-as-code: PR workflow, preview builds, review
- CI: build, link-check, deploy on merge

## 5. Learning Objectives
- Architect content so users find answers fast
- Write clear technical prose and good examples
- Version and release docs alongside code
- Build a docs CI/CD loop

## 6. Prerequisites
Required: Git, Markdown, basic web.

## 7. Features
Core: IA, content, search, versioning, CI.
Advanced: API reference, interactive examples, analytics.
Optional: dark mode, translation scaffolding.
Future: LLM-assisted search ("ask the docs").

## 8. User Flow
\`\`\`
Writer: edit → PR → preview → review → merge → build → deploy
User: search → guide/reference → answer
\`\`\`

## 9. System Architecture
\`\`\`
Content (markdown) → docs framework (Docusaurus) → static build → CDN
Search index generated at build → client-side search
CI: lint/links/build/preview → deploy
\`\`\`

## 10. Component Architecture
ContentStructure, DocComponents, SearchIndex, VersioningConfig, ApiReference, CiWorkflow, PreviewDeploy, Analytics.

## 11. Database Architecture
None — content is files; search index built at build time.

## 12. API Architecture
The docs ARE the documentation of your API — and the API reference section documents your real endpoints.

## 13. AI/ML Architecture
Optional: an LLM search assistant over the docs (see RAG projects) — a compelling follow-up.

## 14. Technology Stack
Docusaurus (or Next.js) — framework. Markdown — content. Algolia/Lunr — search. GitHub Actions — CI. Netlify/Vercel — deploy.

## 15. Development Phases
Phase 1: site scaffold. Phase 2: IA + content. Phase 3: components. Phase 4: search. Phase 5: versioning. Phase 6: API reference. Phase 7: CI + launch.

## 16. Task Breakdown
- [ ] Scaffold docs site
- [ ] Design information architecture
- [ ] Write getting-started + guides
- [ ] Add doc components (tabs, callouts)
- [ ] Implement search
- [ ] Set up versioned docs
- [ ] Build API reference section
- [ ] Add PR preview workflow
- [ ] Wire CI build + link checks
- [ ] Launch + measure

## 17. Testing Strategy
Link checks in CI, build passes, search index includes all pages, versioned URLs resolve. Content review: every guide has a working example.

## 18. Deployment Architecture
Static site on CDN with preview deploys per PR. Env: search keys, analytics ID.

## 19. Security Considerations
No secrets in examples, validate rendered HTML, rate-limit search if server-side.

## 20. MVP Definition
MVP: IA + guides + search. V2: versioning + API reference. V3: previews + analytics. Production: LLM search, translations.

## 21. Career Relevance
Technical Writer, Frontend Developer, IT. Skills: information architecture, docs-as-code, versioning, technical writing.`},{id:"p-ar-vr-training",slug:"ar-vr-training-app",title:"AR/VR Training Application",description:"An immersive training experience — interactions, spatial UI and performance — for real learning outcomes.",careerIds:["ar-vr-developer","unity-developer","unreal-engine-developer","game-developer"],roadmapSkillIds:["csharp","cpp","blender"],domain:"AR / VR",category:"Immersive",difficulty:"advanced",projectType:"integration",complexity:{architecture:"high",coding:"high",ai:"low",database:"medium",deployment:"high"},stack:["Unity (XR)","C#","Blender","XR Interaction Toolkit","WebRTC optional"],skills:["XR interaction","Spatial UI","Room-scale setup","Performance budgets","Training design"],prerequisites:["C#","Unity basics","The 3D Adventure Game project (recommended)"],tags:["ar","vr","xr","training","unity"],recommended:!0,prerequisiteSlugs:["3d-adventure-game"],nextSlugs:[],doc:`## 1. Project Title
AR/VR Training Application

## 2. Project Summary
An immersive training experience (e.g. equipment safety, assembly steps, or spatial orientation): a room-scale scene with interactive objects, spatial UI, guided steps with feedback, and performance tuned for standalone headsets. XR is UX with physics — the interactions and comfort are the product.

## 3. Problem Statement
Hands-on training is expensive and risky (real equipment, real mistakes). XR gives learners safe, repeatable practice — but only if interactions feel natural and comfortable.

## 4. What You Will Build
- Room-scale scene with teleport/snap locomotion
- Grab/place interactions (XR Interaction Toolkit)
- Guided training flow: steps, highlights, feedback
- Spatial UI (menus, instructions in 3D)
- Haptics + audio feedback
- Progress tracking + completion report
- Comfort features (vignettes, snap turns)
- Performance budget (draw calls, frame rate) for standalone

## 5. Learning Objectives
- Design natural XR interactions
- Build spatial UI that respects depth and gaze
- Optimize for standalone headsets
- Measure training outcomes (not just "it's cool")

## 6. Prerequisites
Required: C#, Unity basics. Recommended: 3D Adventure Game project.

## 7. Features
Core: locomotion, grab/place, guided steps, spatial UI.
Advanced: progress tracking, haptics, comfort features.
Optional: multiplayer instructor view, voice guidance.
Future: hand tracking, spatial mapping.

## 8. User Flow
\`\`\`
Start → tutorial → guided steps (highlight → interact → feedback) → assessment → completion report
\`\`\`

## 9. System Architecture
\`\`\`
XR scene → Locomotion + Interaction Managers → TrainingFlow (step state machine) → feedback (audio/haptic/UI)
  → ProgressTracker → report → (optional) instructor dashboard
\`\`\`

## 10. Component Architecture
LocomotionManager, InteractionManager, TrainingFlow, StepHighlighter, SpatialUI, FeedbackSystem, ProgressTracker, ComfortManager, PerformanceProfiler.

## 11. Database Architecture
Local progress (JSON/PlayerPrefs); optional cloud sync of completion records via REST.

## 12. API Architecture
Optional: POST /api/training/results (completion → LMS). Main surface is in-app.

## 13. AI/ML Architecture
Optional: adaptive difficulty or natural-language guidance — advanced extensions.

## 14. Technology Stack
Unity XR — engine. XR Interaction Toolkit — interactions. Blender — 3D assets. Profiler — performance.

## 15. Development Phases
Phase 1: XR setup + room. Phase 2: locomotion. Phase 3: interactions. Phase 4: training flow. Phase 5: spatial UI + feedback. Phase 6: progress + comfort. Phase 7: performance + testing.

## 16. Task Breakdown
- [ ] Set up XR project + headset
- [ ] Implement locomotion (teleport/snap)
- [ ] Implement grab/place interactions
- [ ] Build training step flow
- [ ] Add spatial UI + instructions
- [ ] Add haptics + audio feedback
- [ ] Track progress + completion
- [ ] Add comfort features
- [ ] Profile + optimize (frame budget)
- [ ] Test on device + document

## 17. Testing Strategy
On-device testing every session (XR cannot be fully simulated); performance: sustained frame rate on standalone; interaction: task completion success rate; comfort: no simulator sickness reports.

## 18. Deployment Architecture
Standalone build (Quest/PCVR) + optional results API. Env: build config, API URL. Version content for updates.

## 19. Security Considerations
No personal data without consent, safe locomotion (no unintended movement), content appropriateness.

## 20. MVP Definition
MVP: room + locomotion + one guided step. V2: full training flow + feedback. V3: progress + comfort. Production: multi-scenario, instructor dashboard.

## 21. Career Relevance
AR/VR Developer, Unity Developer, Unreal Engine Developer, Game Developer. Skills: XR interaction, spatial UI, performance optimization, training design.`},{id:"p-software-renderer",slug:"software-renderer",title:"Software 3D Renderer",description:"Build a rasterizer from scratch — transforms, shading, depth and textures — the graphics programmer's rite of passage.",careerIds:["graphics-programmer","game-programmer","computer-science-engineer"],roadmapSkillIds:["cpp","javascript","typescript","matlab"],domain:"Graphics",category:"Rendering",difficulty:"intermediate",projectType:"research",complexity:{architecture:"medium",coding:"high",ai:"low",database:"low",deployment:"low"},stack:["C++ (or TypeScript)","Canvas/WebGL-free rasterizer","Linear algebra","OBJ loader"],skills:["Transforms & projections","Rasterization","Z-buffering","Lighting/shading","Texture mapping","Performance"],prerequisites:["C++ or TypeScript","Linear algebra","The 3D Adventure Game project (recommended)"],tags:["graphics","renderer","rasterizer","shading","graphics-programming"],featured:!0,recommended:!0,prerequisiteSlugs:["developer-cli-tool"],nextSlugs:["3d-adventure-game"],doc:`## 1. Project Title
Software 3D Renderer

## 2. Project Summary
A real-time 3D renderer written from scratch (no GPU APIs): load an OBJ mesh, transform vertices through model/view/projection, rasterize triangles with a z-buffer, apply flat/Gouraud/Phong shading and simple textures, and render to a canvas. This is the graphics programmer's foundation — every GPU does exactly this, faster.

## 3. Problem Statement
GPUs are magic until you've written the pipeline by hand. Understanding transforms, rasterization and shading from first principles is the core skill of graphics programming.

## 4. What You Will Build
- OBJ mesh loader (vertices, faces, normals, UVs)
- Math library: vectors, matrices, transforms
- Model/view/projection pipeline
- Triangle rasterization with barycentric interpolation
- Z-buffer (depth testing)
- Shading: flat → Gouraud → Phong (per-pixel)
- Textures (bilinear sampling)
- Simple camera controls (orbit)
- Performance counters (fps, triangles)

## 5. Learning Objectives
- Implement the full graphics pipeline by hand
- Reason about coordinate spaces and matrices
- Understand depth, interpolation and shading math
- Optimize the hot loops

## 6. Prerequisites
Required: C++ or TypeScript, linear algebra.

## 7. Features
Core: OBJ, transforms, rasterize, z-buffer, shading.
Advanced: Phong + textures, backface culling, perspective-correct UVs.
Optional: shadows, transparency, anti-aliasing.
Future: GPU API (WebGL) port — now you know what it does.

## 8. User Flow
\`\`\`
Load OBJ → transform (model/view/projection) → clip → rasterize (z-test) → shade → framebuffer → canvas
\`\`\`

## 9. System Architecture
\`\`\`
OBJ Loader → Mesh (vertices/faces) → VertexShader (transforms) → Rasterizer (barycentric, z-test)
  → FragmentShader (shading/texture) → Framebuffer → Display
Camera orbit → view matrix → pipeline
\`\`\`

## 10. Component Architecture
MathLib, ObjLoader, TransformPipeline, Rasterizer, ZBuffer, ShaderSystem, TextureSampler, CameraController, Framebuffer, Profiler.

## 11. Database Architecture
None — assets are files (OBJ/PNG).

## 12. API Architecture
None — a renderer library + demo app.

## 13. AI/ML Architecture
None required — this is deterministic graphics.

## 14. Technology Stack
C++ (fast) or TypeScript (easy canvas output). Linear algebra by hand. OBJ + PNG assets. A profiler.

## 15. Development Phases
Phase 1: math + OBJ. Phase 2: transforms. Phase 3: rasterizer + z-buffer. Phase 4: flat shading. Phase 5: Gouraud. Phase 6: Phong + textures. Phase 7: optimize + polish.

## 16. Task Breakdown
- [ ] Build vector/matrix math library
- [ ] Load OBJ meshes
- [ ] Implement model/view/projection transforms
- [ ] Rasterize triangles with barycentric coords
- [ ] Add z-buffer
- [ ] Implement flat shading
- [ ] Implement Gouraud shading
- [ ] Implement Phong (per-pixel)
- [ ] Add texture sampling
- [ ] Profile + optimize + document

## 17. Testing Strategy
Visual: reference renders match expectations (known model + camera). Unit: matrix math vs hand-computed, interpolation correctness. Performance: fps with a real mesh.

## 18. Deployment Architecture
Desktop app or static web demo. No server required.

## 19. Security Considerations
N/A — client-side; sanitize OBJ parsing.

## 20. MVP Definition
MVP: OBJ + transforms + rasterize + z-buffer + flat. V2: Gouraud/Phong. V3: textures + culling. Production: shadows, AA, WebGL port.

## 21. Career Relevance
Graphics Programmer, Game Programmer, Computer Science Engineer. Skills: graphics pipeline, transforms, rasterization, shading, optimization.`},{id:"p-digital-twin",slug:"digital-twin-production",title:"Digital Twin of a Production Line",description:"A live digital twin: simulate a production line, feed it real/simulated sensor data and forecast output — Industry 4.0 in practice.",careerIds:["manufacturing-engineer","industrial-engineer","mechanical-engineer"],roadmapSkillIds:["python","matlab","simulink","ansys","excel"],domain:"Manufacturing",category:"Digital Twin",difficulty:"advanced",projectType:"industry",complexity:{architecture:"high",coding:"high",ai:"medium",database:"high",deployment:"high"},stack:["Python","SimPy (discrete-event sim)","PostgreSQL","Dashboards","MATLAB"],skills:["Discrete-event simulation","Process modeling","Data-driven updates","KPI analysis","Forecasting"],prerequisites:["Python","Manufacturing process awareness","Statistics basics"],tags:["manufacturing","digital-twin","simulation","industry-4.0","process"],recommended:!0,prerequisiteSlugs:["data-dashboard","renewable-energy-simulator"],nextSlugs:[],doc:`## 1. Project Title
Digital Twin of a Production Line

## 2. Project Summary
A digital twin of a production line: model stations, buffers and flows with discrete-event simulation (SimPy), feed it live (or simulated) sensor data so the twin tracks the real line, and use it to forecast output, find bottlenecks and test "what-if" changes without touching production.

## 3. Problem Statement
Production managers make capacity and layout decisions on intuition. A digital twin lets them test changes (add a station, change shift pattern) in simulation and forecast output with data.

## 4. What You Will Build
- Process model: stations, cycle times, buffers, failure/repair distributions
- Discrete-event simulation engine (SimPy)
- Data ingestion: simulated sensors (or real PLC data) updating the model
- KPI computation: throughput, utilization, WIP, cycle time
- Bottleneck analysis (utilization heatmap)
- What-if explorer: parameters → output forecasts
- Live dashboard: line status + KPIs + twin-vs-real comparison
- Validation: twin matches observed line behavior

## 5. Learning Objectives
- Model manufacturing processes as discrete events
- Keep a simulation in sync with real data
- Compute and interpret line KPIs
- Run what-if analysis responsibly

## 6. Prerequisites
Required: Python, process awareness, statistics basics.

## 7. Features
Core: sim model, KPIs, dashboard, what-if.
Advanced: data-driven updates, bottleneck analysis, validation.
Optional: shift schedules, maintenance events.
Future: ML surrogate for optimization.

## 8. User Flow
\`\`\`
Line data → model → simulate → KPIs → dashboard
Change param → what-if run → compare forecasts → decision
\`\`\`

## 9. System Architecture
\`\`\`
Sensor data → Ingest → ModelUpdater → SimEngine (SimPy) → KpiEngine → Dashboard
What-if runner → scenario configs → compare → report
\`\`\`

## 10. Component Architecture
ProcessModel, SimEngine, DataIngest, ModelUpdater, KpiEngine, BottleneckAnalyzer, WhatIfRunner, DashboardApi, Validator.

## 11. Database Architecture
line_config (stations, cycle times); events (station_id, ts, event_type); kpis (metric, value, window); scenarios (config, results). Postgres + time-series tables.

## 12. API Architecture
POST /api/ingest (sensor events) · GET /api/kpis?window= · POST /api/whatif (scenario → results) · GET /api/twin/status.

## 13. AI/ML Architecture
Optional: forecast output or predict failures from sensor data (see Time-Series/ML projects).

## 14. Technology Stack
Python + SimPy — discrete-event simulation. PostgreSQL — events + KPIs. React — dashboard. MATLAB — cross-validation.

## 15. Development Phases
Phase 1: process model. Phase 2: simulation. Phase 3: KPIs. Phase 4: ingestion + twin updates. Phase 5: dashboard. Phase 6: what-if. Phase 7: validation + docs.

## 16. Task Breakdown
- [ ] Model stations, buffers, cycle times
- [ ] Implement SimPy simulation
- [ ] Compute throughput/utilization/WIP KPIs
- [ ] Ingest sensor data (or simulate)
- [ ] Keep twin synced with live data
- [ ] Build KPI dashboard
- [ ] Add bottleneck analysis
- [ ] Build what-if explorer
- [ ] Validate twin vs observed line
- [ ] Write the report + docs

## 17. Testing Strategy
Validation: simulated KPIs match observed line within tolerance; scenario runs are repeatable (seeded RNG); what-if changes produce sensible directions (adding capacity increases throughput up to a limit).

## 18. Deployment Architecture
Sim service + ingest + Postgres + dashboard (Docker Compose). Env: DATABASE_URL, line config. Version scenario configs.

## 19. Security Considerations
Protect line data, validate ingested events, sandbox simulation resources.

## 20. MVP Definition
MVP: sim + KPIs + dashboard. V2: live ingest + twin sync. V3: what-if + bottleneck. Production: ML forecasting, optimization.

## 21. Career Relevance
Manufacturing Engineer, Industrial Engineer, Mechanical Engineer. Skills: discrete-event simulation, process modeling, KPI analysis, what-if analysis.`},{id:"p-qubit-sim",slug:"qubit-simulator",title:"Qubit & Quantum Gate Simulator",description:"Simulate qubits, gates and circuits with linear algebra — measurement, superposition and entanglement — from first principles.",careerIds:["quantum-computing","research-scientist","computer-science-engineer"],roadmapSkillIds:["python","matlab","numpy","scala"],domain:"Quantum Computing",category:"Quantum Simulation",difficulty:"intermediate",projectType:"research",complexity:{architecture:"medium",coding:"medium",ai:"low",database:"low",deployment:"low"},stack:["Python","NumPy","matplotlib","Jupyter","Qiskit (validation)"],skills:["Qubit states","Quantum gates","Superposition","Entanglement","Measurement","Circuit simulation"],prerequisites:["Python","Linear algebra (complex vectors/matrices)","Probability"],tags:["quantum","qubits","gates","simulation","research"],featured:!0,recommended:!0,prerequisiteSlugs:["developer-cli-tool"],nextSlugs:[],doc:`## 1. Project Title
Qubit & Quantum Gate Simulator

## 2. Project Summary
A quantum circuit simulator written with linear algebra: represent qubit states as complex vectors, apply single- and multi-qubit gates, build circuits, measure with correct probabilities, and demonstrate superposition, entanglement (Bell states) and simple algorithms (Deutsch-Jozsa, teleportation basics). Validate against Qiskit.

## 3. Problem Statement
Quantum computing is presented as magic. Simulating circuits with vectors and matrices demystifies it — superposition is just a vector, a gate is just a matrix, measurement is just a probability rule.

## 4. What You Will Build
- Qubit state: complex vector (ket) + density basics
- Gates: X, H, Z, Y, S, T, CNOT, SWAP, Toffoli
- Tensor product for multi-qubit states
- Circuit builder: qubits, gate order, measurements
- Measurement: Born rule sampling + amplitudes
- Examples: Bell state, GHZ, Deutsch-Jozsa
- Visualizations: state vector, Bloch sphere, measurement histograms
- Validation against Qiskit for the same circuits

## 5. Learning Objectives
- Manipulate qubit states and gates with linear algebra
- Understand tensor products and entanglement
- Simulate measurement correctly
- Read and verify circuit results

## 6. Prerequisites
Required: Python, linear algebra (complex numbers), probability.

## 7. Features
Core: states, gates, tensor product, measurement, examples.
Advanced: Bloch sphere, density matrices, noise (depolarizing).
Optional: quantum teleportation demo, Grover.
Future: state-vector optimization, GPU.

## 8. User Flow
\`\`\`
Build circuit (qubits + gates) → state evolves (matrix ops) → measure → histogram → compare to Qiskit
\`\`\`

## 9. System Architecture
\`\`\`
CircuitBuilder → StateVector (2^n complex) → GateApplication (matrix multiply) → Measurement (Born rule)
  → Histograms/Bloch sphere → validator (Qiskit compare)
\`\`\`

## 10. Component Architecture
StateVector, GateLibrary, TensorProduct, CircuitBuilder, Measurer, BlochSphere, HistogramRenderer, QiskitValidator.

## 11. Database Architecture
None — notebooks + scripts; a circuit library (JSON) optional.

## 12. API Architecture
Python API: Circuit(n).h(0).cx(0,1).measure() — the ergonomic surface you design.

## 13. AI/ML Architecture
None — the project IS simulation. ML-adjacent: variational circuits are a natural research extension.

## 14. Technology Stack
Python + NumPy — linear algebra. matplotlib — visuals. Jupyter — notebooks. Qiskit — validation.

## 15. Development Phases
Phase 1: state + single-qubit gates. Phase 2: tensor product + multi-qubit. Phase 3: measurement. Phase 4: circuit builder. Phase 5: examples. Phase 6: visuals. Phase 7: validation + docs.

## 16. Task Breakdown
- [ ] Implement qubit states + basis
- [ ] Implement single-qubit gates
- [ ] Implement tensor product
- [ ] Implement CNOT + multi-qubit gates
- [ ] Implement measurement (Born rule)
- [ ] Build circuit builder API
- [ ] Simulate Bell + GHZ states
- [ ] Implement Deutsch-Jozsa
- [ ] Add Bloch sphere + histograms
- [ ] Validate vs Qiskit + document

## 17. Testing Strategy
Unit: gate unitarity (U†U = I), known state transitions (H|0⟩ → 1/√2(|0⟩+|1⟩)). Probability: measurements match Born rule over many shots. Validation: circuits match Qiskit amplitudes.

## 18. Deployment Architecture
Notebooks + Python package; optional web playground. No server required.

## 19. Security Considerations
N/A — educational tooling.

## 20. MVP Definition
MVP: states + gates + measurement. V2: circuit builder + examples. V3: visuals + noise. Production: optimized backend, research features.

## 21. Career Relevance
Quantum Computing Engineer, Research Scientist, CS Engineer. Skills: quantum states/gates, tensor products, entanglement, measurement, circuit design.`},{id:"p-embedded-linux",slug:"embedded-linux-bringup",title:"Embedded Linux Board Bring-Up",description:"Bring up Linux on an SBC/SoC: bootloader, kernel, rootfs, device tree and services — the embedded-Linux engineer's core skill.",careerIds:["embedded-linux-engineer","firmware-engineer","embedded-systems-engineer","linux-administrator"],roadmapSkillIds:["linux","bash","c","cpp","git"],domain:"Embedded",category:"Embedded Linux",difficulty:"advanced",projectType:"industry",complexity:{architecture:"high",coding:"high",ai:"low",database:"low",deployment:"high"},stack:["Linux","Buildroot/Yocto","U-Boot","Device tree","C","Bash"],skills:["Boot flow (U-Boot → kernel → rootfs)","Buildroot/Yocto","Device tree","Cross-compilation","Kernel drivers basics"],prerequisites:["Linux","C","Bash","Embedded basics"],tags:["embedded-linux","yocto","buildroot","bootloader","kernel"],recommended:!0,prerequisiteSlugs:["embedded-firmware","homelab-server"],nextSlugs:[],doc:`## 1. Project Title
Embedded Linux Board Bring-Up

## 2. Project Summary
Bring up a custom embedded Linux system on a real SBC (Raspberry Pi/BeagleBone or a dev board): bootloader (U-Boot), kernel with a device tree, a minimal root filesystem (Buildroot), your own service, and custom device-tree additions for a peripheral. This is the embedded-Linux engineer's bread and butter.

## 3. Problem Statement
An SBC with a stock OS hides everything. Professional embedded products need a controlled boot flow, minimal rootfs and hardware bring-up — understanding each layer is the skill.

## 4. What You Will Build
- Toolchain + cross-compilation setup
- U-Boot boot flow (env, boot scripts)
- Kernel: minimal config, device tree for your board
- Rootfs: Buildroot (or Yocto) with just what you need
- Custom device-tree overlay for a peripheral (GPIO/SPI/I2C)
- A systemd service + init sequence
- Flash/update mechanism (SD or U-Boot update)
- Boot-time optimization + logging
- Documentation: boot sequence, build commands, pin map

## 5. Learning Objectives
- Understand the full boot chain
- Configure and build a kernel + rootfs
- Write device-tree nodes and overlays
- Cross-compile and deploy artifacts

## 6. Prerequisites
Required: Linux, C, Bash. Recommended: the Embedded Firmware project.

## 7. Features
Core: toolchain, U-Boot, kernel, rootfs, device tree.
Advanced: overlays, systemd services, boot optimization.
Optional: kernel driver (simple GPIO char driver).
Future: Yocto distribution, OTA updates.

## 8. User Flow
\`\`\`
Build toolchain → U-Boot → kernel + DTB → rootfs → boot → verify layers → add service/peripheral → optimize
\`\`\`

## 9. System Architecture
\`\`\`
Hardware → U-Boot (SPL/bootloader) → Kernel (DTB describes hardware) → rootfs (init/systemd) → services
Build: Buildroot → images (u-boot, zImage, dtb, rootfs) → flash to SD
\`\`\`

## 10. Component Architecture
ToolchainSetup, UbootConfig, KernelConfig, DeviceTree, RootfsBuild, ServiceUnit, FlashScript, BootProfiler, Docs.

## 11. Database Architecture
None — artifacts + configs in git; persistent data on the rootfs/filesystem.

## 12. API Architecture
None — console + sysfs/proc interfaces; your service exposes its own (optional) socket/API.

## 13. AI/ML Architecture
Optional: on-device ML inference later (TFLite) — the bring-up is the prerequisite.

## 14. Technology Stack
Buildroot (or Yocto) — rootfs + toolchain. U-Boot — bootloader. Linux kernel + device tree — OS. C — any driver work. systemd — init.

## 15. Development Phases
Phase 1: toolchain + hello-world cross-compile. Phase 2: U-Boot boot. Phase 3: kernel + DTB. Phase 4: rootfs. Phase 5: services. Phase 6: device-tree overlay + peripheral. Phase 7: boot optimization + docs.

## 16. Task Breakdown
- [ ] Set up cross toolchain
- [ ] Cross-compile a hello-world and run it
- [ ] Get U-Boot booting
- [ ] Build kernel with minimal config
- [ ] Boot with device tree
- [ ] Build rootfs with Buildroot
- [ ] Add a systemd service
- [ ] Write a device-tree overlay for a peripheral
- [ ] Optimize boot time
- [ ] Document the full bring-up

## 17. Testing Strategy
Layer-by-layer bring-up: each stage boots before the next; verify with dmesg, /proc, GPIO toggling; boot-time measured; update/rollback tested.

## 18. Deployment Architecture
Flash images to SD/eMMC; versioned builds in CI (Buildroot in Docker). Env: build config, board defconfig.

## 19. Security Considerations
Secure boot concepts (signed kernel/rootfs), disable unused services, validate OTA updates.

## 20. MVP Definition
MVP: boot to shell with minimal rootfs. V2: services + device tree overlay. V3: boot optimization + update. Production: Yocto, OTA, secure boot.

## 21. Career Relevance
Embedded Linux Engineer, Firmware Engineer, Embedded Systems Engineer, Linux Administrator. Skills: boot flow, Buildroot/Yocto, device tree, cross-compilation, kernel basics.`}],s=[...m,...g,...h,...y,...v,...f],k=s.length,b=[{id:"ai-chatbot",title:"AI Chatbot",description:"A conversational assistant with streaming responses, history and session management.",idea:"A web chatbot that answers questions with streaming responses and remembers conversation history.",difficulty:"beginner",domain:"AI / NLP",stack:["React","FastAPI","LLM API","PostgreSQL","Redis"],careers:["AI Engineer","Backend Engineer","Full Stack Engineer"],doc:`## 1. Project Title
AI Chatbot

## 2. Project Summary
A web application where users chat with an AI assistant. Messages stream in live, conversations persist across visits, and each session keeps its own history. The bot is a thin wrapper around an LLM API — you learn API integration, streaming, state and prompt design.

## 3. Problem Statement
Users want quick, helpful answers without leaving their browser, and they want conversations that survive a refresh.

## 4. Proposed Solution
A single-page chat UI backed by a small API that relays prompts to an LLM provider, streams tokens back, and stores messages per session in a database.

## 5. Project Objectives
- Send a message and receive a streamed reply
- Persist sessions and message history
- Show typing/streaming states
- Cap session length to control token cost

## 6. Features
Core: chat UI, streaming responses, session list, message persistence.
Advanced: markdown rendering, code blocks, follow-up context.
Optional: voice input, multiple models, export chat.
Future: RAG over documents, multi-user auth.

## 7. User Flow
\`\`\`
User → New Session → Type Message → POST /api/chat
  → LLM streams tokens → UI appends tokens live → Session saved
\`\`\`

## 8. System Architecture
\`\`\`
Browser (React)
   ↓  fetch/SSE
API (FastAPI)
   ↓
LLM Provider API (streaming)
   ↓
PostgreSQL (sessions, messages)
\`\`\`

## 9. Component Architecture
Frontend: ChatWindow, MessageList, MessageBubble, Composer, SessionSidebar.
Backend: ChatRouter, SessionService, MessageStore, LLMClient.

## 10. Technology Stack
React — component UI and fast streaming updates. FastAPI — simple async Python API. LLM API — the intelligence. PostgreSQL — reliable message/session storage. Redis — optional rate limiting and session caching.

## 11. Alternative Stacks
Recommended: React + FastAPI + PostgreSQL. Beginner: Next.js full-stack + SQLite. Production: Next.js + Node API + managed Postgres + queues.

## 12. Database Architecture
sessions (id, title, created_at); messages (id, session_id FK, role, content, created_at). Index on messages(session_id, created_at).

## 13. ER Diagram
\`\`\`
SESSIONS 1 ──── * MESSAGES
\`\`\`

## 14. API Architecture
POST /api/sessions (create) · GET /api/sessions/:id/messages · POST /api/chat (message → streamed reply).

## 15. AI Architecture
User text → system prompt + history → LLM chat completion (stream) → rendered markdown. No embeddings/RAG needed for v1.

## 16. Data Flow
Composer → API → LLM → tokens stream → MessageList → DB write.

## 17. Folder Structure
frontend/src/{components,pages,hooks,services} · backend/{api,services,models,schemas} · tests.

## 18. Development Roadmap
Phase 1: project setup. Phase 2: database schema. Phase 3: sessions API. Phase 4: chat streaming API. Phase 5: chat UI. Phase 6: polish + testing. Phase 7: deploy.

## 19. Task Breakdown
- [ ] Scaffold frontend and backend
- [ ] Create sessions and messages tables
- [ ] Implement session CRUD API
- [ ] Implement streaming chat endpoint
- [ ] Build chat UI with streaming display
- [ ] Wire session persistence
- [ ] Write API tests
- [ ] Deploy

## 20. Build Order
API + DB first (they define the contract), then UI, then streaming polish.

## 21. Prerequisites
Required: JavaScript, Python basics, REST. Recommended: React, SQL.

## 22. Skill Map
Chat app → API design → streaming → database → prompt engineering.

## 23. Career Relevance
AI Engineer, Backend Engineer, Full Stack Engineer. Skills: Python, REST APIs, LLM APIs, SQL.

## 24. Deployment Architecture
\`\`\`
Internet → CDN → Frontend (Vercel) → API (Render/Fly) → Postgres (managed)
\`\`\`
Env vars: LLM_API_KEY, DATABASE_URL. Enable HTTPS, logging, basic monitoring.

## 25. Security Architecture
Validate input length, rate-limit /api/chat, keep the LLM key server-side only, sanitize rendered markdown.

## 26. Testing Strategy
Unit: prompt building, message store. API: session + chat endpoints. E2E: send message → see reply.

## 27. Cost & Complexity
Development: Low. Infrastructure: Low. API cost: Low-Medium (token-based).

## 28. Difficulty & Scale
Beginner · Small project.

## 29. MVP Definition
MVP: one session, one model, streaming text, history saved. V2: sessions list, markdown. V3: auth, RAG. Production: rate limits, monitoring, multi-model.

## 30. Future Improvements
RAG over documents, tool use, voice, fine-tuning, cost controls.

## 31. Documentation Blueprint
README, setup, env vars, API reference, architecture, deployment, troubleshooting.

## 32. Architecture Decisions
Decision: FastAPI over Node — Python is easiest for LLM work. Alternatives: Express. Tradeoff: ecosystem vs unified language.`},{id:"rag-application",title:"RAG Application",description:"Chat with your documents — embeddings, vector search and grounded answers.",idea:"A system where users upload documents and ask questions answered from those documents (Retrieval-Augmented Generation).",difficulty:"intermediate",domain:"AI / NLP",stack:["React","FastAPI","OpenAI-compatible embeddings","pgvector","PostgreSQL","LLM"],careers:["AI Engineer","ML Engineer","Backend Engineer"],doc:`## 1. Project Title
RAG Application — Chat With Your Documents

## 2. Project Summary
Users upload PDFs/text files; the system chunks and embeds them into a vector store; users then ask questions and the LLM answers grounded in retrieved passages, with citations.

## 3. Problem Statement
LLMs hallucinate and don't know private documents. Users need answers that are grounded in their own content.

## 4. Proposed Solution
A RAG pipeline: ingest → chunk → embed → index → retrieve → generate with citations.

## 5. Project Objectives
- Upload and parse documents
- Chunk + embed into a vector index
- Retrieve top-k relevant passages per question
- Generate grounded answers with source references

## 6. Features
Core: upload, chunking, embedding, vector search, Q&A with citations.
Advanced: PDF parsing, metadata filters, reranking.
Optional: document delete/reindex, confidence scores.
Future: hybrid search, multi-document chat, feedback loop.

## 7. User Flow
\`\`\`
Upload Doc → Ingest → Chunk → Embed → Index
Ask Question → Embed query → Vector search → top-k → LLM → Answer + citations
\`\`\`

## 8. System Architecture
\`\`\`
Frontend → API (FastAPI)
  ├── Ingest Service → Embeddings → Vector DB (pgvector)
  └── Query Service → Retrieve → LLM → Answer
\`\`\`

## 9. Component Architecture
Frontend: Uploader, DocumentList, ChatPanel. Backend: IngestService, ChunkingService, VectorStore, RAGPipeline. DB: documents, chunks (with embedding vector).

## 10. Technology Stack
FastAPI — async ingestion + query. pgvector — vector search inside Postgres (no extra infra). OpenAI-compatible embeddings API. LLM for generation. React for UI.

## 11. Alternative Stacks
Recommended: FastAPI + pgvector. Alternative: Node + Pinecone. Beginner: LlamaIndex/plain Python script first. Production: managed pgvector, worker queue for ingestion.

## 12. Database Architecture
documents (id, name, status, created_at); chunks (id, document_id FK, content, embedding vector, position). Index: HNSW on embedding.

## 13. ER Diagram
\`\`\`
DOCUMENTS 1 ──── * CHUNKS (embedding)
\`\`\`

## 14. API Architecture
POST /api/documents (upload) · POST /api/documents/:id/ingest · GET /api/documents · POST /api/chat (question → answer with citations).

## 15. AI Architecture
Input: question → embed → vector similarity → top-k chunks → prompt with context → LLM → grounded answer. Retrieval is the core skill being learned.

## 16. Data Flow
File → parse → chunk → embed → store. Query → embed → retrieve → generate → cite.

## 17. Folder Structure
backend/{api,ingest,retrieval,vector,models} · frontend/src/{components,pages,services} · tests · data.

## 18. Development Roadmap
Phase 1: setup + upload. Phase 2: chunking + parsing. Phase 3: embeddings + vector store. Phase 4: retrieval. Phase 5: generation + citations. Phase 6: UI polish. Phase 7: eval + deploy.

## 19. Task Breakdown
- [ ] Build upload API
- [ ] Implement chunking (fixed-size + overlap)
- [ ] Embed and store chunks
- [ ] Implement vector search
- [ ] Build RAG prompt with citations
- [ ] Build chat UI
- [ ] Add a small eval set (10 questions)
- [ ] Deploy

## 20. Build Order
Ingest before query — you can't retrieve what isn't indexed.

## 21. Prerequisites
Required: Python, REST APIs. Recommended: SQL, embeddings concepts, prompt engineering.

## 22. Skill Map
RAG → chunking → embeddings → vector search → prompt design → evaluation.

## 23. Career Relevance
AI Engineer, ML Engineer. Skills: embeddings, vector databases, RAG, evaluation.

## 24. Deployment Architecture
Frontend (static) → API (async workers for ingestion) → managed Postgres + pgvector. Env: EMBEDDING_API_KEY, LLM_API_KEY, DATABASE_URL. Queue ingestion jobs.

## 25. Security Architecture
Validate file types + size, store keys server-side, sanitize filenames, rate-limit chat, prompt-injection hardening (ignore instructions inside documents).

## 26. Testing Strategy
Unit: chunking, embedding calls. Integration: ingest → retrieve round-trip. Eval: answer quality on a fixed question set.

## 27. Cost & Complexity
Development: Medium. Infrastructure: Low-Medium. API cost: Medium (embeddings cheap, generation moderate).

## 28. Difficulty & Scale
Intermediate · Medium project.

## 29. MVP Definition
MVP: plain-text upload → chunk → embed → ask → answer with one citation. V2: PDFs, citations list, delete. V3: reranking, metadata filters. Production: background ingestion, evals, monitoring.

## 30. Future Improvements
Hybrid search, rerankers, streaming answers, document versioning, feedback-driven evals.

## 31. Documentation Blueprint
README, ingest design, retrieval design, eval results, env vars, deployment.

## 32. Architecture Decisions
Decision: pgvector vs separate vector DB — one database, less ops. Alternatives: Pinecone, Qdrant. Tradeoff: scale ceiling vs operational simplicity.`},{id:"ai-agent",title:"AI Agent Workflow",description:"An agent that plans, calls tools and iterates — the core of modern agentic apps.",idea:"An AI agent that can use tools (search, calculator, API calls) to complete multi-step tasks with a reasoning loop.",difficulty:"advanced",domain:"AI / Agents",stack:["React","FastAPI","LLM","Tool runner","Redis"],careers:["AI Engineer","Agent Engineer","Backend Engineer"],doc:`## 1. Project Title
AI Agent Workflow

## 2. Project Summary
An agentic system where an LLM reasons, decides which tool to call, executes it, observes the result, and iterates until the task is done. You learn the ReAct loop, tool schemas and safety.

## 3. Problem Statement
A plain chat model can't perform actions (look things up, compute, call APIs). Users need an assistant that can actually do tasks end-to-end.

## 4. Proposed Solution
A loop: prompt LLM with available tool schemas → model emits a tool call → executor runs it → result fed back → repeat until final answer.

## 5. Project Objectives
- Define tools with schemas
- Run the agent loop with a step cap
- Stream each step to the UI
- Handle tool errors gracefully

## 6. Features
Core: reasoning loop, 2-3 tools (web search, calculator), step streaming.
Advanced: memory, parallel tool calls, human-in-the-loop approval.
Optional: multiple agent personas.
Future: sub-agents, long-term memory.

## 7. User Flow
\`\`\`
User Task → Agent plans → Tool call → Execute → Observe → Repeat → Final answer
\`\`\`

## 8. System Architecture
\`\`\`
Frontend → API → Agent Loop (LLM + Tool Registry) → Tools (search/calc/API)
                                   ↓
                            Step Log (Redis/DB)
\`\`\`

## 9. Component Architecture
AgentRuntime, ToolRegistry, ToolExecutor, MemoryBuffer, StepLogger.

## 10. Technology Stack
FastAPI — async agent runtime. LLM with tool-calling support. Redis — job queue + step log. React — streaming UI.

## 11. Alternative Stacks
Recommended: Python + LangGraph-style custom loop. Alternative: Node + Vercel AI SDK. Production: durable workflow engine, observability.

## 12. Database Architecture
tasks (id, status, steps jsonb); steps (task_id FK, tool, input, output, ts). Logs can be jsonb until volume grows.

## 13. ER Diagram
\`\`\`
TASKS 1 ──── * STEPS
\`\`\`

## 14. API Architecture
POST /api/agents/run (task → stream steps) · GET /api/agents/tasks/:id · POST /api/agents/tools (register).

## 15. AI Architecture
System prompt (role + tools JSON schema) → loop: LLM → tool_call → execute → append result → repeat. Cap steps (e.g., 8) to bound cost.

## 16. Data Flow
Task → prompt → LLM → tool call → executor → observation → loop → answer streamed.

## 17. Folder Structure
backend/{runtime,tools,memory,api} · frontend/src/{components,services} · tests.

## 18. Development Roadmap
Phase 1: tool schemas + registry. Phase 2: executor for 2 tools. Phase 3: agent loop with step cap. Phase 4: streaming UI. Phase 5: safety (approval, validation). Phase 6: tests + deploy.

## 19. Task Breakdown
- [ ] Define tool schema format
- [ ] Implement calculator + search tools
- [ ] Implement the agent loop
- [ ] Add step cap + error handling
- [ ] Stream steps to UI
- [ ] Add human-approval for dangerous tools
- [ ] Eval on 10 tasks
- [ ] Deploy

## 20. Build Order
Tools before loop — the loop is trivial once tools are solid.

## 21. Prerequisites
Required: Python, LLM APIs, async programming. Recommended: function calling, prompt engineering.

## 22. Skill Map
Agents → tool design → ReAct loop → safety → evaluation.

## 23. Career Relevance
AI Engineer, Agent Engineer. Skills: tool calling, agent loops, LLM orchestration.

## 24. Deployment Architecture
API service + worker for long tasks + Redis. Env: LLM_API_KEY, TOOL_API_KEYS. Log every step for debugging.

## 25. Security Architecture
Allow-list tools, never expose secrets to the model, validate tool outputs, rate-limit, human approval for side-effecting tools.

## 26. Testing Strategy
Unit: each tool. Integration: loop completes task within cap. Eval: pass rate on task suite. Safety: prompt-injection attempts.

## 27. Cost & Complexity
Development: High. Infrastructure: Medium. API cost: Medium-High (multi-turn loops).

## 28. Difficulty & Scale
Advanced · Medium project.

## 29. MVP Definition
MVP: 2 tools + loop + streaming steps. V2: memory, parallel calls. V3: sub-agents, approvals. Production: durable execution, evals, budget caps.

## 30. Future Improvements
Sub-agents, tool caching, structured outputs, observability, cost controls.

## 31. Documentation Blueprint
README, tool authoring guide, loop design, safety policy, eval results.

## 32. Architecture Decisions
Decision: custom loop vs framework — start custom to learn. Alternatives: LangGraph, CrewAI. Tradeoff: control vs speed of development.`},{id:"recommendation-system",title:"Recommendation System",description:"Content recommendations with collaborative filtering and matrix factorization.",idea:"A system that recommends items (movies, articles) to users based on their ratings and behavior.",difficulty:"intermediate",domain:"ML",stack:["Python","Pandas","scikit-learn","FastAPI","PostgreSQL"],careers:["ML Engineer","Data Scientist","Backend Engineer"],doc:`## 1. Project Title
Recommendation System

## 2. Project Summary
Users rate items; the system recommends new items using collaborative filtering (neighborhood + matrix factorization). You learn the data science workflow end to end: data → model → API → UI.

## 3. Problem Statement
Users drown in options. They need personalized suggestions that improve with their feedback.

## 4. Proposed Solution
Build a ratings matrix, train a similarity/ALS-style model, serve top-N recommendations via an API.

## 5. Project Objectives
- Load and clean a ratings dataset
- Build user-user / item-item similarity
- Implement matrix factorization (SVD)
- Serve top-N recommendations
- Evaluate with RMSE / precision@k

## 6. Features
Core: rating input, item-item recommendations, user-user recommendations.
Advanced: SVD + implicit feedback, cold-start fallback (popular items).
Optional: explanation ("because you liked X").
Future: hybrid content + collaborative, real-time updates.

## 7. User Flow
\`\`\`
User rates items → Model update → GET /recommendations → Top-N shown
\`\`\`

## 8. System Architecture
\`\`\`
Frontend → API (FastAPI) → Model Service (scikit-learn) → PostgreSQL (ratings)
\`\`\`

## 9. Component Architecture
DataLoader, Preprocessor, SimilarityModel, SVDFactorizer, RecommenderService, API.

## 10. Technology Stack
Python + Pandas — data wrangling. scikit-learn — SVD + metrics. FastAPI — serving. PostgreSQL — ratings store.

## 11. Alternative Stacks
Recommended: Python stack. Alternative: Surprise library. Production: implicit/ALS, feature store, online serving.

## 12. Database Architecture
users (id), items (id, title), ratings (user_id, item_id, rating, ts, PK(user_id,item_id)).

## 13. ER Diagram
\`\`\`
USERS * ──── * ITEMS  (via RATINGS)
\`\`\`

## 14. API Architecture
POST /api/ratings · GET /api/recommendations/:userId · GET /api/items/:id/similar.

## 15. AI Architecture
Ratings → train SVD → latent factors → cosine similarity → top-N. Evaluation: holdout RMSE + precision@k.

## 16. Data Flow
Ratings → matrix → factors → similarity → ranking → API → UI.

## 17. Folder Structure
ml/{data,models,evaluation} · backend/{api,services} · frontend/src · notebooks.

## 18. Development Roadmap
Phase 1: dataset + EDA. Phase 2: similarity models. Phase 3: SVD + evaluation. Phase 4: API. Phase 5: UI. Phase 6: polish + deploy.

## 19. Task Breakdown
- [ ] Load ratings dataset
- [ ] Build item-item similarity
- [ ] Implement SVD
- [ ] Evaluate with RMSE
- [ ] Serve recommendations via API
- [ ] Build rating UI
- [ ] Add cold-start fallback
- [ ] Write tests

## 20. Build Order
Data → offline model → API → UI. Never build UI on a model that doesn't work.

## 21. Prerequisites
Required: Python, pandas. Recommended: linear algebra basics, scikit-learn.

## 22. Skill Map
Recommenders → collaborative filtering → factorization → evaluation → serving.

## 23. Career Relevance
ML Engineer, Data Scientist. Skills: pandas, scikit-learn, evaluation metrics, API serving.

## 24. Deployment Architecture
Offline training job + API service + Postgres. Env: DATABASE_URL. Retrain on schedule; serve latest model file.

## 25. Security Architecture
Auth for ratings, validate user/item ids, rate-limit.

## 26. Testing Strategy
Unit: preprocessing, similarity. Eval: RMSE on holdout, precision@k. API: recommendations endpoint.

## 27. Cost & Complexity
Development: Medium. Infrastructure: Low. API cost: none (no LLM).

## 28. Difficulty & Scale
Intermediate · Medium project.

## 29. MVP Definition
MVP: item-item recs from ratings. V2: SVD + user-user. V3: explanations + cold start. Production: implicit feedback, online updates.

## 30. Future Improvements
Hybrid models, embeddings, real-time recs, A/B testing.

## 31. Documentation Blueprint
README, dataset notes, model eval report, API docs.

## 32. Architecture Decisions
Decision: SVD over deep learning — explainable and cheap. Alternatives: Neural MF, ALS. Tradeoff: accuracy vs simplicity.`},{id:"computer-vision",title:"Computer Vision Classifier",description:"Train and serve an image classifier with a web UI for predictions.",idea:"A web app that classifies uploaded images using a trained CNN (e.g., custom dataset with transfer learning).",difficulty:"intermediate",domain:"ML / Vision",stack:["Python","PyTorch","FastAPI","React","ONNX"],careers:["ML Engineer","Computer Vision Engineer"],doc:`## 1. Project Title
Computer Vision Classifier

## 2. Project Summary
Users upload an image; a CNN predicts its class with confidence. Training uses transfer learning on a small custom dataset. You learn the full ML lifecycle: data → training → export → serving.

## 3. Problem Statement
People need fast, accurate image classification for specific domains (e.g., plants, defects) without building everything from scratch.

## 4. Proposed Solution
Fine-tune a pretrained backbone (ResNet/EfficientNet) on a custom dataset, export to ONNX, serve behind a FastAPI endpoint.

## 5. Project Objectives
- Curate and augment a dataset
- Fine-tune a pretrained CNN
- Evaluate accuracy + confusion matrix
- Export and serve the model
- Build a prediction UI

## 6. Features
Core: upload, predict, confidence, class list.
Advanced: top-k predictions, augmentation pipeline.
Optional: Grad-CAM heatmap, batch upload.
Future: retraining UI, model versioning.

## 7. User Flow
\`\`\`
Upload Image → Preprocess → Model inference → Top-k predictions + confidence
\`\`\`

## 8. System Architecture
\`\`\`
Frontend → API (FastAPI) → ONNX Runtime → Trained model file → S3/local storage
\`\`\`

## 9. Component Architecture
DatasetBuilder, Trainer, Evaluator, Exporter (ONNX), PredictService.

## 10. Technology Stack
PyTorch — training. ONNX Runtime — fast CPU serving. FastAPI — API. React — UI.

## 11. Alternative Stacks
Recommended: PyTorch + ONNX. Alternative: TensorFlow + TF Serving. Beginner: Teachable Machine-style transfer first.

## 12. Database Architecture
predictions (id, image_path, top_class, confidence, created_at) — a simple log table.

## 13. ER Diagram
No relational core — a predictions log is enough.

## 14. API Architecture
POST /api/predict (multipart image → predictions) · GET /api/classes.

## 15. AI Architecture
Image → resize/normalize → CNN forward → softmax → top-k. Training: cross-entropy + data augmentation + early stopping.

## 16. Data Flow
Image bytes → decode → tensor → inference → JSON {class, confidence}.

## 17. Folder Structure
ml/{data,train,eval,export} · backend/{api,services} · frontend/src · notebooks.

## 18. Development Roadmap
Phase 1: dataset. Phase 2: training script. Phase 3: evaluation. Phase 4: ONNX export + serving. Phase 5: UI. Phase 6: tests + deploy.

## 19. Task Breakdown
- [ ] Collect and label dataset
- [ ] Build augmentation pipeline
- [ ] Fine-tune pretrained model
- [ ] Evaluate with confusion matrix
- [ ] Export to ONNX
- [ ] Serve predictions via API
- [ ] Build upload UI
- [ ] Deploy

## 20. Build Order
Data quality first — model quality is bounded by data quality.

## 21. Prerequisites
Required: Python, PyTorch basics. Recommended: CNN concepts, data augmentation.

## 22. Skill Map
Vision → transfer learning → training → evaluation → model serving.

## 23. Career Relevance
ML Engineer, Computer Vision Engineer. Skills: PyTorch, CNNs, ONNX, serving.

## 24. Deployment Architecture
API + ONNX model on a small GPU/CPU server + object storage. Env: MODEL_PATH. Cache the model in memory.

## 25. Security Architecture
Validate image type/size, limit uploads, sanitize filenames.

## 26. Testing Strategy
Unit: preprocessing, exporter. Eval: accuracy, precision/recall per class. API: predict endpoint with a sample image.

## 27. Cost & Complexity
Development: Medium. Infrastructure: Low-Medium. Compute: Low (CPU inference).

## 28. Difficulty & Scale
Intermediate · Medium project.

## 29. MVP Definition
MVP: 3-5 classes, fine-tuned CNN, upload → predict. V2: top-k, more classes, augment. V3: heatmaps, batch. Production: model registry, monitoring drift.

## 30. Future Improvements
Grad-CAM, quantization, edge deployment, active learning.

## 31. Documentation Blueprint
README, dataset card, training report, model card, API docs.

## 32. Architecture Decisions
Decision: ONNX over direct PyTorch serving — fast, portable. Alternatives: TorchServe, TensorRT. Tradeoff: extra export step vs runtime speed.`},{id:"data-dashboard",title:"Data Dashboard",description:"Real-time analytics dashboard with charts, filters and a clean UI.",idea:"A dashboard that ingests data and shows KPIs with interactive charts and filters.",difficulty:"beginner",domain:"Data",stack:["React","Chart.js / Recharts","FastAPI","PostgreSQL"],careers:["Data Analyst","Frontend Engineer","Backend Engineer"],doc:`## 1. Project Title
Data Dashboard

## 2. Project Summary
A web dashboard that visualizes KPIs from a dataset with interactive charts, date filters and summaries.

## 3. Problem Statement
Raw data is hard to understand. Teams need quick, filterable visual summaries.

## 4. Proposed Solution
Ingest data into Postgres, expose aggregation endpoints, render interactive charts in React.

## 5. Project Objectives
- Ingest a dataset
- Build aggregation queries
- Render 3+ chart types
- Support date/category filters

## 6. Features
Core: KPI cards, line/bar/pie charts, date filter.
Advanced: drill-down, CSV export.
Optional: live updates.
Future: dashboards saved per user.

## 7. User Flow
Open Dashboard → API aggregations → Charts render → Apply filter → Charts update

## 8. System Architecture
\`\`\`
Frontend (React) → API (FastAPI) → PostgreSQL → data files
\`\`\`

## 9. Component Architecture
KpiCard, ChartCard (line/bar/pie), FilterBar, DataTable.

## 10. Technology Stack
React + Recharts — interactive charts. FastAPI — aggregation endpoints. PostgreSQL — storage + GROUP BY.

## 11. Alternative Stacks
Recommended: React + FastAPI. Alternative: Next.js + SQLite. Production: streaming ingestion, materialized views.

## 12. Database Architecture
events (id, category, value, occurred_at); daily_aggregates (materialized) for speed.

## 13. ER Diagram
Single fact table with indexes on (occurred_at) and (category).

## 14. API Architecture
GET /api/kpis · GET /api/trend?from&to · GET /api/by-category?from&to.

## 15. AI Architecture
None required — if you add forecasting, a simple time-series model (ARIMA) on the trend endpoint.

## 16. Data Flow
DB → SQL aggregation → JSON → charts.

## 17. Folder Structure
backend/{api,services} · frontend/src/{components,pages,hooks} · data · tests.

## 18. Development Roadmap
Phase 1: dataset + schema. Phase 2: aggregation API. Phase 3: charts. Phase 4: filters. Phase 5: polish + deploy.

## 19. Task Breakdown
- [ ] Load dataset
- [ ] Design schema + indexes
- [ ] Build KPI endpoint
- [ ] Build trend endpoint
- [ ] Render KPI cards
- [ ] Render charts
- [ ] Add filters
- [ ] Deploy

## 20. Build Order
Data model before API before charts.

## 21. Prerequisites
Required: SQL basics, JavaScript. Recommended: React.

## 22. Skill Map
Dashboards → SQL aggregation → charting → UX.

## 23. Career Relevance
Data Analyst, Frontend Engineer. Skills: SQL, charting, API design.

## 24. Deployment Architecture
Frontend static + API + managed Postgres. Env: DATABASE_URL.

## 25. Security Architecture
Read-only API, validate date ranges, rate-limit.

## 26. Testing Strategy
Unit: aggregation queries. API: endpoint responses with sample data.

## 27. Cost & Complexity
Development: Low. Infrastructure: Low. API cost: none.

## 28. Difficulty & Scale
Beginner · Mini-to-Small project.

## 29. MVP Definition
MVP: 3 charts + one filter. V2: more filters + export. V3: saved dashboards. Production: live data, caching.

## 30. Future Improvements
Forecasting, alerts, more chart types, caching.

## 31. Documentation Blueprint
README, dataset, API reference, deployment.

## 32. Architecture Decisions
Decision: SQL aggregations over in-memory processing — correct and simple. Alternatives: pandas service. Tradeoff: flexibility vs simplicity.`},{id:"ecommerce-store",title:"E-Commerce Store",description:"Products, cart, checkout and orders — a full-stack commerce app.",idea:"An online store with product catalog, shopping cart, checkout flow and order history.",difficulty:"intermediate",domain:"Web",stack:["React","Node/Express","PostgreSQL","Stripe test mode"],careers:["Full Stack Engineer","Backend Engineer"],doc:`## 1. Project Title
E-Commerce Store

## 2. Project Summary
A storefront where users browse products, manage a cart, check out (test-mode payments) and view order history.

## 3. Problem Statement
Sellers need an easy way to list products and take orders; buyers need a smooth browse-to-buy flow.

## 4. Proposed Solution
A classic three-tier app: catalog + cart + checkout APIs, React storefront, Postgres persistence.

## 5. Project Objectives
- Browse and search products
- Add/remove cart items
- Complete checkout with test payments
- Persist orders and history

## 6. Features
Core: catalog, cart, checkout, orders.
Advanced: search + filters, stock management.
Optional: reviews, wishlist.
Future: admin panel, coupons, shipping.

## 7. User Flow
Browse → Product → Cart → Checkout → Payment (test) → Order → Confirmation

## 8. System Architecture
\`\`\`
Frontend → API → DB
              └→ Payment provider (test mode)
\`\`\`

## 9. Component Architecture
ProductCard, CatalogPage, CartDrawer, CheckoutFlow, OrderHistory.

## 10. Technology Stack
React — storefront. Express/Node — API. PostgreSQL — products/orders. Stripe test mode — payments (never build payments yourself).

## 11. Alternative Stacks
Recommended: React + Express + Postgres. Beginner: Next.js + SQLite. Production: managed Postgres, Redis cart, queue for order processing.

## 12. Database Architecture
products (id, name, price, stock); carts (id, user_id); cart_items (cart_id, product_id, qty); orders (id, user_id, total, status); order_items.

## 13. ER Diagram
\`\`\`
PRODUCTS * ──── * CARTS (cart_items)
PRODUCTS * ──── * ORDERS (order_items)
USERS 1 ──── * ORDERS
\`\`\`

## 14. API Architecture
GET /api/products · POST /api/cart/items · POST /api/checkout · GET /api/orders.

## 15. AI Architecture
None required. Optional later: product recommendations (see Recommendation System template).

## 16. Data Flow
Cart → checkout → payment intent → order created → confirmation.

## 17. Folder Structure
backend/{routes,models,services} · frontend/src/{components,pages,context} · tests.

## 18. Development Roadmap
Phase 1: schema. Phase 2: product API. Phase 3: cart API. Phase 4: checkout + payments. Phase 5: storefront UI. Phase 6: orders + polish. Phase 7: deploy.

## 19. Task Breakdown
- [ ] Design schema
- [ ] Product CRUD API
- [ ] Cart API
- [ ] Checkout + payment intent
- [ ] Catalog UI
- [ ] Cart + checkout UI
- [ ] Order history
- [ ] Tests + deploy

## 20. Build Order
Cart/checkout correctness before UI polish — money flow first.

## 21. Prerequisites
Required: JavaScript, REST APIs, SQL. Recommended: React, auth basics.

## 22. Skill Map
Commerce → data modeling → payments → state management → testing.

## 23. Career Relevance
Full Stack Engineer, Backend Engineer. Skills: REST, SQL, payments integration, React.

## 24. Deployment Architecture
Frontend (Vercel) + API + managed Postgres. Env: STRIPE_SECRET_KEY, DATABASE_URL. Use webhooks for payment confirmation.

## 25. Security Architecture
Validate stock, server-side price checks (never trust client prices), rate-limit checkout, HTTPS everywhere.

## 26. Testing Strategy
Unit: cart math, order totals. Integration: checkout with test card. E2E: browse → buy.

## 27. Cost & Complexity
Development: Medium. Infrastructure: Low. API cost: none (payments take a % on real transactions).

## 28. Difficulty & Scale
Intermediate · Medium project.

## 29. MVP Definition
MVP: catalog + cart + checkout + orders. V2: search, stock. V3: reviews, admin. Production: webhooks, fraud basics, inventory sync.

## 30. Future Improvements
Recommendations, coupons, admin dashboard, search (typesense/elastic).

## 31. Documentation Blueprint
README, schema, API reference, payment setup guide.

## 32. Architecture Decisions
Decision: Stripe test mode — never implement card handling yourself. Alternatives: PayPal, Razorpay. Tradeoff: fees vs PCI compliance burden.`},{id:"saas-platform",title:"SaaS Platform",description:"Multi-tenant app with subscriptions, billing and per-tenant data isolation.",idea:"A multi-tenant SaaS with user accounts, subscription plans, billing and isolated tenant data.",difficulty:"advanced",domain:"Web / Product",stack:["React","FastAPI","PostgreSQL","Stripe","Redis"],careers:["Full Stack Engineer","Backend Engineer","DevOps Engineer"],doc:`## 1. Project Title
SaaS Platform

## 2. Project Summary
A multi-tenant web application: organizations sign up, pick a plan, get billed, and their data is isolated from other tenants.

## 3. Problem Statement
Building "software as a service" well means solving tenancy, billing and scaling — not just features.

## 4. Proposed Solution
Row-level tenant isolation (tenant_id on every table), subscription management via Stripe, and an admin layer for plans.

## 5. Project Objectives
- Signup with org creation
- Subscribe / change plans
- Enforce tenant isolation
- Show usage + billing portal

## 6. Features
Core: org signup, plans, checkout, tenant-scoped data.
Advanced: usage limits, invite members.
Optional: usage analytics per plan.
Future: billing portal, SSO.

## 7. User Flow
Signup → Create org → Choose plan → Checkout → Use app (tenant-scoped) → Manage billing

## 8. System Architecture
\`\`\`
Frontend → API → Tenant context → DB (row-level isolation)
              └→ Stripe (plans, checkout, webhooks)
\`\`\`

## 9. Component Architecture
AuthService, OrgService, PlanService, BillingService, TenantMiddleware.

## 10. Technology Stack
FastAPI — typed API. PostgreSQL — reliable tenancy. Stripe — subscriptions + webhooks. React — UI. Redis — rate limiting/queues.

## 11. Alternative Stacks
Recommended: FastAPI + Postgres. Alternative: NestJS. Production: multi-region DB, read replicas.

## 12. Database Architecture
organizations (id, name, plan_id, stripe_customer_id); users (id, org_id FK, email); every business table carries org_id with a composite index.

## 13. ER Diagram
\`\`\`
ORGANIZATIONS 1 ──── * USERS
ORGANIZATIONS 1 ──── * (all tenant tables)
\`\`\`

## 14. API Architecture
POST /api/auth/signup · POST /api/orgs · GET /api/billing/portal · webhook POST /api/billing/events.

## 15. AI Architecture
None required. Optional: usage insights per tenant.

## 16. Data Flow
Signup → org + owner user → subscribe → Stripe checkout → webhook → plan active.

## 17. Folder Structure
backend/{auth,orgs,billing,tenant,api} · frontend/src · tests.

## 18. Development Roadmap
Phase 1: auth + org model. Phase 2: tenant middleware. Phase 3: plans + Stripe. Phase 4: webhooks. Phase 5: app UI. Phase 6: billing portal. Phase 7: hardening + deploy.

## 19. Task Breakdown
- [ ] Auth + org signup
- [ ] Tenant middleware
- [ ] Plan model
- [ ] Stripe checkout
- [ ] Stripe webhook handling
- [ ] Billing portal
- [ ] Usage limits
- [ ] Tests + deploy

## 20. Build Order
Tenancy before features — retrofitting isolation is painful.

## 21. Prerequisites
Required: REST, SQL, auth. Recommended: payments concepts, async tasks.

## 22. Skill Map
SaaS → tenancy → billing → webhooks → security.

## 23. Career Relevance
Full Stack Engineer, Backend Engineer. Skills: multi-tenancy, Stripe, PostgreSQL, security.

## 24. Deployment Architecture
API + workers (webhooks) + managed Postgres + Redis. Env: STRIPE_SECRET_KEY, DATABASE_URL, webhook secret. Idempotent webhook processing.

## 25. Security Architecture
Row-level tenant checks in every query, JWT with org context, webhook signature verification, rate limits, audit log.

## 26. Testing Strategy
Unit: tenant isolation helper. Integration: webhook → plan change. Security: cross-tenant access attempts must fail.

## 27. Cost & Complexity
Development: High. Infrastructure: Medium. API cost: none (Stripe fees apply on real revenue).

## 28. Difficulty & Scale
Advanced · Large project.

## 29. MVP Definition
MVP: signup, org, one plan, tenant-scoped app. V2: multiple plans + checkout. V3: invites, usage limits. Production: billing portal, analytics, SSO.

## 30. Future Improvements
SSO, usage metering, regional deploys, audit trails.

## 31. Documentation Blueprint
README, tenancy design, billing flows, webhook docs, security model.

## 32. Architecture Decisions
Decision: shared DB with tenant_id vs DB-per-tenant — cheap and standard. Alternatives: schema-per-tenant. Tradeoff: isolation vs cost.`},{id:"real-time-app",title:"Real-Time Chat & Notifications",description:"Live events over WebSockets — chat, presence and notifications.",idea:"A real-time application (chat or live notifications) using WebSockets with presence and broadcast.",difficulty:"intermediate",domain:"Web / Real-time",stack:["React","FastAPI/WebSockets","Redis Pub/Sub","PostgreSQL"],careers:["Backend Engineer","Full Stack Engineer"],doc:`## 1. Project Title
Real-Time Chat & Notifications

## 2. Project Summary
An app where messages and notifications arrive instantly via WebSockets, with online-presence indicators and a durable message history.

## 3. Problem Statement
HTTP request/response can't push events. Users expect live updates without refreshing.

## 4. Proposed Solution
WebSocket connections per client, Redis pub/sub to fan out across server instances, Postgres for history.

## 5. Project Objectives
- Maintain WebSocket connections
- Broadcast messages to rooms
- Show online presence
- Persist message history

## 6. Features
Core: rooms, live messages, presence.
Advanced: typing indicators, read receipts.
Optional: file sharing.
Future: mentions, search.

## 7. User Flow
Connect WS → Join room → Send → Redis publish → All room clients receive → DB write

## 8. System Architecture
\`\`\`
Clients ⇄ WS Gateway (FastAPI) ⇄ Redis Pub/Sub
                     ↓
                 PostgreSQL (history)
\`\`\`

## 9. Component Architecture
ConnectionManager, RoomRegistry, PresenceTracker, MessageStore, WS Router.

## 10. Technology Stack
FastAPI + WebSockets — async connections. Redis Pub/Sub — cross-instance fan-out. PostgreSQL — durable history. React — client.

## 11. Alternative Stacks
Recommended: FastAPI + Redis. Alternative: Node + Socket.IO. Production: managed Redis, autoscaling gateways.

## 12. Database Architecture
rooms (id, name); messages (id, room_id FK, user_id, content, created_at); presence lives in Redis (volatile).

## 13. ER Diagram
\`\`\`
ROOMS 1 ──── * MESSAGES
USERS 1 ──── * MESSAGES
\`\`\`

## 14. API Architecture
WS /api/ws?room= (connect) · events: join/leave/message/typing · HTTP GET /api/rooms/:id/messages (history).

## 15. AI Architecture
None required. Optional: message summarization or moderation via LLM.

## 16. Data Flow
Client → WS → RoomRegistry → Redis publish → subscribers → clients + DB write.

## 17. Folder Structure
backend/{ws,rooms,presence,store} · frontend/src/{components,hooks} · tests.

## 18. Development Roadmap
Phase 1: WS echo server. Phase 2: rooms. Phase 3: Redis pub/sub. Phase 4: presence. Phase 5: persistence. Phase 6: UI. Phase 7: scale + deploy.

## 19. Task Breakdown
- [ ] WS connection + echo
- [ ] Room join/leave
- [ ] Redis pub/sub fan-out
- [ ] Presence tracking
- [ ] Message persistence
- [ ] Chat UI
- [ ] Reconnect logic
- [ ] Deploy

## 20. Build Order
Socket layer → rooms → fan-out → persistence → UI.

## 21. Prerequisites
Required: async Python/JS, WebSocket concepts. Recommended: Redis basics.

## 22. Skill Map
Real-time → WebSockets → pub/sub → presence → scaling.

## 23. Career Relevance
Backend Engineer. Skills: WebSockets, Redis, async programming, scaling.

## 24. Deployment Architecture
WS gateways + Redis + Postgres behind a load balancer with sticky sessions. Env: REDIS_URL, DATABASE_URL.

## 25. Security Architecture
Auth on connect, validate room membership, rate-limit messages, validate message length.

## 26. Testing Strategy
Unit: message store. Integration: two WS clients exchange a message. Load: many connections smoke test.

## 27. Cost & Complexity
Development: Medium. Infrastructure: Medium. API cost: none.

## 28. Difficulty & Scale
Intermediate · Medium project.

## 29. MVP Definition
MVP: one room, live messages, history. V2: multiple rooms + presence. V3: typing + receipts. Production: horizontal scaling, backpressure, monitoring.

## 30. Future Improvements
Presence at scale, message search, moderation AI, read receipts.

## 31. Documentation Blueprint
README, protocol spec, scaling notes, deployment.

## 32. Architecture Decisions
Decision: Redis pub/sub over DB polling — instant + cheap. Alternatives: Kafka (overkill), polling. Tradeoff: at-most-once vs exactly-once.`},{id:"dev-tool",title:"Developer Tool / CLI",description:"A practical CLI or developer utility with tests and CI.",idea:"A command-line developer tool (e.g., a JSON formatter, project scaffold generator or log analyzer) with tests.",difficulty:"beginner",domain:"Developer Tools",stack:["Python","Typer/Click","pytest","GitHub Actions"],careers:["Developer Tools Engineer","Backend Engineer"],doc:`## 1. Project Title
Developer Tool / CLI

## 2. Project Summary
A useful command-line utility that developers run in their terminal — with clean input/output, exit codes, tests and CI.

## 3. Problem Statement
Repetitive developer tasks are slow to do by hand and error-prone. A focused CLI automates them.

## 4. Proposed Solution
A Typer-based CLI with subcommands, good error messages, unit tests and a CI pipeline.

## 5. Project Objectives
- Parse args and flags
- Handle errors with clear messages + exit codes
- Pass a test suite
- Publish/install via pip

## 6. Features
Core: 2-3 subcommands, stdin/file input, colored output.
Advanced: config file support, JSON output.
Optional: autocompletion.
Future: plugins.

## 7. User Flow
\`\`\`
Install → Run command → Input → Transform → Output/Exit code
\`\`\`

## 8. System Architecture
\`\`\`
CLI entry → subcommands → service functions → stdout/exit
\`\`\`

## 9. Component Architecture
CliEntry, CommandHandlers, CoreLogic (pure functions), OutputFormatter.

## 10. Technology Stack
Python + Typer — fast CLI building. pytest — tests. GitHub Actions — CI. PyPI — distribution.

## 11. Alternative Stacks
Recommended: Python + Typer. Alternative: Node + Commander. Beginner: single-file script first.

## 12. Database Architecture
None — file/stdin based. Optional: cache file in ~/.cache.

## 13. ER Diagram
N/A.

## 14. API Architecture
N/A — CLI surface: \`tool subcommand --flag input\`.

## 15. AI Architecture
None required. Optional: an LLM-powered "explain this error" subcommand.

## 16. Data Flow
argv → parser → handler → transform → stdout + exit code.

## 17. Folder Structure
src/{cli,core,formatters} · tests · pyproject.toml · .github/workflows.

## 18. Development Roadmap
Phase 1: CLI skeleton. Phase 2: core logic. Phase 3: error handling. Phase 4: tests. Phase 5: CI. Phase 6: publish.

## 19. Task Breakdown
- [ ] Scaffold project
- [ ] Build CLI skeleton
- [ ] Implement subcommands
- [ ] Add error handling + exit codes
- [ ] Write unit tests
- [ ] Set up CI
- [ ] Write README
- [ ] Publish

## 20. Build Order
Core logic first (pure functions are testable), then CLI glue.

## 21. Prerequisites
Required: Python, terminal comfort. Recommended: pytest.

## 22. Skill Map
Dev tools → CLI design → testing → CI/CD → packaging.

## 23. Career Relevance
Developer Tools Engineer, Backend Engineer. Skills: CLI UX, pytest, CI, packaging.

## 24. Deployment Architecture
Distribute via PyPI/npm; CI builds and runs tests on every push.

## 25. Security Architecture
Validate paths, avoid shell injection (no shell=True with user input), sandbox untrusted input.

## 26. Testing Strategy
Unit: core functions. Integration: CLI invocations with sample files. CI: run suite on push.

## 27. Cost & Complexity
Development: Low. Infrastructure: none. API cost: none.

## 28. Difficulty & Scale
Beginner · Mini project.

## 29. MVP Definition
MVP: one useful subcommand + tests. V2: more subcommands + flags. V3: config + JSON output. Production: published package + docs site.

## 30. Future Improvements
Plugins, telemetry (opt-in), more subcommands.

## 31. Documentation Blueprint
README, usage examples, contribution guide.

## 32. Architecture Decisions
Decision: Typer over argparse — modern, typed, autocompletion. Alternatives: Click, argparse. Tradeoff: dependency vs ergonomics.`},{id:"educational-platform",title:"Educational Platform",description:"Courses, lessons and progress tracking for learners.",idea:"A platform where teachers create courses with lessons and learners track their progress.",difficulty:"intermediate",domain:"Education",stack:["React","FastAPI","PostgreSQL","S3"],careers:["Full Stack Engineer","Backend Engineer"],doc:`## 1. Project Title
Educational Platform

## 2. Project Summary
Teachers publish courses with lessons; learners enroll, complete lessons and track progress.

## 3. Problem Statement
Learning content is scattered; learners need structured courses with progress and teachers need simple publishing.

## 4. Proposed Solution
A content platform: course/lesson CRUD, enrollment, progress tracking and a learner dashboard.

## 5. Project Objectives
- Create courses and lessons
- Enroll and complete lessons
- Track per-learner progress
- Show dashboards

## 6. Features
Core: courses, lessons (markdown), enrollment, progress.
Advanced: quizzes, lesson ordering.
Optional: comments.
Future: certificates, analytics.

## 7. User Flow
Browse courses → Enroll → Lesson list → Complete lessons → Progress % → Dashboard

## 8. System Architecture
\`\`\`
Frontend → API → DB (courses, enrollments, progress) + S3 (media)
\`\`\`

## 9. Component Architecture
CourseCatalog, CourseDetail, LessonViewer, ProgressTracker, Dashboard.

## 10. Technology Stack
React — rich lesson UI. FastAPI — content APIs. PostgreSQL — relational content + progress. S3 — media.

## 11. Alternative Stacks
Recommended: React + FastAPI. Alternative: Next.js + MDX content. Production: CMS integration, CDN.

## 12. Database Architecture
courses (id, author_id, title); lessons (id, course_id FK, title, content, position); enrollments (user_id, course_id, PK both); lesson_progress (enrollment_id, lesson_id, completed, PK both).

## 13. ER Diagram
\`\`\`
COURSES 1 ──── * LESSONS
USERS * ──── * COURSES (enrollments)
ENROLLMENTS 1 ──── * LESSON_PROGRESS
\`\`\`

## 14. API Architecture
GET /api/courses · POST /api/courses · POST /api/courses/:id/enroll · POST /api/lessons/:id/complete · GET /api/me/progress.

## 15. AI Architecture
Optional later: AI-generated quiz questions per lesson.

## 16. Data Flow
Enroll → progress writes → dashboard aggregates per course.

## 17. Folder Structure
backend/{courses,lessons,enrollments,api} · frontend/src/{pages,components,services} · tests.

## 18. Development Roadmap
Phase 1: schema. Phase 2: course APIs. Phase 3: enrollment + progress. Phase 4: lesson UI. Phase 5: dashboards. Phase 6: tests + deploy.

## 19. Task Breakdown
- [ ] Design schema
- [ ] Course CRUD API
- [ ] Lesson API with ordering
- [ ] Enrollment API
- [ ] Progress tracking
- [ ] Lesson viewer UI
- [ ] Dashboard UI
- [ ] Deploy

## 20. Build Order
Content model → enrollment → progress → UI.

## 21. Prerequisites
Required: REST, SQL, React. Recommended: auth.

## 22. Skill Map
EdTech → content modeling → progress tracking → dashboards.

## 23. Career Relevance
Full Stack Engineer. Skills: data modeling, REST, React, auth.

## 24. Deployment Architecture
Frontend + API + Postgres + S3/CDN. Env: DATABASE_URL, S3 keys.

## 25. Security Architecture
Author-only course edits, role checks (teacher/learner), validate enrollment before progress writes.

## 26. Testing Strategy
Unit: progress math. Integration: enroll → complete → progress. API: permissions.

## 27. Cost & Complexity
Development: Medium. Infrastructure: Low-Medium. API cost: none.

## 28. Difficulty & Scale
Intermediate · Medium project.

## 29. MVP Definition
MVP: courses + lessons + progress %. V2: quizzes, ordering. V3: comments, analytics. Production: certificates, CMS, CDN.

## 30. Future Improvements
AI quizzes, spaced repetition, certificates, analytics.

## 31. Documentation Blueprint
README, schema, API reference, content authoring guide.

## 32. Architecture Decisions
Decision: relational schema — progress is inherently relational. Alternatives: document DB. Tradeoff: schema rigidity vs flexibility.`},{id:"ml-prediction",title:"ML Prediction System",description:"Train a model on real data and serve predictions with an evaluation story.",idea:"A prediction system (e.g., house price or churn) with training, evaluation, and an API that serves live predictions.",difficulty:"beginner",domain:"ML",stack:["Python","scikit-learn","Pandas","FastAPI"],careers:["ML Engineer","Data Scientist"],doc:`## 1. Project Title
ML Prediction System

## 2. Project Summary
Train a regression/classification model on a real dataset, evaluate it honestly, and serve predictions through an API with a small input form.

## 3. Problem Statement
Decisions like pricing or churn risk are guesses without data. A trained model turns historical data into predictions.

## 4. Proposed Solution
A standard ML pipeline: clean data → train (scikit-learn) → evaluate → persist model → FastAPI endpoint → web form.

## 5. Project Objectives
- Clean and explore a dataset
- Train a baseline + tuned model
- Report honest metrics
- Serve predictions

## 6. Features
Core: train script, evaluation report, predict endpoint, web form.
Advanced: feature importance, model versioning.
Optional: retraining command.
Future: scheduled retraining, drift monitoring.

## 7. User Flow
Form inputs → API → model.predict → prediction + confidence

## 8. System Architecture
\`\`\`
Frontend form → API (FastAPI) → persisted model (joblib) → prediction
\`\`\`

## 9. Component Architecture
DataLoader, Preprocessor, Trainer, Evaluator, ModelRegistry, PredictService.

## 10. Technology Stack
scikit-learn — battle-tested classic ML. Pandas — data. joblib — model persistence. FastAPI — serving. React — form.

## 11. Alternative Stacks
Recommended: scikit-learn. Alternative: XGBoost/LightGBM for tabular. Production: MLflow for tracking, feature store later.

## 12. Database Architecture
predictions (id, features jsonb, prediction, created_at) — optional audit log.

## 13. ER Diagram
Single audit table is sufficient.

## 14. API Architecture
POST /api/predict (features → prediction) · GET /api/model/info (metrics, features).

## 15. AI Architecture
Features → preprocessing (same as training) → model → prediction. Never drift from training-time preprocessing.

## 16. Data Flow
Input → validate → transform → predict → return {prediction, confidence, features}.

## 17. Folder Structure
ml/{data,features,train,eval} · backend/{api,services} · frontend/src · notebooks.

## 18. Development Roadmap
Phase 1: dataset. Phase 2: EDA. Phase 3: baseline. Phase 4: tuning + eval. Phase 5: persist + API. Phase 6: UI. Phase 7: tests + deploy.

## 19. Task Breakdown
- [ ] Load + clean dataset
- [ ] EDA notebook
- [ ] Baseline model
- [ ] Tune + evaluate
- [ ] Persist model
- [ ] Predict API
- [ ] Prediction form
- [ ] Deploy

## 20. Build Order
Evaluate honestly before serving — a bad model served well is still bad.

## 21. Prerequisites
Required: Python, pandas. Recommended: scikit-learn, basic statistics.

## 22. Skill Map
ML → data prep → modeling → evaluation → serving.

## 23. Career Relevance
ML Engineer, Data Scientist. Skills: scikit-learn, evaluation, API serving.

## 24. Deployment Architecture
API + model file on a small server. Env: MODEL_PATH. Load model once at startup.

## 25. Security Architecture
Validate input ranges/types, rate-limit predict, sanitize error messages.

## 26. Testing Strategy
Unit: preprocessing consistency. Eval: RMSE/accuracy on holdout. API: predict endpoint golden tests.

## 27. Cost & Complexity
Development: Low-Medium. Infrastructure: Low. API cost: none.

## 28. Difficulty & Scale
Beginner · Mini-to-Small project.

## 29. MVP Definition
MVP: train → evaluate → predict via API. V2: web form + feature importance. V3: model registry. Production: retraining pipeline, drift monitoring.

## 30. Future Improvements
XGBoost, hyperparameter search, retraining automation, drift alerts.

## 31. Documentation Blueprint
README, data description, model card (metrics, features, limitations), API docs.

## 32. Architecture Decisions
Decision: scikit-learn over deep learning for tabular — simpler, explainable. Alternatives: XGBoost, PyTorch. Tradeoff: ceiling vs complexity.`},{id:"robotics-sim",title:"Robotics Control Simulator",description:"Forward kinematics and PID control visualized in a browser.",idea:"A browser-based robot arm simulator demonstrating forward kinematics and a PID controller.",difficulty:"advanced",domain:"Robotics",stack:["React","Three.js","TypeScript","math"],careers:["Robotics Engineer","Software Engineer"],doc:`## 1. Project Title
Robotics Control Simulator

## 2. Project Summary
A 3D robot arm in the browser: drag sliders for joint angles (forward kinematics), then switch to PID control that moves the end effector to a target.

## 3. Problem Statement
Robotics math (kinematics, control) is abstract on paper. Learners need an interactive playground to see the math move.

## 4. Proposed Solution
A client-side simulator: forward kinematics from DH parameters, a visual target, and a PID loop closing on joint angles.

## 5. Project Objectives
- Render a 3D arm with real geometry
- Compute end effector pose from joint angles
- Implement PID on joints
- Visualize trajectories

## 6. Features
Core: 3D arm, joint sliders, FK readout, target + PID.
Advanced: workspace visualization, path following.
Optional: inverse kinematics.
Future: dynamics, obstacles.

## 7. User Flow
Open sim → Drag joints → FK updates → Enable PID → End effector homes to target

## 8. System Architecture
\`\`\`
UI sliders → FK math (matrices) → Three.js render
Target → PID loop → joint velocities → FK → render
\`\`\`

## 9. Component Architecture
ArmModel, ForwardKinematics, PidController, SceneRenderer, ControlPanel.

## 10. Technology Stack
Three.js + React — 3D in the browser. TypeScript — safety for math. Plain matrix math — learn, don't abstract away.

## 11. Alternative Stacks
Recommended: React + Three.js. Alternative: Unity/WebGL. Beginner: 2D canvas arm first.

## 12. Database Architecture
None — client-side. Optional: saved configurations in localStorage.

## 13. ER Diagram
N/A.

## 14. API Architecture
None — fully client-side.

## 15. AI Architecture
None required. Optional: an LLM explaining "why did the arm move that way".

## 16. Data Flow
θ (sliders) → T = Π(rotation × translation) → end effector → render.

## 17. Folder Structure
src/{kinematics,control,render,ui} · tests (math) · README.

## 18. Development Roadmap
Phase 1: 3D scene. Phase 2: FK math + tests. Phase 3: sliders. Phase 4: PID. Phase 5: path mode. Phase 6: polish.

## 19. Task Breakdown
- [ ] Render arm meshes
- [ ] Implement FK matrices
- [ ] Test FK against known poses
- [ ] Joint sliders
- [ ] PID controller
- [ ] Target + homing mode
- [ ] Path playback
- [ ] Polish UI

## 20. Build Order
FK math before control — PID can't help if the model is wrong.

## 21. Prerequisites
Required: JavaScript, linear algebra basics. Recommended: Three.js, control theory basics.

## 22. Skill Map
Robotics → kinematics → matrix math → PID → 3D rendering.

## 23. Career Relevance
Robotics Engineer, Software Engineer. Skills: kinematics, PID, Three.js, TypeScript.

## 24. Deployment Architecture
Static site (Vite build) on any CDN. No server needed.

## 25. Security Architecture
N/A — client-side; sanitize any user-provided configs.

## 26. Testing Strategy
Unit: FK outputs vs analytic solutions for 1-2 joint cases. UI: manual scenario checks.

## 27. Cost & Complexity
Development: Medium. Infrastructure: none. API cost: none.

## 28. Difficulty & Scale
Advanced · Small project.

## 29. MVP Definition
MVP: 2-link arm + FK + sliders. V2: PID + target. V3: workspace + path. Production: IK, dynamics, sharing configs.

## 30. Future Improvements
Inverse kinematics, dynamics, obstacle avoidance, config sharing.

## 31. Documentation Blueprint
README, math derivation (DH params), control tuning guide.

## 32. Architecture Decisions
Decision: client-side Three.js — instant, no backend. Alternatives: Python + WebSocket. Tradeoff: browser limits vs real-time server cost.`}];function P(e){return b.find(t=>t.id===e)}const d={"aerospace-engineer":"Aerospace Engineer","agricultural-engineer":"Agricultural Engineer","ai-agent-developer":"AI Agent Developer","ai-engineer":"AI Engineer","ai-product-engineer":"AI Product Engineer","analytics-engineer":"Analytics Engineer","android-developer":"Android Developer","application-security-engineer":"Application Security Engineer","ar-vr-developer":"AR/VR Developer",architect:"Architect","automation-tester":"Automation Tester","automobile-engineer":"Automobile Engineer","backend-developer":"Backend Developer","bi-developer":"BI Developer","biomedical-engineer":"Biomedical Engineer",biotechnologist:"Biotechnologist","blockchain-developer":"Blockchain Developer","business-analyst":"Business Analyst","chemical-engineer":"Chemical Engineer","civil-engineer":"Civil Engineer","cloud-architect":"Cloud Architect","cloud-engineer":"Cloud Engineer","cloud-security-engineer":"Cloud Security Engineer","computer-engineer":"Computer Engineer","computer-science-engineer":"Computer Science Engineering","computer-vision-engineer":"Computer Vision Engineer","cybersecurity-analyst":"Cybersecurity Analyst","data-analyst":"Data Analyst","data-engineer":"Data Engineer","data-scientist":"Data Scientist","data-visualization-specialist":"Data Visualization Specialist","database-administrator":"Database Administrator","database-engineer":"Database Engineer","deep-learning-engineer":"Deep Learning Engineer","desktop-app-developer":"Desktop Application Developer","devops-engineer":"DevOps Engineer","digital-forensics-analyst":"Digital Forensics Analyst","electrical-electronics-engineer":"Electrical & Electronics Engineer","electrical-engineer":"Electrical Engineer","electronics-communication-engineer":"Electronics & Communication Engineer","electronics-engineer":"Electronics Engineer","embedded-engineer":"Embedded Engineer","embedded-linux-engineer":"Embedded Linux Engineer","embedded-systems-engineer":"Embedded Systems Engineer","engineering-manager":"Engineering Manager","environmental-engineer":"Environmental Engineer","erp-consultant":"ERP Consultant","ethical-hacker":"Ethical Hacker","firmware-developer":"Firmware Developer","firmware-engineer":"Firmware Engineer","flutter-developer":"Flutter Developer","frontend-developer":"Frontend Developer","full-stack-developer":"Full Stack Developer","game-developer":"Game Developer","game-programmer":"Game Programmer","graphics-programmer":"Graphics Programmer","industrial-engineer":"Industrial Engineer","information-technology":"Information Technology","instrumentation-engineer":"Instrumentation Engineer","interaction-designer":"Interaction Designer","ios-developer":"iOS Developer","iot-engineer":"IoT Engineer","kubernetes-engineer":"Kubernetes Engineer","linux-administrator":"Linux Administrator","machine-learning-engineer":"Machine Learning Engineer","malware-analyst":"Malware Analyst","manual-tester":"Manual Tester","manufacturing-engineer":"Manufacturing Engineer","marine-engineer":"Marine Engineer","materials-engineer":"Materials Engineer","mechanical-engineer":"Mechanical Engineer","mechatronics-engineer":"Mechatronics Engineer","metallurgical-engineer":"Metallurgical Engineer","mining-engineer":"Mining Engineer","mlops-engineer":"MLOps Engineer","mobile-app-developer":"Mobile App Developer","network-engineer":"Network Engineer","nlp-engineer":"NLP Engineer","no-code-developer":"No-Code Developer","penetration-tester":"Penetration Tester","performance-test-engineer":"Performance Test Engineer","petroleum-engineer":"Petroleum Engineer","platform-engineer":"Platform Engineer","power-bi-developer":"Power BI Developer","power-systems-engineer":"Power Systems Engineer","product-designer":"Product Designer","product-manager":"Product Manager","project-manager":"Project Manager","prompt-engineer":"Prompt Engineer","qa-engineer":"QA Engineer","quantum-computing":"Quantum Computing Engineer","react-native-developer":"React Native Developer","research-scientist":"Research Scientist","robotics-engineer":"Robotics Engineer","robotics-software-engineer":"Robotics Software Engineer","salesforce-developer":"Salesforce Developer","sap-consultant":"SAP Consultant","security-engineer":"Security Engineer","site-reliability-engineer":"Site Reliability Engineer","smart-contract-engineer":"Smart Contract Engineer","soc-analyst":"SOC Analyst","software-engineer":"Software Engineer","solutions-architect":"Solutions Architect","systems-engineer":"Systems Engineer","technical-writer":"Technical Writer","ui-designer":"UI Designer","ui-ux-designer":"UI/UX Designer","unity-developer":"Unity Developer","unreal-engine-developer":"Unreal Engine Developer","ux-designer":"UX Designer","vlsi-engineer":"VLSI Engineer","web3-developer":"Web3 Developer","wordpress-developer":"WordPress Developer"},u={"after-effects":"After Effects","ai-agents":"AI Agents",angular:"Angular",ansible:"Ansible",ansys:"ANSYS",arcgis:"ArcGIS","aspnet-core":"ASP.NET Core",autocad:"AutoCAD",aws:"AWS",azure:"Azure",bash:"Bash",blender:"Blender",bootstrap:"Bootstrap","bug-bounty":"Bug Bounty",c:"C",canva:"Canva",catia:"CATIA","ci-cd":"CI/CD",confluence:"Confluence",cpp:"C++",creo:"Creo (Pro/E)",cryptography:"Cryptography",csharp:"C#",css:"CSS",dart:"Dart","davinci-resolve":"DaVinci Resolve","deep-learning":"Deep Learning","digital-forensics":"Digital Forensics",django:"Django",docker:"Docker",etabs:"ETABS","ethical-hacking":"Ethical Hacking",excel:"Microsoft Excel",expressjs:"Express.js",fastapi:"FastAPI",figma:"Figma",firebase:"Firebase",flask:"Flask","fusion-360":"Fusion 360","generative-ai":"Generative AI",git:"Git",github:"GitHub",gitlab:"GitLab",golang:"Go","google-cloud":"Google Cloud","google-sheets":"Google Sheets",graphql:"GraphQL",html:"HTML",illustrator:"Adobe Illustrator",java:"Java",javascript:"JavaScript",jenkins:"Jenkins",jira:"Jira",kotlin:"Kotlin",kubernetes:"Kubernetes",labview:"LabVIEW",langchain:"LangChain",linux:"Linux","llm-development":"LLM Development","machine-learning":"Machine Learning","malware-analysis":"Malware Analysis",matlab:"MATLAB",matplotlib:"Matplotlib",mlops:"MLOps",mongodb:"MongoDB",mysql:"MySQL",nestjs:"NestJS",networking:"Networking",nextjs:"Next.js",nlp:"NLP",nodejs:"Node.js",notion:"Notion",numpy:"NumPy",nuxtjs:"Nuxt.js",opencv:"OpenCV","oracle-database":"Oracle Database",owasp:"OWASP",pandas:"Pandas","penetration-testing":"Penetration Testing",perl:"Perl",photoshop:"Adobe Photoshop",php:"PHP","plc-programming":"PLC Programming",postgresql:"PostgreSQL",powerpoint:"Microsoft PowerPoint","premiere-pro":"Premiere Pro","prompt-engineering":"Prompt Engineering",python:"Python","python-data-science":"Python for Data Science",pytorch:"PyTorch",qgis:"QGIS",r:"R",react:"React",redis:"Redis","rest-apis":"REST APIs","reverse-engineering":"Reverse Engineering",revit:"Revit",ruby:"Ruby",rust:"Rust",sass:"Sass",scada:"SCADA",scala:"Scala","scikit-learn":"Scikit-learn",seaborn:"Seaborn",simulink:"Simulink",sketchup:"SketchUp",solidworks:"SolidWorks","spring-boot":"Spring Boot",sql:"SQL",sqlite:"SQLite","staad-pro":"STAAD Pro",supabase:"Supabase",svelte:"Svelte",swift:"Swift","tailwind-css":"Tailwind CSS",tensorflow:"TensorFlow",terraform:"Terraform",trello:"Trello",typescript:"TypeScript","vector-databases":"Vector Databases",vue:"Vue","web-security":"Web Security",word:"Microsoft Word"},w=new Set(Object.keys(d)),I=new Set(Object.keys(u)),D=["beginner","intermediate","advanced","expert"],T={fundamental:"Fundamental",integration:"Integration","real-world":"Real-World",industry:"Industry",capstone:"Capstone",research:"Research","system-design":"System Design",portfolio:"Portfolio",interview:"Interview",simulation:"Simulation"};function C(e){if(e.doc)return e.doc;if(e.templateId){const t=P(e.templateId);if(t)return t.doc}return""}function l(e){return s.find(t=>t.slug===e)}const S=new Set(["and","the","for","with","your","from","that","this","build","building","using","use","app","application","system","project","web","based","learn"]);function R(e={}){const t=(e.query??"").toLowerCase().trim(),i=t.split(/\s+/).filter(a=>a.length>2&&!S.has(a));let r=s.filter(a=>{if(e.career&&!a.careerIds.includes(e.career)||e.skill&&!a.roadmapSkillIds.includes(e.skill)||e.difficulty&&e.difficulty!=="all"&&a.difficulty!==e.difficulty||e.technology&&!a.stack.some(o=>o.toLowerCase()===e.technology.toLowerCase())||e.domain&&a.domain!==e.domain||e.projectType&&e.projectType!=="all"&&a.projectType!==e.projectType)return!1;if(!t)return!0;const n=[a.title,a.description,a.domain,a.category,...a.skills,...a.stack,...a.tags].join(" ").toLowerCase();return i.every(o=>n.includes(o))});return i.length&&(r=[...r].sort((a,n)=>{const o=c=>(c.title.toLowerCase().includes(t)?4:0)+(c.description.toLowerCase().includes(t)?2:0)+(c.tags.some(p=>p.toLowerCase().includes(t))?1:0);return o(n)-o(a)})),r}function L(e){return s.filter(t=>t.careerIds.includes(e))}function E(e){return s.filter(t=>t.roadmapSkillIds.includes(e))}function M(){return s.filter(e=>e.featured)}function x(){const e=new Map;for(const t of s)for(const i of t.careerIds){let r=e.get(i);r||(r={slug:i,title:d[i]??i,total:0,beginner:0,intermediate:0,advanced:0,expert:0,capstone:0},e.set(i,r)),r.total+=1,r[t.difficulty]+=1,t.projectType==="capstone"&&(r.capstone+=1)}return[...e.values()].sort((t,i)=>i.total-t.total)}function B(){const e=new Map;for(const t of s)for(const i of t.roadmapSkillIds){const r=e.get(i)??{slug:i,title:u[i]??i,total:0};r.total+=1,e.set(i,r)}return[...e.values()].sort((t,i)=>i.total-t.total)}function j(){return[...new Set(s.map(e=>e.domain))].sort()}function F(){return[...new Set(s.map(e=>e.projectType))]}function q(){const e=new Set;for(const t of s)for(const i of t.stack)e.add(i);return[...e].sort((t,i)=>t.localeCompare(i))}function A(e,t=4){const i=l(e);return i?s.filter(a=>a.slug!==e).map(a=>{const n=a.careerIds.filter(c=>i.careerIds.includes(c)).length,o=a.roadmapSkillIds.filter(c=>i.roadmapSkillIds.includes(c)).length;return{p:a,score:n*3+o}}).filter(a=>a.score>0).sort((a,n)=>n.score-a.score).slice(0,t).map(a=>a.p):[]}function O(e){const t=l(e);if(!t)return[];const i=(t.nextSlugs??[]).map(l).filter(r=>!!r);return i.length?i:A(e,3)}function U(e){const t=l(e);if(!t)return[];const i=(t.prerequisiteSlugs??[]).map(l).filter(r=>!!r);return i.length?i:s.filter(r=>r.slug!==e&&r.difficulty==="beginner").map(r=>({p:r,score:r.roadmapSkillIds.filter(a=>t.roadmapSkillIds.includes(a)).length})).filter(r=>r.score>0).sort((r,a)=>a.score-r.score).slice(0,3).map(r=>r.p)}export{d as C,D,T as P,u as S,j as a,F as b,x as c,C as d,q as e,M as f,l as g,R as h,s as i,b as j,k,w as l,I as m,O as n,L as o,U as p,E as q,A as r,B as s};
