import { reactive } from 'vue';

export function useControl() {
  const buttons = reactive([
    { id: 'branch_1', text: 'Option 1' },
    { id: 'branch_2', text: 'Option 2' },
    { id: 'branch_3', text: 'Option 3' },
    { id: 'branch_4', text: 'Option 4' },
  ]);

  const handleBranchSelect = (payload: { branchId: string | number }) => {
    console.log(`Container P_3_C_30 received selection from a child button: ${payload.branchId}`);
    // Note: The actual logic for loading the branch is encapsulated
    // within each button component itself (P_3_C_26 to P_3_C_29).
    // This handler is for any additional logic the container needs to perform.
  };

  return {
    buttons,
    handleBranchSelect,
  };
}