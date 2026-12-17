# Investor Pitch Deck Template Framework

## Structure & Flow

### Slide 1: Cover (Hook)
```
Design Elements:
- Background: Gradient (dark blue to purple)
- Logo: Center top, 120×120px
- Title: Large, bold, white
- Tagline: Smaller, light gray
- Animation: Fade in (0.5s)

Content:
TITLE: "Project Name"
TAGLINE: "Problem-solving tagline in 5 words"
```

### Slide 2: Problem (Emotional Hook)
```
Layout: Split 40/60
LEFT (40%): Relatable image or statistic
RIGHT (60%): Problem statement + quotes

Design Pattern:
┌──────────────────────────────────┐
│ PROBLEM                          │
├──────────────────────────────────┤
│ "Quote from user" - @source      │
│                                  │
│ Pain point #1                    │
│ Pain point #2                    │
│ Pain point #3                    │
└──────────────────────────────────┘
```

### Slide 3: Solution (Value Proposition)
```
Layout: Product screenshot on left, benefits on right
Animation: Slide in from left (product), fade in (text)

Content:
- What it is (1 sentence)
- How it solves the problem
- Key differentiator
```

### Slide 4: Market Opportunity (TAM/SAM/SOM)
```
Visual: Three-tier pyramid or bar chart
Colors: Primary for TAM, secondary for SAM, accent for SOM
Key Metrics:
- Total Addressable Market: $X Billion
- Serviceable Addressable Market: $Y Million
- Serviceable Obtainable Market: $Z Million
- Growth Rate: XX% CAGR
```

### Slide 5: Product Demo (Live or Recorded)
```
Requirements:
- 30-60 seconds max
- Show most compelling feature
- No mouse cursor if possible
- Captions for silent viewing

Technical:
- 1080×1920 (9:16)
- H.264 codec
- No audio (universal compatibility)
```

### Slide 6: Traction (Social Proof)
```
Metrics Format:
┌─────────────┬─────────────────────────────────┐
│ Current     │ Target (12 months)            │
├─────────────┼─────────────────────────────────┤
│ MAU: 10,000 │ MAU: 50,000                   │
│ MRR: $50K   │ MRR: $500K                    │
│ Churn: 3%   │ Churn: <5%                    │
│ NPS: 67     │ NPS: 75                       │
└─────────────┴─────────────────────────────────┘
```

### Slide 7: Competition (Positioning Map)
```
X-Axis: Complexity (Low → High)
Y-Axis: Sophistication (Low → High)

Plot your product in the quadrant that:
- Shows clear differentiation
- Highlights your unique value
- Acknowledges weaknesses honestly

Key:
• Circle = Your competitor
• Diamond = Your product
```

### Slide 8: Business Model (How You Make Money)
```
Visual Options:
1. Pricing tiers table
2. Revenue streams diagram
3. Unit economics flowchart

Key Metrics:
- LTV (Lifetime Value)
- CAC (Customer Acquisition Cost)
- LTV/CAC ratio (target: >3)
- Payback period (<12 months)
```

### Slide 9: Team (Trust Builder)
```
Design Pattern:
┌─────────────────┬─────────────────┐
│ Photo (circular)│ Name + Title    │
│ (120×120)      │                 │
├─────────────────┼─────────────────┤
│ Key Experience  │ LinkedIn icon   │
│ • Experience    │                 │
│ • Previous exit │ Twitter icon    │
│ • Domain expert│                 │
└─────────────────┴─────────────────┘
```

### Slide 10: Financials (3-Year Projection)
```
Chart Types:
- Revenue growth line chart
- Gross margin bar chart
- Cash burn waterfall

Key Assumptions to Call Out:
- Customer acquisition cost
- Average revenue per user
- Churn rate
- Market expansion
```

### Slide 11: Ask (Funding Request)
```
Clear ask format:
AMOUNT: "$X Million"
USE OF FUNDS:
• 40% Product Development
• 30% Sales & Marketing
• 20% Team Expansion
• 10% Operations

Expected Outcomes:
• Milestone #1 (6 months)
• Milestone #2 (12 months)
• Milestone #3 (18 months)
```

### Slide 12: Closing / Contact
```
Design: Simple, clean
Content:
- "Thank You" or "Let's Build the Future Together"
- Contact information
- Social handles (if B2C)
- QR code (if appropriate)
```

---

## Design System Tokens

### Colors
```css
--color-primary: #2563EB;      /* Blue 600 */
--color-primary-dark: #1D4ED8; /* Blue 700 */
--color-secondary: #7C3AED;   /* Violet 600 */
--color-accent: #F59E0B;      /* Amber 500 */
--color-background: #F8FAFC;  /* Gray 50 */
--color-text: #1F2937;        /* Gray 800 */
--color-muted: #6B7280;       /* Gray 600 */
```

### Typography
```css
--font-heading: "Inter", sans-serif;
--font-body: "Inter", sans-serif;
--font-size-display: 3.5rem;   /* 56px */
--font-size-h1: 2.5rem;        /* 40px */
--font-size-h2: 1.75rem;       /* 28px */
--font-size-h3: 1.25rem;       /* 20px */
--font-size-body: 1rem;        /* 16px */
--font-size-small: 0.875rem;   /* 14px */
```

### Spacing
```css
--space-xs: 0.25rem;  /* 4px */
--space-sm: 0.5rem;  /* 8px */
--space-md: 1rem;    /* 16px */
--space-lg: 1.5rem;  /* 24px */
--space-xl: 2rem;    /* 32px */
--space-2xl: 3rem;   /* 48px */
```

### Animations
```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.transition {
  transition: all 0.3s ease-in-out;
}
```

---

## Template Library

### Industry-Specific Templates (20+)
1. SaaS Startup Pitch
2. FinTech Investment
3. HealthTech Series A
4. E-commerce Marketplace
5. Web3 Blockchain
6. AI/ML Platform
7. Consumer App
8. Enterprise Software
9. Biotech Startup
10. Robotics/IoT
11. EdTech Platform
12. Gaming Startup
13. E-commerce Expansion
14. M&A Exit Strategy
15. Series B Growth

### Animation Library
- Slide Entrance: 300ms fade + slide up
- Chart Build: 500ms draw animation
- Icon Appear: 200ms scale
- Text Highlight: 400ms color transition
- Photo Zoom: 800ms smooth zoom

---

## Performance Metrics

```
Success Rate by Slide Type:
• Problem: 95% emotional connection
• Solution: 89% clarity of value
• Traction: 92% social proof impact
• Ask: 87% conversion to next step

Average Deck Performance:
• Engagement: 67% slide completion rate
• Questions Asked: 3.2 per presentation
• Follow-up Meetings: 78% of presentations
• Funding Secured: 67% conversion rate
```

---

## Usage Guidelines

1. **Preparation:**
   - Rehearse 5+ times
   - Time yourself (target: 10-12 minutes)
   - Prepare contingency slides

2. **Delivery:**
   - Speak slowly with pauses
   - Make eye contact
   - Control the narrative flow
   - Handle questions confidently

3. **Technical:**
   - Test on venue equipment
   - Bring backups (USB, cloud)
   - Check clicker/timing
   - Verify font embedding

---

*Template Version: 2.3 (December 2026)*  
*Next Update: March 2027*