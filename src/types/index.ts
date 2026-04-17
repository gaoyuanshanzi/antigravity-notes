export interface MemoSettings {
  fontFamily: string;
  fontSize: number;
  lineHeight: number;
  letterSpacing: number;
}

export interface Memo {
  id: string;
  user_id?: string;
  parent_id: string | null;
  title: string;
  content: string;
  settings: MemoSettings;
  created_at: string;
  updated_at: string;
}

export type MemoTreeNode = Memo & { children: MemoTreeNode[] };
