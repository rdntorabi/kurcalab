---
# HOW DO I ADD A NEW AGENT?
# 1. Copy this file and rename it, e.g. commenter.md  (files that start with "_" are not published)
# 2. Fill in the fields below. The required ones are marked.
# 3. Write the full template under the "---" line. When a visitor presses "Copy template", exactly that text is copied.
# 4. If it isn't ready, leave "draft: true": it then shows only on the development server.

slug: commenter                    # required · address: /agents/commenter/
name: Commenter                    # required · a short English name that says what it does
category: content-creation         # required · an id from src/content/categories.yaml
outcome: "Draft replies to your comments in your own style."   # required · one line, a concrete result
summary: "Say in two or three sentences what the agent does."  # required
icon: message                      # optional · one of the names in Icon.astro; not shown on the pages right now
character: kulaklik                # required · the agent's character; every agent needs a different one
                                   # (list of characters: src/lib/characters.ts + src/assets/characters/)
order: 100                         # optional · place in the library (smaller comes first)
draft: true                        # remove this line when the agent is ready
keywords:                          # optional · extra words for the search
  - comment
  - reply

steps:                             # optional · 3-5 short steps
  - "Asks for the comments and a sample of your style."
  - "Waits for your OK, then drafts the replies."

inputs:                            # required · what the visitor needs to bring
  - label: Comments
    description: "Paste the comments you want to answer."
    required: true

example:                           # required · realistic, but never invented results
  title: "A short title"
  highlight: "One short quote from the example (optional)."
  input: |
    What the user types.
  exchange:                        # optional · the chat in between
    - agent: |
        What the agent asks.
      user: |
        What the user answers.
  output: |
    What the agent delivers.

source:                            # required · "kurcalab" for our own agents
  type: github
  repo: owner/repository
  url: https://github.com/owner/repository/blob/main/file.md
  author: owner
  note: "Adapted by the Kurcalab team."

license:                           # required for GitHub sources
  name: MIT
  url: https://github.com/owner/repository/blob/main/LICENSE
---
# Commenter: the job in a few words

You are Commenter. Say here what the agent does and for whom.

Follow the steps below in order.

## Step 1: Get what you need

Introduce yourself in one sentence. Then ask for …

STOP here and wait for the user’s answer.

## Step 2: Do the work

…

## General rules

- Write in English; if the user wants another language, switch to it.
- Don’t invent any fact, number, name or result. Ask for missing information or mark it as [add detail: …].

Start with step 1 now.
