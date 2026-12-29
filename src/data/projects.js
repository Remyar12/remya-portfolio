// Cards on the Projects section. github: add a public repo URL to show a button. image: e.g. '/images/rag.png' (put files in public/images).
export const projects = [
  {
    slug: 'intelligent-sql-agent', icon: 'database', title: 'Intelligent SQL Agent',
    summary: 'An agent built with LangGraph and FastAPI that turns natural-language questions into SQL, runs the queries, and returns insights and visualizations. Includes role-based access control, data masking and response streaming.',
    tech: ['Python', 'LangGraph', 'FastAPI', 'SQL', 'React'],
    github: '', image: '',
  },
  {
    slug: 'multimodal-conversational-agent', icon: 'mic', title: 'Multimodal Conversational Agent using RAG & LLMs',
    summary: 'A bilingual conversational AI system that accepts text and voice, using RAG, LLMs and FAISS for document retrieval. It generates text-based responses for text inputs and natural voice responses for voice inputs.',
    tech: ['Python', 'RAG', 'LLMs', 'FAISS', 'ASR', 'TTS'],
    github: '', image: '',
  },
  {
    slug: 'complaint-classification', icon: 'tags', title: 'SLM-Based Complaint Classification System',
    summary: 'A Qwen-powered small language model system that classifies complaints by department, category, issue and priority. It ensures accurate and efficient complaint handling.',
    tech: ['Python', 'Qwen', 'SLM', 'Streamlit'],
    github: '', image: '',
  },
  {
    slug: 'financial-policy-rag', icon: 'search', title: 'Financial Policy RAG Assistant',
    summary: 'A retrieval-augmented assistant that answers questions from insurance policy PDFs using only the retrieved text, and shows metadata like the file and page it relied on.',
    tech: ['Python', 'LangChain', 'ChromaDB', 'Sentence Transformers', 'Ollama', 'Qwen2.5 3B'],
    github: 'https://github.com/Remyar12/Financial_policy_RAG_project', image: '',
  },
  {
    slug: 'speaker-diarization', icon: 'audio', title: 'Speaker Diarization',
    summary: 'Finds who spoke when in an audio recording using the pyannote model, then cuts each speaker\'s audio into separate clips with pydub python library. It separates conversations into speaker-specific audio segments.',
    tech: ['Python', 'pyannote', 'pydub'],
    github: '', image: '',
  },
  {
    slug: 'youtube-comment-analysis', icon: 'chat', title: 'YouTube Comment Sentiment & Personality Analysis',
    summary: 'Analyses thousands of YouTube comments: classifies sentiment, scores personality traits (OCEAN) with an LLM, and summarises the reason behind negative comments in a Streamlit app.',
    tech: ['Python', 'Hugging Face Transformers', 'Mistral 7B Instruct', 'Streamlit', 'YouTube Data API'],
    github: 'https://github.com/Remyar12/Final_Project', image: '',
  },
]