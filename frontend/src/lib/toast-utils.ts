import { toast } from '@/hooks/useToast';

export const showSuccessToast = (message: string) => {
  toast({
    title: "Success",
    description: message,
  });
};

export const showErrorToast = (message: string) => {
  toast({
    variant: "destructive",
    title: "Error",
    description: message,
  });
};

export const showInfoToast = (message: string) => {
  toast({
    title: "Info",
    description: message,
  });
};

export const showWarningToast = (message: string) => {
  toast({
    title: "Warning",
    description: message,
  });
};