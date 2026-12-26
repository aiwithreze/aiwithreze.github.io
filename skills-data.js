// Edit this file anytime to add new Skill Files, Prompts, and preview images.
window.SKILLS_DATA = [
      {
        id: 's1',
        slug: 'claude-youtube-autopilot-skill',
        filename: 'youtube-autopilot-SKILL.md',
        badge: 'SKILL.md',
        category: 'Agent',
        title: 'Claude YouTube Autopilot Skill File',
        previewImg: 'assets/skills/skill_autopilot.jpg',
        whatItCreates: 'Generates a complete daily video beat-sheet, audio timing cues, SEO title, and upload schedule tailored to your channel style.',
        description: 'Reusable agent skill instructions that encode your channel Style DNA, hook pacing, and daily Shorts upload checklist.',
        prompt: `---
name: youtube-autopilot
description: Generate high-retention daily YouTube Shorts scripts, SEO titles, and visual beat cues matching my channel Style DNA.
---
# Channel Style DNA
- Audience: Tech-curious students and creators
- Format: 30-second vertical Shorts (6-8 fast beats)
- Opening Hook: Bold contrarian claim in under 2.5 seconds
- Output: Beat table (Timestamp, Spoken Line, On-Screen Visual, SFX cue) + SEO Title + 5 Tags.`
      },
      {
        id: 's2',
        slug: 'one-prompt-website-builder',
        filename: 'website-builder-prompt.md',
        badge: 'Prompt',
        category: 'Website',
        title: 'One-Prompt SaaS Directory Website Prompt',
        previewImg: 'assets/skills/skill_website.jpg',
        whatItCreates: 'Builds a sleek dark-mode searchable directory website with glowing orange cards, category filters, and hash routing for free hosting.',
        description: 'Copy this structured prompt into any AI coding tool to generate a responsive dark-theme directory website ready for GitHub Pages.',
        prompt: `Build a responsive single-page HTML + Tailwind CSS directory website:
1. Theme: Near-black background (#0A0A0C), dark bordered cards (#16161B), burnt-orange accent (#EE5A1E).
2. Hero: Centered bold headline, live search input, and quick filter pills.
3. Routing: Hash routes (#/item/<slug>) so each item has a unique shareable URL on static GitHub Pages.
4. Extras: Bookmark toggle with localStorage, copy-link toast notification, and mobile drawer.`
      },
      {
        id: 's3',
        slug: 'exam-revision-study-prompt',
        filename: 'study-revision-prompt.md',
        badge: 'Prompt',
        category: 'Students',
        title: 'Exam Revision & Anki Flashcard Generator',
        previewImg: 'assets/skills/skill_study.jpg',
        whatItCreates: 'Turns raw chapter notes into a 10-bullet high-yield summary, an Excalidraw flowchart outline, and 15 import-ready Anki flashcards.',
        description: 'Turn any chapter PDF or lecture transcript into concise bullet summaries, diagram outlines, and import-ready Anki Q&A cards.',
        prompt: `Act as an expert exam tutor. From the notes I paste below, produce:
1. High-Yield Summary (max 10 crisp bullets covering formulas, definitions, and exceptions).
2. Diagram Flow (step-by-step boxes I can paste into Excalidraw).
3. 15 Anki Flashcards in CSV format ("Question","Concise Answer") focused on commonly tested traps.`
      },
      {
        id: 's4',
        slug: 'faceless-reel-script-skill',
        filename: 'faceless-reel-SKILL.md',
        badge: 'SKILL.md',
        category: 'Creators',
        title: 'Faceless AI Tech Reel Script Skill',
        previewImg: 'assets/skills/skill_reel_script.jpg',
        whatItCreates: 'Outputs a tight 25-second vertical reel script with a 3-second hook, visual scene beats, sound cues, and a comment-keyword DM CTA.',
        description: 'Generate tight 25-second tech tool reel scripts optimized for comment-to-DM keyword conversions.',
        prompt: `---
name: faceless-tech-reel
description: Write 25-second high-retention tech tool reel scripts with a comment-keyword CTA.
---
# Script Structure
- 0-3s Hook: Name the paid problem ("Stop paying ₹7,000/yr for...")
- 3-18s Demo: Show 3 concrete benefits with short punchy sentences
- 18-25s CTA: Tell viewers to comment the exact keyword (e.g., FREE / STUDY / AGENT) to receive the link in DM.`
      },
      {
        id: 's5',
        slug: 'open-source-repo-explainer',
        filename: 'github-repo-breakdown.md',
        badge: 'Prompt',
        category: 'Coding',
        title: 'GitHub Repository 60-Second Breakdown Prompt',
        previewImg: 'assets/skills/skill_github_breakdown.jpg',
        whatItCreates: 'Converts any technical GitHub README into a plain-English summary, exact 3-step install commands, and 3 real-world use cases.',
        description: 'Paste any GitHub README to get a plain-English explanation, 3-step install guide, and real-world use cases.',
        prompt: `Analyze the GitHub README below and return:
1. One-sentence plain-English summary of what this project replaces.
2. System requirements & exact 3-step quick-start commands.
3. Three practical use cases for students and solo developers.`
      }
    ];
