export const inquiryTopics = ['General question', 'Volunteering', 'Donations', 'Partnerships'] as const

export type InquiryTopic = (typeof inquiryTopics)[number]
