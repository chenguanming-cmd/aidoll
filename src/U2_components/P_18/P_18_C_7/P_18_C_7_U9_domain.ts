import { SupportTicketService, UIService } from './P_18_C_7_U10_service';

import { IFormData } from './P_18_C_7_inside_Obj';



export async function createSupportTicketInDomain(formData: IFormData) {

  try {

    const ticket = await SupportTicketService.create(formData);

    UIService.showNotification({ message: 'Ticket created successfully!', type: 'success' });

    return ticket;

  } catch(e) {

    UIService.showNotification({ message: 'Failed to create ticket.', type: 'error' });

    throw e;

  }

}