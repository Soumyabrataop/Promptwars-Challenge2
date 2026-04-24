# Commonalities

## Shared concerns between frontend and backend
- Define the assistant's overall conversation flow
- Agree on the 4 main user paths:
  - Location
  - Register / Check Vote
  - First-Time Voting
  - Voting Method
- Keep response content simple, clear, and beginner-friendly
- Use the same terminology across UI and API responses
- Agree on the data shape for:
  - messages
  - options
  - timelines
  - checklists
  - next steps
  - warnings
- Handle unclear or incomplete user input gracefully
- Support the shared ending flow:
  - explain simply
  - show timeline
  - show checklist
  - mention mistakes / deadline risks
  - provide next step
  - ask if more help is needed
- Keep accessibility and clarity as core priorities
- Plan for location-specific guidance later if full data is not ready now

## Collaboration notes
- Frontend and backend should agree on request/response structure early
- Shared examples of assistant responses should be written before deep implementation
- Merge changes often to avoid drift between branches
