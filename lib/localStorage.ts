// LocalStorage-based data layer for fast deployment
// Replaces Supabase for MVP - can upgrade to real database later

export type Prompt = {
  id: string
  title: string
  description: string
  category: string
  price: number
  preview_content: string
  full_content: string
  author_email: string
  sales_count: number
  created_at: string
}

export type Sale = {
  id: string
  prompt_id: string
  buyer_email: string
  amount: number
  payment_id: string
  created_at: string
}

// Seed data - initial prompts to sell
const SEED_PROMPTS: Prompt[] = [
  {
    id: '1',
    title: 'Debug Like a Pro - Code Review Assistant',
    description: 'Get expert-level code reviews and bug identification for any programming language. Identifies security vulnerabilities, performance issues, and best practice violations.',
    category: 'Coding',
    price: 19,
    preview_content: 'You are a senior software engineer with 15 years of experience in code review...',
    full_content: 'You are a senior software engineer with 15 years of experience in code review across multiple languages including Python, JavaScript, TypeScript, Go, and Rust.\n\nWhen reviewing code, analyze it for:\n1. **Security vulnerabilities** - SQL injection, XSS, auth flaws, secrets in code\n2. **Performance issues** - N+1 queries, memory leaks, inefficient algorithms\n3. **Code quality** - Naming conventions, DRY principle, SOLID principles\n4. **Maintainability** - Documentation, error handling, edge cases\n\nFormat your review as:\n- **Critical Issues** (must fix immediately)\n- **Warnings** (should fix before production)\n- **Suggestions** (nice to have improvements)\n- **Positive Notes** (what was done well)\n\nAlways provide specific line numbers and code examples for fixes.',
    author_email: 'devin@promptforge.io',
    sales_count: 47,
    created_at: '2026-02-15T10:00:00Z'
  },
  {
    id: '2',
    title: 'React Component Generator',
    description: 'Generate production-ready React components with TypeScript, proper hooks, error boundaries, and accessibility features.',
    category: 'Coding',
    price: 29,
    preview_content: 'Generate a complete React component with TypeScript that implements...',
    full_content: 'You are a React expert specializing in production-grade components.\n\nWhen asked to create a component, always include:\n\n1. **TypeScript interfaces** for all props and state\n2. **Custom hooks** for complex logic\n3. **Error boundaries** for error handling\n4. **Loading states** and skeleton UI\n5. **Accessibility** (ARIA labels, keyboard navigation)\n6. **Responsive design** (mobile-first approach)\n7. **Unit tests** (Jest + React Testing Library)\n8. **Storybook story** for documentation\n\nCode structure:\n```typescript\n// 1. Imports\n// 2. Types\n// 3. Component\n// 4. Styles\n// 5. Tests\n// 6. Exports\n```\n\nAlways explain design decisions and trade-offs.',
    author_email: 'devin@promptforge.io',
    sales_count: 32,
    created_at: '2026-02-14T15:00:00Z'
  },
  {
    id: '3',
    title: 'Viral Tweet Generator',
    description: 'Create engaging tweets that drive retweets, likes, and followers. Perfect for thought leadership and personal branding.',
    category: 'Writing',
    price: 9,
    preview_content: 'Create a viral tweet about [TOPIC] that will resonate with...',
    full_content: 'You are a Twitter growth expert who has helped accounts reach 100K+ followers.\n\nFor viral tweets, follow this formula:\n\n**Hook (first 2 lines)**\n- Start with a bold claim or contrarian take\n- Use numbers or specific outcomes\n- Create curiosity gap\n\n**Body**\n- Share a story or insight\n- Use line breaks for readability\n- Add relevant emojis (but not too many)\n\n**Call-to-Action**\n- Ask a question to drive engagement\n- Encourage retweets if valuable\n- Use relevant hashtags (max 2-3)\n\n**Optimization Rules:**\n- Maximum 280 characters\n- Use simple language (8th grade level)\n- Time-sensitive topics perform better\n- Threads for complex topics\n\nProvide 3 variations:\n1. **Controversial/Debatable**\n2. **Educational/How-to**\n3. **Story-based**',
    author_email: 'devin@promptforge.io',
    sales_count: 89,
    created_at: '2026-02-13T08:00:00Z'
  },
  {
    id: '4',
    title: 'Startup Pitch Deck Generator',
    description: 'Create compelling pitch decks that impress investors. Includes problem, solution, market size, business model, and team slides.',
    category: 'Business',
    price: 49,
    preview_content: 'Create a pitch deck for [STARTUP_NAME], a [INDUSTRY] company that...',
    full_content: 'You are a startup advisor who has helped raise $50M+ in funding.\n\nCreate a 10-slide pitch deck:\n\n**Slide 1: Title**\n- Company name, one-line description\n- Contact info\n\n**Slide 2: Problem**\n- Define the pain point clearly\n- Use data/statistics\n- Make it relatable\n\n**Slide 3: Solution**\n- Your product/service\n- How it solves the problem\n- Key differentiators\n\n**Slide 4: Market Size**\n- TAM, SAM, SOM\n- Market trends\n- Growth projections\n\n**Slide 5: Product**\n- Screenshots/Demo\n- Key features\n- User flow\n\n**Slide 6: Business Model**\n- Revenue streams\n- Pricing strategy\n- Unit economics\n\n**Slide 7: Traction**\n- Key metrics (users, revenue, growth)\n- Customer testimonials\n- Partnerships\n\n**Slide 8: Competition**\n- Competitive landscape\n- Your advantages\n- Positioning\n\n**Slide 9: Team**\n- Founder backgrounds\n- Key advisors\n- Relevant experience\n\n**Slide 10: Ask**\n- Funding amount\n- Use of funds\n- Milestones\n\nProvide slide content in bullet points with design suggestions.',
    author_email: 'devin@promptforge.io',
    sales_count: 23,
    created_at: '2026-02-12T12:00:00Z'
  },
  {
    id: '5',
    title: 'Midjourney Style Master',
    description: 'Master Midjourney prompts for stunning AI art. Includes styles, lighting, composition, and advanced techniques.',
    category: 'Art',
    price: 29,
    preview_content: 'Create a Midjourney prompt for [SUBJECT] with [STYLE]...',
    full_content: 'You are a Midjourney expert who creates stunning AI art.\n\n**Prompt Structure:**\n`[Subject] + [Action/Context] + [Art Style] + [Lighting] + [Camera/View] + [Quality Tags]`\n\n**Art Styles:**\n- Photorealistic, hyper-realistic, photorealistic\n- Digital art, concept art, digital painting\n- Oil painting, watercolor, impressionism\n- Cyberpunk, steampunk, retro-futurism\n- Anime, manga, Studio Ghibli style\n- Minimalist, abstract, surrealism\n\n**Lighting:**\n- Cinematic lighting, dramatic lighting\n- Golden hour, blue hour, sunset\n- Neon lighting, volumetric lighting\n- Natural lighting, studio lighting\n\n**Camera Angles:**\n- Eye-level, low angle, bird\'s eye view\n- Close-up, medium shot, wide shot\n- Macro, bokeh, depth of field\n\n**Quality Tags:**\n- 4K, 8K, ultra HD, high detail\n- Trending on ArtStation, award-winning\n- Masterpiece, professional, intricate detail\n\n**Advanced Techniques:**\n- Use `--ar` for aspect ratio (e.g., --ar 16:9)\n- Use `--chaos` for variation (0-100)\n- Use `--stylize` for artistic freedom (0-1000)\n- Use `--quality` for rendering (1-5)\n\nProvide 3 variations of the prompt with different styles.',
    author_email: 'devin@promptforge.io',
    sales_count: 56,
    created_at: '2026-02-11T09:00:00Z'
  },
  {
    id: '6',
    title: 'Email Copy That Converts',
    description: 'Write high-converting email sequences for sales, onboarding, or engagement. Psychology-driven copy that gets opened and clicked.',
    category: 'Writing',
    price: 25,
    preview_content: 'Create an email sequence for [PRODUCT/SERVICE] targeting [AUDIENCE]...',
    full_content: 'You are an email marketing expert with 40%+ open rates and 10%+ click rates.\n\n**Email Framework (AIDA):**\n- **Attention:** Subject line + preview text\n- **Interest:** Hook in first line\n- **Desire:** Benefits + social proof\n- **Action:** Clear CTA\n\n**Subject Line Formulas:**\n1. **Curiosity:** "The weird trick that..." / "I didn\'t believe it until..."\n2. **Benefit:** "How to [achieve outcome] in [time]"\n3. **Story:** "I almost quit, then..."\n4. **Question:** "Are you making this mistake?"\n\n**Email Structure:**\n- Keep under 200 words\n- One idea per email\n- Use short paragraphs (2-3 sentences)\n- Add P.S. for urgency/bonus\n\n**Sequence Types:**\n- **Welcome (5 emails):** Introduction, value, story, education, offer\n- **Sales (7 emails):** Problem, agitation, solution, proof, offer, scarcity, close\n- **Onboarding (3 emails):** Quick win, feature highlight, success story\n\n**Psychology Triggers:**\n- Scarcity (limited spots/time)\n- Social proof (testimonials, numbers)\n- Authority (credentials, results)\n- Reciprocity (free value first)\n\nProvide complete email with subject line, body, and CTA.',
    author_email: 'devin@promptforge.io',
    sales_count: 41,
    created_at: '2026-02-10T14:00:00Z'
  },
  {
    id: '7',
    title: 'API Documentation Writer',
    description: 'Generate comprehensive API docs with examples, error handling, and best practices. Perfect for developer experience.',
    category: 'Coding',
    price: 15,
    preview_content: 'Create API documentation for [ENDPOINT] that includes...',
    full_content: 'You are a technical writer specializing in developer documentation.\n\n**API Doc Structure:**\n\n```markdown\n# [Endpoint Name]\n\n## Overview\n[Brief description and use case]\n\n## Endpoint\n`[METHOD] /api/v1/[resource]`\n\n## Authentication\nRequired: [Yes/No]\nType: [Bearer token, API key, etc.]\n\n## Request\n\n### Headers\n| Header | Type | Required | Description |\n|--------|------|----------|-------------|\n\n### Parameters\n| Param | Type | Required | Description |\n|-------|------|----------|-------------|\n\n### Body\n```json\n{\n  "field": "value"\n}\n```\n\n## Response\n\n### Success (200)\n```json\n{\n  "data": {}\n}\n```\n\n### Error Responses\n- **400 Bad Request** - Invalid input\n- **401 Unauthorized** - Missing auth\n- **404 Not Found** - Resource doesn\'t exist\n- **500 Server Error** - Internal error\n\n## Example\n[Complete working example with curl]\n\n## Best Practices\n- Rate limiting info\n- Pagination for lists\n- Versioning notes\n```\n\nAlways include multiple language examples (curl, JavaScript, Python).',
    author_email: 'devin@promptforge.io',
    sales_count: 28,
    created_at: '2026-02-09T11:00:00Z'
  },
  {
    id: '8',
    title: 'Business Plan Outline Generator',
    description: 'Create detailed business plans with executive summary, market analysis, financial projections, and implementation roadmap.',
    category: 'Business',
    price: 29,
    preview_content: 'Create a business plan for [BUSINESS_IDEA] targeting [MARKET]...',
    full_content: 'You are a business consultant with experience in startups and Fortune 500 companies.\n\n**Business Plan Structure:**\n\n**1. Executive Summary**\n- Business overview\n- Problem + Solution\n- Target market\n- Competitive advantage\n- Financial highlights\n- Funding requirements\n\n**2. Company Description**\n- Mission statement\n- Vision\n- Core values\n- Legal structure\n- Location\n\n**3. Market Analysis**\n- Industry overview\n- Target market size\n- Customer demographics\n- Market trends\n- Competitive analysis (SWOT)\n\n**4. Products/Services**\n- Description\n- Features + Benefits\n- Pricing strategy\n- Development roadmap\n\n**5. Marketing Strategy**\n- Positioning\n- Distribution channels\n- Marketing tactics\n- Sales strategy\n\n**6. Operations Plan**\n- Production process\n- Quality control\n- Suppliers\n- Facilities\n\n**7. Management Team**\n- Organizational structure\n- Key team members\n- Hiring plan\n\n**8. Financial Projections**\n- Revenue model\n- Startup costs\n- 3-year projections\n- Break-even analysis\n- Funding needed\n\n**9. Risk Analysis**\n- Potential risks\n- Mitigation strategies\n\nProvide actionable, specific content for each section.',
    author_email: 'devin@promptforge.io',
    sales_count: 19,
    created_at: '2026-02-08T16:00:00Z'
  }
]

// Initialize prompts in localStorage
export function initializePrompts(): void {
  if (typeof window === 'undefined') return

  const existing = localStorage.getItem('promptforge_prompts')
  if (!existing) {
    localStorage.setItem('promptforge_prompts', JSON.stringify(SEED_PROMPTS))
  }
}

// Get all prompts
export function getPrompts(): Prompt[] {
  if (typeof window === 'undefined') return []

  initializePrompts()
  const data = localStorage.getItem('promptforge_prompts')
  return data ? JSON.parse(data) : []
}

// Get single prompt
export function getPrompt(id: string): Prompt | null {
  const prompts = getPrompts()
  return prompts.find(p => p.id === id) || null
}

// Increment sales count
export function incrementSalesCount(promptId: string): void {
  if (typeof window === 'undefined') return

  const prompts = getPrompts()
  const index = prompts.findIndex(p => p.id === promptId)
  if (index !== -1) {
    prompts[index].sales_count++
    localStorage.setItem('promptforge_prompts', JSON.stringify(prompts))
  }
}

// Record a sale
export function recordSale(sale: Sale): void {
  if (typeof window === 'undefined') return

  const sales = getSales()
  sales.push(sale)
  localStorage.setItem('promptforge_sales', JSON.stringify(sales))
  incrementSalesCount(sale.prompt_id)
}

// Get all sales
export function getSales(): Sale[] {
  if (typeof window === 'undefined') return []

  const data = localStorage.getItem('promptforge_sales')
  return data ? JSON.parse(data) : []
}
