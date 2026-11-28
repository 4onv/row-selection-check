---
name: row-selection-check
description: Reproduce table selection bugs where checked rows or bulk targets shift after sorting, filtering, pagination, or reload. Use when selection must follow stable records across table views.
---

# Row Selection Check

1. Establish the product's selection policy. Determine whether selection persists across sort, filter, and page changes. Confirm what “select all” covers and how hidden selections are indicated when those behaviors are in scope.
2. Seed records with distinct stable IDs. Give two records the same display label so a name-based fix cannot pass accidentally. Select through the table UI. Capture both the checked row IDs and the target IDs that would reach the action. Use a preview, mock handler, or test endpoint when verifying bulk operations.
3. Change one view dimension at a time. After the new view settles, verify the expected visible checks, total selection, and action targets. Include a selected record disappearing and returning when the policy preserves hidden selections. [Test sequence and cases](references/selection-cases.md)
4. Trace ownership from the row identity accessor to the selection state and the action's input. A page's rendered rows are only the loaded slice. When the product preserves selections across pages, derive action IDs from the selection state. Keep hidden-selection policy separate from deletion or refresh reconciliation.
5. Fix the owner of the incorrect identity, then keep the smallest test that fails before and passes after. Report the before and after ID sets. Avoid sending a real destructive action during regression tests.

If the product uses a query-wide selection with exclusions, preserve that representation. Use concrete positive IDs only for workflows that track explicitly selected records.
