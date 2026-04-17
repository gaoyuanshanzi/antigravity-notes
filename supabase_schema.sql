-- Create the memos table
CREATE TABLE memos (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID DEFAULT auth.uid(), -- Placeholder for Auth, links to authenticated user
    parent_id UUID REFERENCES memos(id) ON DELETE CASCADE, -- Allows nested hierarchy
    title TEXT NOT NULL DEFAULT 'Untitled Memo',
    content TEXT,
    settings JSONB DEFAULT '{"fontFamily": "Inter", "fontSize": 16, "lineHeight": 1.5, "letterSpacing": 0}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE memos ENABLE ROW LEVEL SECURITY;

-- Create policies (For this placeholder, we'll allow all authenticated users, or you can use a fixed test UUID if not using strict auth yet)
-- To keep it simple for testing without full auth, we can create a permissive policy initially:
CREATE POLICY "Enable all operations for all users" ON memos FOR ALL USING (true) WITH CHECK (true);

-- Create a function and trigger to automatically update the updated_at column
CREATE OR REPLACE FUNCTION update_modified_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_memos_modtime
BEFORE UPDATE ON memos
FOR EACH ROW
EXECUTE FUNCTION update_modified_column();
