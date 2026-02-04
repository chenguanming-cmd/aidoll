// This file is for interfacing with the U9_domain layer.

// It corresponds to the 'Messaging' domain.



export const MessagingDomain = {

  // Domain logic related to a single message

  isUrgent(messageData: { type: string; date: string }): boolean {

    const messageDate = new Date(messageData.date);

    const now = new Date();

    // Example logic: urgent if an activity message is less than a day old

    return messageData.type === 'activity' && (now.getTime() - messageDate.getTime()) < (24 * 60 * 60 * 1000);

  },

};