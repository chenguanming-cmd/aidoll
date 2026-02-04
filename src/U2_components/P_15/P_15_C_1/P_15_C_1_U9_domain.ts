import { getTransactions } from './P_15_C_1_U10_service';



// Domain: Account Management

export function fetchConsumptionRecords() {

  // Business logic can be added here before calling the service

  return getTransactions();

}