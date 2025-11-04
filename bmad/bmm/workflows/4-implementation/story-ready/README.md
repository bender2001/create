# Story Ready Workflow

## Overview

Simple status-update workflow that marks a drafted story as ready for development and advances it from TODO → IN PROGRESS in the sprint status file. Used by the Scrum Master (SM) to approve stories for developer implementation.

## Usage

```bash
# Via SM agent
bmad sm *story-ready

# Direct workflow invocation
workflow story-ready
```

## What It Does

1. Reads the sprint-status.yaml file
2. Finds the story in TODO status
3. Updates story status to IN PROGRESS
4. Saves the updated status file

**No searching required** - The workflow reads the status file which explicitly lists the current TODO story.

## Requirements

- Sprint status file must exist at `{output_folder}/sprint-status.yaml`
- A story must be in TODO status (drafted and awaiting approval)

## When to Use

Use this workflow after:
- SM has drafted a story via create-story
- SM has reviewed and approved the story content
- Story is ready for DEV to begin implementation

## Integration

**Workflow sequence**:
```
create-story → story-context → story-ready → dev-story
```

**Status transitions**:
```
BACKLOG → TODO (create-story)
TODO → IN PROGRESS (story-ready)
```

## Version History

- **v7.0.0** - Part of v7 story state machine

---

_Part of the BMad Method v7 - BMM (Method) Module_
