-- Database Schema for PromptForge

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Prompts table
CREATE TABLE prompts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(50) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  preview_content TEXT,
  full_content TEXT NOT NULL,
  author_email VARCHAR(255),
  sales_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Sales table
CREATE TABLE sales (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  prompt_id UUID REFERENCES prompts(id) ON DELETE CASCADE,
  buyer_email VARCHAR(255) NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  stripe_payment_id VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create function to increment sales count
CREATE OR REPLACE FUNCTION increment_sales_count(prompt_id UUID)
RETURNS void AS $$
BEGIN
  UPDATE prompts
  SET sales_count = sales_count + 1
  WHERE id = prompt_id;
END;
$$ LANGUAGE plpgsql;

-- Create indexes for better query performance
CREATE INDEX idx_prompts_category ON prompts(category);
CREATE INDEX idx_prompts_created_at ON prompts(created_at DESC);
CREATE INDEX idx_sales_prompt_id ON sales(prompt_id);
CREATE INDEX idx_sales_buyer_email ON sales(buyer_email);

-- Row Level Security (RLS) policies
ALTER TABLE prompts ENABLE ROW LEVEL SECURITY;
ALTER TABLE sales ENABLE ROW LEVEL SECURITY;

-- Prompts are readable by everyone
CREATE POLICY "Prompts are viewable by everyone" ON prompts
  FOR SELECT USING (true);

-- Sales are readable only by the system (via service role)
CREATE POLICY "Sales are viewable by service role only" ON sales
  FOR SELECT USING (auth.role() = 'service_role');

-- Allow inserts from API (with service role)
CREATE POLICY "Service role can insert sales" ON sales
  FOR INSERT WITH CHECK (auth.role() = 'service_role');
