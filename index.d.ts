export type IaoAlertType = 'success' | 'error' | 'warning' | 'notification';
export type IaoAlertMode = 'light' | 'dark';
export type IaoAlertPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';
export type IaoAlertAnimation = 'fade' | 'slide' | 'zoom';

export interface IaoAlertAction {
  text: string;
  onClick?: (handle: IaoAlertHandle, event: MouseEvent) => void;
  closeOnClick?: boolean;
}

export interface IaoAlertOptions {
  msg?: string;
  type?: IaoAlertType;
  mode?: IaoAlertMode;
  autoHide?: boolean;
  alertTime?: number;
  fadeTime?: number;
  closeButton?: boolean;
  closeOnClick?: boolean;
  fadeOnHover?: boolean;
  pauseOnHover?: boolean;
  progressBar?: boolean;
  position?: IaoAlertPosition;
  zIndex?: string | number;
  roundedCorner?: boolean;
  alertClass?: string;
  html?: boolean;
  icon?: boolean | string;
  actions?: IaoAlertAction[];
  maxAlerts?: number;
  stackDirection?: 'top' | 'bottom';
  preventDuplicates?: boolean;
  animation?: IaoAlertAnimation;
  swipeToDismiss?: boolean;
  onOpen?: (handle: IaoAlertHandle) => void;
  onClose?: (handle: IaoAlertHandle) => void;
  onClick?: (handle: IaoAlertHandle, event: MouseEvent) => void;
}

export interface IaoAlertHandle {
  el: HTMLElement;
  close: (immediate?: boolean) => void;
  update: (options: Partial<Pick<IaoAlertOptions, 'msg' | 'type' | 'mode' | 'html'>>) => void;
}

export interface IaoAlertFn {
  (options?: IaoAlertOptions): IaoAlertHandle;
  clearAll: () => void;
}

declare const iaoAlert: IaoAlertFn;
export default iaoAlert;
