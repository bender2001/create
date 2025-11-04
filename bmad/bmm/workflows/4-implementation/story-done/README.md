# Story Done Workflow

## Overview

Simple status-update workflow that marks a story as done (Definition of Done complete) and moves it from IN PROGRESS → DONE in the sprint status file. Used by the Developer (DEV) after successful story implementation. Automatically advances the story queue to the next backlog story.

## Usage

```bash
# Via DEV agent
bmad dev *story-done

# Direct workflow invocation
workflow story-done
```

## What It Does

1. Reads the sprint-status.yaml file
2. Finds the story in IN PROGRESS status
3. Updates story status to DONE with completion date and story points
4. Advances queue: moves next BACKLOG story → TODO
5. Saves the updated status file

**No searching required** - The workflow reads the status file which explicitly tracks the current IN PROGRESS story.

## Requirements

- Sprint status file must exist at `{output_folder}/sprint-status.yaml`
- A story must be in IN PROGRESS status (currently being implemented)
- Story implementation must be complete and meet Definition of Done

## When to Use

Use this workflow after:
- DEV has completed all story tasks and subtasks
- Code has been committed to version control
- All acceptance criteria have been met
- Definition of Done checklist is complete

## Definition of Done (v7)

A story is complete when:
- ✅ All tasks and subtasks checked off
- ✅ Frontend code implemented (if applicable)
- ✅ Backend code implemented (if applicable)
- ✅ Database migrations generated and applied
- ✅ Dependencies installed
- ✅ Frontend and backend builds pass
- ✅ Linting passes
- ✅ Servers verified to start successfully
- ✅ Changes committed to git

## Integration

**Workflow sequence**:
```
dev-story → (code-review) → story-done
```

**Status transitions**:
```
IN PROGRESS → DONE (story-done)
BACKLOG → TODO (automatic queue advancement)
```

**Queue Advancement**:
When a story moves to DONE, the workflow automatically promotes the next BACKLOG story to TODO, ready for SM to draft via create-story.

## Version History

- **v7.0.0** - Part of v7 story state machine with automatic queue advancement

---

_Part of the BMad Method v7 - BMM (Method) Module_
