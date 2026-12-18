export interface Citation {
  chunk_id: string;
  chapter_title: string;
  section_title: string;
  url_fragment: string;
  relevance_score: number;
}

export interface ChatTurn {
  id: string;
  query: string;
  answer: string;
  citations: Citation[];
  scope: 'global' | 'selected_text';
  timestamp: string;
  /** Where the answer came from: the live RAG backend or the built-in local index. */
  grounding?: 'live' | 'local';
}

export interface ChatSession {
  id: string;
  title: string;
  created_at: string;
  updated_at: string;
  turns: ChatTurn[];
}
