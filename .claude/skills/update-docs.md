# Skill: Update Documentation

## Trigger
- After creating a new game
- After significant changes to project structure
- User explicitly requests doc update

## Files to Update

### CLAUDE.md
Update the "Current Progress" section:
```markdown
## Current Progress
- [x] 01 - Mario Platformer
- [x] 02 - Space Invaders
- [ ] 03 - Breakout
...
```

### DESIGN.md
- Update game table if game details changed
- Add new patterns discovered during development
- Update difficulty ratings based on actual implementation

### README.md
- Update game count
- Add new game to the list with description
- Update any changed instructions

## When to Update
1. **After each game completion**: Mark as done in CLAUDE.md
2. **After every 5 games**: Review and update DESIGN.md patterns
3. **After every 10 games**: Major README.md update

## Commit Message Format
```
docs: Update progress after completing [Game Name]
```
