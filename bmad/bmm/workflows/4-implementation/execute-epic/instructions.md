# Execute Epic - Autonomous Epic Orchestration Instructions

<critical>The workflow execution engine is governed by: {project-root}/bmad/core/tasks/workflow.xml</critical>
<critical>You MUST have already loaded and processed: {project-root}/bmad/bmm/workflows/4-implementation/execute-epic/workflow.yaml</critical>
<critical>This orchestrates COMPLETE EPIC execution - all stories from start to finish</critical>
<critical>Communicate all responses in {communication_language}</critical>

<workflow>

<step n="1" goal="Load sprint status and validate epic">
<action>Read sprint-status.yaml from {output_folder}/sprint-status.yaml</action>
<action>Find epic with ID: epic-{epic_number}</action>

<check if="epic_not_found">
  <output>❌ Epic {epic_number} not found in sprint-status.yaml

Please check the epic number and try again.</output>
  <action>Exit workflow</action>
</check>

<action>Extract all stories for this epic</action>
<action>Count total stories in epic</action>

<output>🚀 Autonomous Epic Execution Starting

**Epic:** epic-{epic_number}
**Total Stories:** {story_count}
**Mode:** FULLY AUTONOMOUS

This will execute ALL stories in the epic without user intervention.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
</output>
</step>

<step n="2" goal="Generate epic technical context">
<output>📝 Step 1/{total_steps}: Generating Epic Technical Context</output>

<invoke-workflow path="{epic_tech_context_workflow}">
  <param>epic_number: {epic_number}</param>
</invoke-workflow>

<check if="context_generation_fails">
  <output>❌ CRITICAL: Epic context generation failed.

Cannot proceed without technical context.
ESCALATING TO USER.</output>
  <action>Exit workflow with error status</action>
</check>

<output>✅ Epic Context Generated: epic-{epic_number}-context.md</output>

<action>Update sprint-status.yaml:
- Set epic-{epic_number} status to "contexted"
</action>
</step>

<step n="3" goal="Execute all stories sequentially">
<action>Initialize story counter: current_story = 0</action>
<action>Initialize completed stories list: completed_stories = []</action>
<action>Initialize failed stories list: failed_stories = []</action>

<action for-each="story in epic_stories">
  <action>Increment current_story</action>

  <output>
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📋 Story {current_story}/{story_count}

**Story Key:** {story.key}
**Title:** {story.title}
**Status:** {story.status}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  </output>

  <check if="story.status == 'backlog'">
    <output>⚙️ Step 1/2: Generating Story Context</output>

    <invoke-workflow path="{story_context_workflow}">
      <param>story_key: {story.key}</param>
    </invoke-workflow>

    <check if="context_fails">
      <output>⚠️ Story context generation failed for {story.key}

Skipping to next story...</output>
      <action>Add {story.key} to failed_stories</action>
      <action>Continue to next story</action>
    </check>

    <output>✅ Story Context Generated</output>

    <action>Update sprint-status.yaml:
    - Set {story.key} status to "ready-for-dev"
    </action>
  </check>

  <check if="story.status == 'drafted'">
    <output>⚙️ Step 1/2: Generating Story Context</output>

    <invoke-workflow path="{story_context_workflow}">
      <param>story_key: {story.key}</param>
    </invoke-workflow>

    <check if="context_fails">
      <output>⚠️ Story context generation failed for {story.key}

Skipping to next story...</output>
      <action>Add {story.key} to failed_stories</action>
      <action>Continue to next story</action>
    </check>

    <output>✅ Story Context Generated</output>

    <action>Update sprint-status.yaml:
    - Set {story.key} status to "ready-for-dev"
    </action>
  </check>

  <output>⚙️ Step 2/2: Implementing Story (AUTONOMOUS)</output>

  <invoke-workflow path="{dev_story_workflow}">
    <param>story_file: {story_dir}/{story.key}.md</param>
  </invoke-workflow>

  <check if="implementation_fails">
    <output>⚠️ Story implementation failed for {story.key}

Error: {error_message}

Adding to failed stories list and continuing...</output>
    <action>Add {story.key} to failed_stories</action>
    <action>Continue to next story</action>
  </check>

  <check if="implementation_succeeds">
    <output>✅ Story {story.key} Implemented Successfully!</output>
    <action>Add {story.key} to completed_stories</action>

    <action>Update sprint-status.yaml:
    - Set {story.key} status to "review"
    </action>
  </check>
</action>
</step>

<step n="4" goal="Run code review for completed stories">
<check if="completed_stories.length > 0">
  <output>
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🔍 Running Code Review for Epic

**Completed Stories:** {completed_stories.length}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  </output>

  <invoke-workflow path="{code_review_workflow}">
    <param>epic_number: {epic_number}</param>
    <param>auto_fix: true</param>
  </invoke-workflow>

  <check if="code_review_finds_issues">
    <output>⚙️ Code Review Found Issues - Auto-Fixing...</output>

    <action>Auto-fix issues identified by code review</action>
    <action>Re-run builds to verify fixes</action>
    <action>Commit fixes</action>

    <output>✅ Code Review Issues Fixed</output>
  </check>

  <check if="code_review_passes">
    <output>✅ Code Review Passed - No Issues Found</output>
  </check>

  <action>For each story in completed_stories:
  - Update sprint-status.yaml: Set status to "done"
  </action>
</check>

<check if="completed_stories.length == 0">
  <output>⚠️ No stories completed successfully - skipping code review</output>
</check>
</step>

<step n="5" goal="Report epic completion">
<output>
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## Epic Execution Complete! 🎉

**Epic:** epic-{epic_number}
**Total Stories:** {story_count}
**Completed:** {completed_stories.length}
**Failed:** {failed_stories.length}

### Completed Stories:
{completed_stories_list}

### Failed Stories:
{failed_stories_list}

### Summary:
✅ Epic technical context generated
✅ {completed_stories.length} stories implemented
✅ Code review completed
✅ All successful stories marked as "done"

### Next Steps:
{next_steps_message}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
</output>

<check if="failed_stories.length > 0">
  <output>⚠️ **Attention Required:**

The following stories failed and need manual review:
{failed_stories_details}

Please investigate and re-run individually:
bmad dev dev-story
  </output>
</check>

<check if="completed_stories.length == story_count">
  <output>🎊 **Perfect Execution!**

All stories in epic-{epic_number} completed successfully!

Epic is COMPLETE and ready for:
- Manual testing
- Retrospective: bmad sm retrospective
- Next epic: bmad sm execute-epic {next_epic_number}
  </output>

  <action>Update sprint-status.yaml:
  - Mark epic-{epic_number}-retrospective as "optional"
  </action>
</check>
</step>

</workflow>

## Autonomous Orchestration Behavior

**Epic-Level Automation:**
- Generates epic technical context once
- Processes all stories sequentially
- Auto-generates story context if needed
- Fully autonomous story implementation
- Batch code review at end
- Auto-fixes review issues
- Updates sprint status automatically

**Error Handling:**
- Story failures don't block epic progression
- Failed stories tracked and reported
- Can be re-run individually later
- Successful stories marked as done

**Integration Points:**
1. epic-tech-context: One-time per epic
2. story-context: Per story if not already contexted
3. dev-story: Fully autonomous per story
4. code-review: Batch review with auto-fix

**Command:**
```bash
bmad sm execute-epic 1    # Execute Epic 1
bmad sm execute-epic 2    # Execute Epic 2
```

This is the pinnacle of autonomous development - entire epics implemented without human intervention! 🚀
