# Selection cases

Decide what the action is allowed to target before simulating the view change. This project's synthetic demo intentionally persists explicit selections across sort, page, and filter changes. Your project can choose a different policy.

| Transition | Useful fixture | Assertions |
| --- | --- | --- |
| Sort | Select a row that changes position. | Its stable ID remains checked and stays in the action payload. The row now at its old position stays unchecked. |
| Page | Select distinct IDs on two pages. | The current page shows only the correct visible checks. The action payload contains both IDs if selection persists. Return to the first page and verify its original selection. |
| Filter | Hide a selected record. Show a different record with the same label. | Check the hidden selection indicator and exact action IDs. The duplicate label does not acquire selection. Restore the filter and inspect the returning row. |
| Refresh | Load a known full dataset update or a page response. | Keep identity independent of row objects. An ID absent from a partial response may still exist elsewhere. Use the app's explicit policy for records confirmed removed from the full dataset. |

## Sequence for an existing browser test

1. Create a deterministic fixture with two records that share a label. Give them different IDs and positions.
2. Select one by stable row selector and verify the action target while it is visible.
3. Trigger a sort, filter, or page change. Wait for a view-specific row or page indicator.
4. Assert the visible checked row IDs and the selection summary. Verify the exact IDs captured by a non-mutating preview or a local mocked action.
5. Return to the original view and recheck the selected record.

For server-side pagination, a rendered row model usually contains only loaded rows. Some libraries keep IDs for unloaded rows in separate selection state. Consult the library before treating an empty view as evidence that nothing is selected. [TanStack row selection](https://tanstack.com/table/latest/docs/guide/row-selection) · [MUI X row selection](https://mui.com/x/react-data-grid/row-selection/)
