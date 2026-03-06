# Freelance Rate Calculator — Google Sheets Template
*By NuPeeks — nupeeks.com*

## HOW TO USE THIS

This document contains all the formulas and structure to build your own Freelance Rate Calculator in Google Sheets.

**Setup:** Open a new Google Sheet, create tabs for each section below, and enter the formulas as shown. All yellow cells = inputs. All blue cells = calculated outputs.

---

## TAB 1: HOURLY RATE CALCULATOR

### Step 1 — Your Annual Income Goal

| Cell | Label | Your Input |
|------|-------|------------|
| B2 | Annual take-home income goal | $60,000 |
| B3 | Self-employment tax buffer (15.3%) | =B2*0.153 |
| B4 | Income taxes (estimate 20-25%) | =B2*0.22 |
| B5 | Business expenses (annual) | $6,000 |
| B6 | **Total annual revenue needed** | =B2+B3+B4+B5 |

### Step 2 — Your Available Hours

| Cell | Label | Your Input |
|------|-------|------------|
| B10 | Weeks worked per year | 48 |
| B11 | Hours worked per week (total) | 40 |
| B12 | Admin/non-billable hours per week | 15 |
| B13 | **Billable hours per week** | =B11-B12 |
| B14 | **Total billable hours per year** | =B10*B13 |

### Step 3 — Base Rate Calculation

| Cell | Label | Formula |
|------|-------|---------|
| B18 | Base hourly rate | =B6/B14 |
| B19 | Add profit margin (20%) | =B18*1.20 |
| B20 | **Your minimum viable rate** | =CEILING(B19,5) |

### Step 4 — Market Rate Sanity Check

Rate ranges by specialty (update with current market data):
- Web Developer (general): $65–$150/hr
- UI/UX Designer: $75–$175/hr
- Copywriter: $50–$150/hr
- SEO Specialist: $75–$200/hr
- Social Media Manager: $40–$100/hr
- Brand Designer: $75–$200/hr
- Video Editor: $50–$150/hr
- Virtual Assistant: $20–$60/hr
- Business Consultant: $100–$300/hr
- Marketing Strategist: $100–$250/hr

| Cell | Label | Your Input |
|------|-------|------------|
| B24 | Market low for your specialty | $75 |
| B25 | Market high for your specialty | $150 |
| B26 | Your experience level (0.6-1.2) | 0.85 |
| B27 | **Market-adjusted rate** | =((B24+B25)/2)*B26 |
| B28 | **Recommended rate (higher of two)** | =MAX(B20,B27) |

---

## TAB 2: PROJECT PRICING ESTIMATOR

Use this when pricing fixed-scope projects.

### Project Variables

| Cell | Label | Your Input |
|------|-------|------------|
| C2 | Project name | Website Redesign |
| C3 | Hourly rate to use | =Tab1!B28 |
| C4 | Estimated hours — Discovery & Research | 4 |
| C5 | Estimated hours — Strategy/Planning | 6 |
| C6 | Estimated hours — Design/Build | 30 |
| C7 | Estimated hours — Revisions (2 rounds) | 8 |
| C8 | Estimated hours — Testing/QA | 4 |
| C9 | Estimated hours — Launch/Handoff | 3 |
| C10 | **Total estimated hours** | =SUM(C4:C9) |

### Pricing Calculation

| Cell | Label | Formula |
|------|-------|---------|
| C14 | Base price (hours × rate) | =C10*C3 |
| C15 | Scope creep buffer (20%) | =C14*0.20 |
| C16 | Complexity multiplier (1.0–1.5) | 1.1 |
| C17 | **Raw project price** | =(C14+C15)*C16 |
| C18 | Round to nearest $500 | =CEILING(C17,500) |
| C19 | **Your project quote** | =C18 |

### Package Tiers (auto-calculated)

| Tier | Formula | Result |
|------|---------|--------|
| Basic (70% of quote) | =C19*0.70 | $X |
| Standard (100%) | =C19 | $X |
| Premium (150%) | =C19*1.50 | $X |

**What to include in each tier:**
- **Basic:** Core deliverables only, 1 revision round, email support
- **Standard:** Full scope, 2 revision rounds, email + 1 call
- **Premium:** Full scope + extras, unlimited revisions, priority support, ongoing call access

---

## TAB 3: MONTHLY INCOME GOAL TRACKER

Track your income progress monthly.

### Setup

| Cell | Label |
|------|-------|
| D2 | Monthly income goal |
| D3 | =D2/4 (Weekly target) |

### Monthly Tracker Table

| Month | Goal | Invoiced | Collected | Gap | % to Goal |
|-------|------|----------|-----------|-----|-----------|
| January | =$D$2 | [manual] | [manual] | =D-E | =E/C |
| February | =$D$2 | [manual] | [manual] | =D-E | =E/C |
| March | =$D$2 | [manual] | [manual] | =D-E | =E/C |
| April | =$D$2 | [manual] | [manual] | =D-E | =E/C |
| May | =$D$2 | [manual] | [manual] | =D-E | =E/C |
| June | =$D$2 | [manual] | [manual] | =D-E | =E/C |
| July | =$D$2 | [manual] | [manual] | =D-E | =E/C |
| August | =$D$2 | [manual] | [manual] | =D-E | =E/C |
| September | =$D$2 | [manual] | [manual] | =D-E | =E/C |
| October | =$D$2 | [manual] | [manual] | =D-E | =E/C |
| November | =$D$2 | [manual] | [manual] | =D-E | =E/C |
| December | =$D$2 | [manual] | [manual] | =D-E | =E/C |

**Year Total:** =SUM(invoiced column) | =SUM(collected column)

---

## TAB 4: CLIENT CAPACITY PLANNER

How many clients can you handle at once?

### Your Capacity

| Cell | Label | Input |
|------|-------|-------|
| E2 | Total billable hours per week | =Tab1!B13 |
| E3 | Hours per client per week (avg) | 10 |
| E4 | Admin per client per week | 1 |
| E5 | **Max active clients** | =FLOOR(E2/(E3+E4),1) |

### Current Client Load

| Client | Project | Hours/Week | Monthly Revenue | Status |
|--------|---------|------------|-----------------|--------|
| [Name] | [Project] | [hours] | [amount] | Active |
| [Name] | [Project] | [hours] | [amount] | Active |
| [Name] | [Project] | [hours] | [amount] | Active |

**Total hours:** =SUM(hours column) vs. capacity =E2
**Total MRR:** =SUM(revenue column)
**Capacity used:** =total hours / E2 (format as %)

**Alert:** If capacity > 85%, stop taking new clients or raise rates.

---

## QUICK REFERENCE: PRICING FRAMEWORKS

### Value-Based Pricing Formula
When your work generates measurable ROI:

**Price = (Client's expected gain × 0.10) + Base rate**

Example: If your SEO work will bring a client $50,000/year in new business:
- Value-based floor: $50,000 × 0.10 = $5,000/month
- This beats your cost-based rate if your hours don't justify it

### The "Cringe Test"
After calculating your rate, double it. If it feels only slightly uncomfortable — that's probably closer to what you should charge.

Most freelancers underprice by 30-50%. The market will correct you downward, never upward.

### Raise Your Rates Trigger Points
Raise your rate when ANY of these are true:
- You've been at the same rate for 12+ months
- You have more inbound than you can handle
- Clients say yes too quickly without negotiating
- You're working more than 40 hours/week
- A new client pays 20%+ more than your current rate

### Rate by Experience Level
| Level | Years | Multiplier |
|-------|-------|-----------|
| Junior | 0-2 | 0.6x market |
| Mid | 2-5 | 0.85x market |
| Senior | 5-8 | 1.0x market |
| Expert | 8+ | 1.2-1.5x market |

---

## EXAMPLE: FULL CALCULATION WALKTHROUGH

**Scenario:** Freelance web developer, 5 years experience, wants $80K take-home

**Step 1 — Revenue needed:**
- Take-home goal: $80,000
- SE tax (15.3%): $12,240
- Income tax (22%): $17,600
- Business expenses: $8,000
- **Total needed: $117,840**

**Step 2 — Billable hours:**
- 48 weeks × 25 billable hours = 1,200 hours/year

**Step 3 — Base rate:**
- $117,840 ÷ 1,200 = $98.20/hr
- Add 20% profit: $117.84
- Round up: **$120/hr**

**Step 4 — Market check:**
- Web dev market: $75–$150/hr
- At 5 years experience (0.85 multiplier): $95.63
- Take the HIGHER: **$120/hr** ✓

**Project pricing example:**
- Website redesign: 55 estimated hours
- 55 × $120 = $6,600
- Add 20% buffer: $7,920
- Add 10% complexity: $8,712
- Round to $9,000

**Quote: $9,000**

---

**© NuPeeks — nupeeks.com | For personal and commercial use**
*Note: This is a planning tool, not legal or tax advice. Consult a CPA for your specific tax situation.*
