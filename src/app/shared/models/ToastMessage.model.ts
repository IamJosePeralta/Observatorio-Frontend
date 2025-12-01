export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface ToastMessage{
    type: ToastType;
    title: string;
    message: string;
}