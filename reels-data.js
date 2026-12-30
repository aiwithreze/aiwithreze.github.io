// Edit this file anytime to add new Reels, DM keywords, or GitHub links.
window.REELS_DATA = [
      {
        id: 'r2',
        slug: 'study-tools',
        keyword: 'STUDY',
        title: '4 Free AI Study Tools for Students',
        shortDesc: 'Full exam revision stack: NotebookLM audio podcasts, Perplexity verified sources, Excalidraw AI diagrams, and Anki smart flashcards.',
        category: 'Students',
        duration: '0:25',
        durationSec: 24.9,
        videoFile: 'free_ai_v1_study_reel.mp4',
        thumb: 'assets/thumbs/free_ai_v1_study_reel.jpg',
        toolName: 'Anki + Excalidraw + NotebookLM Study Stack',
        linkType: 'GitHub + Web',
        toolUrl: 'https://github.com/ankitects/anki',
        tools: [
          { tag: 'PDF TO PODCAST', name: 'NotebookLM', tone: 'emerald', repo: 'notebooklm.google.com', url: 'https://notebooklm.google.com', isGithub: false },
          { tag: 'VERIFIED SOURCES', name: 'Perplexity', tone: 'cyan', repo: 'perplexity.ai', url: 'https://www.perplexity.ai', isGithub: false },
          { tag: 'CLEAN DIAGRAMS', name: 'Excalidraw', tone: 'violet', repo: 'excalidraw/excalidraw', url: 'https://github.com/excalidraw/excalidraw', isGithub: true },
          { tag: 'SMART FLASHCARDS', name: 'Anki', tone: 'amber', repo: 'ankitects/anki', url: 'https://github.com/ankitects/anki', isGithub: true }
        ],
        steps: [
          'Upload your syllabus PDFs into NotebookLM to generate summaries and audio overviews.',
          'Verify tough exam concepts with cited answers in Perplexity and sketch flows in Excalidraw.',
          'Turn key definitions into spaced-repetition flashcards inside Anki.'
        ]
      },
      {
        id: 'r3',
        slug: 'free-api-keys',
        keyword: 'API',
        title: 'Free AI API Keys — No Credit Card Needed',
        shortDesc: 'Build and ship AI apps with generous free-tier API keys from Google AI Studio, Groq, and OpenRouter free models.',
        category: 'Coding',
        duration: '0:25',
        durationSec: 24.6,
        videoFile: 'free_ai_v2_api_reel.mp4',
        thumb: 'assets/thumbs/free_ai_v2_api_reel.jpg',
        toolName: 'Free LLM API Resources (GitHub)',
        linkType: 'GitHub Repo',
        toolUrl: 'https://github.com/cheahjs/free-llm-api-resources',
        tools: [
          { tag: 'FREE API DIRECTORY', name: 'Free LLM APIs', tone: 'emerald', repo: 'cheahjs/free-llm-api-resources', url: 'https://github.com/cheahjs/free-llm-api-resources', isGithub: true },
          { tag: 'GEMINI FREE TIER', name: 'Google AI Studio', tone: 'cyan', repo: 'aistudio.google.com', url: 'https://aistudio.google.com', isGithub: false },
          { tag: 'ULTRA-FAST INFERENCE', name: 'Groq Cloud', tone: 'flame', repo: 'console.groq.com', url: 'https://console.groq.com', isGithub: false },
          { tag: 'FREE OPEN MODELS', name: 'OpenRouter', tone: 'violet', repo: 'openrouter.ai', url: 'https://openrouter.ai/models?max_price=0', isGithub: false }
        ],
        steps: [
          'Open Google AI Studio, Groq, or OpenRouter and sign in with your Google or GitHub account.',
          'Create a free API key in one click — no credit card required.',
          'Paste the key into your `.env` file and launch your AI app.'
        ]
      },
      {
        id: 'r12',
        slug: 'antigravity-reel-editing',
        keyword: 'FREE',
        title: 'Free Reel Editing With Google Antigravity',
        shortDesc: 'No paid editor plan: use Google Antigravity AI agent on your PC to crop, caption, watermark and export reels automatically.',
        category: 'Creators',
        duration: '0:26',
        durationSec: 25.9,
        videoFile: 'antigravity_reel.mp4',
        thumb: 'assets/thumbs/antigravity_reel.jpg',
        toolName: 'Google Antigravity',
        linkType: 'Free Download',
        toolUrl: 'https://antigravity.google/download/',
        tools: [
          { tag: 'AI AGENT EDITOR', name: 'Google Antigravity', tone: 'cyan', repo: 'antigravity.google', url: 'https://antigravity.google/download/', isGithub: false }
        ],
        steps: [
          'Download Google Antigravity free from antigravity.google/download and sign in with your Google account.',
          'Make a reel-tools folder with input, output and assets folders; put your raw video in input and logo/music in assets.',
          'Open reel-tools in Antigravity and give the agent the master prompt from the full setup pack (9:16 crop, cut silence, captions, watermark, 30fps MP4 export to output).',
          'Tell the agent to edit the input video with the master prompt; give permission only for the reel-tools folder.',
          'Your finished reel-final.mp4 appears in the output folder.'
        ]
      },
      {
        id: 'r4',
        slug: 'faceless-youtube-tools',
        keyword: 'FREE',
        title: '3 Free Faceless YouTube Tools (Zero Budget)',
        shortDesc: 'Zero-budget faceless channel stack: Edge TTS free neural voiceovers, Openverse royalty-free photos and audio, and Earshot text-to-SFX sound effects.',
        category: 'Creators',
        duration: '0:32',
        durationSec: 31.6,
        videoFile: 'free_ai_v3_yt_reel.mp4',
        thumb: 'assets/thumbs/free_ai_v3_yt_reel.jpg',
        toolName: 'Edge TTS + Openverse + Earshot',
        linkType: 'GitHub + Web',
        toolUrl: 'https://github.com/rany2/edge-tts',
        tools: [
          { tag: 'FREE VOICEOVER', name: 'Edge TTS', tone: 'emerald', repo: 'rany2/edge-tts', url: 'https://github.com/rany2/edge-tts', isGithub: true },
          { tag: 'ROYALTY-FREE MEDIA', name: 'Openverse', tone: 'cyan', repo: 'openverse.org', url: 'https://openverse.org', isGithub: false },
          { tag: 'TEXT TO SFX', name: 'Earshot', tone: 'violet', repo: 'Leonxlnx/earshot', url: 'https://github.com/Leonxlnx/earshot', isGithub: true }
        ],
        steps: [
          'Voiceover (Edge TTS): install Python, then run pip install edge-tts. Generate a free neural voiceover from your script with the edge-tts command, pick a Hindi or English voice, and save it as an MP3. No API key or fee needed.',
          'Media (Openverse): open openverse.org, search for the photo or audio you need, check the licence shown on the result, download it, and keep the credit line if the licence asks for attribution.',
          'Sound effects (Earshot): install Earshot from its GitHub page (github.com/Leonxlnx/earshot — install from GitHub, the earshot name on PyPI is a different project). Ask for a sound in plain words, like a whoosh or pop, render it, and drop the file into your editor on the cut.',
          'Assemble: voiceover first, then Openverse visuals on top, then Earshot whoosh/pop effects on transitions. Export vertical 1080x1920 and upload.'
        ]
      }
    ];
