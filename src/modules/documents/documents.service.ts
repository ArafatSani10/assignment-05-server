/* eslint-disable @typescript-eslint/no-explicit-any */
export const documentsService = {
  generatePdf: async (studentId: string) => {
    //? TODO: implement PDF generation using templates in src/images
    return { studentId };
  },
  generateAdmitCard: async (payload: any) => {
    return payload;
  },
  generateRegistrationCard: async (payload: any) => {
    return payload;
  },
  generateCertificate: async (payload: any) => {
    return payload;
  },
  generateTranscript: async (payload: any) => {
    return payload;
  },
};
