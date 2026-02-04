import { createSupportTicketInDomain } from './P_18_C_7_U9_domain';

import { IFormData } from './P_18_C_7_inside_Obj';



export async function submitTicketApi(formData: IFormData) {

  // This function would be called by the parent component that handles the form.

  try {

    const result = await createSupportTicketInDomain(formData);

    return result;

  } catch (error) {

    console.error("API submission failed", error);

    throw error;

  }

}